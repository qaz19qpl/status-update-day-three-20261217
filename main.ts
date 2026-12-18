// Day Three Status Update
// Writes one deadpan status line to /output/entry.txt (or ./output locally).

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day 3 of my five-minute task: it now has three subagents, a shared doc, and a recurring meeting, and all you asked was to rename one file.";

// Self-check against the gate before writing: one line, 1-160 characters,
// and on-topic (the five-minute task, now on day three).
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length < 1 || line.length > 160)
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
if (!line.includes("five-minute") || !line.includes("Day 3"))
  throw new Error("entry must name the five-minute task on day three");

const outDir = existsSync("/output") ? "/output" : join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
