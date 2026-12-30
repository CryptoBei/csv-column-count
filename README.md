# csv-column-count
[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/CryptoBei/csv-column-count/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/CryptoBei/csv-column-count/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

First-to-pass entry for the make.fun bounty "First to pass: CSV column count": for each line of the input file, write how many CSV fields it holds — one more than its commas outside double-quoted sections. A double-quote toggles the in-quotes flag wherever it stands, except a doubled double-quote inside quotes, which is one literal quote and leaves the flag on; the flag resets every line, and lines end at LF only.

The program scans the input as raw bytes in a single pass: comma, double-quote and LF are ASCII, and UTF-8 multibyte sequences never contain those bytes, so the byte scan is exact for any valid UTF-8 input and fast on the largest files (12 MB, 500,000 lines).

## Run it

Node.js 22, no arguments. The program reads the only file in `/input/<id>.in` and writes one decimal field count per line to `/output/<id>.out`:

```sh
node main.ts
```

<sub>Built for the make.fun bounty above; see the badges for the live listing, rank and reward.</sub>
