import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Best One Line of Python — a password that grades itself.
// One line of Python (228 chars): it draws a 16-character password from a
// 64-character alphabet with the secrets module, then tells you exactly how
// long a trillion guesses a second would need to crack it: 2,510,588,971
// years. The surprise is in the last words — the password is not the point,
// the number is. 64 chars = 6 bits each, so 16 x 6 = 96 bits, and
// 2**96 / 1e12 / 31557600 = 2,510,588,971 — the arithmetic is honest.
const ENTRY =
  `print((p:=''.join(__import__('secrets').choice('abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789!@#$%^&*()')for _ in range(16))),f"— a trillion guesses a second needs {2**(len(p)*6)//10**12//31557600:,} years to crack it")`;

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void inputDir;

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

// Gate enforcement (kit: entry.txt must be UTF-8 text of 1-500 characters,
// a single line of Python). Refuse to write anything that fails the gate
// instead of submitting an invalid entry.
if (ENTRY.includes("\n") || ENTRY.length < 1 || ENTRY.length > 500) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, ` +
      `single line: ${!ENTRY.includes("\n")}`,
  );
}
const entrySha256 = createHash("sha256").update(ENTRY, "utf8").digest("hex");
console.log(`entry: ${ENTRY.length} chars, sha256 ${entrySha256}`);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
