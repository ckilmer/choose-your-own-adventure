# Project Brief: "Choose Your Own Adventure" Vacation Picker

## Overview

Build a mobile-first static web app that presents a childhood "Choose Your Own Adventure" book experience to help the user's girlfriend pick their next vacation destination. The app will be scanned via QR code from a physical Christmas card, so it must work flawlessly on a phone browser with zero typing.

**Deliverable:** A React + TypeScript static site, deployable to GitHub Pages, with all story content, state management, and styling self-contained.

---

## Tech Stack (fixed — do not substitute)

- **React 18 + TypeScript** (Vite build)
- **Vanilla CSS** (no Tailwind, no CSS-in-JS, no component libraries)
- **localStorage** for state persistence (no backend, no auth, no database)
- **GitHub Pages** for hosting (static output in `dist/`)
- **No external runtime dependencies** beyond React. Fonts via Google Fonts or self-hosted.

---

## Core Concept

The entire UI must feel like holding a small 1980s paperback. No app chrome, no navbar, no progress bars, no quiz-style UI. Just pages, page numbers, and choices that say **"Turn to page 47."**

**The authentic CYOA mechanic:** choices do NOT label destinations. Each choice is a line of story text plus a "turn to page N" instruction. The destination is only revealed on the ending page.

Example choice rendering:
```
If you run toward the mountains,
     turn to page 23.

If you follow the sun to the sea,
     turn to page 41.
```

---

## Visual Style

- **Palette:** aged paper cream `#F4ECD8` background, ink black `#1A1A1A` text, one accent color (burnt orange `#C05621` or forest green `#2F5D3A`). Nothing else.
- **Typography:** bookish serif for body — use **EB Garamond**, **Lora**, or **Crimson Pro** from Google Fonts. A slightly wonky display serif for the title. Body text should read like a novel, not a landing page.
- **Texture:** subtle paper grain (SVG noise filter or tiling PNG). Slight page-edge shadow.
- **Page numbers:** bottom center, old-school style: `— 12 —`. Essential to the theme.
- **Forbidden:** rounded cards, drop shadows on buttons, gradients, Material ripples, glassmorphism, hover-only affordances.
- **Transitions:** page-turn = quick horizontal slide + slight fade, ~250ms ease-out. Respect `prefers-reduced-motion`.

---

## Mobile-First Requirements

- Use `100dvh` (not `100vh`) so mobile browser chrome doesn't clip content.
- Use `env(safe-area-inset-*)` padding.
- Body font ~18px, line-height ~1.7.
- Tap targets ≥ 48px tall, full-width choice rows.
- Press state: slight ink-darken or inset — NOT a Material ripple.
- Pages must scroll naturally if text overflows; do not trap scroll.
- No horizontal scroll.
- Font loading: `font-display: swap` so first paint isn't blank on slow networks.
- Test on a real phone before shipping.

---

## Data Model

True CYOA books are a **directed graph of numbered pages**, not a linear quiz. Implement exactly this:

```ts
type PageId = number;

type Choice = {
  label: string;        // e.g. "If you run toward the mountains,"
  target: PageId;       // e.g. 23
};

type Page = {
  id: PageId;
  body: string;         // story text
  choices?: Choice[];   // undefined = ending page
  isEnding?: boolean;
  destination?: string; // only on ending pages
  destinationNote?: string; // personal note, only on ending pages
  image?: string;       // path to destination photo, only on ending pages
};

type Book = Record<PageId, Page>;
```

**Graph rules (enforce in a dev-only validation script):**
- Page numbers must be **sparse and non-sequential** (1 → 47 → 23 → 108 → 76). Do NOT renumber to 1, 2, 3. Sparse numbering is essential to the authenticity.
- Every `Choice.target` must exist in the book.
- Every non-ending page must have at least 2 choices.
- Every ending page must have `isEnding: true` and a `destination`.
- No dead ends except endings.
- Page 1 is the entry point.

**Branching strategy:** Use a **pure branching graph** (deterministic paths to endings), not weighted scoring. Write 3–4 destination endings with a handful of paths to each. Keep the graph compact — roughly 15–25 pages total.

---

## State Management

```ts
type State = {
  currentPage: PageId;
  history: PageId[];    // for bookmark / go-back
  visited: PageId[];
};
```

- Persist `state` to `localStorage` under a versioned key: `cyoa_v1`.
- Save on every page turn; hydrate on load.
- If `currentPage` no longer exists in the book (content edited), reset to page 1.
- Do NOT store the destination in localStorage — recompute from the ending page.
- Provide a **"Start over"** action (returns to cover / page 1). Essential for replay.
- Optional but on-theme: a **bookmark/ribbon icon** that lets her jump back to a previous page from `history`.

---

## Screen Structure

### 1. Cover
- Paper-textured page
- Title (e.g., "Where Should We Go Next? A Very Serious Adventure")
- Her name in the subtitle ("A Christmas adventure for [Name]")
- Fake "by [your name]" credit and publication year
- Button: "Open the book" → page 1

### 2. Story Page
- Body text in serif
- Choices rendered as tappable rows, each showing the choice label + "turn to page N"
- Page number bottom center: `— 12 —`
- Page-turn transition between pages

### 3. Ending Page
- Still styled as a book page
- Destination name in large serif
- Destination photo (use a local asset in `src/assets/` or `public/`)
- Personal note from `destinationNote`
- "Start over" button
- Optional: "One more thing..." button revealing an epilogue or personal message

### 4. (Optional) Epilogue Page
- Cute closing message, maybe a "Book it" link or a packing list

---

## File Structure

```
src/
  book/
    pages.ts        // the Page graph (all story content)
    validate.ts     // dev-only validation: targets resolve, no dead ends
  components/
    Cover.tsx
    StoryPage.tsx
    ChoiceList.tsx
    EndingPage.tsx
    PageNumber.tsx
  state/
    useBook.ts      // currentPage, history, visited, localStorage sync
  styles/
    book.css        // paper texture, typography, page-turn animation
  assets/
    destination photos
  App.tsx
  main.tsx
```

---

## Story Content Requirements

Write 3–4 candidate destinations (the user will customize these — use placeholder destinations like "Mountain Cabin," "Beach Resort," "Big City," "Road Trip" with clearly marked TODO comments so the user can swap in real destinations and photos).

Each destination needs:
- At least 2–3 distinct paths (choice sequences) that lead to it
- A 2–3 sentence story fragment per page
- An ending page with a destination name, a personal note placeholder, and an image reference

Tone: warm, playful, slightly silly, affectionate. Short paragraphs. Second person ("You wake up to find a mysterious map...").

---

## GitHub Pages Deployment

- `vite.config.ts`: set `base: '/<repo-name>/'` — required for project-repo Pages deployment. Also set `build.outDir: 'dist'`.
- Add `public/.nojekyll` (empty file) so GitHub Pages doesn't process via Jekyll.
- Add `.github/workflows/deploy.yml` using the official Pages deployment workflow (build → upload `dist` → deploy to Pages).
- No client-side routing is required — the app uses internal state for page navigation, not URL routes. Do NOT add React Router.
- Final URL will be `https://<username>.github.io/<repo-name>/` — this is the QR code target. **Do not change the repo name after the QR is generated.**

---

## QR Code & Physical Card

- Deploy first, confirm the URL works on a phone, THEN generate the QR. Never generate a QR for an unfinalized URL.
- QR generator: qr-code-generator.com or Adobe Express. Plain black-on-white, error correction set to High, at least 2.5 cm square on the printed card, with generous white quiet zone.
- Test the printed QR with 2–3 different phones before sealing the card.

---

## Build Order

1. Write `pages.ts` — the full page graph and copy. This is 80% of the charm.
2. Write `validate.ts` — catch dead ends and broken targets early.
3. Build the shell: `Cover`, `StoryPage`, `EndingPage`, `PageNumber`.
4. Build `useBook` hook with localStorage sync, version guard, start-over.
5. Style pass: paper texture, serif type, page numbers, mobile spacing, page-turn transition.
6. Polish: bookmark/ribbon, `prefers-reduced-motion`, favicon (tiny book icon), OG image for link previews.
7. Deploy to GitHub Pages, verify on a real phone.
8. Generate QR last.

---

## Acceptance Checklist

- [ ] `npm run build` succeeds with no errors
- [ ] `npx tsc --noEmit` passes with no type errors
- [ ] App loads and plays through on a real mobile phone (iOS + Android if possible)
- [ ] Every choice's "turn to page N" text matches the actual target page number
- [ ] localStorage persists across reloads; start-over works
- [ ] No horizontal scroll on a 375px-wide viewport
- [ ] Page-turn transition respects `prefers-reduced-motion`
- [ ] Deployed to GitHub Pages; `base` set correctly; `.nojekyll` present
- [ ] QR code scans correctly from a printed test card
- [ ] No console errors