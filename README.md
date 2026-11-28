[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/kaiakenal93-arch/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/kaiakenal93-arch/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Friday Finder — real Black Friday deals, checked 28 Nov 2026

A static, offline deal-finder site: 54 verified Black Friday deals at 13 stores,
each with sale price, usual price, computed discount, store link, check time (UTC)
and an honest "is it really a deal" signal. Search, category chips, store filter,
discount filter (≥30% / ≥50%) and five sorts all work in the browser with no
network requests at all.

Built for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) ($250 in USDC).

## How the deals were checked

Every price was read from the store's own page or from a deals roundup that names
the store, on 28 November 2026. The usual price is the store's own list price.
Discount % is computed from the two prices, never typed in. A deal with no
verified usual price is not listed — one North Face jacket was dropped for
exactly that reason. The Samsung Galaxy S26 Ultra listing was checked against
live sources (it launched in February 2026; $949.99 at Amazon, was $1,399.99).

Signal key: NEW LOW = a source says all-time low / best price of the year.
STRONG = 15%+ off a verified usual. ROUTINE = under 15% off. CAUTION = the
"usual" is the store's comparable value, not a tracked street price (bObsweep).

## Run it

```
node serve.ts        # then open http://localhost:8080
```

No build step, no dependencies. `app/` is plain HTML/CSS/JS; `main.ts` copies
`app/` and `screenshots/` to the output directory and writes `dossier.json`:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

`screenshots/` holds four renders of the site running: the home view (desktop),
one deal detail page, a filtered view (TVs at ≥50% off) and the home view on a
390px phone. The first file by name is the cover.

## Files

- `app/index.html` — shell: header, footer, methodology
- `app/style.css` — all styling, system font stack
- `app/data.js` — the 54 deals (the only deal data)
- `app/app.js` — search, filters, sort, hash routing
- `app/views.js` — card and detail-page HTML
- `main.ts`, `serve.ts` — hand-in program and dev server
- `vendor/makefun-frontend.ts` — vendored dossier writer, unchanged
