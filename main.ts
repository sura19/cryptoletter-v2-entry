import { mkdirSync, writeFileSync } from "node:fs";

// Letter to Your Future Self: One Crypto Lesson — entry for make.fun
// The lesson: a SIM swap. The thief never guessed the password;
// he took the phone number, and the number opened everything.

const SENTENCES: string[] = [
  "Dear future me, remember the afternoon your phone went silent? No bars, no texts,",
  "and you blamed the network until evening, when the exchange wrote that your password had changed?",
  "He never guessed it. He walked into a phone shop with your name and your birthday and walked out with your number,",
  "and your number opened everything. Now no account that matters trusts a text message, and the key lives in a drawer, not in the air.",
  "Your number is yours again. It will never be a key again. Love, me.",
];

const LETTER = SENTENCES.join(" ");

// The gate allows 1 to 500 characters; refuse to write anything outside it.
if (LETTER.length < 1 || LETTER.length > 500 || LETTER.trim().length === 0) {
  throw new Error(`letter is ${LETTER.length} characters, outside the 1-500 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LETTER, "utf8");
