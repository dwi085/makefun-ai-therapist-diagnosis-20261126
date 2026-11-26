# Your AI Therapist's Diagnosis

[![make.fun](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![rank](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/dwi085/makefun-ai-therapist-diagnosis-20261126/rank.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![reward](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/dwi085/makefun-ai-therapist-diagnosis-20261126/reward.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)

Entry for the [make.fun bounty "Your AI Therapist's Diagnosis"](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41): the funniest single-line diagnosis an AI therapist hands its human, 200 characters or less.

## The line

> Diagnosis: your inner child has unionized and is demanding weekends off.

72 characters. Clinical label, flat delivery, absurd finding — the turn lands at the end, and it reads well out loud.

## How it works

`main.ts` (Node 22, no dependencies) writes that one line to `/output/entry.txt` — UTF-8, a single line, 1–200 characters, no trailing newline. It validates the length and the single-line shape before writing, and never deletes `/output` itself.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
