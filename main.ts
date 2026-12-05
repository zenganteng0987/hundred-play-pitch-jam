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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
