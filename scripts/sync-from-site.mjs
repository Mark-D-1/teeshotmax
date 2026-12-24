#!/usr/bin/env node
/**
 * Re-copy static HTML and assets from the parent `site` folder into next-ui.
 * Run from next-ui: node scripts/sync-from-site.mjs
 */
import { cpSync, existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(fileURLToPath(import.meta.url), "..", "..");
const site = path.resolve(root, "..");

for (const dir of ["web", "m", "portal"]) {
  const src = path.join(site, dir);
  const dest = path.join(root, "content", dir);
  if (!existsSync(src)) {
    console.warn("skip missing", src);
    continue;
  }
  cpSync(src, dest, { recursive: true });
  console.log("synced", dir);
}

for (const dir of ["shared", "media"]) {
  cpSync(path.join(site, dir), path.join(root, "public", dir), {
    recursive: true,
  });
  console.log("synced public/", dir);
}

const rootIndex = path.join(site, "index.html");
if (existsSync(rootIndex)) {
  cpSync(rootIndex, path.join(root, "content", "root.html"));
  console.log("synced root.html");
}

console.log("Run: npm run generate");