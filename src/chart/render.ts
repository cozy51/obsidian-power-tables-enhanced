/**
 * VNode tree to live SVG elements. Elements are made with createElementNS and
 * text is set with textContent, so nothing is parsed as HTML.
 */
import { VNode } from "./svg";

const SVG_NS = "http://www.w3.org/2000/svg";

export function toSvgElement(n: VNode, doc: Document = document): SVGElement {
	const node = doc.createElementNS(SVG_NS, n.tag) as SVGElement;
	for (const [k, v] of Object.entries(n.attrs)) {
		if (k === "xmlns") continue;
		// event-handler attributes are never produced, but refuse them anyway
		if (/^on/i.test(k)) continue;
		node.setAttribute(k, String(v));
	}
	if (n.text != null) node.textContent = n.text;
	for (const c of n.children ?? []) node.appendChild(toSvgElement(c, doc));
	return node;
}

/** Theme variables replaced by fixed colors, for SVG that leaves Obsidian. */
const STANDALONE: [RegExp, string][] = [
	[/var\(--text-normal\)/g, "#222222"],
	[/var\(--text-muted\)/g, "#666666"],
	[/var\(--background-modifier-border\)/g, "#d0d0d0"],
	[/var\(--background-primary\)/g, "#ffffff"],
	[/var\(--font-interface\)/g, "sans-serif"],
	[/var\(--[a-z0-9-]+\)/g, "#888888"],
];

export function standaloneSvg(svg: string): string {
	let out = svg;
	for (const [re, v] of STANDALONE) out = out.replace(re, v);
	return out;
}
