/**
 * Input rules (data validation) for a column.
 *
 * Storage: one extra part in the column header's data-rule tag,
 *   val:<URI-encoded JSON>:-:-
 * The four-field shape matches the conditional-format parts it sits beside, so
 * the original Power Tables (which drops parts it cannot read) still opens the
 * note, and nothing new is added to the cell's HTML. Values off the rule are
 * never rejected from the Markdown itself: the note stays the source of truth,
 * so a violation is reported (a warning when entered, a marked cell when shown)
 * rather than silently blocked or rewritten.
 *
 * Drop-down lists keep using the existing data-list marker, and checkboxes the
 * existing "[ ]"/"[x]" cell text; the rule here only adds the check.
 */
import {
	CellTargetLoc,
	EditPlan,
	evalFormula,
	docFormulaContext,
	gridRowOf,
	locateLine,
	normalizeText,
	parseCellContent,
	parseDateCell,
	parseNumeric,
	parseRow,
	shiftFormulaRefs,
	tableBounds,
	tableGrid,
	buildCellContent,
	listValues,
	CHECKBOX_RE,
} from "../cells";
import { t } from "../i18n";

export type ValType = "any" | "int" | "dec" | "date" | "list" | "check" | "text";

export interface ValidationSpec {
	type: ValType;
	/** Numeric bound for int/dec, ISO date for date. */
	min?: string;
	max?: string;
	minLen?: number;
	maxLen?: number;
	required?: boolean;
	/** Custom condition, written for the first data row (row 2): =AND(B2>0,B2<C2). */
	formula?: string;
	/** Own message shown instead of the generated one. */
	message?: string;
}

const PREFIX = "val:";

export function encodeValidation(spec: ValidationSpec): string {
	const clean: Record<string, unknown> = { type: spec.type };
	for (const k of ["min", "max", "minLen", "maxLen", "required", "formula", "message"] as const) {
		const v = spec[k];
		if (v !== undefined && v !== "" && v !== false && v !== null) clean[k] = v;
	}
	return `${PREFIX}${encodeURIComponent(JSON.stringify(clean))}:-:-`;
}

export function decodeValidation(ruleTag: string | null): ValidationSpec | null {
	if (!ruleTag) return null;
	for (const part of ruleTag.split(";")) {
		const p = part.trim();
		if (!p.startsWith(PREFIX)) continue;
		const body = p.slice(PREFIX.length).split(":")[0];
		try {
			const raw = JSON.parse(decodeURIComponent(body)) as Partial<ValidationSpec>;
			const types: ValType[] = ["any", "int", "dec", "date", "list", "check", "text"];
			if (!raw || typeof raw !== "object" || !types.includes(raw.type as ValType)) return null;
			const spec: ValidationSpec = { type: raw.type as ValType };
			if (typeof raw.min === "string") spec.min = raw.min;
			if (typeof raw.max === "string") spec.max = raw.max;
			if (typeof raw.minLen === "number") spec.minLen = raw.minLen;
			if (typeof raw.maxLen === "number") spec.maxLen = raw.maxLen;
			if (raw.required === true) spec.required = true;
			if (typeof raw.formula === "string") spec.formula = raw.formula;
			if (typeof raw.message === "string") spec.message = raw.message;
			return spec;
		} catch {
			return null;
		}
	}
	return null;
}

/** A rule tag with the validation part replaced (or removed with null). */
export function withValidation(ruleTag: string | null, spec: ValidationSpec | null): string | null {
	const parts = (ruleTag ?? "")
		.split(";")
		.map((p) => p.trim())
		.filter((p) => p && !p.startsWith(PREFIX));
	if (spec) parts.push(encodeValidation(spec));
	return parts.length ? parts.join(";") : null;
}

export interface Violation {
	message: string;
}

/** What a cell's text is, for checking: markup and whole-value emphasis off. */
function plain(inner: string): string {
	return normalizeText(inner).replace(/[*_~`]/g, "").trim();
}

/**
 * Check one value against a rule. `list` is the column's drop-down values (for
 * type "list"); `evalCustom` evaluates the custom formula for this cell and is
 * supplied by validateCell, which knows the grid.
 */
export function validateValue(
	inner: string,
	spec: ValidationSpec,
	list: string[] = [],
	evalCustom?: (formula: string) => boolean | null
): Violation | null {
	const text = plain(inner);
	const own = (fallback: string): Violation => ({ message: spec.message || fallback });
	if (!text) return spec.required ? own(t("v.required")) : null;
	switch (spec.type) {
		case "int":
		case "dec": {
			const n = parseNumeric(inner);
			if (!n) return own(t("v.not_number"));
			if (spec.type === "int" && !Number.isInteger(Math.round(n.value * 1e9) / 1e9)) return own(t("v.not_integer"));
			const lo = spec.min != null && spec.min !== "" ? parseNumeric(spec.min)?.value : undefined;
			const hi = spec.max != null && spec.max !== "" ? parseNumeric(spec.max)?.value : undefined;
			if (lo != null && hi != null && (n.value < lo || n.value > hi)) return own(t("v.between", spec.min, spec.max));
			if (lo != null && n.value < lo) return own(t("v.min", spec.min));
			if (hi != null && n.value > hi) return own(t("v.max", spec.max));
			break;
		}
		case "date": {
			const d = parseDateCell(text);
			if (!d) return own(t("v.not_date"));
			const key = d.y * 10000 + d.m * 100 + d.d;
			const lo = spec.min ? parseDateCell(spec.min) : null;
			const hi = spec.max ? parseDateCell(spec.max) : null;
			if (lo && key < lo.y * 10000 + lo.m * 100 + lo.d) return own(t("v.date_min", spec.min));
			if (hi && key > hi.y * 10000 + hi.m * 100 + hi.d) return own(t("v.date_max", spec.max));
			break;
		}
		case "list": {
			if (list.length && !list.some((v) => v.toLowerCase() === text.toLowerCase())) return own(t("v.not_in_list", list.join(", ")));
			break;
		}
		case "check": {
			if (!CHECKBOX_RE.test(normalizeTextKeepBox(inner))) return own(t("v.not_checkbox"));
			break;
		}
		default:
			break;
	}
	const len = [...text].length;
	if (spec.minLen != null && len < spec.minLen) return own(t("v.min_len", spec.minLen));
	if (spec.maxLen != null && len > spec.maxLen) return own(t("v.max_len", spec.maxLen));
	if (spec.formula && evalCustom) {
		const ok = evalCustom(spec.formula);
		if (ok === false) return own(t("v.custom"));
	}
	return null;
}

/** normalizeText strips a leading checkbox; the checkbox check needs it kept. */
function normalizeTextKeepBox(inner: string): string {
	return inner.replace(/<[^>]*>/g, "").trim();
}

/** The rule on a column (header line `start`, column `col`). */
export function columnValidation(lines: string[], start: number, col: number): { spec: ValidationSpec | null; list: string[] } {
	const hr = parseRow(lines[start] ?? "");
	if (!hr || hr.isDelim || col >= hr.cellCount) return { spec: null, list: [] };
	const hp = parseCellContent(hr.pieces[col + 1]);
	return { spec: decodeValidation(hp.rule), list: listValues(hp.list) };
}

/**
 * Check a cell as it is in `lines`, or as it would be holding `candidate`.
 * The custom formula is evaluated with the candidate already in place, so
 * =B2<=C2 answers for the value being entered rather than the old one.
 */
export function validateCell(lines: string[], line: number, col: number, candidate?: string): Violation | null {
	const { start, delimIdx } = tableBounds(lines, line);
	if (delimIdx < 0 || line <= delimIdx) return null;
	const { spec, list } = columnValidation(lines, start, col);
	if (!spec) return null;
	const r = parseRow(lines[line]);
	if (!r || r.isDelim || col >= r.cellCount) return null;
	const inner = candidate ?? parseCellContent(r.pieces[col + 1]).inner;
	return validateValue(inner, spec, list, (formula) => {
		const g = tableGrid(lines, line);
		if (!g) return null;
		const gr = gridRowOf(g, line);
		const rows = g.rows.map((row) => row.slice());
		if (candidate != null) rows[gr][col] = candidate;
		const f = shiftFormulaRefs(formula, { axis: "row", kind: "offset", delta: gr - 1 });
		try {
			const v = evalFormula(f, rows, -1, -1, undefined, docFormulaContext(lines, line));
			return typeof v === "number" ? v !== 0 : v !== "" && v !== "0";
		} catch {
			return false;
		}
	});
}

/** Every violation in the table containing `line`, by source line and column. */
export function tableViolations(lines: string[], line: number): { line: number; col: number; message: string }[] {
	const { start, end, delimIdx } = tableBounds(lines, line);
	if (delimIdx < 0) return [];
	const hr = parseRow(lines[start]);
	if (!hr) return [];
	const out: { line: number; col: number; message: string }[] = [];
	const cols: number[] = [];
	for (let c = 0; c < hr.cellCount; c++) if (decodeValidation(parseCellContent(hr.pieces[c + 1]).rule)) cols.push(c);
	if (!cols.length) return out;
	for (let li = delimIdx + 1; li <= end; li++) {
		for (const c of cols) {
			const v = validateCell(lines, li, c);
			if (v) out.push({ line: li, col: c, message: v.message });
		}
	}
	return out;
}

/** Store (or remove) the rule on the target's column header. */
export function planSetValidation(lines: string[], target: CellTargetLoc, spec: ValidationSpec | null): EditPlan | null {
	const ln = locateLine(lines, target);
	if (ln == null) return null;
	const anchor = parseRow(lines[ln]);
	if (!anchor) return null;
	const col = Math.min(target.col, anchor.cellCount - 1);
	const { start, delimIdx } = tableBounds(lines, ln);
	if (delimIdx <= start) return null;
	const hr = parseRow(lines[start]);
	if (!hr || hr.isDelim || col >= hr.cellCount) return null;
	const hp = parseCellContent(hr.pieces[col + 1]);
	const tag = withValidation(hp.rule, spec);
	if ((hp.rule ?? null) === tag) return { edits: [], cursorLine: ln, cursorCh: 0 };
	const rebuilt = buildCellContent(hp.inner, hp.bg, hp.fg, hp.calc, hp.formula, hp.borders, hp.fmt, hp.hl, { ...hp, rule: tag });
	hr.pieces[col + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
	return { edits: [{ line: start, text: hr.prefix + hr.pieces.join("|") }], cursorLine: ln, cursorCh: 0 };
}

/** The rule on the target's column, for the dialog. */
export function validationAt(lines: string[], target: CellTargetLoc): ValidationSpec | null {
	const ln = locateLine(lines, target);
	if (ln == null) return null;
	const { start } = tableBounds(lines, ln);
	return columnValidation(lines, start, target.col).spec;
}
