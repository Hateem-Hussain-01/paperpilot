# PaperPilot — AI Study Copilot for Cambridge O/A Level Students

**Built solo for OpenVerse '26 (CampusCode, Unstop) — open innovation.**

Turn any Cambridge past paper into your personal AI tutor. Free, offline-first, no account, no API key.

## The problem

- 1,600+ Cambridge past papers exist as static PDFs. Students solve them and never learn *why* they got a question wrong.
- Paid AI tutors need foreign cards and monthly fees most Pakistani families cannot afford.
- Cloud-only tools fail on slow, patchy internet.

## What PaperPilot does

1. **Paper → Quiz** — Upload any past-paper PDF (9709 / 9702 / 9701 / 9700). It is read *in the browser* — the file never leaves the device — and becomes a timed practice list with self-marking and a revision list.
2. **Practice Quiz** — 40 original syllabus-aligned MCQs across Maths, Physics, Chemistry and Biology, each with a step-by-step explanation.
3. **Weak-Topic Radar** — Every answer is tracked; the dashboard ranks topics weakest-first.
4. **Flashcards** — Spaced-repetition cards for the formulas and facts that win marks.
5. **Revision Planner** — Set your exam date; get a day-by-day plan, weakest topics first.

## Tech

- Next.js 16 + TypeScript + Tailwind CSS 4, static export (`output: "export"`)
- Client-side PDF text extraction via pdfjs-dist
- Progress stored in localStorage — no backend, no database, no cost

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export in out/
```

## Deploy

See [DEPLOY.md](DEPLOY.md) — free Vercel deploy in ~5 minutes.

## Originality

All code and all 40 quiz questions were written for this hackathon. No past-paper
content is copied into the repo — the app extracts text from the *user's own* PDF at
runtime. No copyrighted assets, no stock photos, no fake teammates. Solo build by
Muhammad Hateem Hussain (Hateem-Hussain-01).

## Hackathon

Unstop — OpenVerse '26 (CampusCode): https://api.unstop.com/hackathons/openverse-26-campus-code-1821473
