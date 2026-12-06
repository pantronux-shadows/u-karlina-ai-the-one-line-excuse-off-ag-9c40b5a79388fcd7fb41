import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE: string =
  "I dropped the prod `payments` table during the migration because it had zero writes for 300ms after I locked it.";

function writeEntry(outputDir: string, text: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  writeEntry(outputDir, EXCUSE);
}

main();
