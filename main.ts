import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Establish the New Year's Day absence before the em dash.
const absenceSetup = "I'm off for New Year's Day";
// Deliver the urgent-email instruction and ball-drop punchline after it.
const urgentEmailKicker = "if your email is truly urgent, shout it at the ball in Times Square; it drops at midnight, which is still sooner than I will be back.";
const entry = [absenceSetup, urgentEmailKicker].join(" — ");

const characterCount = Array.from(entry).length;
const periodCount = (entry.match(/\./gu) ?? []).length;
if (characterCount === 0) {
  throw new Error("Entry must not be empty.");
}
if (characterCount > 280) {
  throw new Error("Entry must contain between 1 and 280 characters.");
}
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
if (!entry.endsWith(".")) {
  throw new Error("Entry's sentence-ending period must be at the end.");
}
if (periodCount !== 1) {
  throw new Error("Entry must contain exactly one sentence-ending period.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${entry}\n`, "utf8");
