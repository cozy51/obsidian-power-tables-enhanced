/**
 * The Enhanced additions that live outside the upstream plugin class: the
 * chart code block, file import and export, the table name, input rule and
 * cell style dialogs, cross-note table lookups and the conflict notice.
 *
 * They reach the plugin only through the small EnhancedHost interface, so the
 * upstream file keeps its shape and a future upstream release can be merged in
 * with few conflicts.
 */
import {
	App,
	Editor,
	Menu,
	MarkdownPostProcessorContext,
	MarkdownRenderChild,
	MarkdownView,
	Modal,
	Notice,
	Plugin,
	Setting,
	TFile,
	debounce,
	normalizePath,
	setIcon,
} from "obsidian";
import { t } from "../i18n";
import {
	EditPlan,
	Scope,
	CellTargetLoc,
	buildCellContent,
	isValidTableId,
	listTables,
	parseRow,
	planCellCss,
	planClearFormats,
	planSetTableId,
	setNoteTableResolver,
	setUnitRegistry,
	tableBounds,
	tableGrid,
	tableIdAt,
	cssProp,
	parseCellContent,
	DEFAULT_UNITS,
	parseUnitSetting,
	planSetTableView,
	tableViewAt,
	colLetterOf,
} from "../cells";
import { ValidationSpec, ValType, planSetValidation, tableViolations, validateCell, validationAt } from "./validation";
import { CHART_TYPES, ChartSpec, DEFAULT_SPEC, formatChartSpec, formatRefLines, parseRefLines, parseChartSpec, parseTableRef } from "../chart/spec";
import { buildModel } from "../chart/model";
import { chartTree, toSvgString } from "../chart/svg";
import { standaloneSvg, toSvgElement } from "../chart/render";
import { decodeText, exportText, parseDelimited, gridToXlsx, rowsToDelimited, xlsxSheetNames, xlsxToGrid } from "../io/xlsx";

type Target = {
	path: string;
	line: number;
	col: number;
	expect: string | null;
	editor: Editor | null;
	fromCursor: boolean;
};

export interface EnhancedSettings {
	/** Unit suffixes recognised after numbers, comma separated. */
	units: string;
	/** Warn when an edit breaks a column's input rule. */
	validationWarn: boolean;
}

export const DEFAULT_ENHANCED: EnhancedSettings = {
	units: DEFAULT_UNITS.join(", "),
	validationWarn: true,
};

export interface EnhancedHost {
	app: App;
	plugin: Plugin;
	uiScope: Scope;
	settings: EnhancedSettings;
	/** The next recalculation also updates TODAY()/NOW() cells. */
	clockRefreshOnce: boolean;
	resolveTarget(silent?: boolean): Target | null;
	runPlan<P extends EditPlan>(t: { path: string; editor: Editor | null; fromCursor: boolean }, make: (lines: string[]) => P | null): Promise<P | null>;
	scheduleRecalc(path: string, delay?: number): void;
}

/** The upstream plugin's id. Running both at once means two plugins rewrite the
 *  same tables, so the user is told. */
const UPSTREAM_ID = "powertables";
const CHART_LANG = "pte-chart";


/* ---------------------------------------------------------------- */

export class EnhancedFeatures {
	/** Lines of other notes, for [Note]ID!A1 references, keyed by path. */
	private noteCache = new Map<string, { mtime: number; lines: string[] }>();
	private pendingReads = new Set<string>();
	/** Which open notes asked for which other notes, to recalc them when those change. */
	private dependents = new Map<string, Set<string>>();
	private activeSource = "";
	private lastViolation = "";

	constructor(private host: EnhancedHost) {}

	get app(): App {
		return this.host.app;
	}

	install(): void {
		const plugin = this.host.plugin;
		this.applyUnits();
		this.installResolver();
		this.registerCommands();
		plugin.registerMarkdownCodeBlockProcessor(CHART_LANG, (src, el, ctx) => this.renderChartBlock(src, el, ctx));
		plugin.app.workspace.onLayoutReady(() => this.checkConflict());
		const warn = debounce((editor: Editor, path: string) => this.checkValidationAtCursor(editor, path), 900, true);
		plugin.registerEvent(
			plugin.app.workspace.on("editor-change", (editor, info) => {
				if (this.host.settings.validationWarn && info.file) warn(editor, info.file.path);
			})
		);
		plugin.registerEvent(
			plugin.app.vault.on("modify", (f) => {
				if (!(f instanceof TFile) || f.extension !== "md") return;
				if (this.noteCache.has(f.path)) {
					this.noteCache.delete(f.path);
					for (const dep of this.dependents.get(f.path) ?? []) this.host.scheduleRecalc(dep, 800);
				}
			})
		);
		plugin.registerEvent(
			plugin.app.vault.on("rename", (f, old) => {
				this.noteCache.delete(old);
				this.dependents.delete(old);
			})
		);
		plugin.register(() => setNoteTableResolver(null));
	}

	applyUnits(): void {
		const list = parseUnitSetting(this.host.settings.units);
		setUnitRegistry(list.length ? list : DEFAULT_UNITS);
	}

	/* ---------------- conflict notice ---------------- */

	private checkConflict(): void {
		const plugins = (this.app as unknown as { plugins?: { enabledPlugins?: Set<string> } }).plugins;
		if (plugins?.enabledPlugins?.has(UPSTREAM_ID)) new Notice(t("e.conflict_notice"), 20000);
	}

	/* ---------------- cross-note references ---------------- */

	/** Formulas evaluate synchronously, so another note's text has to be in
	 *  memory already. A miss starts a read and answers #REF! for now; once the
	 *  read lands, the note that asked is recalculated. */
	private installResolver(): void {
		setNoteTableResolver((note, id) => {
			const file = this.findNote(note);
			if (!file) return null;
			const requester = this.activeSource || this.app.workspace.getActiveFile()?.path || "";
			if (requester && requester !== file.path) {
				let set = this.dependents.get(file.path);
				if (!set) this.dependents.set(file.path, (set = new Set()));
				set.add(requester);
			}
			const cached = this.noteCache.get(file.path);
			if (!cached || cached.mtime !== file.stat.mtime) {
				if (!this.pendingReads.has(file.path)) {
					this.pendingReads.add(file.path);
					void this.app.vault.cachedRead(file).then((text) => {
						this.pendingReads.delete(file.path);
						this.noteCache.set(file.path, { mtime: file.stat.mtime, lines: text.split("\n") });
						if (requester) this.host.scheduleRecalc(requester, 50);
					});
				}
				if (!cached) return null;
			}
			const lines = cached.lines;
			const tbl = listTables(lines).find((x) => x.id === id);
			if (!tbl) return null;
			return tableGrid(lines, tbl.start)?.rows ?? null;
		});
	}

	private findNote(name: string): TFile | null {
		const src = this.activeSource || this.app.workspace.getActiveFile()?.path || "";
		const f = this.app.metadataCache.getFirstLinkpathDest(name, src);
		return f instanceof TFile ? f : null;
	}

	/* ---------------- commands ---------------- */

	private registerCommands(): void {
		const p = this.host.plugin;
		p.addCommand({ id: "pte-table-id", icon: "tag", name: t("e.cmd_table_id"), callback: () => this.openTableIdModal() });
		p.addCommand({ id: "pte-validation", icon: "shield-check", name: t("e.cmd_validation"), callback: () => this.openValidationModal() });
		p.addCommand({ id: "pte-check-validation", icon: "list-checks", name: t("e.cmd_check_validation"), callback: () => this.reportViolations() });
		p.addCommand({ id: "pte-cell-style", icon: "type", name: t("e.cmd_cell_style"), callback: () => this.openCellStyleModal() });
		p.addCommand({ id: "pte-clear-formats", icon: "eraser", name: t("e.cmd_clear_formats"), callback: () => void this.clearFormats() });
		p.addCommand({ id: "pte-insert-chart", icon: "bar-chart-3", name: t("e.cmd_insert_chart"), callback: () => this.openChartModal(null) });
		p.addCommand({ id: "pte-freeze", icon: "pin", name: t("e.cmd_freeze"), callback: () => this.openFreezeMenu() });
		p.addCommand({ id: "pte-hide-column", icon: "eye-off", name: t("e.cmd_hide_column"), callback: () => void this.hideColumn() });
		p.addCommand({ id: "pte-show-columns", icon: "eye", name: t("e.cmd_show_columns"), callback: () => void this.showAllColumns() });
		p.addCommand({ id: "pte-recalc", icon: "refresh-cw", name: t("e.cmd_recalc"), callback: () => this.recalcActive() });
		p.addCommand({ id: "pte-export-xlsx", icon: "file-spreadsheet", name: t("e.cmd_export_xlsx"), callback: () => void this.exportTable("xlsx") });
		p.addCommand({ id: "pte-export-csv", icon: "file-down", name: t("e.cmd_export_csv"), callback: () => void this.exportTable("csv") });
		p.addCommand({ id: "pte-export-tsv", icon: "file-down", name: t("e.cmd_export_tsv"), callback: () => void this.exportTable("tsv") });
		p.addCommand({ id: "pte-import-file", icon: "file-up", name: t("e.cmd_import_file"), callback: () => this.importFile() });
	}

	private target(): Target | null {
		const tg = this.host.resolveTarget();
		if (!tg) new Notice(t("e.no_table"));
		return tg;
	}

	private linesOf(tg: Target): string[] | null {
		const ed = tg.editor ?? this.activeEditor();
		return ed ? ed.getValue().split("\n") : null;
	}

	private activeEditor(): Editor | null {
		return this.app.workspace.getActiveViewOfType(MarkdownView)?.editor ?? null;
	}

	recalcActive(): void {
		const f = this.app.workspace.getActiveFile();
		if (!f) return;
		this.noteCache.clear();
		this.host.clockRefreshOnce = true;
		this.host.scheduleRecalc(f.path, 0);
		new Notice(t("e.recalc_done"));
	}

	/* ---------------- right-click menu ---------------- */

	fillMenu(sub: Menu, run: (fn: () => unknown) => void): void {
		const item = (title: string, icon: string, fn: () => unknown) => sub.addItem((i) => i.setTitle(title).setIcon(icon).onClick(() => run(fn)));
		item(t("e.cmd_cell_style"), "type", () => this.openCellStyleModal());
		item(t("e.cmd_clear_formats"), "eraser", () => this.clearFormats());
		sub.addSeparator();
		item(t("e.cmd_validation"), "shield-check", () => this.openValidationModal());
		item(t("e.cmd_check_validation"), "list-checks", () => this.reportViolations());
		sub.addSeparator();
		item(t("e.cmd_table_id"), "tag", () => this.openTableIdModal());
		item(t("e.cmd_freeze"), "pin", () => this.openFreezeMenu());
		item(t("e.cmd_hide_column"), "eye-off", () => this.hideColumn());
		item(t("e.cmd_show_columns"), "eye", () => this.showAllColumns());
		sub.addSeparator();
		item(t("e.cmd_insert_chart"), "bar-chart-3", () => this.openChartModal(null));
		item(t("e.cmd_export_xlsx"), "file-spreadsheet", () => this.exportTable("xlsx"));
		item(t("e.cmd_export_csv"), "file-down", () => this.exportTable("csv"));
		item(t("e.cmd_recalc"), "refresh-cw", () => this.recalcActive());
	}

	/* ---------------- frozen / hidden columns ---------------- */

	openFreezeMenu(): void {
		const tg = this.target();
		if (!tg) return;
		const lines = this.linesOf(tg);
		if (!lines) return;
		const cur = tableViewAt(lines, tableBounds(lines, tg.line).start).freeze;
		const m = new Modal(this.app);
		m.titleEl.setText(t("e.freeze_title"));
		m.contentEl.createEl("p", { cls: "setting-item-description", text: t("e.freeze_help") });
		new Setting(m.contentEl).setName(t("e.freeze_count")).addDropdown((d) => {
			d.addOption("0", t("e.freeze_none"));
			for (let n = 1; n <= 5; n++) d.addOption(String(n), t("e.freeze_n", n, colLetterOf(n - 1)));
			d.setValue(String(cur)).onChange(async (v) => {
				m.close();
				await this.host.runPlan(tg, (ls) => planSetTableView(ls, tg, { freeze: +v }));
			});
		});
		m.open();
	}

	async hideColumn(): Promise<void> {
		const tg = this.target();
		if (!tg) return;
		const lines = this.linesOf(tg);
		if (!lines) return;
		const cur = tableViewAt(lines, tableBounds(lines, tg.line).start).hide;
		const plan = await this.host.runPlan(tg, (ls) => planSetTableView(ls, tg, { hide: [...cur, tg.col] }));
		if (plan) new Notice(t("e.column_hidden", colLetterOf(tg.col)));
		else new Notice(t("e.cannot_hide_all"));
	}

	async showAllColumns(): Promise<void> {
		const tg = this.target();
		if (!tg) return;
		await this.host.runPlan(tg, (ls) => planSetTableView(ls, tg, { hide: [] }));
	}

	/* ---------------- table name ---------------- */

	openTableIdModal(): void {
		const tg = this.target();
		if (!tg) return;
		const lines = this.linesOf(tg);
		if (!lines) return;
		const { start } = tableBounds(lines, tg.line);
		const current = tableIdAt(lines, start) ?? "";
		const others = listTables(lines)
			.filter((x) => x.start !== start && x.id)
			.map((x) => x.id as string);
		new TableIdModal(this.app, current, others, async (id) => {
			await this.host.runPlan(tg, (ls) => planSetTableId(ls, tg, id));
		}).open();
	}

	/* ---------------- input rules ---------------- */

	openValidationModal(): void {
		const tg = this.target();
		if (!tg) return;
		const lines = this.linesOf(tg);
		if (!lines) return;
		const spec = validationAt(lines, tg);
		new ValidationModal(this.app, spec, async (next) => {
			await this.host.runPlan(tg, (ls) => planSetValidation(ls, tg, next));
		}).open();
	}

	private checkValidationAtCursor(editor: Editor, path: string): void {
		const cur = editor.getCursor();
		const lines = editor.getValue().split("\n");
		const r = parseRow(lines[cur.line] ?? "");
		if (!r || r.isDelim) return;
		// which cell holds the cursor: count unescaped pipes before it
		const before = lines[cur.line].slice(0, cur.ch).replace(/\\\|/g, "");
		const col = Math.max(0, (before.match(/\|/g)?.length ?? 1) - 1);
		const v = validateCell(lines, cur.line, col);
		const key = v ? `${path}:${cur.line}:${col}:${v.message}` : "";
		if (v && key !== this.lastViolation) new Notice(t("e.validation_warn", v.message), 6000);
		this.lastViolation = key;
	}

	reportViolations(): void {
		const tg = this.target();
		if (!tg) return;
		const lines = this.linesOf(tg);
		if (!lines) return;
		const list = tableViolations(lines, tg.line);
		new ViolationsModal(this.app, list, (line) => {
			const ed = tg.editor ?? this.activeEditor();
			ed?.setCursor({ line, ch: 0 });
			ed?.scrollIntoView({ from: { line, ch: 0 }, to: { line, ch: 0 } }, true);
		}).open();
	}

	/* ---------------- cell style ---------------- */

	openCellStyleModal(): void {
		const tg = this.target();
		if (!tg) return;
		const lines = this.linesOf(tg);
		if (!lines) return;
		const r = parseRow(lines[tg.line] ?? "");
		const css = r && !r.isDelim ? (parseCellContent(r.pieces[tg.col + 1] ?? "").css ?? "") : "";
		new CellStyleModal(this.app, css, this.host.uiScope, async (props, scope) => {
			await this.host.runPlan(tg, (ls) => planCellCss(ls, tg, props, scope));
		}).open();
	}

	async clearFormats(): Promise<void> {
		const tg = this.target();
		if (!tg) return;
		const plan = await this.host.runPlan(tg, (ls) => planClearFormats(ls, tg, this.host.uiScope));
		if (plan) new Notice(t("e.formats_cleared"));
	}

	/* ---------------- charts ---------------- */

	/** Read the table a chart points at. An empty table name means the nearest
	 *  table above the chart block. */
	private async chartGrid(spec: ChartSpec, sourcePath: string, blockLine: number | null): Promise<{ rows: string[][]; deps: string[] } | { error: string }> {
		const ref = parseTableRef(spec.table);
		let file: TFile | null;
		if (ref.note) {
			const f = this.app.metadataCache.getFirstLinkpathDest(ref.note, sourcePath);
			file = f instanceof TFile ? f : null;
			if (!file) return { error: t("c.err_note", ref.note) };
		} else {
			const f = this.app.vault.getAbstractFileByPath(sourcePath);
			file = f instanceof TFile ? f : null;
			if (!file) return { error: t("c.err_note", sourcePath) };
		}
		const lines = (await this.app.vault.cachedRead(file)).split("\n");
		const tables = listTables(lines);
		let tbl = ref.id ? tables.find((x) => x.id === ref.id) : undefined;
		if (!ref.id) {
			const above = tables.filter((x) => blockLine == null || x.end < blockLine);
			tbl = above[above.length - 1] ?? tables[0];
		}
		if (!tbl) return { error: ref.id ? t("c.err_table", ref.id) : t("c.err_no_table") };
		const g = tableGrid(lines, tbl.start);
		if (!g || !g.rows.length) return { error: t("c.err_no_table") };
		return { rows: g.rows, deps: [file.path] };
	}

	private renderChartBlock(src: string, el: HTMLElement, ctx: MarkdownPostProcessorContext): void {
		const child = new ChartBlock(el, this, src, ctx);
		ctx.addChild(child);
	}

	async drawChart(container: HTMLElement, spec: ChartSpec, sourcePath: string, blockLine: number | null): Promise<{ deps: string[]; svg: string | null }> {
		container.empty();
		const got = await this.chartGrid(spec, sourcePath, blockLine);
		if ("error" in got) {
			container.createDiv({ cls: "pte-chart-error", text: got.error });
			return { deps: [], svg: null };
		}
		const model = buildModel(got.rows, spec, (k, ...p) => t(k, ...p));
		const tree = chartTree(model);
		const svgEl = toSvgElement(tree);
		svgEl.style.maxWidth = `${spec.width}px`;
		container.appendChild(svgEl);
		for (const w of model.warnings) container.createDiv({ cls: "pte-chart-warn", text: w });
		return { deps: got.deps, svg: toSvgString(tree) };
	}

	/** Open the chart dialog: `existing` edits a block in place, null inserts
	 *  a new block below the table at the cursor. */
	openChartModal(existing: { spec: ChartSpec; sourcePath: string; replace: (text: string) => Promise<void> } | null): void {
		let spec: ChartSpec;
		let sourcePath: string;
		let write: (text: string) => Promise<void>;
		if (existing) {
			spec = existing.spec;
			sourcePath = existing.sourcePath;
			write = existing.replace;
		} else {
			const view = this.app.workspace.getActiveViewOfType(MarkdownView);
			const editor = view?.editor;
			const file = view?.file;
			if (!editor || !file) {
				new Notice(t("e.no_table"));
				return;
			}
			sourcePath = file.path;
			const lines = editor.getValue().split("\n");
			const cur = editor.getCursor().line;
			const inTable = parseRow(lines[cur] ?? "") != null;
			spec = { ...DEFAULT_SPEC, y: [...DEFAULT_SPEC.y], y2: [], lines: [], colors: [], refLines: [], extra: [] };
			let insertAt = cur + 1;
			if (inTable) {
				const b = tableBounds(lines, cur);
				insertAt = b.end + 1;
				let id = tableIdAt(lines, b.start);
				if (!id) {
					// a chart needs a stable name to find its table again after
					// rows above it move; give the table one now
					const taken = new Set(listTables(lines).map((x) => x.id));
					let n = 1;
					while (taken.has(`table${n}`)) n++;
					id = `table${n}`;
					const plan = planSetTableId(lines, { line: cur, col: 0, expect: null }, id);
					if (plan) {
						editor.transaction({
							changes: plan.edits.map((e) => ({ from: { line: e.line, ch: 0 }, to: { line: e.line, ch: lines[e.line].length }, text: e.text })),
						});
					}
				}
				spec.table = id;
				const head = tableGrid(editor.getValue().split("\n"), b.start)?.rows[0] ?? [];
				if (head.length > 2) spec.y = head.slice(1, Math.min(head.length, 4)).map((_, i) => String.fromCharCode(66 + i));
			} else {
				const ids = listTables(lines).map((x) => x.id).filter((x): x is string => !!x);
				spec.table = ids[0] ?? "";
			}
			write = async (text: string) => {
				const ls = editor.getValue().split("\n");
				const at = Math.min(insertAt, ls.length);
				const pos = at >= ls.length ? { line: ls.length - 1, ch: ls[ls.length - 1].length } : { line: at, ch: 0 };
				const block = (at >= ls.length ? "\n" : "") + "\n" + text + "\n" + (at >= ls.length ? "" : "\n");
				editor.replaceRange(block, pos);
			};
		}
		new ChartModal(this, spec, sourcePath, async (next) => {
			await write("```" + CHART_LANG + "\n" + formatChartSpec(next) + "\n```");
		}).open();
	}

	/* ---------------- file export ---------------- */

	private tableRawRows(lines: string[], line: number): string[][] | null {
		const b = tableBounds(lines, line);
		if (b.delimIdx < 0) return null;
		const rows: string[][] = [];
		for (let i = b.start; i <= b.end; i++) {
			const r = parseRow(lines[i]);
			if (!r || r.isDelim) continue;
			rows.push(r.pieces.slice(1, r.cellCount + 1));
		}
		return rows;
	}

	async exportTable(kind: "xlsx" | "csv" | "tsv"): Promise<void> {
		const tg = this.target();
		if (!tg) return;
		const lines = this.linesOf(tg);
		if (!lines) return;
		const raw = this.tableRawRows(lines, tg.line);
		if (!raw) return;
		const b = tableBounds(lines, tg.line);
		const id = tableIdAt(lines, b.start) ?? "table";
		const note = tg.path.replace(/\.md$/, "");
		const base = `${note}-${id}`;
		let path: string;
		let notes: string[] = [];
		if (kind === "xlsx") {
			const res = gridToXlsx(raw, id, (k, ...p) => t(k, ...p));
			notes = res.notes;
			path = await this.freePath(base, "xlsx");
			await this.app.vault.createBinary(path, res.bytes.buffer.slice(res.bytes.byteOffset, res.bytes.byteOffset + res.bytes.byteLength) as ArrayBuffer);
		} else {
			const text = rowsToDelimited(
				raw.map((r) => r.map(exportText)),
				kind === "csv" ? "," : "\t"
			);
			path = await this.freePath(base, kind);
			await this.app.vault.create(path, text);
			if (raw.some((r) => r.some((c) => /class="ptb/.test(c)))) notes.push(t("x.note_text_only"));
		}
		showReport(this.app, t("x.exported", path), notes);
	}

	private async freePath(base: string, ext: string): Promise<string> {
		let p = normalizePath(`${base}.${ext}`);
		let n = 2;
		while (await this.app.vault.adapter.exists(p)) p = normalizePath(`${base} ${n++}.${ext}`);
		return p;
	}

	/* ---------------- file import ---------------- */

	importFile(): void {
		const editor = this.activeEditor();
		if (!editor) {
			new Notice(t("e.open_note_first"));
			return;
		}
		const input = document.createElement("input");
		input.type = "file";
		input.accept = ".csv,.tsv,.txt,.xlsx";
		input.addEventListener("change", () => {
			const file = input.files?.[0];
			if (!file) return;
			void file.arrayBuffer().then((buf) => this.importBytes(editor, file.name, new Uint8Array(buf)));
		});
		input.click();
	}

	importBytes(editor: Editor, name: string, bytes: Uint8Array): void {
		let rows: string[][];
		let styles: ({ bg?: string; fg?: string; bold?: boolean } | undefined)[][] = [];
		const notes: string[] = [];
		try {
			if (/\.xlsx$/i.test(name)) {
				const names = xlsxSheetNames(bytes);
				const sheet = xlsxToGrid(bytes, 0, (k, ...p) => t(k, ...p));
				rows = sheet.rows;
				styles = sheet.styles;
				notes.push(...sheet.notes);
				if (names.length > 1) notes.push(t("x.imported_sheet", sheet.name));
			} else {
				const { text, encoding } = decodeText(bytes);
				if (encoding !== "UTF-8") notes.push(t("x.encoding", encoding));
				const sep = /\.tsv$/i.test(name) || (text.split("\t").length > text.split(",").length && !/\.csv$/i.test(name)) ? "\t" : ",";
				rows = parseDelimited(text, sep);
			}
		} catch (e) {
			new Notice(t("x.import_failed", String((e as Error).message ?? e)));
			return;
		}
		if (!rows.length) {
			new Notice(t("x.import_empty"));
			return;
		}
		const width = Math.max(...rows.map((r) => r.length));
		const cell = (r: number, c: number) => {
			const v = (rows[r][c] ?? "").replace(/\r?\n/g, "<br>").replace(/\\\|/g, "|").replace(/\|/g, "\\|");
			const s = styles[r]?.[c];
			if (!s) return v;
			const inner = s.bold && v && r > 0 ? `**${v}**` : v;
			return buildCellContent(inner, s.bg ?? null, s.fg ?? null);
		};
		const lines: string[] = [];
		for (let r = 0; r < rows.length; r++) {
			lines.push("| " + Array.from({ length: width }, (_, c) => cell(r, c)).join(" | ") + " |");
			if (r === 0) lines.push("|" + Array.from({ length: width }, () => " --- ").join("|") + "|");
		}
		const cur = editor.getCursor();
		const lead = cur.ch > 0 || (editor.getLine(cur.line) ?? "").trim() ? "\n\n" : "";
		editor.replaceRange(lead + lines.join("\n") + "\n", cur);
		showReport(this.app, t("x.imported", rows.length - 1, width), notes);
	}
}

function showReport(app: App, title: string, notes: string[]): void {
	if (!notes.length) {
		new Notice(title);
		return;
	}
	const m = new Modal(app);
	m.titleEl.setText(title);
	m.contentEl.createEl("p", { text: t("x.report_intro") });
	const ul = m.contentEl.createEl("ul");
	for (const n of notes) ul.createEl("li", { text: n });
	new Setting(m.contentEl).addButton((b) => b.setButtonText(t("m.ok")).setCta().onClick(() => m.close()));
	m.open();
}

/* ---------------------------------------------------------------- */

class ChartBlock extends MarkdownRenderChild {
	private deps = new Set<string>();
	private svg: string | null = null;
	private spec: ChartSpec;

	constructor(
		el: HTMLElement,
		private fx: EnhancedFeatures,
		private src: string,
		private ctx: MarkdownPostProcessorContext
	) {
		super(el);
		this.spec = parseChartSpec(src);
	}

	onload(): void {
		const el = this.containerEl;
		el.addClass("pte-chart");
		const bar = el.createDiv({ cls: "pte-chart-bar" });
		const body = el.createDiv({ cls: "pte-chart-body" });
		const btn = (icon: string, label: string, run: () => void) => {
			const b = bar.createEl("button", { cls: "clickable-icon", attr: { "aria-label": label, title: label } });
			setIcon(b, icon);
			b.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				run();
			});
		};
		btn("pencil", t("c.edit"), () => this.edit());
		btn("copy", t("c.copy_svg"), () => {
			if (this.svg) void navigator.clipboard.writeText(standaloneSvg(this.svg)).then(() => new Notice(t("c.copied")));
		});
		btn("download", t("c.save_svg"), () => void this.saveSvg());
		btn("refresh-cw", t("c.refresh"), () => void this.draw(body));
		const redraw = debounce(() => void this.draw(body), 500, true);
		this.registerEvent(
			this.fx.app.vault.on("modify", (f) => {
				if (f instanceof TFile && this.deps.has(f.path)) redraw();
			})
		);
		void this.draw(body);
	}

	private blockLine(): number | null {
		return this.ctx.getSectionInfo(this.containerEl)?.lineStart ?? null;
	}

	private async draw(body: HTMLElement): Promise<void> {
		const res = await this.fx.drawChart(body, this.spec, this.ctx.sourcePath, this.blockLine());
		this.deps = new Set(res.deps);
		this.svg = res.svg;
	}

	private edit(): void {
		const info = this.ctx.getSectionInfo(this.containerEl);
		const path = this.ctx.sourcePath;
		this.fx.openChartModal({
			spec: parseChartSpec(this.src),
			sourcePath: path,
			replace: async (text) => {
				const file = this.fx.app.vault.getAbstractFileByPath(path);
				if (!(file instanceof TFile) || !info) return;
				await this.fx.app.vault.process(file, (data) => {
					const lines = data.split("\n");
					// only rewrite if the block is still where it was rendered from
					if (!/^\s*(```|~~~)\s*pte-chart/.test(lines[info.lineStart] ?? "")) return data;
					lines.splice(info.lineStart, info.lineEnd - info.lineStart + 1, ...text.split("\n"));
					return lines.join("\n");
				});
			},
		});
	}

	private async saveSvg(): Promise<void> {
		if (!this.svg) return;
		const base = this.ctx.sourcePath.replace(/\.md$/, "") + "-chart";
		let p = normalizePath(`${base}.svg`);
		let n = 2;
		while (await this.fx.app.vault.adapter.exists(p)) p = normalizePath(`${base} ${n++}.svg`);
		await this.fx.app.vault.create(p, standaloneSvg(this.svg));
		new Notice(t("c.saved", p));
	}
}

/* ---------------- dialogs ---------------- */

class TableIdModal extends Modal {
	constructor(
		app: App,
		private value: string,
		private taken: string[],
		private onDone: (id: string | null) => Promise<void>
	) {
		super(app);
	}

	onOpen(): void {
		this.titleEl.setText(t("e.table_id_title"));
		this.contentEl.createEl("p", { cls: "setting-item-description", text: t("e.table_id_help") });
		const err = this.contentEl.createDiv({ cls: "pte-error" });
		new Setting(this.contentEl).setName(t("e.table_id")).addText((tx) => {
			tx.setValue(this.value).setPlaceholder("sales").onChange((v) => {
				this.value = v.trim();
				err.setText(this.problem() ?? "");
			});
			tx.inputEl.addEventListener("keydown", (e) => {
				if (e.key === "Enter") void this.commit();
			});
			window.setTimeout(() => tx.inputEl.focus(), 0);
		});
		if (this.taken.length) this.contentEl.createEl("p", { cls: "setting-item-description", text: t("e.table_id_taken_list", this.taken.join(", ")) });
		new Setting(this.contentEl)
			.addButton((b) =>
				b.setButtonText(t("e.remove_id")).onClick(async () => {
					this.close();
					await this.onDone(null);
				})
			)
			.addButton((b) => b.setButtonText(t("m.save")).setCta().onClick(() => void this.commit()));
	}

	private problem(): string | null {
		if (!this.value) return null;
		if (!isValidTableId(this.value)) return t("e.table_id_invalid");
		if (this.taken.includes(this.value)) return t("e.table_id_taken");
		return null;
	}

	private async commit(): Promise<void> {
		if (this.problem()) return;
		this.close();
		await this.onDone(this.value || null);
	}
}

const VAL_TYPES: ValType[] = ["any", "int", "dec", "date", "list", "check", "text"];

class ValidationModal extends Modal {
	private spec: ValidationSpec;

	constructor(
		app: App,
		spec: ValidationSpec | null,
		private onDone: (spec: ValidationSpec | null) => Promise<void>
	) {
		super(app);
		this.spec = spec ? { ...spec } : { type: "any" };
	}

	onOpen(): void {
		this.titleEl.setText(t("e.validation_title"));
		this.contentEl.createEl("p", { cls: "setting-item-description", text: t("e.validation_help") });
		const body = this.contentEl.createDiv();
		const draw = () => {
			body.empty();
			const s = this.spec;
			new Setting(body).setName(t("e.val_type")).addDropdown((d) => {
				for (const v of VAL_TYPES) d.addOption(v, t(`e.val_type_${v}`));
				d.setValue(s.type).onChange((v) => {
					s.type = v as ValType;
					draw();
				});
			});
			if (s.type === "int" || s.type === "dec" || s.type === "date") {
				const ph = s.type === "date" ? "2026-01-01" : "0";
				new Setting(body).setName(t("e.val_min")).addText((x) => x.setPlaceholder(ph).setValue(s.min ?? "").onChange((v) => (s.min = v.trim() || undefined)));
				new Setting(body).setName(t("e.val_max")).addText((x) => x.setPlaceholder(ph).setValue(s.max ?? "").onChange((v) => (s.max = v.trim() || undefined)));
			}
			if (s.type === "text" || s.type === "any") {
				new Setting(body).setName(t("e.val_min_len")).addText((x) =>
					x.setValue(s.minLen != null ? String(s.minLen) : "").onChange((v) => (s.minLen = /^\d+$/.test(v) ? +v : undefined))
				);
				new Setting(body).setName(t("e.val_max_len")).addText((x) =>
					x.setValue(s.maxLen != null ? String(s.maxLen) : "").onChange((v) => (s.maxLen = /^\d+$/.test(v) ? +v : undefined))
				);
			}
			if (s.type === "list") body.createEl("p", { cls: "setting-item-description", text: t("e.val_list_help") });
			new Setting(body).setName(t("e.val_required")).addToggle((x) => x.setValue(!!s.required).onChange((v) => (s.required = v || undefined)));
			new Setting(body)
				.setName(t("e.val_formula"))
				.setDesc(t("e.val_formula_help"))
				.addText((x) => x.setPlaceholder("=AND(B2>0,B2<=100)").setValue(s.formula ?? "").onChange((v) => (s.formula = v.trim() || undefined)));
			new Setting(body).setName(t("e.val_message")).addText((x) => x.setValue(s.message ?? "").onChange((v) => (s.message = v.trim() || undefined)));
		};
		draw();
		new Setting(this.contentEl)
			.addButton((b) =>
				b.setButtonText(t("e.remove_rule")).onClick(async () => {
					this.close();
					await this.onDone(null);
				})
			)
			.addButton((b) =>
				b
					.setButtonText(t("m.save"))
					.setCta()
					.onClick(async () => {
						if (this.spec.formula && !this.spec.formula.startsWith("=")) {
							new Notice(t("e.formula_needs_eq"));
							return;
						}
						this.close();
						await this.onDone(this.spec);
					})
			);
	}
}

class ViolationsModal extends Modal {
	constructor(
		app: App,
		private list: { line: number; col: number; message: string }[],
		private jump: (line: number) => void
	) {
		super(app);
	}

	onOpen(): void {
		this.titleEl.setText(t("e.violations_title", this.list.length));
		if (!this.list.length) {
			this.contentEl.createEl("p", { text: t("e.violations_none") });
			return;
		}
		const ul = this.contentEl.createEl("ul", { cls: "pte-violations" });
		for (const v of this.list.slice(0, 500)) {
			const li = ul.createEl("li");
			const a = li.createEl("a", { text: `${String.fromCharCode(65 + (v.col % 26))}${v.col >= 26 ? "+" : ""} · ${t("e.line_n", v.line + 1)}`, href: "#" });
			a.addEventListener("click", (e) => {
				e.preventDefault();
				this.close();
				this.jump(v.line);
			});
			li.appendText(" — " + v.message);
		}
	}
}

const SCOPES: Scope[] = ["cell", "row", "column", "table"];

class CellStyleModal extends Modal {
	private props: Record<string, string | null> = {};

	constructor(
		app: App,
		private css: string,
		private applyScope: Scope,
		private onDone: (props: Record<string, string | null>, scope: Scope) => Promise<void>
	) {
		super(app);
	}

	onOpen(): void {
		this.titleEl.setText(t("e.cell_style_title"));
		const cur = (p: string) => cssProp(this.css, p) ?? "";
		const set = (p: string, v: string) => (this.props[p] = v || null);
		const c = this.contentEl;
		new Setting(c).setName(t("e.scope")).addDropdown((d) => {
			for (const s of SCOPES) d.addOption(s, t(`m.scope_${s}`));
			d.setValue(this.applyScope).onChange((v) => (this.applyScope = v as Scope));
		});
		new Setting(c).setName(t("e.decoration")).addDropdown((d) => {
			d.addOption("", t("e.unchanged"))
				.addOption("none", t("e.none"))
				.addOption("underline", t("e.underline"))
				.addOption("line-through", t("e.strike"))
				.addOption("underline line-through", t("e.underline_strike"))
				.setValue(cur("text-decoration"))
				.onChange((v) => set("text-decoration", v));
		});
		new Setting(c).setName(t("e.font_weight")).addDropdown((d) => {
			d.addOption("", t("e.unchanged")).addOption("bold", t("e.bold")).addOption("normal", t("e.normal")).setValue(cur("font-weight")).onChange((v) => set("font-weight", v));
		});
		new Setting(c).setName(t("e.font_style")).addDropdown((d) => {
			d.addOption("", t("e.unchanged")).addOption("italic", t("e.italic")).addOption("normal", t("e.normal")).setValue(cur("font-style")).onChange((v) => set("font-style", v));
		});
		new Setting(c).setName(t("e.font_size")).addDropdown((d) => {
			d.addOption("", t("e.default"));
			for (const s of ["75%", "85%", "100%", "115%", "130%", "150%", "200%"]) d.addOption(s, s);
			d.setValue(cur("font-size")).onChange((v) => set("font-size", v));
		});
		new Setting(c).setName(t("e.h_align")).addDropdown((d) => {
			d.addOption("", t("e.default")).addOption("left", t("e.left")).addOption("center", t("e.center")).addOption("right", t("e.right")).addOption("justify", t("e.justify"));
			d.setValue(cur("text-align")).onChange((v) => set("text-align", v));
		});
		new Setting(c).setName(t("e.v_align")).addDropdown((d) => {
			d.addOption("", t("e.default")).addOption("top", t("e.top")).addOption("middle", t("e.middle")).addOption("bottom", t("e.bottom"));
			d.setValue(cur("vertical-align")).onChange((v) => set("vertical-align", v));
		});
		new Setting(c).setName(t("e.padding")).addDropdown((d) => {
			d.addOption("", t("e.default"));
			for (const s of ["0px", "2px 4px", "4px 8px", "8px 12px", "12px 16px"]) d.addOption(s, s);
			d.setValue(cur("padding")).onChange((v) => set("padding", v));
		});
		new Setting(c).setName(t("e.wrap")).addDropdown((d) => {
			d.addOption("", t("e.default")).addOption("normal", t("e.wrap_on")).addOption("nowrap", t("e.wrap_off")).addOption("pre-wrap", t("e.wrap_pre"));
			d.setValue(cur("white-space")).onChange((v) => set("white-space", v));
		});
		new Setting(c)
			.addButton((b) =>
				b.setButtonText(t("e.reset_styles")).onClick(async () => {
					this.close();
					const all: Record<string, string | null> = {};
					for (const p of ["text-decoration", "font-weight", "font-style", "font-size", "text-align", "vertical-align", "padding", "white-space"]) all[p] = null;
					await this.onDone(all, this.applyScope);
				})
			)
			.addButton((b) =>
				b
					.setButtonText(t("e.apply"))
					.setCta()
					.onClick(async () => {
						this.close();
						await this.onDone(this.props, this.applyScope);
					})
			);
	}
}

class ChartModal extends Modal {
	private preview!: HTMLElement;
	private redraw = debounce(() => void this.fx.drawChart(this.preview, this.spec, this.sourcePath, null), 250, true);

	constructor(
		private fx: EnhancedFeatures,
		private spec: ChartSpec,
		private sourcePath: string,
		private onDone: (spec: ChartSpec) => Promise<void>
	) {
		super(fx.app);
	}

	onOpen(): void {
		this.modalEl.addClass("pte-chart-modal");
		this.titleEl.setText(t("c.dialog_title"));
		const wrap = this.contentEl.createDiv({ cls: "pte-chart-modal-grid" });
		const form = wrap.createDiv({ cls: "pte-chart-form" });
		this.preview = wrap.createDiv({ cls: "pte-chart-preview pte-chart" });
		const s = this.spec;
		const list = (v: string) => v.split(",").map((x) => x.trim()).filter(Boolean);
		const text = (name: string, value: string, ph: string, on: (v: string) => void, desc?: string) => {
			const st = new Setting(form).setName(name).addText((x) =>
				x
					.setPlaceholder(ph)
					.setValue(value)
					.onChange((v) => {
						on(v);
						this.redraw();
					})
			);
			if (desc) st.setDesc(desc);
		};
		const num = (v: string): number | null => (v.trim() === "" || !isFinite(+v) ? null : +v);
		new Setting(form).setName(t("c.type")).addDropdown((d) => {
			for (const ty of CHART_TYPES) d.addOption(ty, t(`c.type_${ty}`));
			d.setValue(s.type).onChange((v) => {
				s.type = v as ChartSpec["type"];
				this.redraw();
			});
		});
		text(t("c.table"), s.table, "sales / [Note]sales", (v) => (s.table = v.trim()), t("c.table_help"));
		text(t("c.x"), s.x, "A", (v) => (s.x = v.trim()), t("c.col_help"));
		text(t("c.y"), s.y.join(", "), "B, C", (v) => (s.y = list(v)));
		text(t("c.y2"), s.y2.join(", "), "D", (v) => (s.y2 = list(v)));
		text(t("c.lines"), s.lines.join(", "), "C", (v) => (s.lines = list(v)), t("c.lines_help"));
		text(t("c.title"), s.title, "", (v) => (s.title = v));
		text(t("c.x_title"), s.xTitle, "", (v) => (s.xTitle = v));
		text(t("c.y_title"), s.yTitle, "", (v) => (s.yTitle = v));
		text(t("c.y2_title"), s.y2Title, "", (v) => (s.y2Title = v));
		text(t("c.y_unit"), s.yUnit, "mm", (v) => (s.yUnit = v.trim()));
		text(t("c.y_min"), s.yMin == null ? "" : String(s.yMin), t("c.auto"), (v) => (s.yMin = num(v)));
		text(t("c.y_max"), s.yMax == null ? "" : String(s.yMax), t("c.auto"), (v) => (s.yMax = num(v)));
		text(t("c.x_min"), s.xMin == null ? "" : String(s.xMin), t("c.auto"), (v) => (s.xMin = num(v)));
		text(t("c.x_max"), s.xMax == null ? "" : String(s.xMax), t("c.auto"), (v) => (s.xMax = num(v)));
		new Setting(form).setName(t("c.log_y")).addToggle((x) =>
			x.setValue(s.logY).onChange((v) => {
				s.logY = v;
				this.redraw();
			})
		);
		new Setting(form).setName(t("c.log_x")).addToggle((x) =>
			x.setValue(s.logX).onChange((v) => {
				s.logX = v;
				this.redraw();
			})
		);
		new Setting(form).setName(t("c.legend")).addDropdown((d) => {
			for (const v of ["top", "bottom", "right", "none"]) d.addOption(v, t(`c.legend_${v}`));
			d.setValue(s.legend).onChange((v) => {
				s.legend = v as ChartSpec["legend"];
				this.redraw();
			});
		});
		new Setting(form).setName(t("c.line_style")).addDropdown((d) => {
			for (const v of ["solid", "dashed", "dotted"]) d.addOption(v, t(`c.line_${v}`));
			d.setValue(s.lineStyle).onChange((v) => {
				s.lineStyle = v as ChartSpec["lineStyle"];
				this.redraw();
			});
		});
		new Setting(form).setName(t("c.markers")).addToggle((x) =>
			x.setValue(s.markers).onChange((v) => {
				s.markers = v;
				this.redraw();
			})
		);
		new Setting(form).setName(t("c.trend")).addDropdown((d) => {
			for (const v of ["none", "linear", "poly2", "exp", "log", "movavg"]) d.addOption(v, t(`c.trend_${v}`));
			d.setValue(s.trend).onChange((v) => {
				s.trend = v as ChartSpec["trend"];
				this.redraw();
			});
		});
		text(t("c.ref_lines"), formatRefLines(s.refLines), t("c.ref_placeholder"), (v) => (s.refLines = parseRefLines(v)), t("c.ref_help"));
		text(t("c.colors"), s.colors.join(", "), "#4e79a7, #f28e2b", (v) => (s.colors = list(v)));
		text(t("c.bins"), s.bins ? String(s.bins) : "", t("c.auto"), (v) => (s.bins = /^\d+$/.test(v) ? +v : 0));
		text(t("c.skip_last"), s.skipLast ? String(s.skipLast) : "", "0", (v) => (s.skipLast = /^\d+$/.test(v) ? +v : 0), t("c.skip_last_help"));
		text(t("c.width"), String(s.width), "640", (v) => (s.width = Math.max(200, Math.min(2000, +v || 640))));
		text(t("c.height"), String(s.height), "360", (v) => (s.height = Math.max(150, Math.min(1500, +v || 360))));
		new Setting(this.contentEl)
			.addButton((b) => b.setButtonText(t("m.cancel")).onClick(() => this.close()))
			.addButton((b) =>
				b
					.setButtonText(t("m.save"))
					.setCta()
					.onClick(async () => {
						this.close();
						await this.onDone(this.spec);
					})
			);
		this.redraw();
	}
}

/** For other plugins: read a named table, or draw a chart into an element. */
export interface PowerTablesEnhancedApi {
	version: string;
	readTable(notePath: string, id: string): Promise<string[][] | null>;
	listTables(notePath: string): Promise<string[]>;
	renderChart(el: HTMLElement, chartSource: string, sourcePath: string): Promise<void>;
}

export function buildApi(fx: EnhancedFeatures, version: string): PowerTablesEnhancedApi {
	const read = async (path: string) => {
		const f = fx.app.vault.getAbstractFileByPath(path);
		return f instanceof TFile ? (await fx.app.vault.cachedRead(f)).split("\n") : null;
	};
	return {
		version,
		async readTable(notePath, id) {
			const lines = await read(notePath);
			if (!lines) return null;
			const tbl = listTables(lines).find((x) => x.id === id);
			return tbl ? (tableGrid(lines, tbl.start)?.rows ?? null) : null;
		},
		async listTables(notePath) {
			const lines = await read(notePath);
			return lines ? listTables(lines).map((x) => x.id).filter((x): x is string => !!x) : [];
		},
		async renderChart(el, chartSource, sourcePath) {
			await fx.drawChart(el, parseChartSpec(chartSource), sourcePath, null);
		},
	};
}

export type { CellTargetLoc };
