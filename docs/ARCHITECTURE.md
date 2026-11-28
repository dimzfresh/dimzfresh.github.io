# Architecture

The site is a small operating system in the browser: a desktop with windows, a dock and a menu bar, and on phones an iOS-style home screen whose apps open full screen. Each "app" is a case study, a service page or a contact screen. A second entry, `/seance/`, is a standalone demo store.

## Layers

The code follows [Feature-Sliced Design](https://feature-sliced.design). A layer may import only from the layers below it, and only through a slice's `index.ts`. ESLint (`no-restricted-imports`) and [Steiger](https://github.com/feature-sliced/steiger) enforce both rules in CI.

```mermaid
flowchart TD
  app["app — entries, global styles, design tokens"]
  pages["pages — home (OS shell), seance (store)"]
  widgets["widgets — os-shell, os-apps, case-section, services, team, stack, colophon"]
  features["features — window-manager, terrain-showcase, cat-companion, carousel-generator, seance-prototype"]
  entities["entities — project, product"]
  shared["shared — config, i18n, lib, ui"]
  app --> pages --> widgets --> features --> entities --> shared
```

| Layer      | Owns                                                                                                   |
| ---------- | ------------------------------------------------------------------------------------------------------ |
| `app`      | Entry points (`app/entries`), reset and tokens (`app/styles`). Nothing else imports from here.         |
| `pages`    | Composition. `home` owns the app registry and chooses desktop or phone; `seance` owns the store state. |
| `widgets`  | Large self-contained blocks: the OS shell, window contents, the case-study template.                   |
| `features` | Interactive behaviour: the window manager and the live showcases inside case studies.                  |
| `entities` | Typed domain data and its small UI: projects (case studies) and products (store catalogue).            |
| `shared`   | Framework-level code with no domain knowledge: config, i18n, hooks, UI primitives.                     |

Inside a slice the segments are always the same: `ui` (components and their CSS), `model` (state, hooks, data), `lib` (pure helpers), and `index.ts` (public API).

## Key decisions

**One registry for every app.** `pages/home/model/apps.tsx` lists apps as plain data (`AppDef`): id, title, icon, window size, placement and `render(ctx)`. Desktop and phone read the same `AppGroups`, so adding an app is one entry. `AppId` is a union derived from project ids and system apps, so a typo in an id fails to compile.

**Window manager as a pure reducer.** `features/window-manager` keeps windows in a reducer with an explicit status (`open | minimized | closed`) instead of boolean flags, and an exhaustive `switch`. Actions are memoised once, and `Window` is memoised, so focusing or moving one window does not re-render the others. Drag and resize change only the frame's `style` while the pointer moves, and commit to state once on release.

**Phone shell as hooks.** `widgets/os-shell` splits the full-screen sheet into `useAppSheet` (open/close, history entry, Escape, scroll lock), `useSheetDrag` (swipe to dismiss) and `lib/sheetMotion` (animations from and back into the icon). The system Back gesture closes the sheet because opening pushes a history entry.

**Lazy windows, eager shell.** Window contents are lazy chunks (`pages/home/lib/lazyNamed.ts`), preloaded in the background once the page is idle. `LazyApp` wraps each one in `Suspense` and an `ErrorBoundary`, so a failed chunk shows a retry instead of an empty window.

**i18n without a provider.** `shared/i18n` stores the language in a module-level store read through `useSyncExternalStore`. Copy lives in data as `{ ru, en }` pairs (`tx`). Components read everything language-dependent from `useI18n()` or `useT()`, so no helper reads the language behind React's back. Switching language runs inside a View Transition.

**Store state split by change rate.** The SÉANCE store (`pages/seance/model/cart.tsx`) exposes four contexts: stable actions, cart data, UI state and the toast message. A toast or an opened product does not re-render the catalogue.

**Domain types from data.** Products are declared `as const satisfies`, and `ProductId` is derived from them. `productById` is total, so the store has no non-null assertions.

**Styles live with components.** Each component imports its own CSS file. Shared values are CSS custom properties in `app/styles/tokens.css`, and themes (`data-theme`) remap them per case study. App icons size through a CSS variable (`--ic`), so containers resize them without `!important`.

## Quality gates

`npm run check` runs, and CI repeats on every pull request and before deploy:

- Prettier;
- ESLint: typescript-eslint, React hooks and React Compiler rules, FSD boundaries;
- Stylelint;
- Steiger;
- TypeScript strict, with `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`;
- Vitest with Testing Library.

A pre-commit hook (husky + lint-staged) formats and lints staged files.
