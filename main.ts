import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$53.02 - SOL retests its Dec 5 low exactly: $59 cracked, $56.49 held once by a thread, and nothing but air sits under $58.68. Gravity.";

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  return "/output";
}

function guardLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error("entry line must be 1-140 chars, got " + line.length);
  }
  if (line.indexOf("\n") !== -1 || line.indexOf("\r") !== -1) {
    throw new Error("entry line must be a single line");
  }
  for (let i = 0; i < line.length; i++) {
    if (line.charCodeAt(i) > 127) {
      throw new Error("entry line must be ASCII");
    }
  }
}

function main(): void {
  guardLine(LINE);
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  process.stdout.write(LINE + "\n");
}

main();
