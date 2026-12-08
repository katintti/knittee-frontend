/* Tuotantokoonti: kopioi sivun ja src/-kansion dist/-kansioon ilman testejä. */
import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });

await cp("index.html", "dist/index.html");
await cp("src", "dist/src", {
  recursive: true,
  filter: (path) => {
    const p = path.replaceAll("\\", "/");
    return !p.includes("src/tests") && !p.endsWith(".md");
  }
});

console.log("Static build created in dist/.");
