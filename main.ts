import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The self-checkout has seen things. Twelve yoghurts, no spoon, no shame —
// and the shopper still scanned the loyalty card like it forgives them.
// One line, one judgement, no trailing newline: the till speaks once.
// The joke turns on the pivot: the basket's confession, then the loyalty
// card offered up as absolution. The till is not buying it.
const EM_DASH = "\u2014";

// The confession: what the basket contains (and what it lacks).
const confession = "Twelve yoghurts, no spoon, no shame";
// The absolution attempt: the loyalty card, scanned like a plea.
const absolution = "and you still scanned your loyalty card like it forgives you.";
const entry = `${confession} ${EM_DASH} ${absolution}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
