# next-ui architecture

## Goal

Static TeeShot HTML is **source for design only**. Runtime UI is **TypeScript/React** in `components/`, with data from **`lib/api.ts`** (same contract as teeshotai).

## Do not

- Inject demo HTML then patch with `public/js/teeshot-static-*.js`
- Rely on `npm run generate` for app routes that have API data
- Show placeholder/demo copy that is replaced after load (causes flash)

## Do

- **`app/<section>/<route>/page.tsx`** — thin shell: metadata + screen component
- **`app/<section>/<route>/loading.tsx`** — skeleton for the same screen (Next.js instant feedback)
- **`components/screens/*`** — `"use client"` when calling API; initial render is loader/skeleton only
- **`lib/*`** — shared with teeshotai (`shotsUi`, `aiCoachUi`, `api`, `storage`)

## Migration status

| Area | Approach |
|------|----------|
| My Swings | React screen (`MySwingsScreen`) — same `tp-play` classes as HTML |
| Shot result, Coaching | **Generated HTML shell** (`generated/content/…`) + API hydrator / scripts — pixel-match static design |
| Login, Play, Checkout, … | Legacy generated HTML until migrated (see route file header) |

After migrating a route, delete its dependency on `TeeshotPageScripts` and `generated/content/...`.

## Commands

- `npm run dev` — development
- `npm run generate` — **legacy** HTML→JSX only; not required for migrated pages

## Shot pages, sharing and ads

- **Own shot page** (`/web|m/shot-result/<id>`): `ShotResultHydrator` fills the page. The HTML holds no sample numbers or video.
- **Share page** (`/share/<id>`): public, rendered on the server. "Share link" makes the shot public first, then hands out this link.
- **Ads** (`lib/cinematic-ad.ts`): only before the cinematic (`shot_reel`) video. The backend decides when (admin: Ads). No ad, or any problem, means the video just plays.
