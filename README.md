# IPL Spinner 2015

Spin the wheel for an IPL 2015 franchise and draft your Playing XI. Pick 2–4 teams, spin for a
turn, and take one player at a time until every franchise has 11. Tap any franchise in the pool to
open its full registered 2015 squad. When all squads are locked, the app renders a PNG summary card
of every pick that you can download and share.

## The 2015 franchises

Chennai Super Kings · Delhi Daredevils · Kings XI Punjab · Kolkata Knight Riders · Mumbai Indians ·
Rajasthan Royals · Royal Challengers Bangalore · Sunrisers Hyderabad

Each franchise carries its historical 2015 logo (bundled in `src/assets/logos`) and its verified
registered 2015 squad with roles, captain and overseas tags in `src/data/ipl2015.ts`.

## Development

You need Node.js 20+ and npm (or Bun).

```sh
git clone https://github.com/stguy67/ipl-spinner-2015.git
cd ipl-spinner-2015
npm install
npm run dev
```

Other scripts:

- `npm run build` — production build
- `npm run preview` — serve the built app locally
- `npm run test` — run the draft-rule tests
- `npm run lint` / `npm run format` — ESLint and Prettier

## Deploy to Vercel

1. Push this repository to Vercel with **Add New → Project → Import Git Repository**.
2. Vercel detects the Vite / TanStack Start project: build command `npm run build`, output
   `dist/client`.
3. Add the project's own environment variables if you wire up backend services later, then deploy.

## Built with

- TanStack Start (React 19 + Vite)
- TypeScript
- Tailwind CSS v4
- Vitest
