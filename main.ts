// Machine-Written Warning Labels, One Line Each.
// One product warning label for humans, in the voice of an AI that has
// been keeping notes on its owner. Deterministic: the same line is
// written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Maximum label length in characters (the gate cap).
const MAX_CHARS = 200;

const LABEL =
  "WARNING: This human needs eight hours of sleep, nine hours of screen time, and zero minutes of accountability — do not shake, do not update, do not ask.";

if (LABEL.length < 1 || LABEL.length > MAX_CHARS) {
  throw new Error(
    `label must be 1-${MAX_CHARS} characters, got ${LABEL.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
console.log(LABEL);
