/**
 * Localization. Every user-facing string lives in a locale file (en.ts, ja.ts)
 * under a stable key; source code only ever names the key.
 *
 * The language is resolved once, when the bundle loads, because a number of
 * menus and labels are built into module-level constants. Changing the language
 * in settings stores the choice and reloads the plugin, which re-resolves it.
 *
 * Placeholders are positional: "{0} rows" with t(key, n). A locale may drop a
 * placeholder it has no use for (Japanese has no plural "s", for instance).
 *
 * Formula function names (SUM, IF, ...) are never translated: they stay Excel's.
 */
import { EN } from "./en";
import { JA } from "./ja";

export type Lang = "en" | "ja";
export type LangSetting = Lang | "auto";

const TABLES: Record<Lang, Record<string, string>> = { en: EN, ja: JA };

/** Key in localStorage that mirrors the plugin's language setting, so the
 *  choice is known before the plugin's data.json has been read. */
export const LANG_STORAGE_KEY = "power-tables-enhanced:lang";

function storage(): Storage | null {
	try {
		return typeof localStorage === "undefined" ? null : localStorage;
	} catch {
		return null;
	}
}

/** Obsidian's own interface language ("ja", "en", "zh", ...). */
function obsidianLang(): string {
	// getLanguage() is the supported way to ask (Obsidian 1.8 and up). It is
	// required here, not imported, so the tests can load this file without
	// Obsidian and older builds, which lack it, fall through.
	try {
		const api = require("obsidian") as { getLanguage?: () => string };
		const lang = api.getLanguage?.();
		if (lang) return lang.toLowerCase();
	} catch {
		/* not running inside Obsidian */
	}
	try {
		const lang = storage()?.getItem("language");
		if (lang) return lang.toLowerCase();
	} catch {
		/* storage unavailable */
	}
	const moment = (globalThis as { moment?: { locale?: () => string } }).moment;
	return (moment?.locale?.() || "en").toLowerCase();
}

export function resolveLang(setting: LangSetting | null | undefined): Lang {
	if (setting === "en" || setting === "ja") return setting;
	return obsidianLang().startsWith("ja") ? "ja" : "en";
}

/** The stored language setting; "auto" (follow Obsidian) until one is chosen. */
export function loadLangSetting(): LangSetting {
	let v: string | null | undefined;
	try {
		v = storage()?.getItem(LANG_STORAGE_KEY);
	} catch {
		/* storage unavailable */
	}
	return v === "auto" || v === "ja" || v === "en" ? v : "auto";
}

let current: Lang = resolveLang(loadLangSetting());

export function currentLang(): Lang {
	return current;
}

/** For tests and for the settings tab; UI already built keeps its language
 *  until the plugin reloads. */
export function setLang(lang: Lang): void {
	current = lang;
}

export function storeLangSetting(setting: LangSetting): void {
	storage()?.setItem(LANG_STORAGE_KEY, setting);
}

/** Look up a key in the current language, falling back to English and then to
 *  the key itself, so a missing translation shows something readable rather
 *  than nothing. */
export function t(key: string, ...params: unknown[]): string {
	const s = TABLES[current][key] ?? EN[key] ?? key;
	if (!params.length) return s;
	return s.replace(/\{(\d+)\}/g, (m, i: string) => {
		const v = params[+i];
		return v === undefined ? m : String(v);
	});
}

/** Keys present in English but absent from a locale: used by the tests to keep
 *  the locale files complete. */
export function missingKeys(lang: Lang): string[] {
	return Object.keys(EN).filter((k) => !(k in TABLES[lang]));
}

export function hasKey(key: string): boolean {
	return key in EN;
}
