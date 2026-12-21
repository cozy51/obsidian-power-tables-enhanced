/**
 * From a table grid and a chart spec to plain numbers: series, categories,
 * axis ranges and the statistics some chart types need (histogram bins, box
 * plot quartiles, Pareto cumulative share, trend lines). No DOM here, so all
 * of it is unit-tested under Node.
 */
import { parseNumeric, normalizeText } from "../cells";
import { ChartSpec, DEFAULT_COLORS } from "./spec";

export interface Series {
	name: string;
	values: (number | null)[];
	color: string;
	axis: "y" | "y2";
	kind: "bar" | "line" | "area" | "point";
}

export interface ChartModel {
	spec: ChartSpec;
	categories: string[];
	/** Numeric X values (scatter), aligned with categories. */
	xs: (number | null)[];
	series: Series[];
	/** Warnings to show under the chart (unknown column, no numbers, ...). */
	warnings: string[];
}

/** Column index of a letter (A, AB) or header text; -1 when neither. */
export function resolveColumn(grid: string[][], ref: string): number {
	const r = ref.trim();
	if (!r) return -1;
	const header = grid[0] ?? [];
	const byName = header.findIndex((h) => cellText(h).toLowerCase() === r.toLowerCase());
	if (byName >= 0) return byName;
	if (/^[A-Za-z]{1,2}$/.test(r)) {
		let n = 0;
		for (const ch of r.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
		return n - 1 < header.length ? n - 1 : -1;
	}
	return -1;
}

export function cellText(raw: string): string {
	return normalizeText(raw).replace(/^\[( |x|X)\]\s*/, "").trim();
}

const numOf = (raw: string | undefined): number | null => {
	const n = parseNumeric(raw ?? "");
	return n ? n.value : null;
};

export function buildModel(grid: string[][], spec: ChartSpec, warn: (key: string, ...p: unknown[]) => string = (k) => k): ChartModel {
	const warnings: string[] = [];
	const body = grid.slice(1, Math.max(1, grid.length - spec.skipLast));
	const xc = resolveColumn(grid, spec.x);
	if (spec.x && xc < 0) warnings.push(warn("c.warn_column", spec.x));
	const categories = body.map((row, i) => (xc >= 0 ? cellText(row[xc] ?? "") : String(i + 1)));
	const xs = body.map((row, i) => (xc >= 0 ? numOf(row[xc]) : i + 1));
	const colors = spec.colors.length ? spec.colors : DEFAULT_COLORS;
	const series: Series[] = [];
	spec.y.forEach((ref, k) => {
		const c = resolveColumn(grid, ref);
		if (c < 0) {
			warnings.push(warn("c.warn_column", ref));
			return;
		}
		const name = cellText(grid[0]?.[c] ?? ref) || ref;
		const isY2 = spec.y2.some((r) => resolveColumn(grid, r) === c);
		const asLine = spec.lines.some((r) => resolveColumn(grid, r) === c);
		let kind: Series["kind"] = "bar";
		if (spec.type === "line" || spec.type === "radar") kind = "line";
		else if (spec.type === "area") kind = "area";
		else if (spec.type === "scatter") kind = "point";
		else if (spec.type === "combo") kind = asLine ? "line" : "bar";
		series.push({
			name,
			values: body.map((row) => numOf(row[c])),
			color: colors[k % colors.length],
			axis: isY2 ? "y2" : "y",
			kind,
		});
	});
	if (series.length && series.every((s) => s.values.every((v) => v == null))) warnings.push(warn("c.warn_no_numbers"));
	return { spec, categories, xs, series, warnings };
}

/* ---------------- statistics ---------------- */

export interface Bin {
	lo: number;
	hi: number;
	count: number;
}

/** Equal-width bins; count 0 picks Sturges' rule. The last bin is closed. */
export function histogram(values: number[], count = 0): Bin[] {
	const v = values.filter((x) => isFinite(x));
	if (!v.length) return [];
	const lo = Math.min(...v);
	const hi = Math.max(...v);
	const k = count > 0 ? count : Math.max(1, Math.ceil(Math.log2(v.length) + 1));
	if (lo === hi) return [{ lo, hi, count: v.length }];
	const w = (hi - lo) / k;
	const bins: Bin[] = Array.from({ length: k }, (_, i) => ({ lo: lo + i * w, hi: lo + (i + 1) * w, count: 0 }));
	for (const x of v) bins[Math.min(k - 1, Math.floor((x - lo) / w))].count++;
	return bins;
}

export interface BoxStats {
	min: number;
	q1: number;
	median: number;
	q3: number;
	max: number;
	/** Whisker ends (1.5 IQR, clamped to data). */
	lo: number;
	hi: number;
	outliers: number[];
	mean: number;
	n: number;
}

/** Quartile by linear interpolation (Excel's QUARTILE.INC). */
export function quantile(sorted: number[], p: number): number {
	if (!sorted.length) return NaN;
	const pos = (sorted.length - 1) * p;
	const b = Math.floor(pos);
	const rest = pos - b;
	return sorted[b + 1] !== undefined ? sorted[b] + rest * (sorted[b + 1] - sorted[b]) : sorted[b];
}

export function boxStats(values: number[]): BoxStats | null {
	const s = values.filter((x) => isFinite(x)).sort((a, b) => a - b);
	if (!s.length) return null;
	const q1 = quantile(s, 0.25);
	const q3 = quantile(s, 0.75);
	const iqr = q3 - q1;
	const loF = q1 - 1.5 * iqr;
	const hiF = q3 + 1.5 * iqr;
	const inside = s.filter((x) => x >= loF && x <= hiF);
	return {
		min: s[0],
		q1,
		median: quantile(s, 0.5),
		q3,
		max: s[s.length - 1],
		lo: inside[0] ?? s[0],
		hi: inside[inside.length - 1] ?? s[s.length - 1],
		outliers: s.filter((x) => x < loF || x > hiF),
		mean: s.reduce((a, b) => a + b, 0) / s.length,
		n: s.length,
	};
}

/** Sorted descending with cumulative share (0..1), for a Pareto chart. */
export function pareto(categories: string[], values: (number | null)[]): { cat: string; value: number; cum: number }[] {
	const items = categories.map((cat, i) => ({ cat, value: values[i] ?? 0 })).filter((x) => x.value > 0);
	items.sort((a, b) => b.value - a.value);
	const total = items.reduce((a, b) => a + b.value, 0) || 1;
	let run = 0;
	return items.map((x) => {
		run += x.value;
		return { ...x, cum: run / total };
	});
}

export interface Fit {
	/** y for a given x. */
	at(x: number): number;
	r2: number;
	label: string;
}

function r2Of(xs: number[], ys: number[], f: (x: number) => number): number {
	const mean = ys.reduce((a, b) => a + b, 0) / ys.length;
	let ssr = 0;
	let sst = 0;
	for (let i = 0; i < xs.length; i++) {
		ssr += (ys[i] - f(xs[i])) ** 2;
		sst += (ys[i] - mean) ** 2;
	}
	return sst ? 1 - ssr / sst : 1;
}

const fmt = (v: number) => {
	const a = Math.abs(v);
	return a !== 0 && (a < 1e-3 || a >= 1e6) ? v.toExponential(3) : String(Math.round(v * 10000) / 10000);
};

/** Least-squares trend line through (x, y) points. */
export function fitTrend(kind: "linear" | "poly2" | "exp" | "log", pts: { x: number; y: number }[]): Fit | null {
	const p = pts.filter((q) => isFinite(q.x) && isFinite(q.y));
	if (p.length < (kind === "poly2" ? 3 : 2)) return null;
	const xs = p.map((q) => q.x);
	const ys = p.map((q) => q.y);
	const lin = (X: number[], Y: number[]) => {
		const n = X.length;
		const sx = X.reduce((a, b) => a + b, 0);
		const sy = Y.reduce((a, b) => a + b, 0);
		const sxx = X.reduce((a, b) => a + b * b, 0);
		const sxy = X.reduce((a, b, i) => a + b * Y[i], 0);
		const den = n * sxx - sx * sx;
		if (!den) return null;
		const b = (n * sxy - sx * sy) / den;
		return { a: (sy - b * sx) / n, b };
	};
	if (kind === "linear") {
		const c = lin(xs, ys);
		if (!c) return null;
		const f = (x: number) => c.a + c.b * x;
		return { at: f, r2: r2Of(xs, ys, f), label: `y = ${fmt(c.b)}x ${c.a < 0 ? "-" : "+"} ${fmt(Math.abs(c.a))}` };
	}
	if (kind === "exp") {
		if (ys.some((y) => y <= 0)) return null;
		const c = lin(xs, ys.map(Math.log));
		if (!c) return null;
		const f = (x: number) => Math.exp(c.a) * Math.exp(c.b * x);
		return { at: f, r2: r2Of(xs, ys, f), label: `y = ${fmt(Math.exp(c.a))}e^(${fmt(c.b)}x)` };
	}
	if (kind === "log") {
		if (xs.some((x) => x <= 0)) return null;
		const c = lin(xs.map(Math.log), ys);
		if (!c) return null;
		const f = (x: number) => c.a + c.b * Math.log(x);
		return { at: f, r2: r2Of(xs, ys, f), label: `y = ${fmt(c.b)}ln(x) ${c.a < 0 ? "-" : "+"} ${fmt(Math.abs(c.a))}` };
	}
	// quadratic: solve the 3x3 normal equations
	const S = (k: number) => xs.reduce((a, x) => a + x ** k, 0);
	const T = (k: number) => xs.reduce((a, x, i) => a + x ** k * ys[i], 0);
	const M = [
		[p.length, S(1), S(2), T(0)],
		[S(1), S(2), S(3), T(1)],
		[S(2), S(3), S(4), T(2)],
	];
	for (let i = 0; i < 3; i++) {
		let piv = i;
		for (let r = i + 1; r < 3; r++) if (Math.abs(M[r][i]) > Math.abs(M[piv][i])) piv = r;
		[M[i], M[piv]] = [M[piv], M[i]];
		if (!M[i][i]) return null;
		for (let r = 0; r < 3; r++) {
			if (r === i) continue;
			const f = M[r][i] / M[i][i];
			for (let c = i; c < 4; c++) M[r][c] -= f * M[i][c];
		}
	}
	const c0 = M[0][3] / M[0][0];
	const c1 = M[1][3] / M[1][1];
	const c2 = M[2][3] / M[2][2];
	const f = (x: number) => c0 + c1 * x + c2 * x * x;
	return { at: f, r2: r2Of(xs, ys, f), label: `y = ${fmt(c2)}x² ${c1 < 0 ? "-" : "+"} ${fmt(Math.abs(c1))}x ${c0 < 0 ? "-" : "+"} ${fmt(Math.abs(c0))}` };
}

export function movingAverage(values: (number | null)[], period = 3): (number | null)[] {
	return values.map((_, i) => {
		if (i < period - 1) return null;
		const win = values.slice(i - period + 1, i + 1);
		if (win.some((v) => v == null)) return null;
		return (win as number[]).reduce((a, b) => a + b, 0) / period;
	});
}

/* ---------------- axes ---------------- */

/** "Nice" tick values covering [lo, hi], about `target` of them. */
export function niceTicks(lo: number, hi: number, target = 5): number[] {
	if (!isFinite(lo) || !isFinite(hi)) return [0, 1];
	if (lo === hi) {
		const d = lo === 0 ? 1 : Math.abs(lo) * 0.1;
		lo -= d;
		hi += d;
	}
	const span = hi - lo;
	const raw = span / Math.max(1, target);
	const mag = Math.pow(10, Math.floor(Math.log10(raw)));
	const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= target + 1) ?? 10 * mag;
	const first = Math.floor(lo / step) * step;
	const out: number[] = [];
	for (let v = first; v <= hi + step * 1e-9; v += step) out.push(Math.round(v / step) * step);
	if (out[out.length - 1] < hi - step * 1e-9) out.push(out[out.length - 1] + step);
	return out.map((v) => Number(v.toPrecision(12)));
}

/** Decade ticks for a log axis. */
export function logTicks(lo: number, hi: number): number[] {
	const a = Math.floor(Math.log10(Math.max(lo, 1e-12)));
	const b = Math.ceil(Math.log10(Math.max(hi, 1e-12)));
	const out: number[] = [];
	for (let e = a; e <= Math.max(b, a + 1); e++) out.push(Number(Math.pow(10, e).toPrecision(12)));
	return out;
}

export function extent(values: (number | null)[], includeZero: boolean): [number, number] {
	const v = values.filter((x): x is number => x != null && isFinite(x));
	if (!v.length) return [0, 1];
	let lo = Math.min(...v);
	let hi = Math.max(...v);
	if (includeZero) {
		lo = Math.min(0, lo);
		hi = Math.max(0, hi);
	}
	return [lo, hi];
}

/** Short tick label: thousands grouping, at most four decimals. */
export function tickLabel(v: number): string {
	const a = Math.abs(v);
	if (a !== 0 && (a < 1e-3 || a >= 1e9)) return v.toExponential(1);
	return v.toLocaleString("en-US", { maximumFractionDigits: 4 });
}
