# boost-x-daily-20261203-0800

[![Bounty](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261203-0800/nguyenhuong74/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261203-0800/nguyenhuong74/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Entry for the make.fun daily X boost bounty that opened on 2026-12-03 at
08:00 UTC and closes on 2026-12-04 at 08:00 UTC (15:00 in Vietnam). The
prize pool is $100 in escrow, shared by the top 50 entries with $20 for
first place, and results are due on 2026-12-18.

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
This bounty asks entrants to boost make.fun's newest posts on X: up to
four posts of your own, each quoting a different recent @makefunai post,
each carrying @makefunai and the entrant's play code, with the same
account liking each make.fun post it answers. Scoring is 2 points per
repost, 2 per quote and 1 per like across the entered posts.

Play code used in every quote post: `makefun-candy-snail-fishbowl`

## The four quote posts

All four were posted from the public account @noctisbitcoin, each quoting
a distinct @makefunai pool post, and each answered post was liked from
that same account:

1. Quote: https://x.com/noctisbitcoin/status/2128686515324903561
   - quoting https://x.com/makefunai/status/2128453766114660654 (RizzGPT)
2. Quote: https://x.com/noctisbitcoin/status/2128686657704738865
   - quoting https://x.com/makefunai/status/2127815299768492175 (Wave AI)
3. Quote: https://x.com/noctisbitcoin/status/2128686786700612046
   - quoting https://x.com/makefunai/status/2127762996738888175 (Felix / Claw Mart)
4. Quote: https://x.com/noctisbitcoin/status/2128686939595534675
   - quoting https://x.com/makefunai/status/2127714998575321542 (Daymaker, the pool's floor post)

The quote addresses, in that order, are listed in `POSTS.json` at the
repository root. The posts, the account and the likes stay public and in
place until the results are out.

## How main.ts works

`main.ts` is a small Node program using only the standard library. It
reads `POSTS.json` from the directory named by `MAKEFUN_BOT_DIR`
(default `/bot`), checks that the file is a JSON object whose `posts`
array holds 1 to 4 distinct `https://x.com/<handle>/status/<digits>`
addresses all from the same handle, then writes a normalized copy to
`POSTS.json` inside `MAKEFUN_OUTPUT_DIR` (default `/output`) and exits
with code 0. It makes no network calls and reads no clock, so two runs
write identical bytes.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
echo $?
```

That prints `0` and leaves the validated list at `out/POSTS.json`.
Requires Node.js 22.18 or later.
