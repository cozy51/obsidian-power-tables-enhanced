// Print the CHANGELOG.md section for a version, for use as release notes.
// Usage: node release-notes.mjs 1.0.1
import { readFileSync } from "fs";
import process from "process";

const version = process.argv[2];
const sections = readFileSync("CHANGELOG.md", "utf8").split(/^## /m);
const section = sections.find((s) => s.startsWith(`[${version}]`));
const body = section?.slice(section.indexOf("\n") + 1).trim();

if (!body) {
	console.error(`CHANGELOG.md has no entry for ${version}`);
	process.exit(1);
}
console.log(body);
