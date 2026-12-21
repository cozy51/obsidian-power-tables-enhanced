/* Shared test harness: tiny assert helpers so every test file reports into one
   failure count and one exit code. */
import { formulaErrorText } from "../src/cells";

let failures = 0;
let passes = 0;
let quiet = process.env.TEST_VERBOSE !== "1";

export function ok(cond: boolean, label: string): void {
	if (cond) {
		passes++;
		if (!quiet) console.log("  ok - " + label);
	} else {
		failures++;
		console.error("FAIL - " + label);
	}
}

export function eq(got: unknown, want: unknown, label: string): void {
	if (got !== want) console.error(`   got: ${JSON.stringify(got)}\n  want: ${JSON.stringify(want)}`);
	ok(got === want, label);
}

export function section(name: string): void {
	if (!quiet) console.log("# " + name);
}

/** The error code a formula throws, as its Excel name. */
export const errOf = (f: () => unknown): string => {
	try {
		f();
		return "(no error)";
	} catch (e) {
		return formulaErrorText(e);
	}
};

/** Mirrors the vault applier in main.ts: edit line numbers are in original
 *  document space, so walk ascending and carry the shift as you go. */
export function applyPlan(lines: string[], plan: { edits: { line: number; text: string; kind?: string }[] } | null): string[] {
	if (!plan) return lines;
	const out = lines.slice();
	let off = 0;
	for (const e of [...plan.edits].sort((a, b) => a.line - b.line)) {
		const idx = e.line + off;
		if (e.kind === "insert") {
			out.splice(Math.max(0, Math.min(idx, out.length)), 0, e.text);
			off++;
		} else if (e.kind === "delete") {
			if (idx >= 0 && idx < out.length) {
				out.splice(idx, 1);
				off--;
			}
		} else if (idx >= 0 && idx < out.length) {
			out[idx] = e.text;
		}
	}
	return out;
}

export function finish(): void {
	if (failures) {
		console.error(`${failures} failure(s), ${passes} passed`);
		process.exit(1);
	}
	console.log(`All tests passed (${passes}).`);
}
