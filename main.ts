// One Word Monday — entry for u-aldy998-one-word-monday-5ee29a92
//
// DRAFT (first attempt): "Mondaze"
//   Monday + daze: the foggy, half-asleep feeling of a Monday morning.
//   But it fails on two counts. First, it is the most obvious Monday pun
//   in the field: the live bounty already lists 19 entries titled
//   "Mondaze" among 672 submissions, so a byte-identical copy would share
//   one rate and place behind every earlier receipt. Second, it fails the
//   judge's freshness criterion (3) — it is the first obvious word anyone
//   reaches for — and "daze" leans gloomy/stoned rather than witty or warm.
//   A judge comparing it with a fresher word would pick the fresher one.
//
// REVISION (final): "Mondrift"
//   Monday + drift, fused into one word that reads like a day-name the way
//   Monday itself does — it keeps Monday's own "Mon" root, so it still
//   sounds like a day of the week. It captures the real Monday feeling
//   better than "daze": the slow, foggy slide back into the working week,
//   drifting from weekend to weekday. Fresh (0 of 672 submissions use it),
//   warm rather than gloomy, easy to say (MON-drift), memorable after
//   hearing it once, and it slides into ordinary sentences: "See you on
//   Mondrift", "Mondrift morning", "next Mondrift". One word, 8 characters,
//   no explanation needed.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Mondrift";

// Gate guard: one word, 1-16 characters, no whitespace (gate: 1-16 chars).
if (!/^\S{1,16}$/.test(WORD)) {
  throw new Error("entry word must be a single word of 1-16 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
process.stdout.write(WORD);
