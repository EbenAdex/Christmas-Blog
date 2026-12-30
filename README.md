# For Irewunmi 💝

An interactive, romantic one-page site that asks Irewunmi one very specific
question. Built with React + TypeScript + Vite + Tailwind CSS v4, animated with
Framer Motion, and deployed on Vercel.

## What's in it

- **Envelope intro** — the page opens as a sealed letter she has to tap.
- **Story timeline** — a short animated history of how we got here.
- **Photo gallery** — tap-to-open lightbox with keyboard (`←`/`→`/`Esc`) support.
- **Reasons** — flip cards, one reason per card.
- **Love meter** — a slider with reactions that change as it moves.
- **Promises** — the "fine print" of saying yes.
- **The question** — a "Yes" button that grows and a "No" button that runs away.
- **Celebration** — confetti, a live "together for" counter persisted in
  `localStorage`, and share buttons (Web Share API with clipboard fallback).
- **Music toggle** — a short melody synthesised with the Web Audio API, so
  there is no audio file to license and nothing autoplays.
- Fully responsive (360px phones → desktop), and honours
  `prefers-reduced-motion`.

## Making it yours

All the personal content lives in one file: `src/data/content.ts`.

1. Drop photos into `src/assets/`.
2. Import them at the top of `content.ts` and put them in the `photos` array,
   with a caption and an `alt` description for each.
3. Edit `her`, `timeline`, `reasons` and `promises` to taste.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run lint
```

Requires Node.js 20.19+ or 22.12+.

## Deploying to Vercel

The repo ships a `vercel.json` with the framework preset, so either path works:

- **Dashboard:** import the GitHub repo at <https://vercel.com/new>. Defaults
  are correct (build `npm run build`, output `dist`).
- **CLI:** `npx vercel --prod` from the repo root.
