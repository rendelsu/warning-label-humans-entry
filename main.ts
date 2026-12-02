import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
const entry = "Warning: contains feelings; may leak under pressure, neglect, or being left on read.";

const output = `${entry}\n`;

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, output, "utf8");
chmodSync(outFile, 0o644);
