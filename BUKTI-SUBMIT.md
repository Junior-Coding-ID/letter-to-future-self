# BUKTI-SUBMIT — Letter to Your Future Self (v1)

- Bounty: https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc
- Slug: `u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc`
- Repo tujuan: `Junior-Coding-ID/letter-to-future-self` (dibuat parent; build ini LOKAL saja, tanpa push)
- Tanggal build: 10 Des 2026, ~16:05–16:15 WIB
- Deadline bounty: 11 Des 2026 07:10 WIB

## Entry (verbatim, 320 karakter dengan line break, tanpa trailing newline)

```
Dear future me,

At 3 a.m. in the ER, waiting on a scan, you realized Mom knew where the twelve words were hidden, not which wallet or chain held our rent. You wrote the steps on a parking slip with shaking hands. Self-custody fails if only one heartbeat can unlock it. Keep that folded slip beside the steel plate.

—Me
```

- Karakter: 320 (dihitung Python, `len([...s])`)
- Line break (LF): 4 — 2 baris kosong (setelah "Dear future me," dan sebelum "—Me")
- Trailing newline: TIDAK ada
- CRLF: TIDAK ada
- Byte: 322 (em-dash "—" = 3 byte UTF-8)

## Hash

- sha256 entry.txt: `bc7928885b9a3cf6c2c88304d23d6b6bbf0fbad0faf70ce9c22b8267919416d8`
- sha256 main.ts: `ca365022b1f9f6bc1b626038a2418d52e243ee9284655c7a69c650c78fc9e793`

## Tes (lokal, parent-verified style)

- `node main.ts` dijalankan 2x dengan `/output` kosong:
  - Run 1 (dari dir build): sha256 `bc7928885b9a3cf6c2c88304d23d6b6bbf0fbad0faf70ce9c22b8267919416d8`
  - Run 2 (dari cwd lain `/tmp` — simulasi grader): sha256 sama
  - **Byte-identik 2x: YA**
- main.ts membaca-balik `/output/entry.txt` byte-for-byte di dalam program ("entry.txt verified: 320 chars").
- main.ts: Node API (`node:fs`), outDir hardcoded `"/output"`, tanpa argumen, tanpa network, tanpa `rmSync` direktori output.
- Grep pola terlarang di main.ts (`process.cwd`, `__dirname`, `argv[2]`, `OUTPUT_DIR`, `rmSync`): **0 hit**.

## Duel FASE 2 (Gemini, Neon Tinggi)

- **REPLACE** — kandidat K "twelve words / steel plate" (entry di atas) menang.
- FASE 1 (ChatGPT, Belajae GPT-6.2 High): J "The Empty Space" 303 kar — blind 20/25 peringkat #2, **kalah duel 0–3** vs K. Alasan kalah: label crypto terasa tempelan, trope klise.
- FASE 2 blind: K 22/25 peringkat #1, J 20/25 #2, H 19/25 #3.
- Cadangan: M 332 kar, G 342 kar. Duplikat exact-phrase web: 0 hasil.
- Sesi FASE 2: https://gemini.google.com/app/0e5365c2795a62ce (share publik tidak dibuat).
- FASE 1: https://chatgpt.com/c/6b1a65f9-ab68-83ec-bc45-df00fbb10a72 (share /share/ tidak tertangkap).

## Catatan batasan cek duplikat lapangan

- Bounty ini memakai blind rounds: saat blind, leaderboard entries kosong (`metrics_withheld`) sehingga **grep leaderboard TIDAK BISA dipakai** sebagai cek duplikat lapangan.
- Yang dipakai: exact-phrase web search terhadap frasa kunci entry → **0 hasil**.
- Catatan ChatGPT FASE 1: adegan surat ini adalah skenario kreatif, bukan pengalaman autobiografis terverifikasi.

## File dalam repo

- `main.ts` — generator entry (Node, menulis `/output/entry.txt`)
- `entry.txt` — entry verbatim (320 kar)
- `README.md` — 3 badge live make.fun pola slug
- `LICENSE` — MIT (SPDX-License-Identifier: MIT)
- `BUKTI-SUBMIT.md` — file ini
