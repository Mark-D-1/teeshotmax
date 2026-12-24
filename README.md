# TeeShot Next.js site

Same pages, colors, fonts, and buttons as the HTML site in `/Users/nooralam/Downloads/site`.

## Run it on your computer

```bash
cd /Users/nooralam/Downloads/site/next-ui
npm install
npm run dev
```

Open **http://localhost:3000** in the browser.

- On a **wide screen** → desktop site (`/web`)
- On a **narrow screen** or phone → mobile site (`/m`)
- Course staff portal → **http://localhost:3000/portal**

## URLs (same as the old HTML site)

| Old HTML | Next.js |
|----------|---------|
| `/web/` | http://localhost:3000/web |
| `/web/play.html` | http://localhost:3000/web/play |
| `/m/play.html` | http://localhost:3000/m/play |
| `/portal/` | http://localhost:3000/portal |

Every `.html` link still works too (e.g. `/web/play.html` opens the same page).

All images, CSS, and JS live in `public/media` and `public/shared` — same files as before.