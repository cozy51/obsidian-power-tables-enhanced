// Keep every file that carries the version in step. Run by `npm version`
// (see "version" in package.json), which has already updated package.json and
// package-lock.json by the time this runs.
//
// BRAT compares manifest.json's version with the installed one, so a release
// whose manifest was not bumped would never be offered as an update.
import { readFileSync, writeFileSync } from "fs";

const { version } = JSON.parse(readFileSync("package.json", "utf8"));

const manifest = JSON.parse(readFileSync("manifest.json", "utf8"));
manifest.version = version;
writeFileSync("manifest.json", JSON.stringify(manifest, null, "\t") + "\n");

const versions = JSON.parse(readFileSync("versions.json", "utf8"));
versions[version] = manifest.minAppVersion;
writeFileSync("versions.json", JSON.stringify(versions, null, "\t") + "\n");

const today = new Date().toISOString().slice(0, 10);
const changelog = readFileSync("CHANGELOG.md", "utf8");
writeFileSync("CHANGELOG.md", changelog.replace(/^## \[未リリース\][^\n]*$/m, `## [${version}] - ${today}`));
