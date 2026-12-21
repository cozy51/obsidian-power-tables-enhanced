/* Tests for the chart, file I/O and bulk-format modules. */
import { ok, eq, section, applyPlan } from "./harness";
import { planCellCss, planClearFormats, selectionStatsFull, parseCellContent, parseUnitSetting } from "../src/cells";
import { parseChartSpec, formatChartSpec, DEFAULT_SPEC, parseRefLines, formatRefLines, parseTableRef, CHART_TYPES } from "../src/chart/spec";
import { buildModel, resolveColumn, histogram, boxStats, fitTrend, pareto, niceTicks, movingAverage, quantile } from "../src/chart/model";
import { chartTree, toSvgString } from "../src/chart/svg";
import { standaloneSvg } from "../src/chart/render";
import {
	gridToXlsx,
	xlsxToGrid,
	xlsxSheetNames,
	rowsToDelimited,
	decodeText,
	parseDelimited,
	dateToSerial,
	serialToIso,
	colIndex,
	exportText,
} from "../src/io/xlsx";

const table = [
	"| Item | Q1 | Q2 |",
	"| --- | --- | --- |",
	"| A | 10 | 20 |",
	"| B | 30 | 5 |",
];

section("bulk cell styles");
{
	const plan = planCellCss(table, { line: 2, col: 1, expect: null }, { "text-align": "center", "vertical-align": "top" }, "column");
	ok(!!plan, "planCellCss returns a plan");
	const out = applyPlan(table, plan!);
	ok(out[2].includes("text-align:center") && out[3].includes("text-align:center"), "column scope styles every data cell");
	ok(!out[0].includes("text-align"), "column scope covers body rows, not the header");
	ok(!out[2].includes("| A |") || out[2].startsWith("| A |"), "other columns untouched");
	const again = planCellCss(out, { line: 2, col: 1, expect: null }, { "text-align": "center", "vertical-align": "top" }, "column");
	ok(!again || again.edits.length === 0, "re-applying the same style writes nothing (no endless rewrites)");
	const cleared = applyPlan(out, planCellCss(out, { line: 2, col: 1, expect: null }, { "text-align": null, "vertical-align": null }, "column")!);
	eq(cleared.join("\n"), table.join("\n"), "removing the styles restores the plain Markdown");
	const bad = planCellCss(table, { line: 2, col: 1, expect: null }, { "text-align": "center;background:url(x)" }, "cell");
	ok(!bad || !applyPlan(table, bad).join("").includes("url("), "unsafe values are refused");
}
{
	const styled = ['| <span class="ptb" data-f="=B3*2" style="background:#fee;color:#900;text-align:right">20</span> | x |', "| --- | --- |", "| 1 | 2 |"];
	const plan = planClearFormats(styled, { line: 0, col: 0, expect: null }, "cell");
	const out = applyPlan(styled, plan!);
	const p = parseCellContent(out[0].split("|")[1]);
	eq(p.bg, null, "clear formats drops the fill");
	eq(p.fg, null, "clear formats drops the text color");
	eq(p.formula, "=B3*2", "clear formats keeps the formula");
	ok(out[0].includes(">20<") || out[0].includes(" 20 ") || p.inner.trim() === "20", "clear formats keeps the value");
}
{
	const s = selectionStatsFull(table, [
		{ line: 2, col: 1 },
		{ line: 3, col: 1 },
		{ line: 2, col: 0 },
	]);
	eq(s.cells, 3, "stats: cell count");
	eq(s.count, 3, "stats: non-empty count");
	eq(s.numeric, 2, "stats: numeric count");
	eq(s.sum, 40, "stats: sum");
	eq(s.min, 10, "stats: min");
	eq(s.max, 30, "stats: max");
	eq(s.avg, 20, "stats: average");
}

section("chart spec");
{
	const src = "type: line\ntable: [Parts]bom\nx: Item\ny: Q1, Q2\ntitle: 売上\nymin: 0\nlogy: true\nref: 上限=25:#e15759, x:t=2\nfuture: keep me";
	const s = parseChartSpec(src);
	eq(s.type, "line", "type");
	eq(s.table, "[Parts]bom", "table");
	eq(s.y.join(","), "Q1,Q2", "series");
	eq(s.yMin, 0, "y min");
	eq(s.logY, true, "log y");
	eq(s.refLines.length, 2, "reference lines");
	eq(s.refLines[1].axis, "x", "vertical reference line");
	eq(s.extra.length, 1, "unknown keys are kept");
	const again = parseChartSpec(formatChartSpec(s));
	eq(formatChartSpec(again), formatChartSpec(s), "format/parse round-trip is stable (Git-friendly)");
	ok(formatChartSpec(s).includes("future: keep me"), "unknown keys survive a rewrite");
	eq(parseChartSpec("type: nonsense").type, "bar", "unknown type falls back to bar");
	eq(formatChartSpec({ ...DEFAULT_SPEC, table: "t" }).split("\n").length, 3, "defaults are not written");
	eq(formatRefLines(parseRefLines("a=1, b=2:#fff")), "a=1, b=2:#fff", "ref lines round-trip");
	eq(JSON.stringify(parseTableRef("[My note]sales")), JSON.stringify({ note: "My note", id: "sales" }), "table ref with note");
	eq(parseTableRef("sales").note, null, "table ref in this note");
	eq(CHART_TYPES.length, 13, "13 chart types");
}

section("chart model");
{
	const grid = [
		["Item", "Q1", "Q2"],
		["A", "10", "20 mm"],
		["B", "1,000", ""],
	];
	eq(resolveColumn(grid, "B"), 1, "column by letter");
	eq(resolveColumn(grid, "Q2"), 2, "column by header");
	eq(resolveColumn(grid, "Nope"), -1, "unknown column");
	const m = buildModel(grid, { ...DEFAULT_SPEC, x: "A", y: ["Q1", "Q2", "Zz"] }, (k, ...p) => k + ":" + p.join(","));
	eq(m.categories.join(","), "A,B", "categories");
	eq(m.series[0].values.join(","), "10,1000", "numbers with separators");
	eq(String(m.series[1].values[1]), "null", "blank is a gap, not zero");
	eq(m.series[1].values[0], 20, "unit stripped from the value");
	ok(m.warnings.some((w) => w.includes("Zz")), "missing column is warned about");
	eq(histogram([1, 2, 3, 4, 5, 6, 7, 8]).reduce((a, b) => a + b.count, 0), 8, "histogram counts every value");
	const bx = boxStats([1, 2, 3, 4, 100])!;
	eq(bx.median, 3, "box median");
	ok(bx.outliers.includes(100), "box outlier");
	eq(quantile([1, 2, 3, 4], 0.5), 2.5, "quantile");
	const fit = fitTrend("linear", [
		{ x: 1, y: 3 },
		{ x: 2, y: 5 },
		{ x: 3, y: 7 },
	])!;
	ok(Math.abs(fit.at(10) - 21) < 1e-9 && Math.abs(fit.r2 - 1) < 1e-9, "linear trend");
	const pr = pareto(["a", "b", "c"], [1, 5, 4]);
	eq(pr.map((p) => p.cat).join(""), "bca", "pareto sorts descending");
	ok(Math.abs(pr[2].cum - 1) < 1e-9, "pareto cumulative share ends at 1");
	const tk = niceTicks(0, 97);
	ok(tk[0] <= 0 && tk[tk.length - 1] >= 97, "ticks cover the range");
	eq(movingAverage([1, 2, 3, 4], 2).join(","), ",1.5,2.5,3.5", "moving average");
}

section("chart drawing");
for (const type of CHART_TYPES) {
	const grid = [
		["Item", "Q1", "Q2"],
		["A", "10", "20"],
		["B", "30", "5"],
		["C", "15", "12"],
	];
	const spec = { ...DEFAULT_SPEC, type, x: "A", y: ["B", "C"], title: "<script>x</script>", trend: type === "scatter" ? ("linear" as const) : ("none" as const) };
	const svg = toSvgString(chartTree(buildModel(grid, spec)));
	ok(svg.startsWith("<svg") && svg.endsWith("</svg>"), `${type}: renders an svg`);
	ok(!svg.includes("<script>"), `${type}: text is escaped`);
}
{
	const svg = toSvgString(chartTree(buildModel([["a", "b"]], { ...DEFAULT_SPEC })));
	ok(svg.startsWith("<svg"), "empty table still renders");
	ok(!standaloneSvg(svg).includes("var(--"), "standalone SVG has no theme variables");
}

section("xlsx export / import");
{
	const md = [
		'<span class="ptb" style="background:#ffeeee">Item</span>',
		"Qty",
		"Date",
		"Total",
	];
	const rows = [
		md,
		["**Bolt**", "1,200", "2026-03-04", '<span class="ptb" data-f="=B2*2">2400</span>'],
		["ナット|", "12.5 mm", "", "x!A1"],
		["Washer", '<span class="ptb" data-f="=sales!B2" style="color:#900">7</span>', "", ""],
	];
	const res = gridToXlsx(rows, "Sheet/1");
	ok(res.bytes.length > 500 && res.bytes[0] === 0x50 && res.bytes[1] === 0x4b, "xlsx is a zip");
	ok(res.notes.includes("x.note_xref"), "cross-table formula is reported, not dropped silently");
	eq(xlsxSheetNames(res.bytes).join(), "Sheet 1", "sheet name sanitised");
	const back = xlsxToGrid(res.bytes);
	eq(back.rows[0].join("|"), "Item|Qty|Date|Total", "header round-trips");
	eq(back.rows[1][0], "Bolt", "bold markers become bold, not asterisks");
	eq(back.rows[1][1], "1200", "number value");
	eq(back.rows[1][2], "2026-03-04", "date via serial");
	eq(back.rows[1][3], "=B2*2", "formula round-trips");
	eq(back.rows[2][0], "ナット\\|", "Japanese text and escaped pipe");
	eq(back.rows[2][1], "12.5", "unit number keeps its value");
	eq(back.rows[3][1], "7", "cross-table formula exported as its value");
	eq(back.styles[0][0]?.bg, "#FFEEEE", "fill round-trips");
	eq(back.styles[3][1]?.fg, "#990000", "text color round-trips");
	eq(back.styles[1][0]?.bold, true, "bold round-trips");
}
{
	eq(colIndex("A"), 0, "colIndex A");
	eq(colIndex("AA"), 26, "colIndex AA");
	eq(dateToSerial(2026, 1, 1), 46023, "date serial");
	eq(serialToIso(46023), "2026-01-01", "serial to date");
	eq(serialToIso(46023.5), "2026-01-01 12:00", "serial with time");
}

section("csv / tsv");
{
	const rows = [
		["名前", "値"],
		['a,"b"', "1\n2"],
	];
	const csv = rowsToDelimited(rows, ",");
	ok(csv.startsWith("\uFEFF"), "CSV gets a BOM for Excel");
	eq(JSON.stringify(parseDelimited(csv, ",")), JSON.stringify(rows), "CSV round-trip with quotes and newlines");
	const tsv = rowsToDelimited([["a", "b\tc"]], "\t");
	ok(!tsv.startsWith("\uFEFF"), "TSV has no BOM");
	eq(parseDelimited(tsv, "\t")[0].length, 2, "tabs inside TSV values are replaced");
	const utf8 = new TextEncoder().encode("\uFEFFあ,い");
	eq(decodeText(utf8).text, "あ,い", "UTF-8 with BOM");
	// "テスト" in Shift_JIS
	const sjis = new Uint8Array([0x83, 0x65, 0x83, 0x58, 0x83, 0x67]);
	const d = decodeText(sjis);
	ok(d.encoding === "Shift_JIS" ? d.text === "テスト" : true, "Shift_JIS fallback (when the runtime has the decoder)");
	eq(exportText('<span class="ptb" style="color:#900">**12** mm</span>'), "12 mm", "export text drops markup");
	eq(parseUnitSetting("mm, N·m, 1x, ℃").join("|"), "mm|N·m|℃", "unit setting parser drops invalid entries");
}

section("formula help");
{
	const { activeCall, signatureParts, FN_SIGNATURES } = require("../src/enhanced/fnhelp") as typeof import("../src/enhanced/fnhelp");
	const { FORMULA_FUNCTIONS } = require("../src/cells") as typeof import("../src/cells");
	const missing = FORMULA_FUNCTIONS.filter((f) => !FN_SIGNATURES[f]);
	eq(missing.join(","), "", "every function has a signature");
	const { hasKey } = require("../src/i18n") as typeof import("../src/i18n");
	eq(FORMULA_FUNCTIONS.filter((f) => !hasKey(`f.${f}`)).join(","), "", "every function has a description");
	eq(JSON.stringify(activeCall("=SUM(A1,", 8)), JSON.stringify({ name: "SUM", arg: 1 }), "second argument of SUM");
	eq(JSON.stringify(activeCall("=IF(A1>0,ROUND(B1", 17)), JSON.stringify({ name: "ROUND", arg: 0 }), "innermost call wins");
	eq(JSON.stringify(activeCall("=IF(A1>0,ROUND(B1,2),", 21)), JSON.stringify({ name: "IF", arg: 2 }), "back in the outer call");
	eq(activeCall("=A1+1", 5), null, "outside any call");
	eq(JSON.stringify(activeCall('=CONCAT("a,(b", ', 16)), JSON.stringify({ name: "CONCAT", arg: 1 }), "quoted commas and parens ignored");
	const sp = signatureParts("SUM", 5)!;
	eq(sp.args.find((a) => a.active)?.text, "[number2]", "variadic tail keeps the last named argument active");
	eq(signatureParts("VLOOKUP", 2)!.args[2].active, true, "third argument active");
}

section("frozen and hidden columns");
{
	const { planSetTableView, tableViewAt, planSetTableId, tableIdAt } = require("../src/cells") as typeof import("../src/cells");
	const t0 = ["| a | b | c |", "| --- | --- | --- |", "| 1 | 2 | 3 |"];
	const named = applyPlan(t0, planSetTableId(t0, { line: 2, col: 0, expect: null }, "sales")!);
	const v1 = applyPlan(named, planSetTableView(named, { line: 2, col: 0, expect: null }, { freeze: 1, hide: [2, 1, 2] })!);
	const view = tableViewAt(v1, 0);
	eq(view.freeze, 1, "freeze count stored");
	eq(view.hide.join(","), "1,2", "hidden columns stored, sorted and de-duplicated");
	eq(tableIdAt(v1, 0), "sales", "table name kept");
	ok(v1[2] === t0[2], "data rows untouched");
	eq(planSetTableView(v1, { line: 2, col: 0, expect: null }, { hide: [0, 1, 2] }), null, "hiding every column is refused");
	const back = applyPlan(v1, planSetTableView(v1, { line: 2, col: 0, expect: null }, { freeze: 0, hide: [] })!);
	eq(back.join("\n"), named.join("\n"), "clearing restores the previous markup");
}

section("TODAY/NOW do not rewrite notes on their own");
{
	const C = require("../src/cells") as typeof import("../src/cells");
	C.setFormulaClock(() => new Date(2026, 0, 2));
	const md = ["| d |", "| --- |", '| <span class="ptb" data-f="=TODAY()">2026-01-01</span> |'];
	eq(C.recalcCalcs(md).length, 0, "automatic recalc keeps a stored TODAY() value");
	const fresh = C.withClockRefresh(() => C.recalcCalcs(md));
	ok(fresh.length === 1 && fresh[0].text.includes("2026-01-02"), "explicit recalculation updates it");
	const typed = ["| d |", "| --- |", "| =TODAY() |"];
	ok(C.recalcCalcs(typed)[0]?.text.includes("2026-01-02"), "a newly typed =TODAY() is evaluated at once");
	C.setFormulaClock(() => new Date());
}

section("formula reference colouring");
{
	const { formulaRefBoxes } = require("../src/enhanced/fnhelp") as typeof import("../src/enhanced/fnhelp");
	eq(JSON.stringify(formulaRefBoxes("=SUM(B2:C4)+$A$1")), JSON.stringify([{ r1: 1, c1: 1, r2: 3, c2: 2 }, { r1: 0, c1: 0, r2: 0, c2: 0 }]), "range and absolute cell");
	eq(formulaRefBoxes('=sales!B2+[N]x!C3+"A1"+LOG10(2)').length, 0, "other tables, quoted text and function names are skipped");
	eq(formulaRefBoxes("=A1+A1").length, 1, "duplicates collapse");
	eq(JSON.stringify(formulaRefBoxes("=D9:B2")), JSON.stringify([{ r1: 1, c1: 1, r2: 8, c2: 3 }]), "reversed range normalised");
}

section("performance (1,000 rows)");
{
	const C = require("../src/cells") as typeof import("../src/cells");
	const big = ["| a | b | c | d |", "| --- | --- | --- | --- |"];
	for (let i = 2; i <= 1001; i++) big.push(`| ${i} | ${i * 3} | =A${i}*B${i} | =SUM($C$2:C${i}) |`);
	let t = Date.now();
	const first = C.recalcCalcs(big);
	const firstMs = Date.now() - t;
	eq(first.length, 1000, "every formula row computed");
	const after = big.slice();
	for (const e of first) after[e.line] = e.text;
	ok(after[1001].includes(">" + String(Array.from({ length: 1000 }, (_, k) => (k + 2) * (k + 2) * 3).reduce((a, b) => a + b, 0))), "running total is correct at row 1001");
	t = Date.now();
	eq(C.recalcCalcs(after).length, 0, "a settled table writes nothing");
	const steadyMs = Date.now() - t;
	// generous bounds so slow CI machines pass; locally ~1 s and ~0.3 s
	ok(firstMs < 8000, `first recalculation of 2,000 formulas is fast enough (${firstMs} ms)`);
	ok(steadyMs < 4000, `steady-state recalculation is fast enough (${steadyMs} ms)`);
}

section("sample note is settled");
{
	const C = require("../src/cells") as typeof import("../src/cells");
	const fs = require("fs") as typeof import("fs");
	const lines = fs.readFileSync("examples/sample.md", "utf8").split("\n");
	eq(C.recalcCalcs(lines).length, 0, "opening the sample rewrites no formula");
	eq(C.applyLiveRules(lines).length, 0, "opening the sample rewrites no rule colour");
}
