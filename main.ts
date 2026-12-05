// Bottle Garden — The Hundred-Play Pitch Jam
// Kenapa pitch ini:
// - Kriteria 1: keempat baris ada, game original (bukan game yang sudah ada).
// - Kriteria 2 (replayability): tiap run sungai membawa campuran botol baru + katalog 40 spesies yang harus dilengkapi.
// - Kriteria 3 (originality): twist konkret — kebun terapung di botol kaca + grafting; tanpa nama/setting game terkenal.
// - Kriteria 4 (clarity): hook satu kalimat; 30 detik pertama bisa diceritakan ke teman.
// - Kriteria 5 (buildability): loop kecil — petik botol, potong batang, graft; tim kecil bisa bikin playable pertama.

import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: Bottle Garden",
  "Hook: You grow a floating garden inside glass bottles drifting down a river, snipping and crossbreeding plants no one has ever seen.",
  "Core loop: In the first 30 seconds you pluck a drifting bottle, snip one stem, and graft it onto another plant to see what sprouts.",
  "Why replay: Every run the river carries a new mix of bottles, and each graft can unlock one of 40 catalogue species, so the next run is always one seed away from a plant you have never grown.",
].join("\n");

// Gate pitch dari brief: 1-800 karakter, maksimal 120 kata, tepat 4 baris
// non-kosong dengan urutan Name / Hook / Core loop / Why replay.
// Gate diperiksa SEBELUM file ditulis, supaya entry yang lolos
// submit tidak pernah berisi pitch yang melanggar format.
const GATE_MAX_CHARS = 800;
const GATE_MAX_WORDS = 120;

function validatePitch(text: string): void {
  if (text.length < 1 || text.length > GATE_MAX_CHARS) {
    throw new Error(`pitch harus 1-${GATE_MAX_CHARS} karakter, dapat ${text.length}`);
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > GATE_MAX_WORDS) {
    throw new Error(`pitch maksimal ${GATE_MAX_WORDS} kata, dapat ${words.length}`);
  }
  const lines = text.split("\n").filter((line) => line.trim().length > 0);
  if (lines.length !== 4) {
    throw new Error(`pitch harus tepat 4 baris non-kosong, dapat ${lines.length}`);
  }
  const expected = ["Name:", "Hook:", "Core loop:", "Why replay:"];
  for (let i = 0; i < expected.length; i++) {
    if (!lines[i].startsWith(expected[i])) {
      throw new Error(`baris ${i + 1} harus diawali "${expected[i]}"`);
    }
  }
}

validatePitch(pitch);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
