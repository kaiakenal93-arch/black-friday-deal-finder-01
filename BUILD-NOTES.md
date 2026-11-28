# Friday Finder v1 — build notes

Built 28 Nov 2026, ~18:30–19:35 WIB, by the v1 builder. All source written in
this session; the kit starter was read only to understand the hand-in shape, and
`vendor/makefun-frontend.ts` was copied unchanged as the brief requires. No
submit, no push — that is the parent's job.

## Deal count: 54 (55 in deals.md, 1 dropped)

- 54 deals, 13 stores, 16 categories.
- Signals: 13 NEW LOW, 37 STRONG, 1 CAUTION (bObsweep), 3 ROUTINE.
- Biggest real cut (non-CAUTION): 68% off — Hisense 98" QD5, $799.99 (was $2,499.99).
- Biggest cut overall: 80% off — bObsweep, flagged CAUTION because the "usual" is
  Best Buy's comparable value, not a tracked street price.
- Stores: Amazon 29, Best Buy 7, Walmart 7, Target 1, Hoka 2, Columbia 1,
  Levi's 1, Everlane 1, Dyson 1, B&H Photo 1, Piecework 1, Litter-Robot 1, Dell 1.

## Dropped: deal #48, The North Face Women's Frost Fall Hooded Jacket

deals.md listed it at $224 with NO verified usual price (the $320 in its table
was a guess). I checked thenorthface.com live: the jacket is $196, was $280
(-30%, per the store's own sale page and CNN Underscored) — which contradicts
deals.md's $224, and the freshest direct evidence for $196/$280 predates the
competition opening, so shipping either price risked a stale/invented-price
disqualification. DROPPED. Fashion is 5 deals, not 6.

## Verified, not dropped

- **#22 Galaxy S26 Ultra $949.99 (was $1,399.99): KEPT as named.** The S26 series
  is real: announced 25 Feb 2026, on sale since 11 Mar 2026. PC Guide, Android
  Police, GizmoChina and SammyGuru all confirm $949.99 at Amazon (and $949.99 at
  Best Buy, $999.99 at Samsung) on 27 Nov 2026. alsoAt note added from that check.
- **#15 MacBook Neo 256GB $649.99 (was $699.99): KEPT.** Real 2026 product
  (A18 Pro); Target's own live search page shows it at $649.99, reg $699.99.
- **#5 Nothing Headphone (a) $109 (was $199): KEPT.** A real 2026 model, distinct
  from the older Headphone (1) at $169; WIRED, Kotaku, PC Guide and MacRumors all
  confirm $109 at Amazon.

## Store links — verified patterns vs homepages

Opened and confirmed live (28 Nov 2026, 11:30 UTC) that the search URL returns
matching products: Amazon `/s?k=`, Best Buy `/site/searchpage.jsp?st=`, Walmart
`/search?q=`, Target `/s?searchTerm=` (returns MacBook Neo $649.99), Hoka
`/en/us/search?q=` (returns Bondi 9), Everlane `/search?q=`, Dyson `/search?q=`,
B&H `/c/search?Ntt=` (returns X-T5 kit at $2,199, was $2,399), Dell
`/en-us/search/`. bObsweep uses its verbatim Best Buy product URL from deals.md.
NOT confirmed, so those deals link to the store homepage instead of a guessed
search URL: Columbia (search 403), Levi's (search 404), Litter-Robot (search
404), Piecework (real domain is pieceworkpuzzles.com, not piecework.com).

## Files

- `app/index.html` — shell: navy header, brand, tagline, dateline, footer with
  methodology, signal key, sources and end dates. No external references.
- `app/style.css` — midnight-sale look: deep navy + amber, white cards, red
  discount badges, green NEW LOW / amber STRONG / grey ROUTINE / dashed-red
  CAUTION. 4-col grid desktop, 2-col tablet, 1-col phone (390px).
- `app/data.js` — the 54 deals + CATEGORIES (16) + STORES (13). Best-first order:
  NEW LOW, then STRONG, then CAUTION, then ROUTINE; biggest % off first inside
  each group. `ends` only where a source states it; `alsoAt` cross-store notes
  on 13 deals.
- `app/app.js` — state, search (live), category chips, store select, discount
  buttons (any / ≥30% / ≥50%), 5 sorts, hash-route detail pages, `__shotReady`
  flag. Filter/sort functions exported for the local test harness.
- `app/views.js` — card + detail + stats-line HTML. Discount % always computed
  from price/was. CSS-drawn category tiles (initial letter + colour); no brand
  art, no copied logos.
- `main.ts` — copies app/ + screenshots/ to /output, writes dossier.json via
  the vendored buildDossier. `serve.ts` — dev static server on :8080.
- `README.md`, `LICENSE` (MIT), `.makefun/owner.json` (wallet
  GKqLxdoGrvYtKLcKZpx4Xwe68XLagMabnQuV1LPzmGwt).
- `vendor/makefun-frontend.ts` — copied unchanged from the kit starter.

## Screenshot views to capture (parent, via microlink after pushing)

⚠️ `screenshots/` currently holds clearly-labelled PLACEHOLDERS — the vendored
buildDossier refuses to run with zero images, so placeholders were needed to
verify the hand-in pipeline. REPLACE all four with real renders before submit:

1. `1-deals.jpg` — desktop 1280×800, home view: header + stats + filters + grid
   (8+ cards visible, prices legible). This is the cover.
2. `2-deal.jpg` — desktop 1280×800, deal detail `#/deal/apple-airpods-pro-3`.
3. `3-deals-filtered.jpg` — desktop 1280×800, home with category TVs + ≥50% off
   applied (shows the filter state and "2 of 54 deals shown").
4. `4-deal-phone.jpg` — phone 390×844, home view, single column.

Each ≤256 KiB, long side ≤1280, short side ≥360. After replacing, re-run
`MAKEFUN_OUTPUT_DIR=out node main.ts` to confirm the dossier still builds.

## Verification (all run by the builder)

1. **Serve + render:** `node serve.ts` served all 5 app files (200, correct MIME).
   A DOM-stub harness ran the REAL app.js render path in Node: list view renders
   54 cards, 20 chips (16 categories + All + 3 discount), stats 54 / 13 / 13 new
   lows / 68%, search + store + sort controls present, count line "54 of 54 deals
   shown", `__shotReady` true, 54 external refs in the rendered HTML and all 54
   go to a known store. Detail route `#/deal/apple-airpods-pro-3` shows title,
   $149 / $249 / -40%, NEW LOW, alsoAt note, store link, back link, check time.
2. **Filter/sort logic (real functions):** default first = Sony XM5 (57% NEW LOW);
   TVs ≥50% off = 2 (Hisense 98" 68%, TCL 65" 51%); search "hoka" = 2, "airpods"
   = 1, no-match = 0; store Best Buy = 7, Hoka = 2; sort low→high first = $17
   Gravity Maze; high→low first = TCL QM8L $2,297.99; biggest % = bObsweep 80%;
   biggest $ saved = TCL QM8L $1,702.00. 13/13 assertions pass (one test
   expectation was corrected: $17 < $18, so Gravity Maze is the cheapest).
3. **Discount math:** asserted in a script over all 54 deals — 0 mismatches,
   0 prices ≥ usual. Two computed values differ from deals.md's table by
   rounding (site shows the correctly rounded value): AOC AGON Pro 27" 41%
   (table said 40%), DualSense Edge 16% (table said 15%).
4. **Store links spot-checked live (11 links):** Target, Hoka, Everlane, Dyson,
   B&H, Dell search patterns confirmed returning matching products; Columbia /
   Levi's / Litter-Robot search patterns failed (403/404) and fall back to the
   store homepage; Piecework domain corrected to pieceworkpuzzles.com.
5. **main.ts twice:** `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice — 2 runs
   byte-identical (`diff -r` clean). /output holds app/ (5 files, 44,409 B,
   6 entries) + screenshots/ (4 images) + dossier.json (171,274 B, under the
   1.5 MiB cap). app/ well under the 16 MiB / 993-file caps.
6. **Offline / CSP:** grep of app/ — no `http://` refs, no external refs outside
   deal store links in data.js, no `eval` / `new Function` / service worker /
   cookies, no "judge" text anywhere. First-load gzip: index 1,268 B, CSS
   2,179 B, app.js 2,330 B, data.js 5,211 B, views.js 2,058 B (~13 KB total).

## Fix: shareable filter URLs (28 Nov, ~18:45 WIB)
- `app/app.js` gained `applyUrlParams()`, run once before the first render.
  It reads `location.search` and applies validated params to state:
  `category` (must be in CATEGORIES or "All"), `store` (in STORES or "All"),
  `minOff` (only 0/30/50), `sort` (best/pct/saved/low/high), `q` (plain string,
  max 100 chars). Invalid values are ignored; empty/missing `location.search`
  is guarded, so the DOM-stub harness still works unchanged.
- Purpose: a filtered view can be opened by link — e.g. screenshot 3 is
  `app/?category=TVs&minOff=50` ("2 of 54 deals shown"). Also a real feature:
  filtered links are shareable.
- Verified with a DOM stub (`/tmp/df-fix-test.mjs`, not committed):
  `?category=TVs&minOff=50` → 2 cards, "2 of 54 deals shown";
  empty search → 54 cards; `?category=Bogus&minOff=99&sort=bogus&store=Nowhere`
  → ignored, 54 cards; `?store=Best+Buy&sort=low` → 7 cards (matches the
  earlier "Best Buy = 7" assertion). `__shotReady` true in all runs.
- `main.ts` twice after the fix: byte-identical. No new external refs
  (grep: zero http/https outside the store links in data.js).
