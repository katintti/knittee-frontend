/* Syntaksitarkistus kaikille projektin .mjs-tiedostoille (juuri ja src/). */
import { spawnSync } from "node:child_process";
import { readdir } from "node:fs/promises";
import { join } from "node:path";

async function findModules(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await findModules(path)));
    else if (entry.name.endsWith(".mjs")) files.push(path);
  }
  return files;
}

const rootFiles = (await readdir(".")).filter((name) => name.endsWith(".mjs"));
const files = [...rootFiles, ...(await findModules("src"))];

for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", file], { stdio: "inherit" });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log(`Syntax checks passed (${files.length} files).`);
