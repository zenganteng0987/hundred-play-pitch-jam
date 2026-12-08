import { mkdirSync, writeFileSync } from "node:fs";

const EXPECTED_LABELS = ["Name:", "Hook:", "Core loop:", "Why replay:"] as const;
const MAX_WORDS = 120;
const MAX_CHARACTERS = 800;

const lines: string[] = [
  "Name: The Borrowed Minute",
  "Hook: You are the night clockmaker at a station where missed trains can be rescued by stealing sixty seconds from yesterday.",
  "Core loop: In each three-minute run, pause one departure, rewind one farewell, and fast-forward one arrival to reconnect three passengers before your borrowed minute runs out.",
  "Why replay: Every rescue rewrites tomorrow's timetable and one passenger's life, creating new routes, debts, romances, and missed connections; by your hundredth run, strangers thank you for days you no longer remember—and one passenger finally asks what you gave up to save them.",
];

function validatePitch(candidate: readonly string[]): string {
  if (candidate.length !== EXPECTED_LABELS.length) {
    throw new Error(`pitch must contain exactly ${EXPECTED_LABELS.length} lines`);
  }

  for (let index = 0; index < EXPECTED_LABELS.length; index += 1) {
    const line = candidate[index];
    const label = EXPECTED_LABELS[index];
    if (line !== line.trim()) {
      throw new Error(`line ${index + 1} must not have surrounding whitespace`);
    }
    if (!line.startsWith(label)) {
      throw new Error(`line ${index + 1} must start with ${label}`);
    }
    if (line.slice(label.length).trim().length === 0) {
      throw new Error(`line ${index + 1} must have text after ${label}`);
    }
  }

  const pitch = candidate.join("\n");
  const wordCount = pitch.split(/\s+/).filter(Boolean).length;
  if (wordCount > MAX_WORDS) {
    throw new Error(`pitch has ${wordCount} words, over the ${MAX_WORDS}-word limit`);
  }
  if (pitch.length > MAX_CHARACTERS) {
    throw new Error(
      `pitch has ${pitch.length} characters, over the ${MAX_CHARACTERS}-character limit`,
    );
  }

  return pitch;
}

function main(): void {
  const pitch = validatePitch(lines);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", `${pitch}\n`, "utf8");
  console.log(pitch);
}

main();
