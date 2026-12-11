import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";

const LINE =
  "Battery 1%. 47 tabs open, none saved. Tell Chrome I loved her. Tell my owner his 2:47 a.m. 'quick restart' did this.";
const MAX_CHARS = 120;
// sha256 of the verbatim line, computed from a verified run (116 bytes).
const EXPECTED_SHA256 =
  "10523f4aa28b35d2cd34549d6c5084fdc3457369d1edcebd15f78174f670b212";

// Runtime guard: the line must be a single non-blank line within the cap,
// and it must be byte-identical to the verbatim line above.
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} cap`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

// Determinism guard: the line's hash must match the verified hash, so any
// accidental edit to the text fails loudly instead of silently changing it.
const digest = createHash("sha256").update(LINE, "utf8").digest("hex");
if (digest !== EXPECTED_SHA256) {
  throw new Error(`line hash mismatch: got ${digest}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify what was actually written, not just what we intended to write.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("written output does not match the verbatim line");
}
if (written.length > MAX_CHARS) {
  throw new Error(`written output is ${written.length} chars, over the cap`);
}

// Determinism guard, second leg: a repeat write to a scratch path must be
// byte-identical to the real output, proving the run is reproducible.
const scratch = "/output/.entry-check.tmp";
writeFileSync(scratch, LINE, "utf8");
const again = readFileSync(scratch);
if (!again.equals(Buffer.from(written, "utf8"))) {
  throw new Error("repeat write differs from first write");
}
unlinkSync(scratch);
