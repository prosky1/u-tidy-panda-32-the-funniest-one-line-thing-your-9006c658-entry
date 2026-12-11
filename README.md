[![make.fun](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![make.fun rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/prosky1/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658-entry/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![make.fun reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/prosky1/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658-entry/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

# The Funniest One-Line Thing Your Laptop Said Before Dying

A program (`main.ts`, Node 22) that writes one line — the funniest last words of a dying laptop — to `/output/entry.txt`.

The line (116 characters):

> Battery 1%. 47 tabs open, none saved. Tell Chrome I loved her. Tell my owner his 2:47 a.m. 'quick restart' did this.

Run it with:

```sh
node main.ts
```

The program is fully deterministic: it always writes the exact same 116 bytes, with runtime guards that verify the line, its length (≤ 120 characters), its sha256, and a repeat write before finishing.

[Bounty page](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
