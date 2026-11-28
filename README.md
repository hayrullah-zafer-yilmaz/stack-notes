# StackNotes

Turkish-language study notes, organised as chaptered courses (JavaScript, Object-Oriented Programming and Artificial Intelligence; Python, Rust and Databases to follow). Built with [VitePress](https://vitepress.dev/). The visual design follows [`DESIGN.md`](DESIGN.md), written to the [DESIGN.md format](https://github.com/google-labs-code/design.md).

Türkçe: [docs/README.tr.md](docs/README.tr.md)

## Requirements

- Node.js 20 or later (`.nvmrc` pins 24)
- npm

## Getting started

```sh
npm install
npm run docs:dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run docs:dev` | Starts the dev server with hot reload |
| `npm run docs:build` | Builds the static site into `docs/.vitepress/dist` |
| `npm run docs:preview` | Serves the built site locally |

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages at https://hayrullah-zafer-yilmaz.github.io/stack-notes/ (`.github/workflows/deploy.yml`). In the repository settings, Pages must use **GitHub Actions** as its source.

The site lives under `/stack-notes/` there, so the workflow builds with `SITE_BASE=/stack-notes/`. Locally the variable is unset and the site is served from `/`. To check a Pages build on your machine, set it for both commands:

```bash
SITE_BASE=/stack-notes/ npm run docs:build
SITE_BASE=/stack-notes/ npm run docs:preview
```

Theme code never hard-codes the base: links go through `withBase()`, and route paths go through `progressKey()` before they are matched against course data.

## Project structure

```text
.
├─ docs/
│  ├─ .vitepress/
│  │  ├─ config.mts
│  │  ├─ courses/
│  │  │  ├─ types.ts
│  │  │  ├─ javascript.ts
│  │  │  ├─ object-oriented-programming.ts
│  │  │  ├─ artificial-intelligence.ts
│  │  │  └─ index.ts
│  │  └─ theme/
│  │     ├─ index.ts
│  │     ├─ Layout.vue
│  │     ├─ globe.ts, rocket.ts, three.ts
│  │     ├─ components/
│  │     │  └─ diagrams/
│  │     ├─ composables/
│  │     └─ styles/
│  ├─ public/
│  ├─ javascript/
│  │  ├─ index.md
│  │  ├─ 01-introduction/
│  │  └─ 02-basic-syntax/
│  ├─ object-oriented-programming/
│  │  ├─ index.md
│  │  ├─ 01-introduction/
│  │  ├─ 02-core-concepts/
│  │  ├─ 03-class-structure/
│  │  ├─ 04-object-structure/
│  │  └─ 05-constructors/
│  ├─ artificial-intelligence/
│  │  ├─ index.md
│  │  ├─ 03-fundamentals/
│  │  ├─ 10-large-language-models/
│  │  ├─ 15-prompt-engineering/
│  │  ├─ 16-embeddings-and-vector-databases/
│  │  └─ 17-retrieval-augmented-generation/
│  └─ index.md
├─ assets/
├─ DESIGN.md
├─ .editorconfig
├─ .nvmrc
└─ package.json
```

- `DESIGN.md`: the design system (tokens and rules) in the DESIGN.md format
- `docs/.vitepress/config.mts`: site settings and navigation; course sidebars are generated from `courses/`
- `docs/.vitepress/courses/`: course data (chapters and topics); the single source for sidebars, chapter lists and the page eyebrow
- `docs/.vitepress/theme/`: the default theme extended with the design tokens, layout slots and components
- `docs/.vitepress/theme/components/diagrams/`: SVG diagrams as Vue components, registered globally by file name and loaded only on the pages that use them
- `docs/.vitepress/theme/composables/`: shared logic (reading progress, resume, opening the globe and the search, motion and smooth anchors)
- `docs/public/`: static files served from the site root (the site's `logo.svg` and `favicon.svg`)
- `assets/`: the logo for use outside the site: the mark alone, a lime tile with a dot-matrix "S" (`logo.svg`, with transparent PNGs at 1024px as `logo.png`, 512px and 128px), and the full wordmark, the tile followed by "tack" in heavy Inter and lime italic "Notes" with the letters outlined (`wordmark.svg`, with transparent PNGs 256px tall as `wordmark.png`, 128px and 64px)
- `docs/javascript/`: the JavaScript course, one folder per chapter, one page per topic
- `docs/object-oriented-programming/`: the Object-Oriented Programming course (C# examples, run with `dotnet run dosya.cs`)
- `docs/artificial-intelligence/`: the Artificial Intelligence course (Python examples); chapters are published out of order (3, 10, 15, 16 and 17 so far) and numbered as in the course outline

## Adding a course chapter

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the full writing and diagram conventions.

1. Add the chapter and its topics to the course's data file in `docs/.vitepress/courses/` (`javascript.ts`, `object-oriented-programming.ts`, `artificial-intelligence.ts`).
2. Create `docs/<course>/<NN-slug>/index.md` with `<ChapterTopics course="<course>" chapter="<NN-slug>" />`.
3. Create one Markdown file per topic, following the structure of the existing topic pages.

To add a new course, create its data file in `docs/.vitepress/courses/`, add it to `courses` in `courses/index.ts`, and create `docs/<course>/index.md`.

The site content is written in Turkish. Folder and file names are in English, lowercase with hyphens (`02-basic-syntax/what-is-syntax.md`), so the URLs are English too.
