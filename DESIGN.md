---
version: alpha
name: StackNotes
description: Editorial study-notes system for long-form, Turkish-language technical courses (JavaScript, OOP, Python, Rust, Databases, Artificial Intelligence) built on the VitePress default theme.
colors:
  primary: "#d4f26c"
  on-primary: "#11130c"
  primary-container: "#283010"
  on-primary-container: "#ecf8c4"
  secondary: "#93bbe3"
  on-secondary: "#ffffff"
  secondary-container: "#1b2836"
  on-secondary-container: "#d5e5f5"
  tertiary: "#8fcaa9"
  on-tertiary: "#11130c"
  tertiary-container: "#192b22"
  on-tertiary-container: "#d2ebdc"
  warning: "#f0b46a"
  on-warning: "#ffffff"
  warning-container: "#33240f"
  on-warning-container: "#f8dfbf"
  error: "#f2b8b5"
  on-error: "#ffffff"
  error-container: "#3a1816"
  on-error-container: "#f9dedc"
  neutral: "#8a8d80"
  surface: "#0f100d"
  surface-container-lowest: "#0b0c09"
  surface-container-low: "#141511"
  surface-container: "#191b16"
  surface-container-high: "#23251f"
  on-surface: "#eff1e8"
  on-surface-variant: "#a5a99b"
  outline: "#33362d"
  outline-variant: "#262922"
  inverse-surface: "#d4f26c"
  inverse-surface-hover: "#e1f794"
  inverse-on-surface: "#11130c"
typography:
  headline-display:
    fontFamily: Inter
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Inter
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: -0.01em
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.75
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: 0.08em
  code-md:
    fontFamily: ui-monospace, Menlo, Monaco, Consolas, monospace
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.7
rounded:
  sm: 4px
  md: 6px
  lg: 10px
  xl: 14px
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  2xl: 48px
  3xl: 64px
motion:
  state-change:
    duration: 150ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.inverse-on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: 40px
  button-primary-hover:
    backgroundColor: "{colors.inverse-surface-hover}"
    textColor: "{colors.inverse-on-surface}"
  button-secondary:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: 40px
  button-secondary-hover:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
  link-inline:
    textColor: "{colors.primary}"
  eyebrow:
    textColor: "{colors.primary}"
    typography: "{typography.label-sm}"
  page-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  sidebar:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.body-sm}"
  topic-row:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    typography: "{typography.title-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  topic-row-hover:
    backgroundColor: "{colors.surface-container-low}"
  topic-number:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    size: 32px
  badge-soon:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  callout-info:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  callout-tip:
    backgroundColor: "{colors.tertiary-container}"
    textColor: "{colors.on-tertiary-container}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  callout-warning:
    backgroundColor: "{colors.warning-container}"
    textColor: "{colors.on-warning-container}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  callout-danger:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.on-error-container}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  code-block:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.code-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  code-inline:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
  diagram-frame:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
  diagram-node:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  diagram-node-strong:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  diagram-node-accent:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    rounded: "{rounded.md}"
  diagram-node-info:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    rounded: "{rounded.md}"
  diagram-node-tip:
    backgroundColor: "{colors.tertiary-container}"
    textColor: "{colors.on-tertiary-container}"
    rounded: "{rounded.md}"
  diagram-node-warning:
    backgroundColor: "{colors.warning-container}"
    textColor: "{colors.on-warning-container}"
    rounded: "{rounded.md}"
  diagram-node-danger:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.on-error-container}"
    rounded: "{rounded.md}"
  table-header:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
---

# StackNotes design system

## Overview

StackNotes is a Turkish-language study notebook for developers. It hosts long, chaptered courses (JavaScript first, then OOP, Python, Rust, Databases and Artificial Intelligence). Readers stay on one page for many minutes, so the system is built for reading comfort first and decoration second.

The style is **Editorial Notebook**: near-black surfaces, light ink for text, and a single electric-lime accent that marks where the reader is and what they can click. Diagrams are drawn as flat, labelled boxes in the same palette, so a figure reads as part of the text, not as a pasted screenshot.

The implementation is a thin layer over the VitePress default theme. Tokens below are mirrored one to one as CSS custom properties in `@docs/.vitepress/theme/styles/tokens.css` and mapped onto VitePress variables in `@docs/.vitepress/theme/styles/vitepress.css`.

## Colors

The site has a single dark theme; there is no light mode and no theme switch (`appearance: 'force-dark'`). The palette is near-black olive charcoal with one electric-lime accent; three semantic hues exist only for callouts and diagram roles.

- **Primary (Electric lime `#d4f26c`):** links, the active sidebar item, eyebrows, topic numbers, the globe and the one highlighted node in a diagram. Large fills only on primary buttons.
- **Secondary (Mist blue `#93bbe3`):** "host / environment" boxes in diagrams (Web APIs, Node.js APIs, operating system). `info` callouts ("Bu konuda") use the primary accent on a neutral `surface-container-low` card instead, so the top of every page stays in the lime system.
- **Tertiary (Sage green `#8fcaa9`):** `tip` callouts, summaries and "result / output" nodes in diagrams.
- **Warning (Amber `#f0b46a`):** `warning` callouts, pitfalls and queue nodes in event-loop diagrams.
- **Error (Rose `#f2b8b5`):** `danger` callouts and failure paths (deoptimization, blocked thread).
- **Surfaces:** a five-step charcoal ramp from `surface-container-lowest` (`#0b0c09`, deepest wells) to `surface-container-high` (`#23251f`, pressed states and strong diagram nodes). The page itself is `surface` (`#0f100d`), never pure black.
- **Ink:** `on-surface` (`#eff1e8`) for body text, `on-surface-variant` for secondary text, `neutral` for meta text. All three pass WCAG AA on every surface.

## Typography

Inter is used for everything except code; it ships with the VitePress theme, covers Turkish glyphs (ç, ğ, ı, İ, ö, ş, ü) and needs no external request. Code uses the platform monospace stack.

- **Display (`headline-display`):** home hero only.
- **Headlines:** `headline-lg` for the page title (h1), `headline-md` for topic sections (h2), `headline-sm` for sub-sections (h3). Negative letter spacing tightens large sizes.
- **Body:** `body-md` at 16px with a 1.75 line height for article text; `body-lg` for lead paragraphs and the hero tagline; `body-sm` for tables, captions and callouts.
- **Labels:** `label-lg` for buttons, `label-md` for number badges, `label-sm` (uppercase, wide tracking) for eyebrows such as "BÖLÜM 1 · KONU 3 / 24".
- **Code (`code-md`):** 14px, 1.7 line height, used in code blocks and inline code.

Headings are written in sentence case. Technical terms keep their original English spelling and are set in the body font, not in code, unless they are identifiers.

## Layout

The site uses the VitePress three-column doc layout: sidebar, reading column, and "Bu sayfada" outline. The reading column keeps VitePress' default measure of about 688px so a line holds 70 to 85 characters.

- **Rhythm:** a 4px base unit. Components snap to `sm` (8px), `md` (16px), `lg` (24px), `2xl` (48px) and `3xl` (64px).
- **Sections:** an h2 opens a topic section with `2xl` space above it and a hairline divider; an h3 keeps the VitePress default space above it.
- **Figures and code:** diagrams, code blocks and tables use the full reading column width. Diagrams keep a minimum canvas width of 560px and scroll horizontally on narrow screens instead of shrinking their labels.
- **Courses:** each course has an overview page, each chapter an index page, and each topic its own page. Sidebar groups are chapters; previous and next links follow the topic order.
- **Header:** one continuous 64px bar across the whole width, translucent `surface` with a background blur and a hairline bottom border. Logo on the left; search and the GitHub link on the right. The logo (`docs/public/logo.svg`) is a lime rounded square (9/32 corner radius) holding an "S" set in a 5×7 dot matrix of dark dots. It is the site's dot texture (the globe, the hero buttons, the library cards) turned into a mark: each dot is a topic, and rows of dots stacked on one another make the S of StackNotes, the way notes stacked topic by topic make a course. The solid lime tile gives it presence at 16 to 28px and works unchanged on light and dark backgrounds, so the favicon is the same file. In the header and footer the tile is the first letter of a wordmark set in the hero headline's own type, so the name reads like the headline "Sıfırdan *derinliğe.*": "tack" in heavy Inter (weight 760, tracking -0.045em) in the light text colour and "*Notes*" in lime Inter italic (weight 400, tracking -0.035em), the same treatment as the headline's lime italic word. The tile is a little shorter than the type (23px tile, 24px type in the header; 18px and 19px in the footer) and sits a letter's gap before "tack", so the whole reads "StackNotes". The link's accessible name stays "StackNotes": the image's alt text says it and the wordmark text is hidden from screen readers. `assets/wordmark.svg` is the same wordmark with the letters outlined as paths, for use outside the site.
- **Sidebar:** 300px wide, on the page `surface` with a hairline right border. Only the chapter the reader is in starts open, so the list stays short, and the active topic is scrolled into view on every page change.
- **Outline:** "Bu sayfada" on a hairline rail. Long headings wrap to two lines instead of being cut, the current section is a lime-tinted pill. Clicking a heading (in the aside, in the mobile dropdown or an in-page `#` link) scrolls smoothly to it, unless the reader prefers reduced motion.
- **Footer:** a site footer on every page, offset by the sidebar width on course pages. It sits above the fixed "Bu sayfada" column (`--vp-z-index-footer`) on an opaque surface, so the outline slides under it instead of overlapping. Its single row wraps by its own width (container queries).
- **Small screens (under 640px):** the sidebar becomes a slide-in panel opened from the "Menü" bar, and the outline becomes a dropdown. Code blocks and diagrams run edge to edge. Diagrams keep their 560px minimum width and scroll sideways, with a "Şekli yana kaydırarak inceleyin" hint, because scaling them down would make labels unreadable. Chapter cards stack their number above the title.

## Elevation & Depth

The system is flat. Depth comes from tonal layers, not shadows.

- The page sits on `surface`; cards, figures and tables sit one step up on `surface-container-lowest` with a 1px `outline-variant` border.
- Hover raises a card by changing its fill to `surface-container-low` and its border to `outline`. No drop shadows on content.
- The header is the one translucent layer: `surface` at 82% opacity with a background blur, so text scrolling underneath stays legible but out of focus.
- Shadows appear only in the VitePress search dialog and dropdown menus (theme default).

## Shapes

Corners are soft but restrained, like the rounded corners of index cards.

- `sm` (4px): inline code and small chips.
- `md` (6px): buttons, inputs and diagram nodes.
- `lg` (10px): callouts, code blocks and table wrappers.
- `xl` (14px): track cards on the home page, topic lists and diagram frames.
- `full`: number badges and "Yakında" pills.

## Motion & Micro-interaction

Motion confirms state on content pages. The home page also has an entrance and scroll motion; course pages never animate on load.

- `state-change` (150ms, ease-out): hover and focus colour changes on links, buttons, cards and topic rows.
- Dropdowns and dialogs keep the VitePress default motion.
- Arrows on rows, cards and buttons move 2px in their direction on hover; the sidebar chevron rotates 90° when a chapter opens.
- A 2px reading progress bar along the top edge of course pages follows the scroll position. Progress bars fill with a 300ms ease-out.
- Home entrance: the hero text rises in (`sn-rise`, 900ms, `cubic-bezier(0.16, 1, 0.3, 1)`, 80ms stagger), the dial ring draws itself and its programme arcs fade in one after another, and a light travels down the scroll cue line.
- Home 3D globe: a slow, constant rotation and travelling arc lights only; no pointer or scroll interaction.
- Under `prefers-reduced-motion: reduce` every transition is disabled, the entrance and reveal motion are skipped and the 3D scene renders a single still frame.

## Voice & Content Strategy

Content is written in Turkish, addressed to the reader as "siz", in plain and precise sentences.

- **Technical terms:** on first use write the Turkish term followed by the English term in parentheses and bold, for example "olay döngüsü (**event loop**)". Proper names (V8, Node.js, ECMAScript) stay in English.
- **Topic page structure:** eyebrow (automatic), h1 title, a lead paragraph, an "Bu konuda" info callout listing what the reader will learn, h2 sections with diagrams and code, a "Terimler" table (Türkçe, İngilizce, Açıklama), an "Özet" tip callout, and "Kaynaklar".
- **Code:** every fenced block declares its language. Expected console output is written as a trailing comment (`// → 3`).
- **Dates and versions:** every version-dependent statement names the version or year.
- **Pitfalls:** each pitfall goes in its own `warning` callout; security issues go in `danger`.

## Components

- **Buttons** (`button-primary`, `button-secondary`): `sn-btn--primary` is lime with dark text; `sn-btn--outline` is the secondary button, outlined in primary.
- **Mobile tab bar** (`@docs/.vitepress/theme/components/MobileTabBar.vue`): on phones in portrait (under 768px wide and over 500px tall) a floating, blurred bar sits at the bottom with "Ana sayfa", "Eğitimler", a raised round lime search button in the middle, "İlerleme" and "Menü". "Eğitimler" enters the knowledge globe (on another page it goes home first) and is the only way to choose a programme. "İlerleme" opens a bottom sheet (`ProgressSheet.vue`) with overall progress and one card per programme: its mark, read count, a progress track and either "Devam et" with the next unread topic (for programmes the reader has started) or "Bölümlere göz at" to the programme page, so nothing is chosen for the reader. The sheet closes with Esc, a tap on the backdrop or a page change. "Menü" opens the course sidebar, or the site menu where there is none. The active item gets a lime tint. While the bar is shown, the header's search icon, the local "Menü" button and the home scroll cue are hidden, pages get bottom padding, and the bar slides away inside the globe. Taps never flash the browser's blue highlight (`-webkit-tap-highlight-color: transparent`).
- **Header**: the VitePress nav bar restyled. It carries no course links. Instead an outlined "Bilgi küresi" pill with a small glowing lime orb sits before the search field on every page from 768px up (and as a full-width button in the mobile menu): on the home page it enters the globe in place, elsewhere it goes home and enters the globe on arrival (`@docs/.vitepress/theme/components/GlobeNavButton.vue`, shared with the tab bar through `composables/globe.ts`). The search field is a pill reading "Konularda ara" with the shortcut shown as two separate rounded key caps, "⌘" and "K" ("Ctrl" and "K" off macOS), each a small filled square with a hairline border; hover only tints its border and the key caps' borders, and keyboard focus adds the focus ring. The search window it opens follows the same language: a centred card (680px, 18px corners, hairline border, deep shadow) over a blurred dim backdrop, entering with a short fade and rise. The query row has no box, only a divider below it and a search icon that turns lime on focus. Each result is a row with a small "#" tile, the page path in a small dim line and the heading in bold below it; the selected row gets a faint lime wash, a lime-tinted tile and a "↵" key cap instead of a heavy outline. Matches are tinted lime, not solid blocks. An empty query shows a short hint ("Bir konu, kavram ya da terim yazın."), and the footer shows the keys as the same rounded key caps. On phones the window fills the screen and the key caps are hidden. On the right is a round outlined GitHub link to the author's profile (VitePress `socialLinks`), which turns lime on hover and also appears in the mobile menu. On the home page the bar is transparent and fades out while the reader is inside the globe.
- **Home page**: a single full-screen composition built around the knowledge globe, with no other section and no footer. It runs under the transparent header to the top of the viewport.
  - **Text (left):** a lime eyebrow with a hairline ("StackNotes · Bilgi küresi"), an editorial headline "Sıfırdan *derinliğe.*" with the italic word in primary: it names the whole journey, from the first topic to depth, and the depth echoes the dive into the globe, a short lead, the actions, and a stats strip. The stats echo the orbit: four equal columns (440px in all, so the dots are evenly spaced whatever the numbers) under a hairline that runs from lime into the outline colour and fades out at the end of the strip. Each column has a small lime satellite dot with a thin ring and a soft glow, a tabular numeral (30px, semibold, tight tracking) and a small uppercase, letter-spaced label (eğitim, bölüm, konu, şekil). No box or border. Below 1024px the strip centres, the line fades at both ends and the dots sit above each number.
  - **Globe (right):** the 3D globe sits in a soft primary glow inside a flat "astrolabe" dial (`@docs/.vitepress/theme/components/GlobeDial.vue`): a hairline ring just outside the globe with fine inner ticks (a longer tick every 15°) and a faint lime light that travels round it slowly. The ring is divided into one arc per programme, starting at the top: live programmes get a full share and upcoming ones a smaller, dashed share, with short tick marks at each arc's ends. Each arc carries its label on a curve just outside the ring in small, letter-spaced capitals ("JAVASCRIPT · 47 KONU", "PYTHON · YAKINDA"); labels on the lower half run the other way so they never read upside down, and when an arc is too short the label falls back to the title, then the mark ("OOP · 32 KONU", "DB"). So the dial takes any number of programmes without crowding. A live arc is also the reader's progress: the read share of its topics is drawn in full lime with a soft glow, and a small hollow node marks where the reader is. Hovering or focusing a live arc brightens it and turns its label lime (nothing moves); clicking it, or Enter or Space, enters the globe with that programme selected. On load the ring draws itself, the ticks and arcs fade in one after another; with reduced motion all of it is still. Below 1024px the ring sits closer to the globe with smaller labels, and the globe shrinks just enough that the labels stay on screen. Hovering the globe shows the "Bilgi küresi" pill, a faint orbit line that settles just outside the globe and a soft, short glow; there is no bright border. Keyboard focus shows the same line at a stronger tint.
  - **Background and cue:** deep starfield particles at varying distances, plus an edge vignette. At the bottom, the cue "Keşfetmek için kaydırın" (short, and in the same words as the "Keşfe başlayın" button) sits under a thin line with a travelling light. Both are lime: the label in primary at 80% (full primary with a soft glow on hover) and the line's track in a faint primary tint, so the cue belongs to the theme instead of reading as grey helper text.
  - **Actions:** nothing defaults to a particular programme. Before the reader has started, the single action is "Keşfe başlayın", which opens the globe; with a programme in progress it becomes "Devam et" to the next unread topic, plus "Bilgi küresi". The buttons carry the globe's dot texture: a pill with a halftone grid of fine dots (6px apart) that thickens from left to right, and the arrow in a round "dot" knob at the right end. The primary button is lime with dark dots and a dark knob; the outlined one is dark glass with lime dots and a lime knob. Hover only brightens the dots and rings the knob. Scrolling down once (wheel, swipe up, ↓, PageDown or Space), clicking the globe or a programme arc on the dial enters the globe. A short pause after leaving stops leftover wheel motion from reopening it. Opening the home page at `/#kure` enters the globe on arrival.
  - **Motion:** while diving, the text and the dial scale up, blur and fade as if passed by.
  - **Selection:** text on the home page, including the header and the globe library, cannot be selected (`user-select: none`), so clicks, swipes and drags never highlight text. Search fields stay selectable.
  - **Small screens:** below 1024px the text is centred above the globe. The headline always breaks after "Sıfırdan". On phones the lead keeps only its first sentence, buttons and stats shrink, and the stats are hidden on short phones. The globe takes the remaining height, sized so the orbit and satellites stay inside the screen. Landscape phones switch back to text beside the globe, without the lead's second sentence, the stats or the scroll cue, and with icon-only satellites.
  - Implemented in `@docs/.vitepress/theme/components/HomeHero.vue`.
  - **3D globe** (`@docs/.vitepress/theme/components/HeroScene.vue`): the hero's visual. The Three.js canvas covers the whole hero, and the globe is drawn at the centre of the right-hand column through the camera's view offset, so nothing clips it. It is a dotted globe: a faint ocean grid with brighter continent-like clusters, a soft rim halo, and twelve arcs between surface points with comet-like light trails. It turns slowly on a tilted axis and does not react to the pointer or to scrolling. A small low-poly wireframe rocket (`@docs/.vitepress/theme/rocket.ts`) flies across the hero: a slim faceted hull with clean edges and glowing vertices, a porthole, a nozzle bell, four swept fins, a layered flame that flickers and fades toward its tail, and a soft particle trail left along its path. It rolls slowly and sways gently as it flies. Each flight is one smooth curve in three parts. The rocket enters from a random point just outside the screen (on any edge, at least 60 degrees away from the previous one) and swings tangentially into an orbit around the globe; it circles a little more than half the globe on a gently tilted orbit (about 1.3 globe radii, its tilt and roll chosen anew for each flight), passing in front of the globe and behind it, where the globe hides it; then it leaves the orbit along its tangent and flies off screen, passing behind the text where its path crosses it. It never fades out while it is still visible: the flight ends only once the rocket has fully left the screen, and the pause before the next flight starts then. It moves at one slow, steady speed along the whole curve (about 30 to 60 seconds a flight), with a short pause between flights. Its heading follows the path through a soft, damped turn and is kept against a fixed screen reference, so it never flips or snaps in a tight curve. The globe answers the rocket: while it is close, the dots on the globe right under it brighten and grow a little in a soft patch that follows it, and the globe's rim glow lifts slightly; both fade as the rocket climbs away. The rocket fades away when the camera dives into the globe and is not shown with reduced motion. Colours come from the CSS tokens. Three.js is loaded only on the client and only on the home page; rendering pauses off screen or in a hidden tab, and without WebGL only a soft glow remains. When the reader enters the globe, the camera dives into it while the globe slides to the screen centre, and the dots switch to their inside view as the camera crosses the surface.
  - **Knowledge globe** (`@docs/.vitepress/theme/components/KnowledgeLibrary.vue`): a circular hit area over the globe carries a "Bilgi küresi" pill. Entering is one continuous camera move in the same scene, with no separate background or cut. Over about 1.7s the camera flies towards the globe as it grows and slides to the screen centre, and the field of view widens. The hero text scales up, blurs and fades as if passed by, and the header fades out. When the camera crosses the surface, the dots switch to their inside view (smaller, depth-faded) and surround the screen; only then does the "Eğitim notları" library fade in over the same scene behind a soft vignette. Leaving mirrors entering with the same care, so nothing cuts: the library sinks and dissolves over the inside view (about 0.65s), the camera starts pulling back a moment later and the globe returns to its place over about 1.7s, the hero text comes back out of the blur as the camera clears the surface, and the header, orbit, tab bar and scroll hint fade back in last, each with a short delay. The library has no panel: content floats in the middle of the open globe scene and moves through layers (`sn-lib-*` classes). The layers change with a short fade-and-rise transition, and their items come in one after another.
    - **Top bar:** sticky and full width, on a blurred, mostly opaque surface with a hairline underneath (like the site header), so scrolled content never shows through it. A small lime orb with "Bilgi küresi" sits on the left and "Küreden çık" on the right. Inside a programme or chapter, the centre holds the trail: one outlined, blurred pill (like the header's search field) with a round back button, a hairline divider and the crumbs "Eğitimler › Yapay Zeka › Bölüm 10", the current one in full ink. On phones the trail drops to a second row. Because it lives in the sticky bar, the trail stays visible and clickable while scrolling.
    - **Programmes:** the question "Hangi eğitimle başlamak istersiniz?" with total counts, a pill search field ("186 konuda arayın"), and large glass programme cards. Each card has a mark, a progress ring with its percentage, a summary, chapter and topic counts, and an arrow; live programmes sit under an "Eğitimler" section head (with a "n yayında" count) in a grid of at most three columns that wraps as programmes are added, and upcoming ones get their own "Yakında" section as compact dashed rows (outlined mark, title and a one-line summary) instead of full cards, so the screen stays orderly as the catalogue grows. Hover never moves anything: cards and rows only deepen their border toward lime and lift their fill one step, arrows turn lime, and keyboard focus adds the focus ring. Cards, chapter rows and topic rows use 18, 16 and 12px corners. When a programme is in progress, a slim "Kaldığınız yer" strip with a "Devam et" button sits above the cards. Nothing is chosen for the reader.
    - **Dot texture:** every card, row and pill in the globe carries the same lime dot grid as the home buttons (7px apart, drawn as a layer under the content) that fades out across the surface: programme cards from the top-right corner, chapter and topic rows and the "Kaldığınız yer" pill from the right edge, "Yakında" rows in a neutral tint. Topic rows keep it faint until they are read or hovered; hover only brightens the dots.
    - **Chapters and topics:** a programme opens its chapters as wide rows with a large thin number, summary and progress, and a chapter opens its topic rows with number, title, one-line summary and a ✓ for read topics. The chapter header also links to the chapter page.
    - **Search:** search results replace the current layer and highlight the matched words. Clicking a satellite on the home page opens straight into that programme's chapters.
    - **Keyboard:** there are no keyboard shortcuts or shortcut hints. Esc only clears the search first and then leaves, as any dialog does.
    - **Phones:** cards and rows stack in one column.
- **Wording**: the interface calls a course an "eğitim" (Eğitimler, Tüm eğitimler); the home call to action reads "Keşfe başlayın"; course data and code keep the English `course` naming.
- **Sidebar** (`side-*`): a sticky head with the course card (mark, counts and percentage read), a thin progress bar and a "Konularda ara" filter that matches topic titles across all chapters (accent- and case-insensitive, Turkish-aware, or by number such as "10.35") and reports how many it found. Below it, collapsible chapters show their number (filled lime for the current chapter), title, a mini progress track and read count. Topic rows put the Turkish title first and the English name on a dim second line; the current topic has a light lime tint with a lime rail, and a topic the reader has marked as read shows a check. Implemented in `@docs/.vitepress/theme/components/SiteSidebar.vue`, which replaces the default VitePress sidebar groups. Reading progress is kept in `localStorage` by `@docs/.vitepress/theme/composables/progress.ts`.
- **Topic header** (`crumbs`, `chip`): breadcrumb, topic number, estimated reading time and position in the chapter above every course page title. Rendered in the `doc-before` slot by `@docs/.vitepress/theme/components/TopicEyebrow.vue`. Reading time is added to the frontmatter by `transformPageData` in the site config.
- **Chapter card** (`chapter-card`): numbered chapter entry with summary and reading progress on the course overview. Implemented in `@docs/.vitepress/theme/components/CourseChapters.vue`.
- **Topic list** (`topic-row`, `topic-number`): numbered list of a chapter's topics on the chapter index page, driven by the course data file `@docs/.vitepress/courses/javascript.ts`. Implemented in `@docs/.vitepress/theme/components/ChapterTopics.vue`.
- **Read toggle** (`read-card`, `read-chip`): the reader marks a topic as read themselves, never automatically. A card at the end of the page asks "Bu konuyu bitirdiniz mi?" with an "Okudum" button ("Geri al" once marked); a compact chip in the topic header does the same. Implemented in `@docs/.vitepress/theme/components/ReadToggle.vue`.
- **Pager** (`pager-card`): previous and next topic with their numbers at the end of every course page; moving into a new chapter uses an inverted card. Implemented in `@docs/.vitepress/theme/components/TopicPager.vue`.
- **Footer** (every page except home): a single quiet row. On the left the "StackNotes" wordmark (the logo tile as its S) and a muted "© year"; on the right plain pill links "Bilgi küresi" (with a small lime orb; enters the globe) and "Başa dön", a hairline divider and a round GitHub icon link. No chapter, topic or course lists: the sidebar and the knowledge globe already do that. The row wraps on narrow screens. Implemented in `@docs/.vitepress/theme/components/SiteFooter.vue`.
- **Not found page** (404): rendered in the `not-found` slot by `@docs/.vitepress/theme/components/NotFoundPage.vue`, under the normal header and above the footer and tab bar. A left-aligned 720px column opens with "404" drawn in the logo's 5×7 dot matrix: lit dots in primary, the unlit grid in `outline-variant`, and one dot of the "0" missing. Its place is a dashed primary ring, and the dot lies just below on a short hairline floor: the page that fell out of the notebook. Nothing moves, glows or casts a shadow. Below it come the hero's eyebrow ("404 · SAYFA BULUNAMADI" after a hairline), a `headline-lg` title with the hero's lime italic word ("Bu sayfa *defterde yok.*"), a `body-lg` lead, and the requested address in a small chip ("İstenen adres" in neutral, the path in mono primary, wrapping anywhere) so a typo is easy to spot. The actions are the hero's dotted pill buttons without the primary glow: "Ana sayfaya dön" (primary) and "Konularda ara" (outlined, opens the search window). When the address resembles a real page, "Aradığınız bunlardan biri olabilir" lists, as topic-list rows, up to three topics whose slug is closest to the last path segment (at least 0.6 similar by edit distance or shared words; topics in the same course or chapter rank first) and then the closest chapter, or failing that the closest programme. When nothing is close, the list is not shown. Suggestions are computed on the client from the address with the base path removed. On phones the matrix shrinks, the title drops to 28px and the buttons stack at full width.
- **Callouts** (`callout-info`, `callout-tip`, `callout-warning`, `callout-danger`): VitePress custom containers on the semantic containers, with a 3px coloured rail and an icon before the title.
- **Code** (`code-block`, `code-inline`): VitePress code blocks on `surface-container`.
- **Diagram** (`diagram-frame`, `diagram-node-*`): inline SVG figures inside a frame with a caption. Nodes use the roles described under Colors. Implemented by `@docs/.vitepress/theme/components/DiagramFrame.vue` and styled in `@docs/.vitepress/theme/styles/diagrams.css`.

## Do's and Don'ts

- Do keep one accent per view; let primary mark position and action only.
- Do draw diagrams with the node classes so they pick up the theme colours automatically.
- Do give every diagram a `<title>`, a `<desc>` and a caption.
- Do write the English term next to the Turkish one on first use.
- Don't use drop shadows on content, gradients or decorative images. The only exceptions are on the home page: the soft primary glow behind the globe, the warm haze along the bottom edge and the edge vignette.
- Don't embed raster screenshots of diagrams; draw them as SVG so text stays sharp and searchable.
- Don't use pure white (`#ffffff`) as the page background or pure black for text.
- Don't put plain HTML tags or double curly braces in running text; wrap them in inline code so VitePress does not parse them.
