# Markdown Deck

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-ff69b4?style=flat-square)
![Tests](https://img.shields.io/badge/tests-60_passing-success?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![Docker](https://img.shields.io/badge/Docker-ready-2496ed?style=flat-square&logo=docker)

> **Turn Markdown into beautiful interactive slide decks** with themes, animations, and presenter mode — no sign-up, no lock-in, runs entirely in your browser.

---

## The Problem

Every presentation tool forces you into a WYSIWYG editor, a proprietary format, or a subscription. You waste time dragging boxes instead of crafting ideas. Your slides live in the cloud, behind a paywall, or trapped in a `.pptx` file nobody can edit.

Markdown Deck flips this. You write plain text — the universal format — and the tool does the visual work. Your content stays with you forever: export as standalone HTML, share via URL, or save locally. No accounts, no cloud dependency, no friction.

Whether you're a developer demoing a new API, an educator teaching a concept, or a team lead presenting quarterly results, you deserve a tool that gets out of your way.

---

## Features

- **Live Markdown editor** with line numbers, tab-indent, auto-list continuation, and syntax hints
- **6 stunning themes** — Midnight (purple glassmorphism), Sunrise (warm gradient), Ocean (deep blue), Forest (emerald), Neon (cyberpunk), Minimal (clean serif)
- **4 animated transitions** — Fade, Slide, Zoom, 3D Flip powered by Framer Motion
- **Presenter mode** — speaker notes, live timer, upcoming slide preview, keyboard navigation
- **Slide thumbnails** — collapsible strip with 16:9 live previews and active indicator
- **Syntax-highlighted code blocks** — 30+ languages via highlight.js
- **HTML export** — self-contained file with keyboard navigation, works fully offline
- **URL sharing** — encode entire presentation into a shareable link (no server needed)
- **Local persistence** — auto-detected deck saving with up to 20 sessions
- **Responsive layout** — works at 320px to 4K, mobile-first design
- **Keyboard-first navigation** — ← → for slides, P for presenter, ? for help
- **Zero dependencies to run** — no database, no auth, no server state

---

## Tech Stack

| Technology | Purpose | Why Chosen |
|-----------|---------|------------|
| **Next.js 14** | Full-stack React framework | App Router, standalone output, excellent DX |
| **TypeScript 5** (strict) | Type safety | Catches bugs at compile time, IDE autocomplete |
| **Tailwind CSS 3** | Utility-first styling | Rapid iteration, no CSS bloat |
| **Framer Motion 11** | Slide transitions & micro-animations | Declarative, physics-based, performant |
| **Zustand 4** | Client state management | Minimal boilerplate, subscribeWithSelector |
| **Zod 3** | Schema validation | Type-safe localStorage parsing |
| **marked 12** | Markdown → HTML | Fast, extensible, browser-compatible |
| **marked-highlight** | Code block integration | Cleanly integrates hljs with marked |
| **highlight.js 11** | Syntax highlighting | 30+ languages, small size |
| **lz-string** | URL compression | Encode large presentations in URL hash |
| **Vitest 1** | Test runner | 10× faster than Jest, native ESM |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Browser (Client Only)                    │
│                                                             │
│  ┌─────────┐     ┌────────────────────────────────────────┐ │
│  │Zustand  │ ◄── │         Markdown Editor                │ │
│  │ Store   │     │  (textarea + line numbers + hints)     │ │
│  │         │     └────────────────────────────────────────┘ │
│  │ markdown│                    │ debounce 300ms             │
│  │ slides  │     ┌──────────────▼─────────────────────────┐ │
│  │ theme   │ ◄── │        parseMarkdown()                 │ │
│  │ current │     │  marked + marked-highlight + hljs      │ │
│  │  index  │     └──────────────┬─────────────────────────┘ │
│  │ presenter│                   │ ParsedSlide[]              │
│  └────┬────┘     ┌──────────────▼─────────────────────────┐ │
│       │          │         Slide Carousel                  │ │
│       │          │  AnimatePresence + Framer Motion        │ │
│       │          └──────────────┬─────────────────────────┘ │
│       │                         │                           │
│       │          ┌──────────────▼─────────────────────────┐ │
│       │          │       SlideRenderer                     │ │
│       │          │  CSS vars (theme) + dangerouslyInner   │ │
│       │          └────────────────────────────────────────┘ │
│       │                                                     │
│       │ ◄── localStorage (Zod-validated SavedDeck[])       │
│       │ ◄── URL hash (base64-encoded share payload)        │
└───────┴─────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │  Presenter Mode  │
                    │  (fixed overlay) │
                    │  timer + notes   │
                    │  next-slide view │
                    └──────────────────┘
```

**Data flow:**
1. User types Markdown → debounced 300ms → `parseMarkdown()` → `ParsedSlide[]` array
2. Slides stored in Zustand → `SlideCarousel` re-renders with Framer Motion animation
3. `SlideRenderer` applies theme CSS vars via inline style object
4. Theme/transition changes are instant (no re-parsing)
5. `saveDeck()` validates with Zod before writing to localStorage

---

## Project Structure

```
markdown-deck/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout — metadata, font imports
│   │   ├── page.tsx            # Main SPA: keyboard handler, share URL decode, layout
│   │   └── globals.css         # Tailwind directives + slide content CSS + hljs tokens
│   │
│   ├── components/
│   │   ├── Editor.tsx          # Markdown textarea with line numbers, tab support
│   │   ├── SlideCarousel.tsx   # Framer AnimatePresence slide switcher + nav controls
│   │   ├── SlideRenderer.tsx   # Single slide: theme vars + dangerouslySetInnerHTML
│   │   ├── ThumbnailStrip.tsx  # Collapsible horizontal thumbnail row
│   │   ├── Toolbar.tsx         # Top bar: title input, save, theme/transition/export
│   │   ├── ThemeSelector.tsx   # Dropdown with theme preview swatches
│   │   ├── TransitionSelector.tsx  # Transition picker dropdown
│   │   ├── PresenterMode.tsx   # Fullscreen overlay: notes + timer + next-slide
│   │   ├── ExportMenu.tsx      # HTML download + URL copy dropdown
│   │   ├── HelpModal.tsx       # Keyboard shortcut + syntax reference modal
│   │   └── Icons.tsx           # All SVG icon components
│   │
│   ├── lib/
│   │   ├── parseMarkdown.ts    # marked pipeline: split on ---, extract notes/title
│   │   ├── themes.ts           # 6 theme definitions with CSS custom properties
│   │   ├── transitions.ts      # 4 Framer Motion variant sets
│   │   ├── storage.ts          # localStorage read/write with Zod validation
│   │   ├── exportHtml.ts       # Self-contained HTML generator with inline CSS + JS
│   │   ├── defaultContent.ts   # Demo Markdown shown on first load
│   │   └── utils.ts            # cn(), formatTime(), countWords(), encodeShareUrl()
│   │
│   ├── store/
│   │   └── deck.ts             # Zustand store: all presentation state + actions
│   │
│   └── types/
│       └── index.ts            # ParsedSlide, Theme, TransitionConfig, SavedDeck
│
├── tests/
│   ├── setup.ts                # Vitest: localStorage mock + hljs/marked-highlight mocks
│   ├── parseMarkdown.test.ts   # extractTitle, extractNotes, detectLayout (15 tests)
│   ├── storage.test.ts         # save/load/delete/generateId (11 tests)
│   ├── themes.test.ts          # theme structure, getTheme, CSS vars (8 tests)
│   ├── transitions.test.ts     # Framer variants for all 4 transitions (9 tests)
│   └── utils.test.ts           # cn, formatTime, countWords, slugify (17 tests)
│
├── public/                     # Static assets
├── Dockerfile                  # Multi-stage: deps → builder → runner (node:20-alpine)
├── docker-compose.yml          # Production: port 3000, healthcheck
├── docker-compose.dev.yml      # Development: hot reload with volume mounts
├── next.config.js              # standalone output, package optimization
├── tailwind.config.ts          # Custom colors, animations, shadows
├── tsconfig.json               # Strict TypeScript, path aliases
├── vitest.config.ts            # jsdom environment, path aliases
├── .eslintrc.js                # next/core-web-vitals + TypeScript rules
├── .prettierrc                 # 100-col width, single quotes
└── .env.example                # NEXT_PUBLIC_APP_URL
```

---

## Quick Start (Docker)

```bash
# 1. Clone the repository
git clone https://github.com/AgastyaTeja1/project-2026-05-16-markdown-deck.git
cd project-2026-05-16-markdown-deck

# 2. Configure environment
cp .env.example .env.local

# 3. Start the production stack
docker-compose up -d

# 4. Visit the app
open http://localhost:3000
```

That's it. No database setup, no migrations, no API keys needed.

---

## Local Development

### Prerequisites

- Node.js 20+
- npm 9+

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server (hot reload)
npm run dev

# Open browser
open http://localhost:3000
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production bundle |
| `npm run start` | Serve production build |
| `npm test` | Run all 60 unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | ESLint with TypeScript rules |
| `npm run lint:fix` | Auto-fix linting issues |
| `npm run format` | Format with Prettier |
| `npm run type-check` | TypeScript strict mode check |

### Run Tests

```bash
npm test

# Expected output:
# ✓ tests/parseMarkdown.test.ts  (15 tests)
# ✓ tests/transitions.test.ts    (9 tests)
# ✓ tests/storage.test.ts        (11 tests)
# ✓ tests/themes.test.ts         (8 tests)
# ✓ tests/utils.test.ts          (17 tests)
# Tests  60 passed (60)
```

---

## Markdown Slide Syntax

Every slide is separated by `---` on its own line:

```markdown
# First Slide Title

Your content here — bullet lists, code, images, anything.

---

## Second Slide

- Bullet point one
- Bullet point two
- **Bold** and *italic* formatting

---

## Code Example

```typescript
function greet(name: string): string {
  return `Hello, ${name}!`;
}
```

---

> "A great quote goes here"
>
> — Author Name

<!-- notes: Speaker notes for this slide. Only visible in presenter mode. -->

---

# Thank You

*Press P to present · Press ? for shortcuts*
```

### Layout Auto-Detection

| Condition | Layout Applied |
|-----------|----------------|
| `# H1` heading + ≤3 content lines | `title` — centered, large |
| Has ` ```code``` ` block | `code` — justified top |
| Has `> blockquote` + sparse content | `quote` — centered italic |
| Everything else | `default` — left-aligned |

---

## Environment Variables

| Variable | Required | Default | Description | Example |
|----------|----------|---------|-------------|---------|
| `NEXT_PUBLIC_APP_URL` | No | `http://localhost:3000` | Base URL for share links | `https://deck.example.com` |

No API keys, no database URL, no secrets needed for basic operation.

---

## Keyboard Shortcuts

| Key | Action | Context |
|-----|--------|---------|
| `→` / `Space` | Next slide | Editor & Carousel |
| `←` | Previous slide | Editor & Carousel |
| `P` | Enter presenter mode | Anywhere |
| `?` (Shift+/) | Toggle help modal | Anywhere |
| `Esc` | Exit presenter mode | Presenter |
| `T` | Pause/resume timer | Presenter |
| `Tab` | Insert 2-space indent | Editor |
| `Enter` (in list) | Continue list bullet | Editor |

---

## Themes

| Theme | Base Colors | Style |
|-------|-------------|-------|
| 🌙 **Midnight** | Purple/violet on deep dark | Glassmorphism |
| 🌅 **Sunrise** | Orange/amber on dark brown | Warm gradient |
| 🌊 **Ocean** | Cyan/teal on navy | Cool deep |
| 🌿 **Forest** | Emerald/green on dark green | Natural |
| ⚡ **Neon** | Neon green + pink on black | Cyberpunk |
| ☁️ **Minimal** | Black on white | Clean serif |

Each theme is implemented as a set of CSS custom properties (`--slide-bg`, `--slide-heading`, `--slide-accent`, etc.) applied inline to the slide container. Switching themes requires zero re-renders of the markdown.

---

## Transitions

| Transition | Animation | Duration |
|-----------|-----------|----------|
| ✨ **Fade** | Opacity in/out | 300ms |
| ➡️ **Slide** | Horizontal pan (direction-aware) | 400ms |
| 🔍 **Zoom** | Scale in from small (forward) / large (backward) | 400ms |
| 🔄 **Flip** | 3D Y-axis rotation | 500ms |

All transitions are direction-aware (forward/backward based on navigation direction) and implemented with Framer Motion `AnimatePresence` + `mode="wait"`.

---

## Export Formats

### HTML Export
Click **Export → Download HTML** to generate a fully self-contained `.html` file:
- All CSS inlined (no external dependencies)
- Keyboard navigation (← →, Space, PageUp/Down, F for fullscreen)
- Hover-reveal controls overlay
- Works completely offline, can be emailed or hosted on GitHub Pages

### Share Link
Click **Export → Copy Share Link** to encode the entire presentation (markdown + theme + title) as a base64 URL hash. Anyone with the link can open the same presentation in any browser — no server required.

---

## Database Schema

This project has no database. All persistence is client-side:

**localStorage** key `markdown-deck-sessions`:
```typescript
interface SavedDeck {
  id: string;        // "deck-{timestamp}-{random}"
  title: string;     // Presentation title
  markdown: string;  // Full markdown content
  themeId: string;   // e.g., "midnight"
  transitionType: string;  // e.g., "fade"
  savedAt: string;   // ISO 8601 timestamp
}
// Array of up to 20 decks, newest first
```

All reads go through Zod schema validation to gracefully handle corrupted data.

---

## Deployment Guide

### Railway
```bash
railway init
railway up
# Set NEXT_PUBLIC_APP_URL to your Railway URL
```

### Fly.io
```bash
fly launch --name markdown-deck
fly deploy
```

### DigitalOcean App Platform
1. Connect GitHub repo
2. Build command: `npm run build`
3. Start command: `npm start`
4. No environment variables required

### VPS / Self-hosted
```bash
# Build Docker image
docker build -t markdown-deck .

# Run in production
docker run -d \
  --name markdown-deck \
  -p 3000:3000 \
  --restart unless-stopped \
  markdown-deck

# Or with docker-compose
docker-compose up -d
```

---

## Design System

### Design Trends Implemented

1. **Glassmorphism** — Toolbar, dropdowns, and modals use `backdrop-blur`, `bg-white/5..10`, and `border border-white/8..12` for the frosted-glass aesthetic.

2. **Motion UI (Framer Motion)** — Slide transitions (fade/slide/zoom/flip), dropdown entrance animations (scale + opacity), thumbnail hover lift, presenter mode entrance, button tap feedback via `whileTap`.

3. **Micro-interactions** — `active:scale-95` on all buttons, hover border color shifts (`hover:border-purple-500/30`), save button morphs to green check mark, thumbnail scale+shadow on hover.

4. **Gradient Accents** — The logo uses `bg-gradient-to-br from-purple-500 to-blue-500`, the Present button has `bg-gradient-to-r from-purple-600 to-blue-600` with a shimmer overlay animation, title text uses `gradient-text` utility.

5. **3D Hover Effects** — The Flip transition uses CSS `rotateY` for genuine 3D card-flip between slides with `perspective-1000`.

6. **Dark Mode** — The entire app is dark by default (`bg-[#0a0a12]`, `#0d0d14` editor). The Minimal theme provides a clean light experience within slides.

7. **Skeleton/Loading States** — Slides render from an empty state (no flash of unstyled content), with progressive parsing.

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#0a0a12` | App shell |
| Editor | `#0d0d14` | Editor pane |
| Toolbar | `rgba(13,13,20,0.95)` | Top bar |
| Brand accent | `#8b5cf6` | Buttons, focus rings |
| Brand hover | `#7c3aed` | Interactive states |
| Text primary | `#e2e8f0` | Main text |
| Text secondary | `#94a3b8` | Labels, hints |
| Text muted | `#64748b` | Status bar, placeholders |
| Border | `rgba(139,92,246,0.15)` | Panel borders |

### Typography

- **Sans**: Inter (UI, slides default)
- **Mono**: JetBrains Mono (editor, code blocks, Neon theme)
- **Slide heading sizes**: `clamp(2rem, 5vw, 4.5rem)` — fluid typography, always readable

---

## Performance

- **Debounced parsing** — markdown re-parsing fires 300ms after the user stops typing
- **Lazy theme loading** — CSS custom properties applied via inline style (no style recalculation)
- **`AnimatePresence mode="wait"`** — no layout thrash during transitions; only one slide in DOM at a time
- **Thumbnail rendering** — thumbnails use a lightweight preview path (no hljs, truncated content)
- **Next.js standalone output** — Docker image only includes what's needed, no dev dependencies
- **Tree-shaking** — Framer Motion via `optimizePackageImports` in Next.js config

---

## Security

- **No user accounts** — nothing to breach, no PII stored
- **Zod validation** on all localStorage reads — malformed data fails gracefully
- **No external API calls** — all processing client-side, no data leaves the browser
- **HTML export sanitation** — `escapeHtml()` applied to title in exported HTML
- **`dangerouslySetInnerHTML`** — used for rendering parsed markdown; content is authored by the same user viewing it (no stored/shared user content executed in other browsers)
- **CSP compatible** — no inline scripts in the Next.js app itself

---

## Known Limitations

1. **Large presentations** — Decks with 100+ slides or very long code blocks may cause share URLs to exceed browser URL limits (~32k chars). Use HTML export for large decks.
2. **No PDF export** — PDF export requires a headless browser (Puppeteer). Use browser Print → Save as PDF as a workaround.
3. **No real-time collaboration** — Fully offline tool. Collaboration requires exporting and reimporting.
4. **Image support** — External images work (via Markdown `![](url)`). Local file uploads are not supported.
5. **Mobile editing** — The split-pane layout is optimized for tablets and desktops. Mobile viewing of presentations works, but editing is cramped on phones.
6. **No slide animations** — Content *within* slides is static; only transitions *between* slides are animated.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/amazing-theme`
3. Make your changes following the coding standards below
4. Run `npm test && npm run lint && npm run type-check`
5. Submit a pull request

### Coding Standards

- TypeScript strict mode — no `any` (use `unknown` + type guards)
- All new functions need corresponding unit tests in `tests/`
- Components must be `'use client'` if they use hooks or browser APIs
- New themes: add to `THEMES` in `src/lib/themes.ts` with all 13 CSS vars
- Run `npm run format` before committing

---

## License

MIT — see [LICENSE](LICENSE)

Free to use, modify, and distribute. Attribution appreciated but not required.

---

*Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Framer Motion.*
