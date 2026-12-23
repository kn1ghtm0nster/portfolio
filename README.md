# Portfolio

Personal portfolio built with React, TypeScript and Vite.

## Scripts

- `npm run dev` – start the Vite dev server
- `npm run build` – type-check and build to `dist/`
- `npm run preview` – serve the production build locally
- `npm test` – run tests once with Vitest (`npm run test:watch` for watch mode)
- `npm run deploy` – build and publish `dist/` to GitHub Pages via `gh-pages`

Requires Node 18+ (Node 20+ recommended).

## Deployment

Deployment targets GitHub Pages. `public/CNAME` is copied into `dist/` on build, so the custom domain is preserved when `npm run deploy` publishes to the `gh-pages` branch.
