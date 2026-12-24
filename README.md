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

Deployment targets GitHub Pages. `public/CNAME` is copied into `dist/` on build, so the custom domain is preserved when `npm run deploy` publishes to the `gh-pages` branch.

`npm run deploy` runs on your machine, so it uses whichever Node `nvm use` selected. If a GitHub Actions workflow is added later, use `actions/setup-node` with `node-version-file: .nvmrc`.
