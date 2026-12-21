/**
 * XLSX import and export without a spreadsheet library: an .xlsx file is a zip
 * of a few XML parts, and the subset tables need (one sheet, values, formulas,
 * fills, font color, bold/italic/underline/strike, number formats) is small.
 *
 * Nothing is dropped silently. Whatever cannot be carried across is reported
 * back to the caller as a list of notes, which the plugin shows to the user:
 * merged cells, comments, charts and images on import; references into other
 * tables or notes, borders and conditional rules on export, among others.
 */
import { unzipSync, zipSync, strToU8, strFromU8 } from "fflate";
import {
	parseCellContent,
	parseNumeric,
	parseDateCell,
	fmtFromTag,
	colLetterOf,
	cssProp,
	splitEmphasis,
	normalizeText,
} from "../cells";

/* ---------------- shared ---------------- */

const xmlEsc = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");

function xmlUnesc(s: string): string {
	return s
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'")
		.replace(/&#x([0-9a-fA-F]+);/g, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
		.replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(parseInt(d, 10)))
		.replace(/&amp;/g, "&");
}

/** Column letters to 0-based index: A -> 0, AA -> 26. */
export function colIndex(letters: string): number {
	let n = 0;
	for (const ch of letters.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
	return n - 1;
}

/** Excel day serial for an ISO date (1900 date system). */
export function dateToSerial(y: number, m: number, d: number): number {
	return Math.round(Date.UTC(y, m - 1, d) / 86400000) + 25569;
}

export function serialToIso(serial: number): string {
	const t = new Date(Math.round((serial - 25569) * 86400000));
	const p = (n: number) => String(n).padStart(2, "0");
	const date = `${t.getUTCFullYear()}-${p(t.getUTCMonth() + 1)}-${p(t.getUTCDate())}`;
	const secs = Math.round((serial % 1) * 86400);
	if (!secs) return date;
	return `${date} ${p(Math.floor(secs / 3600))}:${p(Math.floor((secs % 3600) / 60))}`;
}

/* ---------------- export ---------------- */

export interface ExportCell {
	/** The raw Markdown cell piece (with any ptb wrapper). */
	raw: string;
}

export interface ExportResult {
	bytes: Uint8Array;
	notes: string[];
}

interface StyleKey {
	fill: string | null;
	color: string | null;
	bold: boolean;
	italic: boolean;
	underline: boolean;
	strike: boolean;
	numFmt: string | null;
	align: string | null;
}

const toArgb = (c: string | null): string | null => {
	if (!c) return null;
	const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c.trim());
	if (!m) return null;
	const h = m[1].length === 3 ? m[1].split("").map((x) => x + x).join("") : m[1];
	return "FF" + h.toUpperCase();
};

/** A Markdown table grid (raw cell pieces, header row first) to .xlsx bytes. */
export function gridToXlsx(rows: string[][], sheetName = "Sheet1", notesOut: (key: string, ...p: unknown[]) => string = (k) => k): ExportResult {
	const notes = new Set<string>();
	const shared: string[] = [];
	const sharedIdx = new Map<string, number>();
	const ss = (s: string) => {
		let i = sharedIdx.get(s);
		if (i == null) {
			i = shared.length;
			shared.push(s);
			sharedIdx.set(s, i);
		}
		return i;
	};
	const styles: StyleKey[] = [{ fill: null, color: null, bold: false, italic: false, underline: false, strike: false, numFmt: null, align: null }];
	const styleIdx = new Map<string, number>([[JSON.stringify(styles[0]), 0]]);
	const styleOf = (k: StyleKey) => {
		const key = JSON.stringify(k);
		let i = styleIdx.get(key);
		if (i == null) {
			i = styles.length;
			styles.push(k);
			styleIdx.set(key, i);
		}
		return i;
	};
	const sheetRows: string[] = [];
	const widths: number[] = [];
	rows.forEach((row, r) => {
		const cells: string[] = [];
		row.forEach((raw, c) => {
			const p = parseCellContent(raw);
			const em = splitEmphasis(p.inner);
			const textRaw = em.core;
			const text = normalizeText(textRaw.replace(/<br\s*\/?>/gi, "\n")).replace(/\\\|/g, "|");
			const fmtSpec = p.fmt ? fmtFromTag(p.fmt.replace(/^row:/, "")) : null;
			const bold = em.lead.includes("**") || em.lead.includes("__") || cssProp(p.css, "font-weight") === "bold" || r === 0;
			const italic = /(^|[^*])\*(?!\*)|_/.test(em.lead) || cssProp(p.css, "font-style") === "italic";
			const strike = em.lead.includes("~~") || (cssProp(p.css, "text-decoration") ?? "").includes("line-through");
			const underline = (cssProp(p.css, "text-decoration") ?? "").includes("underline") || /^<u>/.test(textRaw);
			let numFmt: string | null = null;
			const ref = `${colLetterOf(c)}${r + 1}`;
			if (p.borders) notes.add(notesOut("x.note_borders"));
			if (p.rule && r === 0) notes.add(notesOut("x.note_rules"));
			if (p.list && r === 0) notes.add(notesOut("x.note_lists"));
			widths[c] = Math.max(widths[c] ?? 6, Math.min(60, [...text].length + 2));
			let body = "";
			let type = "";
			const n = parseNumeric(textRaw);
			const date = !n ? parseDateCell(text) : null;
			if (fmtSpec?.kind === "currency") numFmt = `"${fmtSpec.symbol}"#,##0${fmtSpec.decimals ? "." + "0".repeat(fmtSpec.decimals) : ""}`;
			else if (fmtSpec?.kind === "percent") numFmt = `0${fmtSpec.decimals ? "." + "0".repeat(fmtSpec.decimals) : ""}%`;
			else if (fmtSpec?.kind === "scientific") numFmt = `0.${"0".repeat(Math.max(1, fmtSpec.decimals))}E+00`;
			else if (fmtSpec?.kind === "number") numFmt = `${fmtSpec.thousands ? "#,##0" : "0"}${fmtSpec.decimals ? "." + "0".repeat(fmtSpec.decimals) : ""}`;
			if (n?.unit) numFmt = `${numFmt ?? (n.decimals ? "0." + "0".repeat(Math.min(n.decimals, 10)) : "0")}" ${n.unit.replace(/"/g, "")}"`;
			if (p.formula) {
				const f = p.formula.replace(/^=/, "");
				if (/!/.test(f)) {
					notes.add(notesOut("x.note_xref"));
				} else {
					body += `<f>${xmlEsc(f.replace(/'([^']*)'/g, '"$1"'))}</f>`;
				}
			}
			if (n && r > 0) {
				body += `<v>${n.value}</v>`;
			} else if (date && r > 0) {
				body += `<v>${dateToSerial(date.y, date.m, date.d)}</v>`;
				numFmt = numFmt ?? "yyyy-mm-dd";
			} else if (text !== "") {
				if (p.formula && !/!/.test(p.formula)) {
					type = ` t="str"`;
					body += `<v>${xmlEsc(text)}</v>`;
				} else {
					type = ` t="s"`;
					body = `<v>${ss(text)}</v>`;
				}
			} else if (!p.formula) {
				return;
			}
			if (p.calc) notes.add(notesOut("x.note_calc"));
			const align = cssProp(p.css, "text-align");
			const s = styleOf({ fill: toArgb(p.bg), color: toArgb(p.fg), bold, italic, underline, strike, numFmt, align });
			cells.push(`<c r="${ref}"${s ? ` s="${s}"` : ""}${type}>${body}</c>`);
		});
		sheetRows.push(`<row r="${r + 1}">${cells.join("")}</row>`);
	});
	const cols = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
	const lastRef = `${colLetterOf(Math.max(0, ...rows.map((r) => r.length)) - 1)}${rows.length}`;
	const sheet =
		`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n` +
		`<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
		`<dimension ref="A1:${lastRef}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
		(cols ? `<cols>${cols}</cols>` : "") +
		`<sheetData>${sheetRows.join("")}</sheetData>` +
		(rows.length > 1 ? `<autoFilter ref="A1:${lastRef}"/>` : "") +
		`</worksheet>`;
	// styles: number formats, fonts, fills, cellXfs, in matching order
	const numFmts: string[] = [];
	const numFmtId = new Map<string, number>();
	const fonts: string[] = [];
	const fontIdx = new Map<string, number>();
	const fills: string[] = [`<fill><patternFill patternType="none"/></fill>`, `<fill><patternFill patternType="gray125"/></fill>`];
	const fillIdx = new Map<string, number>();
	const xfs = styles.map((k) => {
		let nf = 0;
		if (k.numFmt) {
			if (!numFmtId.has(k.numFmt)) {
				numFmtId.set(k.numFmt, 164 + numFmts.length);
				numFmts.push(`<numFmt numFmtId="${164 + numFmts.length}" formatCode="${xmlEsc(k.numFmt)}"/>`);
			}
			nf = numFmtId.get(k.numFmt)!;
		}
		const fkey = `${k.bold}|${k.italic}|${k.underline}|${k.strike}|${k.color}`;
		if (!fontIdx.has(fkey)) {
			fontIdx.set(fkey, fonts.length);
			fonts.push(
				`<font>${k.bold ? "<b/>" : ""}${k.italic ? "<i/>" : ""}${k.strike ? "<strike/>" : ""}${k.underline ? "<u/>" : ""}<sz val="11"/>${k.color ? `<color rgb="${k.color}"/>` : ""}<name val="Calibri"/></font>`
			);
		}
		let fi = 0;
		if (k.fill) {
			if (!fillIdx.has(k.fill)) {
				fillIdx.set(k.fill, fills.length);
				fills.push(`<fill><patternFill patternType="solid"><fgColor rgb="${k.fill}"/><bgColor indexed="64"/></patternFill></fill>`);
			}
			fi = fillIdx.get(k.fill)!;
		}
		const align = k.align ? `<alignment horizontal="${k.align}"/>` : "";
		return `<xf numFmtId="${nf}" fontId="${fontIdx.get(fkey)}" fillId="${fi}" borderId="0" xfId="0"${nf ? ` applyNumberFormat="1"` : ""}${fi ? ` applyFill="1"` : ""} applyFont="1"${align ? ` applyAlignment="1">${align}</xf>` : "/>"}`;
	});
	const stylesXml =
		`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
		(numFmts.length ? `<numFmts count="${numFmts.length}">${numFmts.join("")}</numFmts>` : "") +
		`<fonts count="${fonts.length}">${fonts.join("")}</fonts><fills count="${fills.length}">${fills.join("")}</fills>` +
		`<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>` +
		`<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
		`<cellXfs count="${xfs.length}">${xfs.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
	const sharedXml =
		`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${shared.length}" uniqueCount="${shared.length}">` +
		shared.map((s) => `<si><t xml:space="preserve">${xmlEsc(s)}</t></si>`).join("") +
		`</sst>`;
	const safeName = (sheetName.replace(/[\\/?*[\]:]/g, " ").trim() || "Sheet1").slice(0, 31);
	const files: Record<string, Uint8Array> = {
		"[Content_Types].xml": strToU8(
			`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
				`<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>` +
				`<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
				`<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
				`<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>` +
				`<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>`
		),
		"_rels/.rels": strToU8(
			`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`
		),
		"xl/workbook.xml": strToU8(
			`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xmlEsc(safeName)}" sheetId="1" r:id="rId1"/></sheets>` +
				(rows.length > 1 ? `<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'${xmlEsc(safeName.replace(/'/g, "''"))}'!$A$1:$${lastRef.replace(/(\d+)$/, "$$$1")}</definedName></definedNames>` : "") +
				`<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`
		),
		"xl/_rels/workbook.xml.rels": strToU8(
			`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
				`<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>` +
				`<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
				`<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/></Relationships>`
		),
		"xl/worksheets/sheet1.xml": strToU8(sheet),
		"xl/styles.xml": strToU8(stylesXml),
		"xl/sharedStrings.xml": strToU8(sharedXml),
	};
	return { bytes: zipSync(files, { level: 6 }), notes: [...notes] };
}

/* ---------------- import ---------------- */

export interface ImportedSheet {
	name: string;
	/** Cell text as it should land in Markdown: values, or "=…" for formulas. */
	rows: string[][];
	/** Per-cell fill / font color (#RRGGBB) and bold, where the file had them. */
	styles: ({ bg?: string; fg?: string; bold?: boolean } | undefined)[][];
	notes: string[];
}

function attr(tag: string, name: string): string | null {
	const m = new RegExp(`\\s${name}="([^"]*)"`).exec(tag);
	return m ? xmlUnesc(m[1]) : null;
}

/** Text of <t> runs inside a shared or inline string. */
function textRuns(xml: string): string {
	let out = "";
	const re = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>|<t(?:\s[^>]*)?\/>/g;
	let m: RegExpExecArray | null;
	while ((m = re.exec(xml))) out += xmlUnesc(m[1] ?? "");
	return out;
}

const BUILTIN_DATE_FMTS = new Set([14, 15, 16, 17, 18, 19, 20, 21, 22, 45, 46, 47, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 50, 51, 52, 53, 54, 55, 56, 57, 58]);

export function xlsxSheetNames(bytes: Uint8Array): string[] {
	const files = unzipSync(bytes, { filter: (f) => f.name === "xl/workbook.xml" });
	const wb = files["xl/workbook.xml"] ? strFromU8(files["xl/workbook.xml"]) : "";
	return [...wb.matchAll(/<sheet\s[^>]*>/g)].map((m) => attr(m[0], "name") ?? "Sheet");
}

/** Read one sheet (0-based index) of an .xlsx file. */
export function xlsxToGrid(bytes: Uint8Array, sheetIndex = 0, notesOut: (key: string, ...p: unknown[]) => string = (k) => k): ImportedSheet {
	const files = unzipSync(bytes);
	const read = (p: string) => (files[p] ? strFromU8(files[p]) : "");
	const notes = new Set<string>();
	const wb = read("xl/workbook.xml");
	const sheets = [...wb.matchAll(/<sheet\s[^>]*>/g)].map((m) => ({ name: attr(m[0], "name") ?? "Sheet", rid: attr(m[0], "r:id") }));
	if (sheets.length > 1) notes.add(notesOut("x.note_sheets", sheets.length));
	const sheet = sheets[sheetIndex] ?? sheets[0];
	const rels = read("xl/_rels/workbook.xml.rels");
	let target = "worksheets/sheet1.xml";
	if (sheet?.rid) {
		const rel = [...rels.matchAll(/<Relationship\s[^>]*>/g)].map((m) => m[0]).find((t) => attr(t, "Id") === sheet.rid);
		const tg = rel ? attr(rel, "Target") : null;
		if (tg) target = tg.replace(/^\/?xl\//, "");
	}
	const xml = read("xl/" + target);
	const shared = [...read("xl/sharedStrings.xml").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => textRuns(m[1]));
	// styles: which xf indices are dates, and their fills / fonts
	const stylesXml = read("xl/styles.xml");
	const customFmts = new Map<number, string>();
	for (const m of stylesXml.matchAll(/<numFmt\s[^>]*>/g)) customFmts.set(+(attr(m[0], "numFmtId") ?? 0), attr(m[0], "formatCode") ?? "");
	const fontsXml = /<fonts[^>]*>([\s\S]*?)<\/fonts>/.exec(stylesXml)?.[1] ?? "";
	const fonts = [...fontsXml.matchAll(/<font>([\s\S]*?)<\/font>|<font\/>/g)].map((m) => {
		const f = m[1] ?? "";
		const rgb = /<color\s[^>]*rgb="([0-9A-Fa-f]{8})"/.exec(f)?.[1];
		return { bold: /<b\/>|<b\s/.test(f), color: rgb && rgb.slice(2).toUpperCase() !== "000000" ? "#" + rgb.slice(2).toUpperCase() : undefined };
	});
	const fillsXml = /<fills[^>]*>([\s\S]*?)<\/fills>/.exec(stylesXml)?.[1] ?? "";
	const fills = [...fillsXml.matchAll(/<fill>([\s\S]*?)<\/fill>/g)].map((m) => {
		if (!/patternType="solid"/.test(m[1])) return undefined;
		const rgb = /<fgColor\s[^>]*rgb="([0-9A-Fa-f]{8})"/.exec(m[1])?.[1];
		if (!rgb && /<fgColor\s[^>]*theme=/.test(m[1])) notes.add(notesOut("x.note_theme_colors"));
		return rgb ? "#" + rgb.slice(2).toUpperCase() : undefined;
	});
	const xfsXml = /<cellXfs[^>]*>([\s\S]*?)<\/cellXfs>/.exec(stylesXml)?.[1] ?? "";
	const xfs = [...xfsXml.matchAll(/<xf\s[^>]*?(?:\/>|>[\s\S]*?<\/xf>)/g)].map((m) => {
		const id = +(attr(m[0], "numFmtId") ?? 0);
		const code = customFmts.get(id) ?? "";
		const isDate = BUILTIN_DATE_FMTS.has(id) || (/[ymd]/i.test(code.replace(/"[^"]*"|\[[^\]]*\]/g, "")) && !/0/.test(code.replace(/"[^"]*"/g, "")));
		const isPct = id === 9 || id === 10 || /%/.test(code);
		const font = fonts[+(attr(m[0], "fontId") ?? 0)];
		const fill = fills[+(attr(m[0], "fillId") ?? 0)];
		return { isDate, isPct, bold: !!font?.bold, fg: font?.color, bg: fill };
	});
	const rows: string[][] = [];
	const styles: ({ bg?: string; fg?: string; bold?: boolean } | undefined)[][] = [];
	if (/<mergeCell\s/.test(xml)) notes.add(notesOut("x.note_merged"));
	if (/<conditionalFormatting/.test(xml)) notes.add(notesOut("x.note_cond"));
	if (/<dataValidation\s/.test(xml)) notes.add(notesOut("x.note_validation"));
	if (Object.keys(files).some((f) => /^xl\/(charts|drawings|media)\//.test(f))) notes.add(notesOut("x.note_drawings"));
	if (Object.keys(files).some((f) => /^xl\/comments/.test(f) || /^xl\/threadedComments/.test(f))) notes.add(notesOut("x.note_comments"));
	for (const rm of xml.matchAll(/<row\s[^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g)) {
		const r = +(attr(rm[0].slice(0, rm[0].indexOf(">") + 1), "r") ?? rows.length + 1) - 1;
		if (r > 100000) break;
		for (const cm of (rm[1] ?? "").matchAll(/<c\s[^>]*?(?:\/>|>([\s\S]*?)<\/c>)/g)) {
			const open = cm[0].slice(0, cm[0].indexOf(">") + 1);
			const ref = attr(open, "r") ?? "";
			const mm = /^([A-Z]+)(\d+)$/.exec(ref);
			const c = mm ? colIndex(mm[1]) : 0;
			const row = mm ? +mm[2] - 1 : r;
			if (c > 16383) continue;
			const t = attr(open, "t");
			const s = +(attr(open, "s") ?? 0);
			const inner = cm[1] ?? "";
			const f = /<f(?:\s[^>]*)?>([\s\S]*?)<\/f>/.exec(inner)?.[1];
			const fShared = /<f\s[^>]*t="shared"[^>]*\/>/.test(inner);
			const v = /<v>([\s\S]*?)<\/v>/.exec(inner)?.[1];
			let text = "";
			if (t === "s") text = shared[+(v ?? -1)] ?? "";
			else if (t === "inlineStr") text = textRuns(inner);
			else if (t === "b") text = v === "1" ? "TRUE" : "FALSE";
			else if (t === "e") text = xmlUnesc(v ?? "#N/A");
			else if (t === "str") text = xmlUnesc(v ?? "");
			else if (v != null) {
				const num = Number(v);
				const xf = xfs[s];
				if (xf?.isDate && isFinite(num)) text = serialToIso(num);
				else if (xf?.isPct && isFinite(num)) text = `${Number((num * 100).toPrecision(12))}%`;
				else text = isFinite(num) ? String(Number(num.toPrecision(15))) : xmlUnesc(v);
			}
			if (f != null && f !== "") {
				text = "=" + xmlUnesc(f).replace(/"([^"]*)"/g, "'$1'");
			} else if (fShared) {
				notes.add(notesOut("x.note_shared_formula"));
			}
			while (rows.length <= row) {
				rows.push([]);
				styles.push([]);
			}
			rows[row][c] = text.replace(/\r?\n/g, "<br>").replace(/\|/g, "\\|");
			const xf = xfs[s];
			if (xf && (xf.bg || xf.fg || xf.bold)) styles[row][c] = { bg: xf.bg, fg: xf.fg, bold: xf.bold || undefined };
		}
	}
	const width = Math.max(1, ...rows.map((r) => r.length));
	for (let i = 0; i < rows.length; i++) {
		rows[i] = Array.from({ length: width }, (_, c) => rows[i][c] ?? "");
		styles[i] = Array.from({ length: width }, (_, c) => styles[i]?.[c]);
	}
	// trailing empty rows add nothing
	while (rows.length && rows[rows.length - 1].every((x) => x === "")) {
		rows.pop();
		styles.pop();
	}
	return { name: sheet?.name ?? "Sheet1", rows, styles, notes: [...notes] };
}

/* ---------------- CSV / TSV ---------------- */

/** Decode bytes from a CSV file: UTF-8 (with or without BOM), else Shift_JIS,
 *  the encoding Japanese Excel writes by default; UTF-16 when it has a BOM. */
export function decodeText(bytes: Uint8Array): { text: string; encoding: string } {
	if (bytes[0] === 0xff && bytes[1] === 0xfe) return { text: new TextDecoder("utf-16le").decode(bytes.subarray(2)), encoding: "UTF-16LE" };
	if (bytes[0] === 0xfe && bytes[1] === 0xff) return { text: new TextDecoder("utf-16be").decode(bytes.subarray(2)), encoding: "UTF-16BE" };
	const body = bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf ? bytes.subarray(3) : bytes;
	try {
		return { text: new TextDecoder("utf-8", { fatal: true }).decode(body), encoding: "UTF-8" };
	} catch {
		try {
			return { text: new TextDecoder("shift_jis").decode(bytes), encoding: "Shift_JIS" };
		} catch {
			return { text: new TextDecoder("utf-8").decode(body), encoding: "UTF-8" };
		}
	}
}

/** Rows to CSV (or TSV) text; CSV gets a UTF-8 BOM so Excel opens Japanese correctly. */
export function rowsToDelimited(rows: string[][], sep: "," | "\t", bom = true): string {
	const q = (v: string) => (sep === "," ? (/[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v) : v.replace(/[\t\r\n]+/g, " "));
	const body = rows.map((r) => r.map(q).join(sep)).join("\r\n");
	return (bom && sep === "," ? "\uFEFF" : "") + body + "\r\n";
}

/** Display text of a raw Markdown cell, for files leaving the vault. */
export function exportText(raw: string): string {
	const p = parseCellContent(raw);
	return normalizeText(splitEmphasis(p.inner).core.replace(/<br\s*\/?>/gi, "\n"))
		.replace(/\\\|/g, "|")
		.trim();
}

/** A CSV/TSV parser with quoted fields, doubled quotes and embedded newlines. */
export function parseDelimited(text: string, sep: string): string[][] {
	const out: string[][] = [];
	let row: string[] = [];
	let field = "";
	let quoted = false;
	let i = 0;
	const src = text.replace(/^\uFEFF/, "");
	while (i < src.length) {
		const ch = src[i];
		if (quoted) {
			if (ch === '"') {
				if (src[i + 1] === '"') {
					field += '"';
					i += 2;
					continue;
				}
				quoted = false;
				i++;
				continue;
			}
			field += ch;
			i++;
			continue;
		}
		if (ch === '"' && field === "") {
			quoted = true;
			i++;
		} else if (ch === sep) {
			row.push(field);
			field = "";
			i++;
		} else if (ch === "\r" || ch === "\n") {
			row.push(field);
			out.push(row);
			row = [];
			field = "";
			i += ch === "\r" && src[i + 1] === "\n" ? 2 : 1;
		} else {
			field += ch;
			i++;
		}
	}
	if (field !== "" || row.length) {
		row.push(field);
		out.push(row);
	}
	return out.filter((r) => r.some((c) => c.trim() !== ""));
}

/** Excel serial helpers exported for tests. */
export const _test = { xmlEsc, xmlUnesc, textRuns };
