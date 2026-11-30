# Nine Seconds Before the Deadline

[![Bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![Rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/rlnathya/post-x-nine-seconds-before-the-20261129-0600-entry/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![Reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/rlnathya/post-x-nine-seconds-before-the-20261129-0600-entry/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 20-second vertical video (1080x1920) for the make.fun bounty
**"Nine seconds before the deadline"** ($100 USDC escrowed, top 50 paid).

## The video

It relives the last seconds before the final of the turkey escape game
bounty (`turkey-run-game-01`) locked on Sunday 29 Nov 2026, 09:00 WIB:

- **0–10s:** a 10-to-0 countdown while our last entry goes in.
- **10–13s:** "THE BOARD LOCKS — 09:00 WIB, 29 NOV 2026" — 2,015 games,
  top 20 paid, $250 on the line.
- **13–16s:** our last entry, TURKEY RUN v3 (submitted 04:05 WIB),
  final #261 of 2,015 — and the winner, @quick-lark-12's
  "DINNER AT FOUR" ($50).
- **16–17.5s:** "THE TURKEY RAN. THE BOARD LOCKED."
- **17.5–20s:** the official make.fun referral end card, with my
  referral code `grjthp4m` typed into its field.

The video was rendered with ffmpeg: a sine-beep per countdown second,
a lock tone, and a closing chime — no licensed assets. The end card is
the official transparent 9:16 card from the make.fun press kit, laid
over the last 2.5 seconds with the clip blurred and desaturated as it
arrives, exactly as the press kit requires.

## This repo

- `main.ts` — copies `POST.json` to the bounty output directory
  (Node 22, standard library only).
- `POST.json` — the URL of the X post carrying the video.
- `LICENSE` — MIT.

## Play code

`makefun-cottage-snowman-anemone`
