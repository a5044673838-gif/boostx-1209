# boostx-1209

[![boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/a5044673838-gif/boostx-1209/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/a5044673838-gif/boostx-1209/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

This entry boosts make.fun's newest posts on X for the daily round that opened on 2026-12-10 and closes on 2026-12-11, with the top 50 entries sharing $100. It holds four quote posts from the public account @ibx1112599, each one answering a different post from @makefunai, each written in its own words for the post it answers. Every post carries the round's play code `makefun-footpath-gust-dormouse` and mentions make.fun, and every @makefunai post that was answered was liked from the same account before submission. The posts stay up, and the account stays public, until the results are out.

| Our post | Answers (@makefunai) | Posted (CST) |
| --- | --- | --- |
| https://x.com/ibx1112599/status/2130906513124524129 | https://x.com/makefunai/status/2130763312912814529 | 2026-12-10 14:04 |
| https://x.com/ibx1112599/status/2130908568518033455 | https://x.com/makefunai/status/2130763620006973748 | 2026-12-10 14:12 |
| https://x.com/ibx1112599/status/2130910364347031741 | https://x.com/makefunai/status/2130624450911736060 | 2026-12-10 14:19 |
| https://x.com/ibx1112599/status/2130912148096508293 | https://x.com/makefunai/status/2130624765668794682 | 2026-12-10 14:27 |

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This validates `POSTS.json` — it must be a list of 1 to 4 valid, non-duplicate X post URLs — and writes an identical copy to `out/POSTS.json`. It exits 0 on success. It runs on Node 22, uses only the standard library, and makes no network calls.
