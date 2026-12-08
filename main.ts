import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: The Borrowed Minute",
  "Hook: You are the night clockmaker at a station where missed trains can be rescued by stealing sixty seconds from yesterday.",
  "Core loop: In each three-minute run, pause one departure, rewind one farewell, and fast-forward one arrival to reconnect three passengers before your borrowed minute runs out.",
  "Why replay: Every rescue rewrites tomorrow's timetable and one passenger's life, creating new routes, debts, romances, and missed connections; by your hundredth run, strangers thank you for days you no longer remember—and one passenger finally asks what you gave up to save them.",
].join("\n");

if (pitch.split("\n").length !== 4) {
  throw new Error("pitch must contain exactly four lines");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${pitch}\n`, "utf8");
console.log(pitch);
