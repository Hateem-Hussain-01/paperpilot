# DEPLOY.md — PaperPilot live demo in ~5 minutes (free, Vercel)

PaperPilot is a static Next.js export: no server, no environment variables, no
database. Any static host works; Vercel is the fastest path.

## Option A — Vercel dashboard (recommended, no CLI)

1. Push this repo to GitHub (see below).
2. Go to https://vercel.com/new and **Import** `Hateem-Hussain-01/paperpilot`.
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `npm run build` · Output directory: `out` (auto-detected from `output: "export"`).
5. No environment variables needed. Click **Deploy**.
6. Live URL will be `https://paperpilot.vercel.app` (or a `*.vercel.app` variant).

## Option B — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

## Option C — any static host

```bash
npm run build
# serve the out/ folder with Netlify Drop, GitHub Pages, Cloudflare Pages, etc.
```

## Verify the live demo (2-minute checklist)

1. Home page loads, hero + 6 feature cards visible.
2. **Practice Quiz** → pick Maths → answer a question → explanation appears → finish → score screen shows.
3. **Paper → Quiz** → upload any text-based past-paper PDF → questions appear with Got it / Need help buttons.
4. **My Progress** → weak-topic bars appear after a quiz.
5. **Flashcards** → flip a card, mark known.
6. **Revision Planner** → set an exam date → day-by-day plan appears.

## Push to GitHub (from this folder)

```bash
git init
git add .
git commit -m "PaperPilot v1 — OpenVerse '26"
git branch -M main
git remote add origin https://github.com/Hateem-Hussain-01/paperpilot.git
git push -u origin main
```

(If pushing via the GitHub API instead of git, use the chunked Git Data API
pattern — single-tree POSTs time out on large trees.)
