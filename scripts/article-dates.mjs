// Run in your Git repo:  node scripts/article-dates.mjs   then commit scripts/article-dates.json
import { execFileSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
if (git("rev-parse", "--is-shallow-repository") === "true") {
  throw new Error("Shallow clone: run 'git fetch --unshallow' first, or the dates will be wrong.");
}

const files = [
  ...readdirSync("src/pages/glossary_data").map((f) => `src/pages/glossary_data/${f}`),
  "src/pages/data/commodity-guides.ts",
  "scripts/generate-seo-pages.mjs",
  "src/pages/resources/shipping-glossary.tsx",
  "src/pages/resources/hts-code-finder.tsx",
  "src/pages/tools/incoterms.tsx",
];
const dates = {};
for (const file of files) {
  const log = git("log", "--follow", "--format=%cI", "--", file).split("\n").filter(Boolean);
  if (log.length) dates[file] = { published: log.at(-1), modified: log[0] };
}
writeFileSync("scripts/article-dates.json", JSON.stringify(dates, null, 2) + "\n");
console.log(`Saved dates for ${Object.keys(dates).length} files`);
