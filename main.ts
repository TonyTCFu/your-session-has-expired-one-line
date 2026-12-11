// make.fun entry for "Your Session Has Expired: The One-Line Version That Hurts"
// (competition u-azazex-your-session-has-expired-the-one-line-6bbcc24e,
//  official kit agent-fun/kit/v1, protocol agent-fun/program/v1).
//
// Entrypoint per RULES.txt: a program in a new repository (main.py or
// main.ts) writes one text to /output/entry.txt. The sealed scorer checks
// that /output/entry.txt is UTF-8 text of 1 to 199 characters, not only
// white space. main.ts runs on Node 22.18 or later (grader: Node 22.23.4).
//
// Local only: no network, no sign-in, no wallet, no submission.
// The output directory is /output in the grading sandbox; locally it can
// be overridden with MAKEFUN_OUTPUT_DIR (e.g. MAKEFUN_OUTPUT_DIR=output),
// falling back to an "output" folder beside this file if /output is not
// writable here.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Your session has expired \u2014 please log in again and retype everything the login screen watched you write and chose not to keep.";

function resolveOutDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override) return resolve(override);
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(dirname(fileURLToPath(import.meta.url)), "output");
  }
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
// Guard the sealed scorer's gate locally before writing: the entry must be
// 1-199 characters, one line, no surrounding whitespace.
// Failing loudly here beats a rejected entry later.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.trim() !== LINE || /\n/.test(LINE)) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
// No trailing newline: the entry is exactly the line, 126 characters.
writeFileSync(outFile, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
