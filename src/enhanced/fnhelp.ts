/**
 * Formula help for the formula bar: each function's argument signature, a
 * description (in the language files, key f.NAME) and which argument the
 * caret is in, so the bar can show Excel's argument tooltip.
 */
import { t, hasKey } from "../i18n";

/** Argument signatures, written the same way in every language. */
export const FN_SIGNATURES: Record<string, string> = {
	ABS: "ABS(number)",
	ACOS: "ACOS(number)",
	AND: "AND(logical1, [logical2], …)",
	ASIN: "ASIN(number)",
	ATAN: "ATAN(number)",
	ATAN2: "ATAN2(x, y)",
	AVERAGE: "AVERAGE(number1, [number2], …)",
	AVERAGEIF: "AVERAGEIF(range, criteria, [average_range])",
	AVERAGEIFS: "AVERAGEIFS(average_range, range1, criteria1, …)",
	AVG: "AVG(number1, [number2], …)",
	CEILING: "CEILING(number, [significance])",
	CONCAT: "CONCAT(text1, [text2], …)",
	COS: "COS(angle)",
	COUNT: "COUNT(value1, [value2], …)",
	COUNTA: "COUNTA(value1, [value2], …)",
	COUNTBLANK: "COUNTBLANK(range)",
	COUNTIF: "COUNTIF(range, criteria)",
	COUNTIFS: "COUNTIFS(range1, criteria1, …)",
	DATE: "DATE(year, month, day)",
	DAY: "DAY(date)",
	DAYS: "DAYS(end_date, start_date)",
	DEGREES: "DEGREES(angle)",
	EDATE: "EDATE(start_date, months)",
	EOMONTH: "EOMONTH(start_date, months)",
	EXP: "EXP(number)",
	FALSE: "FALSE()",
	FIND: "FIND(find_text, within_text, [start])",
	FLOOR: "FLOOR(number, [significance])",
	HLOOKUP: "HLOOKUP(lookup_value, range, row_index, [approximate])",
	HOUR: "HOUR(time)",
	IF: "IF(condition, value_if_true, [value_if_false])",
	IFERROR: "IFERROR(value, value_if_error)",
	IFS: "IFS(condition1, value1, [condition2, value2], …)",
	INDEX: "INDEX(range, row, [column])",
	INT: "INT(number)",
	LARGE: "LARGE(range, k)",
	LEFT: "LEFT(text, [count])",
	LEN: "LEN(text)",
	LN: "LN(number)",
	LOG: "LOG(number, [base])",
	LOG10: "LOG10(number)",
	LOWER: "LOWER(text)",
	MATCH: "MATCH(lookup_value, range, [match_type])",
	MAX: "MAX(number1, [number2], …)",
	MAXIFS: "MAXIFS(max_range, range1, criteria1, …)",
	MEDIAN: "MEDIAN(number1, [number2], …)",
	MID: "MID(text, start, count)",
	MIN: "MIN(number1, [number2], …)",
	MINIFS: "MINIFS(min_range, range1, criteria1, …)",
	MINUTE: "MINUTE(time)",
	MOD: "MOD(number, divisor)",
	MONTH: "MONTH(date)",
	NETWORKDAYS: "NETWORKDAYS(start_date, end_date, [holidays])",
	NOT: "NOT(logical)",
	NOW: "NOW()",
	OR: "OR(logical1, [logical2], …)",
	PI: "PI()",
	POWER: "POWER(number, power)",
	PRODUCT: "PRODUCT(number1, [number2], …)",
	PROPER: "PROPER(text)",
	RADIANS: "RADIANS(angle)",
	RANK: "RANK(number, range, [ascending])",
	REPT: "REPT(text, times)",
	RIGHT: "RIGHT(text, [count])",
	ROUND: "ROUND(number, digits)",
	ROUNDDOWN: "ROUNDDOWN(number, digits)",
	ROUNDUP: "ROUNDUP(number, digits)",
	SEARCH: "SEARCH(find_text, within_text, [start])",
	SECOND: "SECOND(time)",
	SIGN: "SIGN(number)",
	SIN: "SIN(angle)",
	SMALL: "SMALL(range, k)",
	SPARKLINE: "SPARKLINE(range)",
	SQRT: "SQRT(number)",
	STDEV: "STDEV(number1, [number2], …)",
	STDEVP: "STDEVP(number1, [number2], …)",
	SUBSTITUTE: "SUBSTITUTE(text, old_text, new_text, [instance])",
	SUBTOTAL: "SUBTOTAL(function_num, range)",
	SUM: "SUM(number1, [number2], …)",
	SUMIF: "SUMIF(range, criteria, [sum_range])",
	SUMIFS: "SUMIFS(sum_range, range1, criteria1, …)",
	SUMPRODUCT: "SUMPRODUCT(range1, [range2], …)",
	SWITCH: "SWITCH(expression, value1, result1, …, [default])",
	TAN: "TAN(angle)",
	TEXTJOIN: "TEXTJOIN(delimiter, ignore_empty, text1, …)",
	TODAY: "TODAY()",
	TRIM: "TRIM(text)",
	TRUE: "TRUE()",
	UPPER: "UPPER(text)",
	VALUE: "VALUE(text)",
	VAR: "VAR(number1, [number2], …)",
	VARP: "VARP(number1, [number2], …)",
	VLOOKUP: "VLOOKUP(lookup_value, range, column_index, [approximate])",
	WEEKDAY: "WEEKDAY(date, [type])",
	WORKDAY: "WORKDAY(start_date, days, [holidays])",
	XLOOKUP: "XLOOKUP(lookup_value, lookup_range, return_range, [if_not_found])",
	YEAR: "YEAR(date)",
};

export function fnDescription(name: string): string {
	return hasKey(`f.${name}`) ? t(`f.${name}`) : "";
}

/** The innermost function call around the caret and the 0-based argument the
 *  caret is in, or null outside any call. Quoted text is skipped. */
export function activeCall(text: string, caret: number): { name: string; arg: number } | null {
	const stack: { name: string; arg: number }[] = [];
	let quote: string | null = null;
	const src = text.slice(0, caret);
	for (let i = 0; i < src.length; i++) {
		const ch = src[i];
		if (quote) {
			if (ch === quote) quote = null;
			continue;
		}
		if (ch === '"' || ch === "'") {
			quote = ch;
		} else if (ch === "(") {
			const name = /([A-Za-z][A-Za-z0-9]*)\s*$/.exec(src.slice(0, i))?.[1]?.toUpperCase() ?? "";
			stack.push({ name, arg: 0 });
		} else if (ch === ")") {
			stack.pop();
		} else if (ch === "," && stack.length) {
			stack[stack.length - 1].arg++;
		}
	}
	for (let k = stack.length - 1; k >= 0; k--) if (stack[k].name) return stack[k];
	return null;
}

/** The signature split into its arguments, with the active one marked, for
 *  rendering as "SUM(number1, **[number2]**, …)". A variadic tail ("…") keeps
 *  the last named argument highlighted. */
export function signatureParts(name: string, arg: number): { head: string; args: { text: string; active: boolean }[] } | null {
	const sig = FN_SIGNATURES[name];
	if (!sig) return null;
	const inner = sig.slice(sig.indexOf("(") + 1, sig.lastIndexOf(")"));
	const args = inner ? inner.split(/,\s*/) : [];
	let active = arg;
	if (active >= args.length) {
		const dots = args.lastIndexOf("…");
		active = dots > 0 ? dots - 1 : args.length - 1;
	} else if (args[active] === "…") active = Math.max(0, active - 1);
	return { head: name, args: args.map((text, i) => ({ text, active: i === active })) };
}
