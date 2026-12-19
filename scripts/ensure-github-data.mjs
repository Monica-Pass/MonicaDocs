import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataFiles = ["github-commits.json", "github-releases.json"].map(name => path.join(docsRoot, "public", name));

if (dataFiles.every(file => fs.existsSync(file))) process.exit(0);

console.log("GitHub data files are generated at build time and missing locally; fetching them now...");
for (const script of ["fetch-github-commits.mjs", "fetch-github-releases.mjs"]) {
  const result = spawnSync(process.execPath, [path.join(docsRoot, "scripts", script)], { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    console.error(`Failed to run ${script}. If GitHub rates are limited, set GITHUB_TOKEN and run npm run data:fetch.`);
    process.exit(result.status ?? 1);
  }
}

if (!dataFiles.every(file => fs.existsSync(file))) {
  console.error("GitHub data fetch finished but one or more data files are still missing.");
  process.exit(1);
}
