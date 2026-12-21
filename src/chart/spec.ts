/**
 * Chart specification: the settings of one chart, stored as a small code block
 * right in the note (```pte-chart). The block names the table it draws from
 * (by table ID, optionally in another note) and the columns to use; it never
 * holds a copy of the data, so the chart follows the table as it changes and
 * a note without the plugin shows readable settings rather than stale numbers.
 *
 * Format: one "key: value" per line, # starts a comment. Unknown keys are kept
 * verbatim on rewrite, so a newer version's settings survive an older editor.
 */

export const CHART_TYPES = [
	"bar",
	"hbar",
	"stacked",
	"line",
	"scatter",
	"pie",
	"donut",
	"area",
	"histogram",
	"box",
	"radar",
	"combo",
	"pareto",
] as const;
export type ChartType = (typeof CHART_TYPES)[number];

export type LineStyle = "solid" | "dashed" | "dotted";
export type Trend = "none" | "linear" | "poly2" | "exp" | "log" | "movavg";
export type LegendPos = "top" | "bottom" | "right" | "none";

export interface RefLine {
	label: string;
	value: number;
	color?: string;
	axis?: "y" | "x";
}

export interface ChartSpec {
	type: ChartType;
	/** Table to read: ID in this note, or "[Note]ID". */
	table: string;
	/** Category / X column: letter (A) or header text. Empty = row numbers. */
	x: string;
	/** Series columns, letters or header text. */
	y: string[];
	/** Series drawn against the secondary axis. */
	y2: string[];
	/** For combo: series drawn as lines (the rest as bars). */
	lines: string[];
	title: string;
	xTitle: string;
	yTitle: string;
	y2Title: string;
	yUnit: string;
	yMin: number | null;
	yMax: number | null;
	xMin: number | null;
	xMax: number | null;
	logY: boolean;
	logX: boolean;
	legend: LegendPos;
	colors: string[];
	lineStyle: LineStyle;
	markers: boolean;
	trend: Trend;
	refLines: RefLine[];
	/** Histogram bin count (0 = automatic, Sturges). */
	bins: number;
	/** Rows to skip at the end (a totals row, typically). */
	skipLast: number;
	width: number;
	height: number;
	/** Keys this version does not know, kept for round-trips. */
	extra: [string, string][];
}

export const DEFAULT_SPEC: ChartSpec = {
	type: "bar",
	table: "",
	x: "A",
	y: ["B"],
	y2: [],
	lines: [],
	title: "",
	xTitle: "",
	yTitle: "",
	y2Title: "",
	yUnit: "",
	yMin: null,
	yMax: null,
	xMin: null,
	xMax: null,
	logY: false,
	logX: false,
	legend: "bottom",
	colors: [],
	lineStyle: "solid",
	markers: true,
	trend: "none",
	refLines: [],
	bins: 0,
	skipLast: 0,
	width: 640,
	height: 360,
	extra: [],
};

/** Ten distinguishable defaults, readable on light and dark themes. */
export const DEFAULT_COLORS = [
	"#4C78A8",
	"#F58518",
	"#54A24B",
	"#E45756",
	"#72B7B2",
	"#B279A2",
	"#EECA3B",
	"#9D755D",
	"#FF9DA6",
	"#BAB0AC",
];

const list = (v: string) =>
	v
		.split(",")
		.map((s) => s.trim())
		.filter(Boolean);
const num = (v: string): number | null => {
	if (!v.trim()) return null;
	const n = Number(v.trim());
	return isFinite(n) ? n : null;
};
const bool = (v: string) => /^(true|yes|on|1|はい)$/i.test(v.trim());

/** "上限=10, 下限=2:#E45756" -> reference lines. */
export function parseRefLines(v: string): RefLine[] {
	const out: RefLine[] = [];
	for (const part of v.split(",")) {
		const m = /^\s*(?:(x|y)\s*:)?\s*([^=]*?)\s*=\s*(-?[\d.]+(?:e[+-]?\d+)?)\s*(?::\s*(#[0-9a-fA-F]{3,8}))?\s*$/i.exec(part);
		if (!m) continue;
		const value = Number(m[3]);
		if (!isFinite(value)) continue;
		const line: RefLine = { label: m[2] || String(value), value };
		if (m[4]) line.color = m[4];
		if (m[1]?.toLowerCase() === "x") line.axis = "x";
		out.push(line);
	}
	return out;
}

export function formatRefLines(r: RefLine[]): string {
	return r.map((l) => `${l.axis === "x" ? "x:" : ""}${l.label}=${l.value}${l.color ? ":" + l.color : ""}`).join(", ");
}

export function parseChartSpec(src: string): ChartSpec {
	const spec: ChartSpec = { ...DEFAULT_SPEC, y: [], y2: [], lines: [], colors: [], refLines: [], extra: [] };
	let sawY = false;
	for (const raw of src.split(/\r?\n/)) {
		const line = raw.replace(/\s+#.*$/, "").trim();
		if (!line || line.startsWith("#")) continue;
		const i = line.indexOf(":");
		if (i < 0) continue;
		const key = line.slice(0, i).trim().toLowerCase();
		const v = line.slice(i + 1).trim();
		switch (key) {
			case "type":
				spec.type = (CHART_TYPES as readonly string[]).includes(v) ? (v as ChartType) : "bar";
				break;
			case "table":
				spec.table = v;
				break;
			case "x":
				spec.x = v;
				break;
			case "y":
			case "series":
				spec.y = list(v);
				sawY = true;
				break;
			case "y2":
				spec.y2 = list(v);
				break;
			case "lines":
				spec.lines = list(v);
				break;
			case "title":
				spec.title = v;
				break;
			case "xtitle":
				spec.xTitle = v;
				break;
			case "ytitle":
				spec.yTitle = v;
				break;
			case "y2title":
				spec.y2Title = v;
				break;
			case "yunit":
				spec.yUnit = v;
				break;
			case "ymin":
				spec.yMin = num(v);
				break;
			case "ymax":
				spec.yMax = num(v);
				break;
			case "xmin":
				spec.xMin = num(v);
				break;
			case "xmax":
				spec.xMax = num(v);
				break;
			case "logy":
				spec.logY = bool(v);
				break;
			case "logx":
				spec.logX = bool(v);
				break;
			case "legend":
				spec.legend = (["top", "bottom", "right", "none"] as const).includes(v as LegendPos) ? (v as LegendPos) : "bottom";
				break;
			case "colors":
				spec.colors = list(v).filter((c) => /^#[0-9a-fA-F]{3,8}$/.test(c));
				break;
			case "linestyle":
				spec.lineStyle = v === "dashed" || v === "dotted" ? v : "solid";
				break;
			case "markers":
				spec.markers = bool(v);
				break;
			case "trend":
				spec.trend = (["none", "linear", "poly2", "exp", "log", "movavg"] as const).includes(v as Trend) ? (v as Trend) : "none";
				break;
			case "ref":
			case "reflines":
				spec.refLines = parseRefLines(v);
				break;
			case "bins":
				spec.bins = Math.max(0, Math.min(200, Math.round(num(v) ?? 0)));
				break;
			case "skiplast":
				spec.skipLast = Math.max(0, Math.min(100, Math.round(num(v) ?? 0)));
				break;
			case "width":
				spec.width = Math.max(200, Math.min(2000, Math.round(num(v) ?? 640)));
				break;
			case "height":
				spec.height = Math.max(150, Math.min(1500, Math.round(num(v) ?? 360)));
				break;
			default:
				spec.extra.push([key, v]);
		}
	}
	if (!sawY) spec.y = ["B"];
	return spec;
}

/** Write a spec back as block text, listing only what differs from defaults
 *  (plus type and table), in a fixed order so rewrites diff cleanly in Git. */
export function formatChartSpec(spec: ChartSpec): string {
	const d = DEFAULT_SPEC;
	const out: string[] = [`type: ${spec.type}`, `table: ${spec.table}`];
	const add = (k: string, v: string, def: string) => {
		if (v !== def) out.push(`${k}: ${v}`);
	};
	add("x", spec.x, d.x);
	out.push(`y: ${spec.y.join(", ")}`);
	add("y2", spec.y2.join(", "), "");
	add("lines", spec.lines.join(", "), "");
	add("title", spec.title, "");
	add("xTitle", spec.xTitle, "");
	add("yTitle", spec.yTitle, "");
	add("y2Title", spec.y2Title, "");
	add("yUnit", spec.yUnit, "");
	add("yMin", spec.yMin == null ? "" : String(spec.yMin), "");
	add("yMax", spec.yMax == null ? "" : String(spec.yMax), "");
	add("xMin", spec.xMin == null ? "" : String(spec.xMin), "");
	add("xMax", spec.xMax == null ? "" : String(spec.xMax), "");
	add("logY", String(spec.logY), "false");
	add("logX", String(spec.logX), "false");
	add("legend", spec.legend, d.legend);
	add("colors", spec.colors.join(", "), "");
	add("lineStyle", spec.lineStyle, d.lineStyle);
	add("markers", String(spec.markers), String(d.markers));
	add("trend", spec.trend, d.trend);
	add("ref", formatRefLines(spec.refLines), "");
	add("bins", String(spec.bins), "0");
	add("skipLast", String(spec.skipLast), "0");
	add("width", String(spec.width), String(d.width));
	add("height", String(spec.height), String(d.height));
	for (const [k, v] of spec.extra) out.push(`${k}: ${v}`);
	return out.join("\n");
}

/** "[Note name]id" or "id". */
export function parseTableRef(ref: string): { note: string | null; id: string } {
	const m = /^\s*(?:\[([^\]]+)\])?\s*(.+?)\s*$/.exec(ref);
	return { note: m?.[1]?.trim() || null, id: m?.[2] ?? "" };
}
