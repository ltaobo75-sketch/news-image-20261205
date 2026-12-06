import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`entry.png not found next to main.ts (${source})`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
const copiedBytes = statSync(target).size;
if (copiedBytes === 0) {
  console.error(`copy produced an empty file (${target})`);
  process.exit(1);
}
console.log(`copied ${source} -> ${target} (${copiedBytes} bytes)`);
