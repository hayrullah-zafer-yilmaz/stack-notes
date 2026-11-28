# Contributing

How content and theme changes are made in StackNotes. Read `README.md` for the folder layout and `DESIGN.md` for the design system first.

```sh
npm run docs:dev      # dev server, http://localhost:5173
npm run docs:build    # must finish without dead-link errors
```

## Ground rules

- **English paths, Turkish content.** Chapter folders and topic files use English kebab-case (`02-basic-syntax/what-is-syntax.md`), so URLs stay stable if other languages are added later. Page text is Turkish.
- **No translations yet.** No VitePress locales or language switcher for now, and the UI doesn't label itself as Turkish.
- **One source of truth.** `docs/.vitepress/courses/<course>.ts` drives the sidebar, chapter lists, topic numbers, the pager and the home page counts. A topic's `title` there must match the page's frontmatter `title` exactly.

## Adding a chapter

1. Add the chapter (`no`, `slug`, `title`, `summary`, `topics[]`) to the course's data file, for example `docs/.vitepress/courses/javascript.ts`; each course's folder under `docs/`, its data file and its `slug` share the course's full English name in kebab case (`object-oriented-programming`, `artificial-intelligence`), never an abbreviation. Topic titles follow the pattern `Türkçe ad (English Name)`, for example `Deyim (Statement)`.
2. Create `docs/<course>/<NN-english-slug>/index.md`. It needs a frontmatter title `"Bölüm N: <title>"`, an intro and an `::: info Bu bölümde` list. Under `## Konular` it uses `<ChapterTopics course="<course>" chapter="<NN-slug>" />`, and a `## Bölümün haritası` table groups the topics.
3. Write one page per topic, as described below.

## Writing a topic page

Write for a reader who knows nothing yet.

- **Teach from zero.** Introduce every concept before using it. Explain a term the reader hasn't met in a sentence or two, or name it and say that a later chapter covers it.
- **Walk through the code.** Before a code block, say what it will show. After it, say what happened and why. Comment the code line by line when needed. If an example needs concepts the reader can't follow yet, make it simpler.
- **One rule to remember.** End each idea with one rule the reader can keep, often in a `::: tip Akılda tutun` box.
- **Explain fixes.** Don't end with bare lists like "Azaltma yolları: A; B; C". Turn every fix into a sentence that says why it works.
- **Plain, natural Turkish.** Address the reader as "siz". Keep sentences short, and split long chains joined with semicolons. Follow TDK spelling ("ya da", apostrophes as in `JavaScript'in`), but never use circumflex letters: write "yapay zeka", "hala", "resmi", not "zeka", "hala", "resmi".
- **Terms.** On first use, write the Turkish term followed by the bold English term in parentheses: `olay döngüsü (**event loop**)`. In headings, table cells, bold list labels, the `Bu konuda` box and the summary, write the English in plain parentheses: `### Buyurgan programlama (Imperative Programming)`, `Sınıf (Class)`. Skip the running-text form when the heading right above already carries the English. Proper names (V8, Node.js, npm) stay as they are.
- **Model section.** "## 7. `this` sözcüğünün değişken anlamı" in `docs/javascript/01-introduction/disadvantages.md` shows the expected depth and tone.

Page skeleton:

```md
---
title: <exactly as in the course data file>
description: <one sentence listing what the page covers>
---

# <title>

<2–3 sentence intro>

::: info Bu konuda
- ...
:::

## <sections, in sentence case>

## Terimler
| Türkçe | İngilizce | Açıklama |

## Özet
::: tip Özet
- ...
:::

## Kaynaklar
- [MDN: ...](https://developer.mozilla.org/...)
```

Conventions:

- **Code blocks** always name their language. Show output as a trailing comment (`// → 3`) and errors as `// ✗ TypeError: ...`. Mark right and wrong examples with `// ✓` and `// ✗`.
- **Names in code** are Turkish words in ASCII (`kullaniciAdi`, `toplam`): no ç, ğ, ı, ö, ş or ü. String contents can be Turkish.
- **Python in the AI course.** Yapay Zeka examples are Python (```` ```python ````), standard library only, and run on Python 3.10 or later. Names are Turkish ASCII in snake_case (`ziyaret_edilenler`); output is shown as `# → 3`, errors as `# ✗ KeyError: 'x'`.
- **C# in the OOP course.** Nesne Yönelimli Programlama examples are C# (```` ```csharp ````), written as single-file programs with top-level statements and run with `dotnet run dosya.cs` (.NET 10 or later). Follow C# naming with Turkish ASCII names: types, methods and properties in PascalCase (`BankaHesabi`, `ParaYatir`), locals and parameters in camelCase (`bakiye`), private fields in `_camelCase` (`_bakiye`), as the .NET naming conventions recommend. Show output as `// → 3` and errors as `// ✗ InvalidOperationException: ...`. Pages that compare paradigms or languages may add short JavaScript, Java or Python snippets where C# can't show the idea (prototypes, for example); run those too.
- **Library pages.** A page about a specific library or database (FAISS, pgvector, Qdrant) may also show that tool's own API, in Python, SQL or HTTP. Name the version or the docs date above the block, and only show output you produced by running it. The page's teaching examples stay standard-library Python.
- **Versions.** Every version-dependent statement names the version or year (ES2015, Node.js 24). Leave out claims you can't confirm.
- **Callouts.** Each pitfall gets its own `::: warning` box, and each security issue its own `::: danger` box.
- **Links** are relative: `./expression` within a chapter, `../01-introduction/javascript-engine` across chapters. If you rename a heading that other pages link to with an `#anchor`, keep the old anchor with `{#old-anchor}`.
- **Sources** in Kaynaklar are pages you have opened yourself.

### Terminology

| Concept | Write | Avoid |
| --- | --- | --- |
| string | "metin (**string**)" on first use, then "string" | dize |
| operator | operatör | işleç |
| function / method | fonksiyon / metot | işlev, metod |
| strict mode | katı mod, gevşek mod | katı kip |
| callback | "geri çağırma fonksiyonu (**callback**)" on first use | geri çağrı |
| microtask | mikro görev | mikrogörev |
| literal / property | değişmez / özellik | |
| thread / runtime | iş parçacığı / çalışma zamanı | |

## Diagrams

Diagrams are SVG Vue components in `docs/.vitepress/theme/components/diagrams/<Name>Diagram.vue`. Each one is registered globally by its file name, so a page uses it as `<NameDiagram />`; it is registered as an async component, so its code downloads only on pages that use it. Give each topic at least one diagram, and two or three where they help. Use `EnginePipelineDiagram.vue` as a model; the full class list is at the top of `styles/diagrams.css`.

- **Frame.** Wrap the SVG in `<DiagramFrame caption="...">` and give the SVG `viewBox="0 0 720 H"`, `role="img"`, a `<title>` and a `<desc>`.
- **Colours** come from classes only: `n` and `n-accent` / `n-info` / `n-tip` / `n-warn` / `n-danger` for boxes, `t-*` for text, `l-*` for lines and `ah-*` for arrow heads. Modifiers such as `l-thin` only change the width, so pair them with a base line class (`class="l l-thin"`). No inline `fill`, `stroke` or `style` colours.
- **Ids** (title, desc, marker) start with a prefix unique to the diagram (`asi1-title`, `asi1-ah`), so two diagrams on one page don't clash.
- **Labels** fit inside their boxes.
- **Special characters.** SVG text uses `&lt; &gt; &amp;`. Never write `{{`; single braces are fine.

## VitePress pitfalls

- **Vue templates.** Markdown is compiled as a Vue template. Put bare HTML tags in inline code (`` `<script>` ``) and never write `{{` in running text; it is only safe inside fenced code blocks.
- **Escape sequences.** Examples that show `\uXXXX` must keep the escape, not the character it stands for. Invisible characters (NBSP, zero-width space) pasted into examples can't be seen by readers.
- **Quoted titles.** A frontmatter value that starts with a quote must itself be quoted: `title: '"use strict" yönergesi'`.

## Before you commit

1. **Run the examples.** Run every new code example in Node.js (`node -e '...'`) or, for the AI course, with `python3`, and make the page match the real output and error messages. Say so when a behaviour exists only in the browser.
2. **Build the site.** `npm run docs:build` must pass. It catches dead page links, but not broken `#anchors`.
3. **Check the pages.** Look at new or changed pages and diagrams on a desktop and a phone-sized screen. The site has only a dark theme.
4. **Update the design doc.** After a visible theme change, update the matching section of `DESIGN.md`.

## Theme overview

The theme extends the VitePress default theme. Everything custom lives in `docs/.vitepress/theme/`.

- **`Layout.vue`** fills the theme slots:
  - the reading progress bar;
  - the single-screen home hero with its Three.js globe (`HeroScene.vue`, loaded only on the client), the programme dial around it (`GlobeDial.vue`) and the knowledge globe library (`KnowledgeLibrary.vue`), which sits over the same globe scene;
  - `SiteSidebar`, which replaces the default sidebar groups;
  - `TopicEyebrow`: breadcrumb, topic number, reading time and the "Okundu" chip;
  - `ReadToggle` and `TopicPager` at the end of a page;
  - `SiteFooter`, on every page except home.
  - `MobileTabBar`, the bottom tab bar on phones;
  - `NotFoundPage` in the `not-found` slot: the 404 page, which suggests the closest topics, chapter or programme for a mistyped or moved address.
- **`composables/progress.ts`** keeps the topics a reader has marked as read in `localStorage` (`stacknotes:read`). Readers mark topics themselves with the "Okudum" button; pages are never marked automatically.
- **`globe.ts`** builds the dotted globe (points, halo, arcs and shaders) and switches its dots to the inside view during the dive; **`rocket.ts`** builds the wireframe rocket. Both receive Three.js from **`three.ts`**, which re-exports only the classes the scene uses so the home page bundle stays small. Import Three.js through that file and add new classes there.
- **Base path.** The site is published under `/stack-notes/` on GitHub Pages (set by `SITE_BASE` at build time) and under `/` locally, so never write a root path by hand in theme code: wrap links and asset URLs in `withBase()`, and pass `route.path` through `progressKey()` before matching it against course data or reading progress. Check a change that touches paths with `SITE_BASE=/stack-notes/ npm run docs:build` and the matching preview.
- **`composables/motion.ts`** holds `prefersReducedMotion()` and `scrollToTop()`; use them instead of repeating the media query.
- **`composables/search.ts`** holds `openSearch()`, which opens the local search window; the tab bar and the 404 page use it.
- **`composables/resume.ts`** chooses the "Devam et" / "Keşfe başlayın" action. Opening the home page at `GLOBE_HASH` (`/#kure`) enters the globe on arrival.
- **Reading time** is added to each page's frontmatter by `transformPageData` in `config.mts`.
- **Comments.** Theme and config code is kept free of comments; names and structure should explain the code.
- **Styles:**
  - `tokens.css` mirrors the YAML front matter of `DESIGN.md`; change the value there first, then here.
  - `vitepress.css` maps the tokens to VitePress variables.
  - `layout.css` styles the page shell, `components.css` the home page and lists, and `diagrams.css` the figures.
