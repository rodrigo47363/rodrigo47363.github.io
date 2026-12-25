import { cp, copyFile, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const appDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const buildDir = resolve(appDir, "dist");
const siteDir = resolve(appDir, "..");
const builtEntries = await readdir(buildDir);

for (const entry of builtEntries) {
  const source = resolve(buildDir, entry);
  const target = resolve(siteDir, entry);
  if (!target.startsWith(`${siteDir}/`)) {
    throw new Error(`Refusing to publish outside the site directory: ${entry}`);
  }
  await rm(target, { recursive: true, force: true });
  if (entry === "assets" || entry === "data") {
    await cp(source, target, { recursive: true });
  } else {
    await copyFile(source, target);
  }
}

// Classic-script copy of the review snapshot so index.html and reviews.html
// also work when opened directly via file:// (where fetch is blocked).
const snapshotName = "haztuhorario_reviews_2026-12-21.json";
const snapshot = await readFile(resolve(siteDir, "data", snapshotName), "utf8");
await writeFile(
  resolve(siteDir, "data", "reviews-snapshot.js"),
  `window.__HORARIOSTEC_REVIEW_SNAPSHOT__=${snapshot};\n`,
);

console.log(`Published ${builtEntries.length} entries to ${siteDir}`);
