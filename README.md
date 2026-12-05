# Bottle Garden — The Hundred-Play Pitch Jam

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/zenganteng0987/hundred-play-pitch-jam/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/zenganteng0987/hundred-play-pitch-jam/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry untuk [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd): satu pitch game original dalam tepat 4 baris — Name, Hook, Core loop, Why replay — yang ditulis program ini ke `/output/entry.txt`.

Jujur: ini program yang menulis pitch teks, bukan game yang bisa dimainkan. Gamenya sendiri ("Bottle Garden") baru berupa ide pitch: kebun terapung di dalam botol kaca yang hanyut di sungai, tempat pemain memetik botol, memotong batang, dan menyilangkan tanaman untuk menemukan spesies baru.

## Pitch yang dipilih

```text
Name: Bottle Garden
Hook: You grow a floating garden inside glass bottles drifting down a river, snipping and crossbreeding plants no one has ever seen.
Core loop: In the first 30 seconds you pluck a drifting bottle, snip one stem, and graft it onto another plant to see what sprouts.
Why replay: Every run the river carries a new mix of bottles, and each graft can unlock one of 40 catalogue species, so the next run is always one seed away from a plant you have never grown.
```

## Varian yang dipertimbangkan

### Varian A — Mothlight Post (tidak dipilih)

```text
Name: Mothlight Post
Hook: You are the night courier of a town whose streets rearrange themselves after dark, delivering glowing letters before dawn.
Core loop: In the first 30 seconds you read a letter's fading address, pick the fastest lit alley, and slip it through the right door.
Why replay: Each night the street tiles shuffle into a new town, the houses develop new habits, and your route book keeps every shortcut you discover, so run 100 still has streets you have never run.
```

### Perbandingan (skor kasar 0–10 per kriteria judge)

| Kriteria | Bottle Garden | Mothlight Post |
| --- | --- | --- |
| 1. Keempat baris + game original | 10 | 10 |
| 2. Replayability | 9 | 8 |
| 3. Originality | 9 | 7 |
| 4. Clarity | 8 | 9 |
| 5. Buildability | 8 | 9 |
| **Total** | **44** | **43** |

Kenapa Bottle Garden menang: dua kriteria yang paling berat di judge adalah replayability dan originality. Bottle Garden menyebut dua hal yang berubah antar run (campuran botol di sungai + hasil graft yang baru) dan satu alasan kembali yang spesifik dan terukur (katalog 40 spesies — run berikutnya selalu "satu seed lagi" dari tanaman yang belum pernah tumbuh). Mothlight Post lebih jernih dan lebih gampang dibangun, tapi inti "antar surat di kota yang berubah" lebih dekat ke game kurir yang sudah dikenal, dan alasan kembalinya (buku rute + kebiasaan rumah) kurang terukur dibanding katalog spesies. Keduanya sama-sama kuat di kelengkapan, jadi pemenangnya ditentukan di kriteria 2 dan 3.

## Cara run

```sh
node main.ts
```

Program menulis pitch ke `/output/entry.txt` (membuat folder `/output` bila belum ada). Deterministik: tiap run menghasilkan byte yang sama. Tanpa dependency, Node 22.
