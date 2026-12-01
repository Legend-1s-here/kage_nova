# Active Context

<!--
Updated at the START and END of every session — see
`.agents/workflows/session-protocol.md`. This is the first file read in a
new session, before anything else. Keep it *current*, not historical: this
is "where things stand right now," not a changelog. Overwrite stale
sections rather than appending to them forever.
-->

## Right now
KAGENOVA is temporarily in **Maintenance / Disabled Mode** (`SITE_DISABLED = true` in `middleware.ts`). All page routes rewrite to `/maintenance` (HTTP 503) and all `/api/*` routes return HTTP 503 JSON.

## Last session
- Added `app/maintenance/page.tsx` with a full-screen "KAGENOVA is Temporarily Unavailable" / "Site Paused" view.
- Added `middleware.ts` with `export const SITE_DISABLED = true;` to intercept all routes and `/api/*` endpoints with HTTP 503.
- Verified with `npm.cmd test` (59/59 passed), `npm.cmd run build` (clean), and browser verification on `http://localhost:3000`.
- Pushed to `main`.

## Next
- When ready to resume the website, set `SITE_DISABLED = false` in `middleware.ts` (or remove `middleware.ts` and `app/maintenance/page.tsx`) and push to `main`.

## Open questions
- None currently.
