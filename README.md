# Portfolio

Personal portfolio built with React, TypeScript and Vite.

## Scripts

- `npm run dev` – start the Vite dev server
- `npm run build` – type-check and build to `dist/`
- `npm run preview` – serve the production build locally
- `npm test` – run tests once with Vitest (`npm run test:watch` for watch mode)
- `npm run deploy` – build and publish `dist/` to GitHub Pages via `gh-pages`

## Formatting

Run `npx prettier --check .` to check formatting, or `npx prettier --write .`
to format the project. Generated files and package manager lockfiles are ignored.

## Node version

The project targets Node `24.24.0` (see `.nvmrc`). With [nvm](https://github.com/nvm-sh/nvm) (or [nvm-windows](https://github.com/coreybutler/nvm-windows)):

```
nvm install 24.24.0
nvm use 24.24.0   # nvm-windows needs the version explicitly; nvm-sh: `nvm use` reads .nvmrc
```

## Deployment

Deployment targets GitHub Pages and is automated by `.github/workflows/ci.yml`. On every push to `main`, after the Test and Lint & format jobs pass, the workflow builds the site and publishes `dist/` with the official Pages actions. Pull requests only run the checks and never deploy. There is currently no custom domain (`public/CNAME` was removed); if you add one later, put a `CNAME` file in `public/` so it is copied into `dist/` on build, and set the domain in Settings → Pages.

One-time setup: in the repository go to Settings → Pages and set Source to **GitHub Actions**.

`npm run deploy` (the old manual `gh-pages` branch publish) still exists but is not needed once Source is set to GitHub Actions.
