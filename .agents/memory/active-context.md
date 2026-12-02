# Active Context

<!--
Updated at the START and END of every session — see
`.agents/workflows/session-protocol.md`. This is the first file read in a
new session, before anything else. Keep it *current*, not historical: this
is "where things stand right now," not a changelog. Overwrite stale
sections rather than appending to them forever.
-->

## Right now
KAGENOVA is currently closed (`SITE_CLOSED = true` in `middleware.ts`), displaying the "Website Closed" notice on `/closed` for all page routes and returning HTTP 503 on `/api/*`.

## Last session
- Added `app/closed/page.tsx` displaying the "Website Closed" notice.
- Added `middleware.ts` with `export const SITE_CLOSED = true;` to rewrite all pages to `/closed` and block `/api/*` with HTTP 503.

## Next
- When ready to reopen the site, set `SITE_CLOSED = false` in `middleware.ts` (or remove `middleware.ts` and `app/closed/page.tsx`) and push to `main`.

## Open questions
- None currently.
