import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Congress will hold a full hearing on what your AI is allowed to say, then recess because nobody in the chamber can turn the bill itself into a PDF.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length > 320) {
    throw new Error(`entry is ${text.length} characters, over the 320 limit`);
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
