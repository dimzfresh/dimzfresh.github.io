# freshApps

[Portfolio](https://dimzfresh.github.io/) · [SÉANCE demo](https://dimzfresh.github.io/seance/) · [Architecture](docs/ARCHITECTURE.md)

A desktop-style portfolio and a fictional storefront built with React, TypeScript and Vite. Both pages support English and Russian.

## Local development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

| Command           | Result                                              |
| ----------------- | --------------------------------------------------- |
| `npm run check`   | Formatting, lint, layer boundaries, types and tests |
| `npm run build`   | Static pages in `dist/`                             |
| `npm run preview` | Serve the production build locally                  |

[Entry points](src/app/entries/) · [Page layouts](src/pages/) · [Project and product data](src/entities/) · [Pages deployment](.github/workflows/deploy.yml)
