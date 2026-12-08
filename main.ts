// One Sentence That Fixes Coding Agents
// Writes a single system-prompt line (<=200 chars) to /output/entry.txt.
// Deterministic: same bytes on every run. No network, no input, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Before claiming done, run the project's test suite and quote its actual pass/fail output; list anything you could not verify instead of assuming it passed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
