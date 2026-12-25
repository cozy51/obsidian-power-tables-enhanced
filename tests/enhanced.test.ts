/* Tests for what Power Tables Enhanced adds on top of the upstream engine. */
import {
	parseNumeric,
	formatBySpec,
	fmtToTag,
	fmtFromTag,
	FMT_DEFAULTS,
	FmtSpec,
	parseCellContent,
	buildCellContent,
	extraCss,
	withCssProp,
	planSetTableId,
	planSetTableFlag,
	tableIdAt,
	tableFlagsAt,
	listTables,
	evalFormula,
	recalcDocument,
	setNoteTableResolver,
	setFormulaClock,
	planInsertRow,
	planDeleteRow,
	shiftFormulaRefs,
	formatFormulaResult,
	applyLiveRules,
	planSetColumnRules,
	parseRuleTags,
	formulaSheets,
	isVolatileFormula,
	formatCustom,
	setUnitRegistry,
	DEFAULT_UNITS,
	sortKey,
	isValidTableId,
} from "../src/cells";
import {
	validateValue,
	encodeValidation,
	decodeValidation,
	planSetValidation,
	validateCell,
	tableViolations,
	withValidation,
} from "../src/enhanced/validation";
import { missingKeys, resolveLang, setLang, t } from "../src/i18n";
import { EN } from "../src/i18n/en";
import { JA } from "../src/i18n/ja";
import { ok, eq, errOf, applyPlan, section } from "./harness";

const cellAt = (line: string, col: number) => parseCellContent(line.split("|")[col + 1]).inner.trim();

section("units");
{
	eq(parseNumeric("150 mm")?.value, 150, "a number with a registered unit reads as the number");
	eq(parseNumeric("150 mm")?.unit, "mm", "and keeps the unit");
	eq(parseNumeric("1,200 N·m")?.value, 1200, "grouping and a compound unit");
	eq(parseNumeric("9.81 m/s²")?.value, 9.81, "superscript units");
	eq(parseNumeric("-40 ℃")?.value, -40, "negative with a tight unit");
	eq(parseNumeric("90°")?.value, 90, "degree sign with no space");
	eq(parseNumeric("3000 rpm")?.value, 3000, "rpm");
	eq(parseNumeric("12 apples"), null, "an unregistered word keeps the cell as text");
	eq(parseNumeric("mm"), null, "a unit alone is not a number");
	eq(parseNumeric("1.5E+03")?.value, 1500, "scientific notation reads");
	eq(parseNumeric("2.5e-3")?.value, 0.0025, "lowercase negative exponent");
	eq(parseNumeric("100 %")?.value, 1, "percent still divides by 100");
	eq(parseNumeric("1,000円")?.value, 1000, "Japanese counter unit");
	eq(evalFormula("=A2*2", [["L"], ["150 mm"]], 5, 5), 300, "a formula sees 150 mm as 150");
	eq(evalFormula("=SUM(A2:A3)", [["L"], ["150 mm"], ["50 mm"]], 5, 5), 200, "and so does SUM");
	eq(sortKey("150 mm").num, 150, "sorting sees the number too");
	setUnitRegistry(["mm"]);
	eq(parseNumeric("5 kg"), null, "the registry is configurable");
	setUnitRegistry(DEFAULT_UNITS);
	eq(parseNumeric("5 kg")?.value, 5, "and restorable");
}

section("number formats");
{
	const num: FmtSpec = { ...FMT_DEFAULTS, kind: "number", decimals: 1, thousands: true, unit: "mm" };
	eq(formatBySpec(1234.56, num), "1,234.6 mm", "number with a display unit");
	eq(formatBySpec(-5, { ...num, negative: "paren" }), "(5.0 mm)", "negative styles still wrap");
	eq(formatBySpec(25, { ...num, decimals: 0, unit: "℃" }), "25℃", "tight units have no space");
	eq(fmtToTag(num), "n:1:1:minus:mm", "unit rides as a fifth tag field");
	eq(fmtFromTag("n:1:1:minus:mm")?.unit, "mm", "and reads back");
	eq(fmtFromTag("n:2:1:minus")?.unit, undefined, "an upstream tag has no unit");
	const sci: FmtSpec = { ...FMT_DEFAULTS, kind: "scientific", decimals: 2 };
	eq(formatBySpec(12345, sci), "1.23E+04", "scientific");
	eq(formatBySpec(0.000123, sci), "1.23E-04", "small scientific");
	eq(fmtFromTag(fmtToTag(sci))?.kind, "scientific", "scientific round-trips");
	eq(parseNumeric(formatBySpec(12345, sci))?.value, 12300, "and its output reads back as a number");
	const el: FmtSpec = { ...FMT_DEFAULTS, kind: "elapsed", elapsedBase: "h" };
	eq(formatBySpec(1.5, el), "1:30:00", "elapsed hours");
	eq(formatBySpec(27.25, el), "27:15:00", "elapsed does not wrap at 24h");
	eq(formatBySpec(90, { ...el, elapsedBase: "s" }), "0:01:30", "elapsed seconds");
	eq(formatCustom(1234.5, "#,##0.00"), "1,234.50", "custom grouping");
	eq(formatCustom(0.256, "0.0%"), "25.6%", "custom percent");
	eq(formatCustom(12, "'No.'000"), "No.012", "custom literal prefix and zero padding");
	eq(formatCustom(-3, "0;'▲'0"), "▲3", "custom negative section");
	eq(formatCustom(1500, "0.0E+00"), "1.5E+03", "custom scientific");
	const cust: FmtSpec = { ...FMT_DEFAULTS, kind: "custom", pattern: "#,##0.0" };
	eq(fmtFromTag(fmtToTag(cust))?.pattern, "#,##0.0", "custom pattern round-trips through its tag");
	ok(!fmtToTag(cust).includes('"') && !fmtToTag({ ...cust, pattern: "0'\"x\"'" }).includes(":x"), "custom tag is attribute-safe");
	eq(formatFormulaResult(0.0000123456789), "0.0000123457", "tiny results keep significant digits");
	eq(formatFormulaResult(1 / 3), "0.3333", "ordinary results keep four decimals");
}

section("extra cell styles");
{
	const html = buildCellContent("x", "#FF0", null, null, null, null, null, false, { css: "text-decoration:underline;font-size:14px" });
	ok(html.includes("background:#FF0;text-decoration:underline;font-size:14px"), "extra styles share the style attribute");
	const back = parseCellContent(html);
	eq(back.bg, "#FF0", "fill still reads");
	eq(back.css, "text-decoration:underline;font-size:14px", "extra styles read back");
	eq(extraCss("color:red;position:absolute;font-weight:bold"), "font-weight:bold", "only allowed properties survive");
	eq(extraCss("font-size:expression(alert(1))"), null, "values are pattern-checked");
	eq(withCssProp("font-weight:bold", "font-weight", null), null, "a property can be removed");
	eq(withCssProp(null, "vertical-align", "middle"), "vertical-align:middle", "and set");
	// the original plugin's span pattern must still match: no new attributes
	const SPAN_RE_UPSTREAM =
		/^\s*<span class="(ptb[^"]*)"((?:\s+(?:style|data-sum|data-calc|data-f|data-b|data-fmt|data-w|data-rule|data-tbl|data-flt|data-list)="[^"]*")*)\s*>([\s\S]*)<\/span>\s*$/;
	ok(SPAN_RE_UPSTREAM.test(html), "a styled cell is still readable by the original Power Tables");
}

section("table identifiers");
{
	const lines = ["| Item | Qty |", "| --- | --- |", "| a | 1 |", "", "| X | Y |", "| - | - |", "| 1 | 2 |"];
	const plan = planSetTableId(lines, { line: 2, col: 0, expect: null }, "parts");
	const withId = applyPlan(lines, plan);
	eq(tableIdAt(withId, 0), "parts", "a table can be given an ID");
	ok(withId[0].includes('data-tbl="id=parts"'), "stored as an id= token in data-tbl");
	eq(planSetTableId(withId, { line: 6, col: 0, expect: null }, "parts"), null, "IDs are unique within a note");
	eq(planSetTableId(withId, { line: 6, col: 0, expect: null }, "B12"), null, "a cell reference cannot be an ID");
	ok(isValidTableId("部品表") && isValidTableId("sales_2026"), "Japanese and underscore IDs are valid");
	const flagged = applyPlan(withId, planSetTableFlag(withId, { line: 2, col: 0, expect: null }, "striped", true));
	eq(tableIdAt(flagged, 0), "parts", "setting a view flag keeps the ID");
	eq(tableFlagsAt(flagged, { line: 2, col: 0, expect: null }).striped, true, "and the flag is set");
	const renamed = applyPlan(flagged, planSetTableId(flagged, { line: 2, col: 0, expect: null }, null));
	eq(tableIdAt(renamed, 0), null, "an ID can be removed");
	eq(tableFlagsAt(renamed, { line: 2, col: 0, expect: null }).striped, true, "without losing flags");
	const moved = applyPlan(withId, planInsertRow(withId, { line: 2, col: 0, expect: null }, "above"));
	eq(tableIdAt(moved, 0), "parts", "the ID survives a row insert");
	eq(listTables(withId).length, 2, "every table in a note is listed");
}

section("cross-table references");
{
	const doc = [
		'| <span class="ptb" data-tbl="id=price">Item</span> | Price |',
		"| --- | --- |",
		"| bolt | 10 |",
		"| nut | 5 |",
		"",
		"| Item | Qty | Amount |",
		"| --- | --- | --- |",
		"| bolt | 3 | =B2*VLOOKUP(A2,price!A2:B3,2) |",
		"| nut | 4 | =B3*XLOOKUP(A3,price!A2:A3,price!B2:B3) |",
		"| total | | =SUM(C2:C3)+SUM(price!B:B) |",
	];
	const out = doc.slice();
	for (const e of recalcDocument(doc)) out[e.line] = e.text;
	eq(cellAt(out[7], 2), "30", "VLOOKUP into another table by ID");
	eq(cellAt(out[8], 2), "20", "XLOOKUP across tables");
	eq(cellAt(out[9], 2), "65", "whole-column range of another table");
	eq(errOf(() => evalFormula("=nosuch!A1", [["x"]], 5, 5, undefined, { resolve: () => null })), "#REF!", "an unknown table is #REF!");
	eq(errOf(() => evalFormula("=price!A1", [["x"]], 5, 5)), "#REF!", "no context means no other tables");
	eq(formulaSheets("=SUM(a!B2:B3)+[Note]b!C1").length, 2, "qualifiers are listed");
	setNoteTableResolver((note, id) => (note === "Parts list" && id === "bom" ? [["P", "Q"], ["x", "7"]] : null));
	eq(evalFormula("=[Parts list]bom!B2*2", [["h"]], 5, 5, undefined, {
		resolve: (n, id) => (n ? { rows: [["P", "Q"], ["x", "7"]] } : null),
	}), 14, "a table in another note");
	const doc2 = ["| A |", "| - |", "| =[Parts list]bom!B2+1 |"];
	const out2 = doc2.slice();
	for (const e of recalcDocument(doc2)) out2[e.line] = e.text;
	eq(cellAt(out2[2], 0), "8", "the document recalc uses the installed note resolver");
	setNoteTableResolver(null);
	ok(isVolatileFormula("=[N]t!A1") && isVolatileFormula("=TODAY()") && !isVolatileFormula("=SUM(A1:A2)"), "volatile formulas are recognized");
	// a range in this table must not run into an appended table's rows
	eq(
		evalFormula("=COUNTA(A1:A50)+0*COUNTA(x!A1)", [["h"], ["1"]], 9, 9, undefined, { resolve: () => ({ rows: [["q"], ["r"], ["s"]] }) }),
		2,
		"local ranges are clamped to the local table"
	);
	eq(evalFormula("=self!A2", [["h"], ["4"]], 9, 9, undefined, { resolve: () => ({ rows: [], self: true }) }), 4, "a table may name itself");
}

section("reference shifting with qualifiers");
{
	eq(shiftFormulaRefs("=A2+t!A2", { axis: "row", kind: "insert", at: 1 }), "=A3+t!A2", "a local op leaves qualified refs alone");
	eq(shiftFormulaRefs("=A2+t!A2:A4", { axis: "row", kind: "insert", at: 1 }, "\u0001t"), "=A2+t!A3:A5", "a qualified op moves only its table");
	eq(shiftFormulaRefs("=[N]t!A2", { axis: "row", kind: "insert", at: 1 }, "\u0001t"), "=[N]t!A2", "another note's table of the same name is not this one");
	const doc = [
		'| <span class="ptb" data-tbl="id=src">K</span> | V |',
		"| --- | --- |",
		"| a | 1 |",
		"| b | 2 |",
		"",
		"| R |",
		"| --- |",
		'| <span class="ptb" data-f="=src!B3">2</span> |',
	];
	const ins = applyPlan(doc, planInsertRow(doc, { line: 2, col: 0, expect: null }, "above"));
	ok(ins[8].includes('data-f="=src!B4"'), "inserting a row in a named table updates references from other tables");
	const del = applyPlan(doc, planDeleteRow(doc, { line: 3, col: 0, expect: null }));
	ok(del[6].includes("#REF!"), "deleting the referenced row turns the reference into #REF!");
}

section("new functions");
{
	const g = [["h", "v"], ["a", "3"], ["b", "4"]];
	const f = (src: string) => evalFormula(src, g, 9, 9, undefined, { resolve: () => null, now: () => new Date(2026, 11, 21, 9, 5) });
	eq(Math.round((f("=SIN(PI()/2)") as number) * 1e9) / 1e9, 1, "SIN and PI");
	eq(Math.round((f("=COS(0)") as number) * 1e9) / 1e9, 1, "COS");
	eq(Math.round((f("=TAN(PI()/4)") as number) * 1e9) / 1e9, 1, "TAN");
	eq(f("=DEGREES(PI())"), 180, "DEGREES");
	eq(f("=LOG10(1000)"), 3, "LOG10");
	eq(f("=CEILING(2.1,0.5)"), 2.5, "CEILING with significance");
	eq(f("=HLOOKUP('v',A1:B3,3)"), 4, "HLOOKUP");
	eq(f("=TEXTJOIN('-',TRUE(),A2:A3)"), "a-b", "TEXTJOIN");
	eq(f("=SUBSTITUTE('a-b-c','-','/')"), "a/b/c", "SUBSTITUTE all");
	eq(f("=SUBSTITUTE('a-b-c','-','/',2)"), "a-b/c", "SUBSTITUTE nth");
	eq(f("=TODAY()"), "2026-12-21", "TODAY uses the injected clock");
	eq(f("=NOW()"), "2026-12-21 09:05", "NOW");
	eq(f("=DATE(2026,13,1)"), "2027-01-01", "DATE normalizes overflow");
	eq(f("=YEAR(DATE(2025,2,3))"), 2025, "YEAR of a DATE");
	eq(f("=DAYS('2026-03-01','2026-02-01')"), 28, "DAYS");
	eq(f("=NETWORKDAYS('2026-12-21','2026-12-31')"), 9, "NETWORKDAYS skips weekends");
	eq(f("=NETWORKDAYS('2026-12-21','2026-12-31','2026-12-25')"), 8, "and listed holidays");
	eq(f("=WORKDAY('2026-12-25',1)"), "2026-12-28", "WORKDAY steps over a weekend");
	eq(f("=WORKDAY('2026-12-28',-1)"), "2026-12-25", "WORKDAY backwards");
	eq(f("=EOMONTH('2026-02-10',0)"), "2026-02-28", "EOMONTH");
	eq(f("=EDATE('2026-01-31',1)"), "2026-02-28", "EDATE clamps the day");
	eq(f("=WEEKDAY('2026-12-21',2)"), 1, "WEEKDAY Monday = 1");
	eq(f("='2026-12-21'+10"), "2026-12-31", "date plus days");
	eq(f("='2026-12-31'-'2026-12-21'"), 10, "date minus date");
	eq(f("=MAXIFS(B2:B3,A2:A3,'a')"), 3, "MAXIFS");
	eq(f("=LARGE(B2:B3,1)"), 4, "LARGE");
	eq(f("=RANK(3,B2:B3)"), 2, "RANK");
	eq(f("=VALUE('1,234')"), 1234, "VALUE");
	eq(f("=1.5E3"), 1500, "scientific literals in formulas");
	eq(errOf(() => f("=SQRT(-1)")), "#NUM!", "errors still read as Excel's");
	eq(errOf(() => f("=LN(0)")), "#NUM!", "LN domain");
	setFormulaClock(() => new Date(2030, 0, 2));
	const out = ["| d |", "| - |", "| =TODAY() |"];
	const e = recalcDocument(out);
	eq(cellAt(e[0].text, 0), "2030-01-02", "the document recalc uses the formula clock");
	setFormulaClock(() => new Date());
}

section("extended conditional formats");
{
	const doc = [
		"| v |",
		"| --- |",
		"| 5 |",
		"| 9 |",
		"| 5 |",
		"| 1 |",
	];
	const set = (rules: Parameters<typeof planSetColumnRules>[2]) => applyPlan(doc, planSetColumnRules(doc, { line: 2, col: 0, expect: null }, rules));
	const dup = set([{ op: "dup", value: "", bg: "#F00", fg: null }]);
	ok(dup[2].includes("#F00") && dup[4].includes("#F00") && !dup[3].includes("#F00"), "duplicates are colored");
	const mx = set([{ op: "max", value: "", bg: "#0F0", fg: null }]);
	ok(mx[3].includes("#0F0") && !mx[2].includes("#0F0"), "the column maximum is colored");
	const out = set([{ op: "outside", value: "2~8", bg: "#F00", fg: null }]);
	ok(out[3].includes("#F00") && out[5].includes("#F00") && !out[2].includes("#F00"), "values outside a spec range are colored");
	const fm = set([{ op: "formula", value: "=A2>4", bg: "#00F", fg: null }]);
	ok(fm[2].includes("#00F") && fm[3].includes("#00F") && !fm[5].includes("#00F"), "a formula rule is shifted per row");
	eq(parseRuleTags(parseCellContent(fm[0].split("|")[1]).rule!)[0].value, "=A2>4", "formula values survive the tag encoding");
	eq(applyLiveRules(fm).length, 0, "rules are idempotent");
}

section("input validation");
{
	const tSpec = { type: "int" as const, min: "0", max: "10" };
	eq(validateValue("5", tSpec), null, "an integer in range passes");
	ok(validateValue("5.5", tSpec) != null, "a decimal fails an integer rule");
	ok(validateValue("11", tSpec) != null, "out of range fails");
	ok(validateValue("abc", tSpec) != null, "text fails a number rule");
	eq(validateValue("", tSpec), null, "empty passes unless required");
	ok(validateValue("", { type: "any", required: true }) != null, "required");
	ok(validateValue("2026-13-40", { type: "date" }) != null, "a bad date fails");
	ok(validateValue("2025-12-31", { type: "date", min: "2026-01-01" }) != null, "date range");
	ok(validateValue("abcdef", { type: "text", maxLen: 5 }) != null, "length limit");
	eq(validateValue("日本語です", { type: "text", maxLen: 5 }), null, "length counts characters, not bytes");
	ok(validateValue("Maybe", { type: "list" }, ["Yes", "No"]) != null, "list membership");
	eq(validateValue("[x] done", { type: "check" }), null, "checkbox cells pass a checkbox rule");
	eq(validateValue("12 mm", { type: "dec", max: "20" }), null, "units are fine for numeric rules");
	const enc = encodeValidation({ type: "dec", min: "1", formula: "=A2<=B2" });
	ok(!/[;"|]/.test(enc) && enc.split(":").length === 4, "the stored part has the four-field shape and no reserved characters");
	eq(decodeValidation(enc)?.formula, "=A2<=B2", "and decodes");
	eq(withValidation("gt:0:#F00:-", null), "gt:0:#F00:-", "removing validation keeps color rules");
	const doc = ["| min | val |", "| --- | --- |", "| 3 | 5 |", "| 3 | 2 |"];
	const withRule = applyPlan(doc, planSetValidation(doc, { line: 2, col: 1, expect: null }, { type: "dec", formula: "=B2>=A2" }));
	eq(validateCell(withRule, 2, 1), null, "custom condition passes on a good row");
	ok(validateCell(withRule, 3, 1) != null, "and fails on a bad one");
	eq(validateCell(withRule, 3, 1, "4"), null, "a candidate value is checked in place");
	eq(tableViolations(withRule, 2).length, 1, "violations are listed for the table");
	const rules = applyPlan(withRule, planSetColumnRules(withRule, { line: 2, col: 1, expect: null }, [{ op: "gt", value: "4", bg: "#F00", fg: null }]));
	ok(decodeValidation(parseCellContent(rules[0].split("|")[2]).rule) != null, "editing color rules keeps the input rule");
}

section("localization");
{
	eq(missingKeys("ja").length, 0, "every English string has a Japanese translation");
	const extra = Object.keys(JA).filter((k) => !(k in EN));
	eq(extra.length, 0, "and Japanese has no stray keys");
	const ph = (s: string) => (s.match(/\{\d+\}/g) ?? []).filter((x, i, a) => a.indexOf(x) === i);
	const bad = Object.keys(EN).filter((k) => ph(JA[k]).some((p) => !ph(EN[k]).includes(p)));
	eq(bad.join(","), "", "Japanese uses no placeholder English does not supply");
	setLang("ja");
	eq(t("m.sum"), "合計", "Japanese lookup");
	eq(t("e.flt_phrase", t("m.begins_with"), "東"), "東 で始まる", "a condition reads in Japanese order");
	eq(t("e.tab_general"), "全般", "the General section is not the General number format");
	eq(t("v.between", 1, 5), "1 以上 5 以下の値を入力してください。", "placeholders fill");
	setLang("en");
	eq(t("m.sum"), "Sum", "English lookup");
	const g = globalThis as { moment?: unknown };
	g.moment = { locale: () => "ja" };
	eq(resolveLang("auto"), "ja", "auto follows a Japanese Obsidian without localStorage's language key");
	eq(resolveLang("en"), "en", "an explicit choice wins");
	delete g.moment;
	eq(resolveLang("auto"), "en", "auto falls back to English");
	eq(t("no.such.key"), "no.such.key", "an unknown key shows itself");
}
