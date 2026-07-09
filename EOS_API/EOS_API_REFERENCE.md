# EOS API + Hosting — Authoritative Reference

Source of truth: the working **`mhojnacki979/texas-ringer`** repo (`src/lib/eos.ts`,
`docs/eos-api-sync.ts.reference`, `next.config.mjs`, `.github/workflows/deploy.yml`).
This replaces all earlier guessed field names.

## Hosting model (how Texas Ringer is published)
- **Next.js `output: 'export'`** → static HTML in `./out`. `trailingSlash: true`,
  `images.unoptimized: true`, `basePath = process.env.BASE_PATH ?? '/texas-ringer'`
  (`''` when a custom domain is attached), `assetPrefix = basePath`.
- **GitHub Pages**, free tier. `.github/workflows/deploy.yml`: `pnpm build` →
  `actions/upload-pages-artifact` (path `./out`) → `actions/deploy-pages`. `public/.nojekyll`.
- **Two data paths:**
  1. **Previous/annual events** — synced from EOS at **build time** by `scripts/sync-events.ts`
     using `EOS_API_TOKEN` (env, server-side, never shipped) → writes `src/data/events/<year>.json` →
     static pages read that JSON.
  2. **Live scoring** — `src/lib/eos.ts` fetches EOS **directly in the browser** (CORS is open),
     polling every 20s. Token is embedded in client code (EOS's public read key). Which
     tournament is live is set in `src/lib/live-config.ts` (`LIVE_TOURNAMENT = {id,name}` or
     `null`); changing it is a redeploy.

## API basics
- Base `https://api.eyesonscore.com/api` — **all POST**.
- Header `Authorization: Bearer 08a42685c4d02c948fd16848e38e194bab23d2ba90d390e14b772122f631c3b0b18f8cc3170040fa`
  (public read key), `Content-Type: application/json` — **except** `shooter_details_by_score`
  which is `application/x-www-form-urlencoded`.
- **Envelope:** success is `json.status_code === 200`; real payload is `json.data`;
  errors carry `json.message`.
- Tournament `id` = the encrypted string at the end of an EOS tournament URL.

## Endpoints & response shapes (verified)
### `tournament_score_list?is_private=false&id=<id>&for_fav=true`  → qualification standings
- `data.sortingResult` = object keyed by **group name** (e.g. `"Freestyle Compound Adult Open"`).
- Each group is an object whose **values** are either shooter rows (**have a `name` key**) or
  metadata keys to skip: `max_round_count`, `elimination_round_list`, `active_elimination_round`.
- Shooter row fields: `rank`, `name`, `total_score`, `avg_count` (fallback `arr_avg`),
  `shooter_id`, `session` (date `MM-DD-YYYY`), `end_1..end_N`, `total_ends`, `is_winner`/`winner`.
- Group name → division: strip trailing ` Open`; last token = **age class**, rest = **bow class**.

### `division_class_dropdown?id=<id>&for=show_bracketing_result`  → divisions + rounds
- `data.division_bow_class_list.bow_class[]`, `data.division_bow_class_list.division_id[]` (age classes).
- `data.bracket_details[]`: index **0 = the tournament/qualification itself**; the rest are
  elimination rounds `{ id, name }` (names like "1/8th Round" … "Finals").

### `bracket_tournament_score_list?is_private=false&id=<roundId>&bow_class=<bow>&division=<age>&for_fav=true&elimination_group=<"bow age Open">`
- Same `data.sortingResult` shape, per elimination round. Rows add `is_winner` ('1').

### `tournament_group_bracket_layout?id=<tid>&shooter_id=<sid>`  → bracket
- `data.result` keyed by round name → array of shooters; **consecutive pairs = matches**.
  Shooter: `name`, `rank`, `score`, `winner` (`'1'`). Champion = winner of the last round's match.

### `shooter_details_by_score`  (FORM body `shooter_id`, `tournament_id`)  → scorecard
- `data.shooter_name`, `data.total_score`, `data.avg_count`, `data.target_name_position`.
- `data.slot_list[].round_score_list[]` → keys `end1..endN` (objects) each with `arrow1..arrowN`
  (`{score}`), plus `per_end_total` / `end_total` (running total).

### `tournament_list?is_private=false&page=1&tournament_status=<upcoming|ongoing|completed>&source=globalSearch`
- `data.tournamentData[]`: `tournaments_id`, `tournament_name`, `tournament_status`,
  `start_date`, `location_name`, `club_name`.

## Live board behavior (mirror this)
Poll every **20s**. Division `<select>`. Standings columns **Rank · Archer · Arrow Avg · Score**.
Click an archer → modal scorecard (ends × arrows, per-end + running) via `shooter_details_by_score`.
Show bracket when a division's elimination has started. "updated HH:MM:SS" + live dot.

## Bluegrass 2026 tournament ids (admin list)
- Day 1 — "2026 Bluegrass Open", 2026-01-17, id `aE5JNUhiSDNST1JLMEtEdkZLa2ozUT09`
- Day 2 — "Bluegrass Open 2026 Day 2", 2026-01-18, id `WVFFRDFPTktiVktTV2pFVGxiWk56UT09`
