/**
 * Chart drawing as a plain node tree ({tag, attrs, children}). Turning the tree
 * into DOM happens in render.ts with createElementNS, so no HTML string is ever
 * parsed, and the tree itself can be inspected by tests. Colors of text, axes
 * and grid lines come from Obsidian's CSS variables, so a chart follows the
 * light, dark or Minimal theme it is shown in.
 */
import {
	ChartModel,
	Series,
	boxStats,
	extent,
	fitTrend,
	histogram,
	logTicks,
	movingAverage,
	niceTicks,
	pareto,
	tickLabel,
} from "./model";
import { DEFAULT_COLORS } from "./spec";

export interface VNode {
	tag: string;
	attrs: Record<string, string | number>;
	children?: VNode[];
	text?: string;
}

const el = (tag: string, attrs: Record<string, string | number> = {}, children?: VNode[], text?: string): VNode => ({
	tag,
	attrs,
	children,
	text,
});
const TXT = "var(--text-normal)";
const MUTED = "var(--text-muted)";
const GRID = "var(--background-modifier-border)";
const dash = (s: string) => (s === "dashed" ? "6 4" : s === "dotted" ? "2 3" : "");

type Scale = { map: (v: number) => number; ticks: number[]; lo: number; hi: number; log: boolean };

function linScale(lo: number, hi: number, p0: number, p1: number, log: boolean, fixLo: number | null, fixHi: number | null): Scale {
	if (log) {
		const l = Math.max(fixLo ?? lo, 1e-12);
		const h = Math.max(fixHi ?? hi, l * 10);
		const ticks = logTicks(l, h);
		const a = Math.log10(ticks[0]);
		const b = Math.log10(ticks[ticks.length - 1]);
		return { map: (v) => p0 + ((Math.log10(Math.max(v, 1e-12)) - a) / (b - a || 1)) * (p1 - p0), ticks, lo: ticks[0], hi: ticks[ticks.length - 1], log };
	}
	const ticks = niceTicks(fixLo ?? lo, fixHi ?? hi);
	const a = fixLo ?? ticks[0];
	const b = fixHi ?? ticks[ticks.length - 1];
	const shown = ticks.filter((t) => t >= a - 1e-9 && t <= b + 1e-9);
	return { map: (v) => p0 + ((v - a) / (b - a || 1)) * (p1 - p0), ticks: shown, lo: a, hi: b, log };
}

interface Frame {
	w: number;
	h: number;
	left: number;
	right: number;
	top: number;
	bottom: number;
}

function frameFor(m: ChartModel, hasY2: boolean): Frame {
	const s = m.spec;
	const legendSpace = s.legend === "none" ? 0 : s.legend === "right" ? 0 : 22;
	return {
		w: s.width,
		h: s.height,
		left: 56 + (s.yTitle ? 16 : 0),
		right: s.width - (hasY2 ? 56 + (s.y2Title ? 16 : 0) : 16) - (s.legend === "right" ? 120 : 0),
		top: (s.title ? 34 : 12) + (s.legend === "top" ? legendSpace : 0),
		bottom: s.height - 34 - (s.xTitle ? 16 : 0) - (s.legend === "bottom" ? legendSpace : 0),
	};
}

function titles(m: ChartModel, f: Frame, hasY2: boolean): VNode[] {
	const s = m.spec;
	const out: VNode[] = [];
	if (s.title) out.push(el("text", { x: f.w / 2, y: 20, "text-anchor": "middle", "font-size": 15, "font-weight": 600, fill: TXT }, undefined, s.title));
	if (s.xTitle) out.push(el("text", { x: (f.left + f.right) / 2, y: f.bottom + 44, "text-anchor": "middle", "font-size": 12, fill: MUTED }, undefined, s.xTitle));
	const yt = s.yTitle + (s.yUnit ? ` [${s.yUnit}]` : "");
	if (yt) {
		const cy = (f.top + f.bottom) / 2;
		out.push(el("text", { x: 14, y: cy, "text-anchor": "middle", "font-size": 12, fill: MUTED, transform: `rotate(-90 14 ${cy})` }, undefined, yt));
	}
	if (hasY2 && s.y2Title) {
		const cy = (f.top + f.bottom) / 2;
		const x = f.right + 50;
		out.push(el("text", { x, y: cy, "text-anchor": "middle", "font-size": 12, fill: MUTED, transform: `rotate(90 ${x} ${cy})` }, undefined, s.y2Title));
	}
	return out;
}

function legend(m: ChartModel, f: Frame, items: { name: string; color: string; line?: boolean }[]): VNode[] {
	const pos = m.spec.legend;
	if (pos === "none" || !items.length) return [];
	const out: VNode[] = [];
	if (pos === "right") {
		items.forEach((it, i) => {
			const y = f.top + 8 + i * 18;
			const x = f.w - 124;
			out.push(swatch(x, y, it), el("text", { x: x + 18, y: y + 4, "font-size": 11, fill: TXT }, undefined, it.name));
		});
		return out;
	}
	const y = pos === "top" ? (m.spec.title ? 38 : 14) : f.h - 10;
	const widths = items.map((it) => 24 + Math.min(160, it.name.length * 7.5));
	let x = Math.max(4, (f.w - widths.reduce((a, b) => a + b, 0)) / 2);
	items.forEach((it, i) => {
		out.push(swatch(x, y - 4, it), el("text", { x: x + 16, y, "font-size": 11, fill: TXT }, undefined, it.name));
		x += widths[i];
	});
	return out;
}

function swatch(x: number, y: number, it: { color: string; line?: boolean }): VNode {
	return it.line
		? el("line", { x1: x, y1: y, x2: x + 12, y2: y, stroke: it.color, "stroke-width": 2.5 })
		: el("rect", { x, y: y - 5, width: 12, height: 10, fill: it.color, rx: 2 });
}

function yAxis(sc: Scale, f: Frame, side: "left" | "right", unit = ""): VNode[] {
	const out: VNode[] = [];
	const x = side === "left" ? f.left : f.right;
	for (const t of sc.ticks) {
		const y = sc.map(t);
		if (side === "left") out.push(el("line", { x1: f.left, x2: f.right, y1: y, y2: y, stroke: GRID, "stroke-width": 1 }));
		out.push(
			el(
				"text",
				{ x: side === "left" ? x - 6 : x + 6, y: y + 4, "text-anchor": side === "left" ? "end" : "start", "font-size": 11, fill: MUTED },
				undefined,
				tickLabel(t) + unit
			)
		);
	}
	out.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: MUTED, "stroke-width": 1 }));
	return out;
}

function catAxis(cats: string[], f: Frame, band: number): VNode[] {
	const out: VNode[] = [el("line", { x1: f.left, x2: f.right, y1: f.bottom, y2: f.bottom, stroke: MUTED, "stroke-width": 1 })];
	const every = Math.max(1, Math.ceil(cats.length / Math.max(1, (f.right - f.left) / 48)));
	cats.forEach((c, i) => {
		if (i % every) return;
		const x = f.left + band * (i + 0.5);
		const label = c.length > 14 ? c.slice(0, 13) + "…" : c;
		out.push(el("text", { x, y: f.bottom + 16, "text-anchor": "middle", "font-size": 11, fill: MUTED }, undefined, label));
	});
	return out;
}

function refLines(m: ChartModel, f: Frame, sy: Scale, sx?: Scale): VNode[] {
	const out: VNode[] = [];
	for (const r of m.spec.refLines) {
		const color = r.color ?? "#E45756";
		if (r.axis === "x" && sx) {
			const x = sx.map(r.value);
			if (x < f.left || x > f.right) continue;
			out.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: color, "stroke-width": 1.5, "stroke-dasharray": "5 3" }));
			out.push(el("text", { x: x + 3, y: f.top + 10, "font-size": 10, fill: color }, undefined, r.label));
			continue;
		}
		const y = sy.map(r.value);
		if (y < f.top - 1 || y > f.bottom + 1) continue;
		out.push(el("line", { x1: f.left, x2: f.right, y1: y, y2: y, stroke: color, "stroke-width": 1.5, "stroke-dasharray": "5 3" }));
		out.push(el("text", { x: f.right - 4, y: y - 4, "text-anchor": "end", "font-size": 10, fill: color }, undefined, `${r.label} (${tickLabel(r.value)})`));
	}
	return out;
}

function pathOf(pts: ({ x: number; y: number } | null)[]): string {
	let d = "";
	let pen = false;
	for (const p of pts) {
		if (!p) {
			pen = false;
			continue;
		}
		d += `${pen ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
		pen = true;
	}
	return d;
}

function trendNodes(m: ChartModel, pts: { x: number; y: number }[], sx: (v: number) => number, sy: (v: number) => number, xlo: number, xhi: number, color: string): VNode[] {
	const kind = m.spec.trend;
	if (kind === "none" || kind === "movavg") return [];
	const fit = fitTrend(kind, pts);
	if (!fit) return [];
	const n = 40;
	const line: { x: number; y: number }[] = [];
	for (let i = 0; i <= n; i++) {
		const x = xlo + ((xhi - xlo) * i) / n;
		const y = fit.at(x);
		if (isFinite(y)) line.push({ x: sx(x), y: sy(y) });
	}
	return [
		el("path", { d: pathOf(line), fill: "none", stroke: color, "stroke-width": 1.5, "stroke-dasharray": "4 3", opacity: 0.9 }),
		el("text", { x: sx(xhi) - 4, y: sy(fit.at(xhi)) - 6, "text-anchor": "end", "font-size": 10, fill: color }, undefined, `${fit.label}  R²=${fit.r2.toFixed(3)}`),
	];
}

/* ---------------- chart kinds ---------------- */

function cartesian(m: ChartModel): VNode[] {
	const s = m.spec;
	const ser = m.series;
	const left = ser.filter((x) => x.axis === "y");
	const right = ser.filter((x) => x.axis === "y2");
	const hasY2 = right.length > 0;
	const f = frameFor(m, hasY2);
	const stacked = s.type === "stacked";
	const barish = (x: Series) => x.kind === "bar";
	let lv: (number | null)[] = left.flatMap((x) => x.values);
	if (stacked) {
		lv = m.categories.flatMap((_, i) => {
			let pos = 0;
			let neg = 0;
			for (const x of left) {
				const v = x.values[i] ?? 0;
				if (v >= 0) pos += v;
				else neg += v;
			}
			return [pos, neg];
		});
	}
	lv = lv.concat(s.refLines.filter((r) => r.axis !== "x").map((r) => r.value));
	const [lo, hi] = extent(lv, !s.logY && (left.some(barish) || s.type === "area"));
	const sy = linScale(lo, hi, f.bottom, f.top, s.logY, s.yMin, s.yMax);
	const [lo2, hi2] = extent(right.flatMap((x) => x.values), right.some(barish));
	const sy2 = linScale(lo2, hi2, f.bottom, f.top, false, null, null);
	const nodes: VNode[] = [...titles(m, f, hasY2), ...yAxis(sy, f, "left", "")];
	if (hasY2) nodes.push(...yAxis(sy2, f, "right"));
	const n = Math.max(1, m.categories.length);
	const band = (f.right - f.left) / n;
	nodes.push(...catAxis(m.categories, f, band));
	const bars = ser.filter(barish);
	const bw = stacked ? band * 0.6 : (band * 0.75) / Math.max(1, bars.length);
	const base = (scale: Scale) => scale.map(scale.log ? scale.lo : Math.max(scale.lo, Math.min(0, scale.hi)));
	const clip = (y: number) => Math.max(f.top, Math.min(f.bottom, y));
	const posAcc = new Array<number>(n).fill(0);
	const negAcc = new Array<number>(n).fill(0);
	bars.forEach((x, k) => {
		const scale = x.axis === "y2" ? sy2 : sy;
		x.values.forEach((v, i) => {
			if (v == null) return;
			let y0: number;
			let y1: number;
			let bx: number;
			if (stacked) {
				const acc = v >= 0 ? posAcc : negAcc;
				y0 = scale.map(acc[i]);
				acc[i] += v;
				y1 = scale.map(acc[i]);
				bx = f.left + band * i + (band - bw) / 2;
			} else {
				y0 = base(scale);
				y1 = scale.map(v);
				bx = f.left + band * i + band * 0.125 + bw * k;
			}
			const top = clip(Math.min(y0, y1));
			const h = Math.abs(clip(y1) - clip(y0));
			nodes.push(el("rect", { x: bx, y: top, width: Math.max(1, bw - 1), height: Math.max(0, h), fill: x.color, rx: 1.5 }, [el("title", {}, undefined, `${x.name} / ${m.categories[i]}: ${tickLabel(v)}`)]));
		});
	});
	for (const x of ser.filter((q) => !barish(q))) {
		const scale = x.axis === "y2" ? sy2 : sy;
		const pts = x.values.map((v, i) => (v == null ? null : { x: f.left + band * (i + 0.5), y: clip(scale.map(v)) }));
		if (x.kind === "area") {
			const real = pts.filter((p): p is { x: number; y: number } => !!p);
			if (real.length) {
				const b0 = base(scale);
				nodes.push(el("path", { d: `${pathOf(real)}L${real[real.length - 1].x},${b0}L${real[0].x},${b0}Z`, fill: x.color, opacity: 0.25 }));
			}
		}
		nodes.push(el("path", { d: pathOf(pts), fill: "none", stroke: x.color, "stroke-width": 2, "stroke-dasharray": dash(s.lineStyle) }));
		if (s.markers) {
			pts.forEach((p, i) => {
				if (p) nodes.push(el("circle", { cx: p.x, cy: p.y, r: 3, fill: x.color }, [el("title", {}, undefined, `${x.name} / ${m.categories[i]}: ${tickLabel(x.values[i] as number)}`)]));
			});
		}
	}
	// trend lines and moving averages follow the first left series, against row position
	const first = left[0];
	if (first && s.trend !== "none") {
		if (s.trend === "movavg") {
			const ma = movingAverage(first.values, 3);
			nodes.push(el("path", { d: pathOf(ma.map((v, i) => (v == null ? null : { x: f.left + band * (i + 0.5), y: clip(sy.map(v)) }))), fill: "none", stroke: MUTED, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
		} else {
			const pts = first.values.map((v, i) => ({ x: i + 1, y: v as number })).filter((p) => p.y != null);
			nodes.push(...trendNodes(m, pts, (x) => f.left + band * (x - 0.5), (y) => clip(sy.map(y)), 1, n, MUTED));
		}
	}
	nodes.push(...refLines(m, f, sy));
	nodes.push(...legend(m, f, ser.map((x) => ({ name: x.name + (x.axis === "y2" ? " (→)" : ""), color: x.color, line: !barish(x) }))));
	return nodes;
}

function hbar(m: ChartModel): VNode[] {
	const s = m.spec;
	const f = frameFor(m, false);
	f.left = Math.max(f.left, 90);
	const vals = m.series.flatMap((x) => x.values).concat(s.refLines.map((r) => r.value));
	const [lo, hi] = extent(vals, true);
	const sx = linScale(lo, hi, f.left, f.right, s.logY, s.yMin, s.yMax);
	const n = Math.max(1, m.categories.length);
	const band = (f.bottom - f.top) / n;
	const bh = (band * 0.75) / Math.max(1, m.series.length);
	const nodes: VNode[] = [...titles(m, f, false)];
	for (const t of sx.ticks) {
		const x = sx.map(t);
		nodes.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: GRID }));
		nodes.push(el("text", { x, y: f.bottom + 16, "text-anchor": "middle", "font-size": 11, fill: MUTED }, undefined, tickLabel(t)));
	}
	m.categories.forEach((c, i) => {
		nodes.push(el("text", { x: f.left - 6, y: f.top + band * (i + 0.5) + 4, "text-anchor": "end", "font-size": 11, fill: MUTED }, undefined, c.length > 14 ? c.slice(0, 13) + "…" : c));
	});
	const x0 = sx.map(sx.log ? sx.lo : Math.max(sx.lo, Math.min(0, sx.hi)));
	m.series.forEach((ser, k) => {
		ser.values.forEach((v, i) => {
			if (v == null) return;
			const x1 = Math.max(f.left, Math.min(f.right, sx.map(v)));
			nodes.push(el("rect", { x: Math.min(x0, x1), y: f.top + band * i + band * 0.125 + bh * k, width: Math.abs(x1 - x0), height: Math.max(1, bh - 1), fill: ser.color, rx: 1.5 }, [el("title", {}, undefined, `${ser.name} / ${m.categories[i]}: ${tickLabel(v)}`)]));
		});
	});
	for (const r of s.refLines) {
		const x = sx.map(r.value);
		const color = r.color ?? "#E45756";
		nodes.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: color, "stroke-width": 1.5, "stroke-dasharray": "5 3" }));
		nodes.push(el("text", { x: x + 3, y: f.top + 10, "font-size": 10, fill: color }, undefined, r.label));
	}
	nodes.push(el("line", { x1: f.left, x2: f.left, y1: f.top, y2: f.bottom, stroke: MUTED }));
	nodes.push(...legend(m, f, m.series.map((x) => ({ name: x.name, color: x.color }))));
	return nodes;
}

function scatter(m: ChartModel): VNode[] {
	const s = m.spec;
	const f = frameFor(m, false);
	const xs = m.xs;
	const allY = m.series.flatMap((x) => x.values).concat(s.refLines.filter((r) => r.axis !== "x").map((r) => r.value));
	const [xlo, xhi] = extent(xs.concat(s.refLines.filter((r) => r.axis === "x").map((r) => r.value)), false);
	const [ylo, yhi] = extent(allY, false);
	const sx = linScale(xlo, xhi, f.left, f.right, s.logX, s.xMin, s.xMax);
	const sy = linScale(ylo, yhi, f.bottom, f.top, s.logY, s.yMin, s.yMax);
	const nodes: VNode[] = [...titles(m, f, false), ...yAxis(sy, f, "left")];
	nodes.push(el("line", { x1: f.left, x2: f.right, y1: f.bottom, y2: f.bottom, stroke: MUTED }));
	for (const t of sx.ticks) {
		const x = sx.map(t);
		nodes.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: GRID }));
		nodes.push(el("text", { x, y: f.bottom + 16, "text-anchor": "middle", "font-size": 11, fill: MUTED }, undefined, tickLabel(t)));
	}
	for (const ser of m.series) {
		const pts: { x: number; y: number }[] = [];
		ser.values.forEach((v, i) => {
			const x = xs[i];
			if (v == null || x == null) return;
			pts.push({ x, y: v });
			nodes.push(el("circle", { cx: sx.map(x), cy: sy.map(v), r: 3.5, fill: ser.color, opacity: 0.85 }, [el("title", {}, undefined, `${ser.name}: (${tickLabel(x)}, ${tickLabel(v)})`)]));
		});
		if (s.lineStyle !== "solid" || s.type === "scatter") {
			// scatter points stay unconnected; a dashed/dotted style connects them in X order
			if (s.lineStyle !== "solid") {
				const sorted = [...pts].sort((a, b) => a.x - b.x).map((p) => ({ x: sx.map(p.x), y: sy.map(p.y) }));
				nodes.push(el("path", { d: pathOf(sorted), fill: "none", stroke: ser.color, "stroke-width": 1.5, "stroke-dasharray": dash(s.lineStyle) }));
			}
		}
		if (s.trend !== "none" && s.trend !== "movavg") nodes.push(...trendNodes(m, pts, sx.map, sy.map, sx.lo, sx.hi, ser.color));
	}
	nodes.push(...refLines(m, f, sy, sx));
	nodes.push(...legend(m, f, m.series.map((x) => ({ name: x.name, color: x.color }))));
	return nodes;
}

function pie(m: ChartModel): VNode[] {
	const s = m.spec;
	const ser = m.series[0];
	const nodes: VNode[] = [];
	const f = frameFor(m, false);
	nodes.push(...titles(m, { ...f, left: 0, right: f.w }, false));
	if (!ser) return nodes;
	const items = m.categories.map((c, i) => ({ c, v: ser.values[i] ?? 0 })).filter((x) => x.v > 0);
	const total = items.reduce((a, b) => a + b.v, 0);
	if (!total) return nodes;
	const cx = (f.left + f.right) / 2;
	const cy = (f.top + f.bottom) / 2;
	const r = Math.max(20, Math.min(f.right - f.left, f.bottom - f.top) / 2 - 18);
	const inner = s.type === "donut" ? r * 0.55 : 0;
	const colors = s.colors.length ? s.colors : DEFAULT_COLORS;
	let a0 = -Math.PI / 2;
	items.forEach((it, i) => {
		const frac = it.v / total;
		const a1 = a0 + frac * Math.PI * 2;
		const big = frac > 0.5 ? 1 : 0;
		const p = (rad: number, a: number) => `${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`;
		const d =
			frac >= 0.9999
				? `M${p(r, 0)}A${r},${r} 0 1 1 ${p(r, Math.PI)}A${r},${r} 0 1 1 ${p(r, 0)}` + (inner ? `M${p(inner, 0)}A${inner},${inner} 0 1 0 ${p(inner, Math.PI)}A${inner},${inner} 0 1 0 ${p(inner, 0)}` : "")
				: inner
					? `M${p(r, a0)}A${r},${r} 0 ${big} 1 ${p(r, a1)}L${p(inner, a1)}A${inner},${inner} 0 ${big} 0 ${p(inner, a0)}Z`
					: `M${cx},${cy}L${p(r, a0)}A${r},${r} 0 ${big} 1 ${p(r, a1)}Z`;
		const color = colors[i % colors.length];
		nodes.push(el("path", { d, fill: color, stroke: "var(--background-primary)", "stroke-width": 1.5, "fill-rule": "evenodd" }, [el("title", {}, undefined, `${it.c}: ${tickLabel(it.v)} (${(frac * 100).toFixed(1)}%)`)]));
		if (frac >= 0.04) {
			const mid = (a0 + a1) / 2;
			const lr = inner ? (r + inner) / 2 : r * 0.65;
			nodes.push(el("text", { x: cx + lr * Math.cos(mid), y: cy + lr * Math.sin(mid) + 4, "text-anchor": "middle", "font-size": 11, fill: "#fff", "font-weight": 600 }, undefined, `${(frac * 100).toFixed(0)}%`));
		}
		a0 = a1;
	});
	nodes.push(...legend(m, f, items.map((it, i) => ({ name: it.c, color: colors[i % colors.length] }))));
	return nodes;
}

function histo(m: ChartModel): VNode[] {
	const ser = m.series[0];
	const vals = (ser?.values ?? []).filter((v): v is number => v != null);
	const bins = histogram(vals, m.spec.bins);
	const cats = bins.map((b) => `${tickLabel(b.lo)}–${tickLabel(b.hi)}`);
	return cartesian({
		...m,
		spec: { ...m.spec, type: "bar", trend: "none" },
		categories: cats,
		series: [{ name: ser?.name ?? "", values: bins.map((b) => b.count), color: ser?.color ?? DEFAULT_COLORS[0], axis: "y", kind: "bar" }],
	});
}

function paretoChart(m: ChartModel): VNode[] {
	const ser = m.series[0];
	if (!ser) return cartesian(m);
	const items = pareto(m.categories, ser.values);
	return cartesian({
		...m,
		spec: { ...m.spec, type: "combo", y2Title: m.spec.y2Title || "%", trend: "none" },
		categories: items.map((x) => x.cat),
		series: [
			{ name: ser.name, values: items.map((x) => x.value), color: ser.color, axis: "y", kind: "bar" },
			{ name: "%", values: items.map((x) => Math.round(x.cum * 1000) / 10), color: DEFAULT_COLORS[1], axis: "y2", kind: "line" },
		],
	});
}

function box(m: ChartModel): VNode[] {
	const s = m.spec;
	const f = frameFor(m, false);
	const stats = m.series.map((x) => ({ x, b: boxStats(x.values.filter((v): v is number => v != null)) }));
	const all = stats.flatMap((q) => (q.b ? [q.b.min, q.b.max] : [])).concat(s.refLines.map((r) => r.value));
	const [lo, hi] = extent(all, false);
	const sy = linScale(lo, hi, f.bottom, f.top, s.logY, s.yMin, s.yMax);
	const nodes: VNode[] = [...titles(m, f, false), ...yAxis(sy, f, "left")];
	const n = Math.max(1, stats.length);
	const band = (f.right - f.left) / n;
	nodes.push(...catAxis(stats.map((q) => q.x.name), f, band));
	stats.forEach(({ x, b }, i) => {
		if (!b) return;
		const cx = f.left + band * (i + 0.5);
		const w = Math.min(60, band * 0.5);
		const y = sy.map;
		const tip = `${x.name}: n=${b.n}, min=${tickLabel(b.min)}, Q1=${tickLabel(b.q1)}, median=${tickLabel(b.median)}, Q3=${tickLabel(b.q3)}, max=${tickLabel(b.max)}`;
		nodes.push(el("line", { x1: cx, x2: cx, y1: y(b.lo), y2: y(b.q1), stroke: x.color, "stroke-width": 1.5 }));
		nodes.push(el("line", { x1: cx, x2: cx, y1: y(b.q3), y2: y(b.hi), stroke: x.color, "stroke-width": 1.5 }));
		nodes.push(el("line", { x1: cx - w / 4, x2: cx + w / 4, y1: y(b.lo), y2: y(b.lo), stroke: x.color, "stroke-width": 1.5 }));
		nodes.push(el("line", { x1: cx - w / 4, x2: cx + w / 4, y1: y(b.hi), y2: y(b.hi), stroke: x.color, "stroke-width": 1.5 }));
		nodes.push(el("rect", { x: cx - w / 2, y: y(b.q3), width: w, height: Math.max(1, y(b.q1) - y(b.q3)), fill: x.color, "fill-opacity": 0.3, stroke: x.color, "stroke-width": 1.5 }, [el("title", {}, undefined, tip)]));
		nodes.push(el("line", { x1: cx - w / 2, x2: cx + w / 2, y1: y(b.median), y2: y(b.median), stroke: x.color, "stroke-width": 2.5 }));
		nodes.push(el("text", { x: cx, y: y(b.mean) + 4, "text-anchor": "middle", "font-size": 11, fill: x.color }, undefined, "×"));
		for (const o of b.outliers) nodes.push(el("circle", { cx, cy: y(o), r: 3, fill: "none", stroke: x.color }));
	});
	nodes.push(...refLines(m, f, sy));
	return nodes;
}

function radar(m: ChartModel): VNode[] {
	const s = m.spec;
	const f = frameFor(m, false);
	const nodes: VNode[] = [...titles(m, { ...f, left: 0, right: f.w }, false)];
	const n = m.categories.length;
	if (n < 3) return cartesian({ ...m, spec: { ...s, type: "line" } });
	const cx = (f.left + f.right) / 2;
	const cy = (f.top + f.bottom) / 2;
	const r = Math.max(20, Math.min(f.right - f.left, f.bottom - f.top) / 2 - 24);
	const [, hi] = extent(m.series.flatMap((x) => x.values), true);
	const ticks = niceTicks(0, s.yMax ?? hi, 4);
	const top = ticks[ticks.length - 1] || 1;
	const pt = (i: number, v: number) => {
		const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
		return { x: cx + (r * v * Math.cos(a)) / top, y: cy + (r * v * Math.sin(a)) / top };
	};
	for (const t of ticks) {
		if (!t) continue;
		const ring = m.categories.map((_, i) => pt(i, t));
		nodes.push(el("path", { d: pathOf(ring) + "Z", fill: "none", stroke: GRID }));
		nodes.push(el("text", { x: cx + 3, y: pt(0, t).y + 10, "font-size": 10, fill: MUTED }, undefined, tickLabel(t)));
	}
	m.categories.forEach((c, i) => {
		const e = pt(i, top);
		nodes.push(el("line", { x1: cx, y1: cy, x2: e.x, y2: e.y, stroke: GRID }));
		const l = pt(i, top * 1.12);
		nodes.push(el("text", { x: l.x, y: l.y + 4, "text-anchor": l.x < cx - 4 ? "end" : l.x > cx + 4 ? "start" : "middle", "font-size": 11, fill: MUTED }, undefined, c));
	});
	for (const ser of m.series) {
		const pts = ser.values.map((v, i) => pt(i, v ?? 0));
		nodes.push(el("path", { d: pathOf(pts) + "Z", fill: ser.color, "fill-opacity": 0.2, stroke: ser.color, "stroke-width": 2, "stroke-dasharray": dash(s.lineStyle) }));
		if (s.markers) pts.forEach((p) => nodes.push(el("circle", { cx: p.x, cy: p.y, r: 2.5, fill: ser.color })));
	}
	nodes.push(...legend(m, f, m.series.map((x) => ({ name: x.name, color: x.color }))));
	return nodes;
}

/** The whole chart as one <svg> node. */
export function chartTree(m: ChartModel): VNode {
	let body: VNode[];
	switch (m.spec.type) {
		case "pie":
		case "donut":
			body = pie(m);
			break;
		case "hbar":
			body = hbar(m);
			break;
		case "scatter":
			body = scatter(m);
			break;
		case "histogram":
			body = histo(m);
			break;
		case "pareto":
			body = paretoChart(m);
			break;
		case "box":
			body = box(m);
			break;
		case "radar":
			body = radar(m);
			break;
		default:
			body = cartesian(m);
	}
	return el(
		"svg",
		{
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: `0 0 ${m.spec.width} ${m.spec.height}`,
			width: "100%",
			class: "pte-chart-svg",
			role: "img",
			"aria-label": m.spec.title || m.spec.type,
			"font-family": "var(--font-interface)",
		},
		body
	);
}

/** Serialize a tree to SVG text, for "copy as SVG" and for tests. Text and
 *  attribute values are escaped, so this is safe to write to a file. */
export function toSvgString(n: VNode): string {
	const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
	const attrs = Object.entries(n.attrs)
		.map(([k, v]) => ` ${k}="${esc(String(v))}"`)
		.join("");
	const inner = (n.text != null ? esc(n.text) : "") + (n.children ?? []).map(toSvgString).join("");
	return `<${n.tag}${attrs}>${inner}</${n.tag}>`;
}
