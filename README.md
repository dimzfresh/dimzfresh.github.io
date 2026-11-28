# dimzfresh.github.io

Portfolio of Dmitrii Ziablikov and the freshApps studio, styled as an operating system, plus the SÉANCE demo web store.

## Stack

React 19 · TypeScript (strict) · Vite · Vitest · ESLint (typescript-eslint, React hooks / Compiler rules, FSD boundaries) · Steiger · Stylelint · Prettier · GitHub Actions → GitHub Pages.

## Architecture: Feature-Sliced Design

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the layer diagram and the key decisions.

```
src/
  app/        global styles and themes
  pages/      home (the OS shell), seance (demo store): entry points and composition
  widgets/    os-shell (desktop, dock, menu bar, mobile home), os-apps, case-section, services, team, stack, colophon
  features/   window-manager and interactive showcases: terrain-showcase, cat-companion, carousel-generator, seance-prototype
  entities/   project, product: types, data and small entity UI
  shared/     config, i18n (RU/EN), lib (hooks, storage, fonts), ui (buttons, icons, avatar…)
```

A layer imports only from layers below it (enforced by ESLint). Every slice exposes its public API through `index.ts`.
Entry points live in `src/app/entries`.
Content (projects, services, stack, products) lives in typed bilingual models; the UI only renders it.
Every case study is rendered by one `CaseSection`; its showcase is passed in as a slot.
Window contents are lazy-loaded chunks that are preloaded in the background after first paint.

## Commands

```bash
npm install          # also installs the pre-commit hook (husky + lint-staged)
npm run dev          # http://localhost:5173
npm run check        # Prettier, ESLint, Stylelint, Steiger, TypeScript, Vitest
npm run format       # format everything with Prettier
npm run build        # dist/: / and /seance/
```

Pull requests run `.github/workflows/ci.yml`; a push to `main` runs `npm run check` and deploys via `.github/workflows/deploy.yml`.
Repository settings → Pages → Source: **GitHub Actions**.

`tools/` holds helpers that are not part of the build: App Store screenshots, the link preview image and the avatar.
SÉANCE product photos were generated for the concept; brands and products are fictional.
