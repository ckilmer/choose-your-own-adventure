# Where to Next?

A mobile-first, 1980s-paperback-style **Choose Your Own Adventure** vacation picker. Scan the QR code on the Christmas card, read a few pages, tap a choice, and discover where you're going.

Built with React 18 + TypeScript + Vite, vanilla CSS, and `localStorage`. No backend, no router, no runtime dependencies beyond React.

## Local development

```bash
npm install
npm run dev       # Vite dev server (also validates the active story graph in dev)
npm run validate  # Validate every story graph (broken targets, dead ends, reachability)
npm run typecheck # tsc --noEmit
npm run build     # Typecheck + production build to dist/
npm run preview   # Preview the production build
```

`npm run validate` requires Node 22.6+ (it runs the TypeScript file directly).

## Stories architecture

The app supports multiple self-contained choice graphs ("stories"):

```
src/stories/
  types.ts               # Story, Page, Choice, AnswerTag, Selection types
  vacation-story.ts      # Question-driven vacation picker (29 pages)
  index.ts               # Story registry, default story, ?story= resolution
  validate.ts            # Generic graph + story validation
```

- **Default story:** `vacation-story` (the question flow from `vacation-story-outline.md`).
- **Select a story via URL query:** `?story=<story-id>` (e.g. `https://<user>.github.io/<repo>/?story=vacation-story`). No client-side router is used.
- **Per-story persistence:** state is saved under `cyoa_v1:<storyId>`. Progress for each story is independent. Destination data is never stored — it is always derived from the current ending page.

### Adding or editing a story

1. Create `src/stories/<your-story>.ts` exporting a `Story` object (see `types.ts`).
2. Give pages sparse, non-sequential IDs; keep page 1 as the entry point.
3. Every non-ending, non-epilogue page needs at least 2 choices. Endings need `isEnding`, `destination`, `destinationNote`, and `image`. Closing pages use `isEpilogue`.
4. To keep the graph compact while giving choices distinct page numbers, alias page numbers to one underlying page:
   ```ts
   68: { id: 68, aliasOf: 64 },
   ```
   The reader sees page 68 (its number and bookmark history) while rendering page 64's content and choices.
5. Optional answer metadata on choices:
   ```ts
   { label: 'If ...', target: 19, answer: { key: 'season', label: 'Season', value: 'Warm' } }
   ```
   The ending page displays these in `story.summaryOrder`. A choice can also set `condition: { key: 'season', value: 'Warm' }` to only appear when a matching answer was selected.
6. To link an ending to an epilogue page:
   ```ts
   epilogueTarget: 130 // target page must be marked isEpilogue: true
   ```
7. Register the story in `src/stories/index.ts`. The first entry is the default when no `?story=` is given.
8. Run `npm run validate` and `npm run build`.

### Title font (ITC Benguiat)

The classic cover title face is **ITC Benguiat**, which is a commercial Monotype typeface. The self-hosted font files live in `public/fonts/itc-benguiat-std/`, and `src/styles/book.css` loads `ITCBenguiatStdBoldCn.OTF` for the cover title. **Fraunces** (Google Fonts) remains as a free fallback if the font file fails to load.

Make sure you hold a license for these font files before deploying or distributing the site.

## Make it yours (placeholder TODOs)

Search the repo for `TODO`:

1. **`src/stories/vacation-story.ts`** — replace the four placeholder destinations (`Mountain Cabin`, `Beach Resort`, `Big City`, `Road Trip`), their notes, photos, and the epilogue at page 130.
2. **`src/stories/vacation-story.ts` cover block** — update the tagline and author as needed.
3. **`public/destinations/*.svg`** — swap in real destination photos (or edit the `image` paths in the story files). Put images in `public/destinations/` and reference them as `'destinations/<file>'`.
4. **`public/cover-illustration.svg`** — replace the cover illustration if desired, or update `cover.image` in `src/stories/vacation-story.ts`.

### Using your own cover image

1. Put your image in `public/` (for example `public/cover.jpg`).
2. In `src/stories/vacation-story.ts`, set `cover.image` to the filename:

   ```ts
   image: 'cover.jpg',
   ```

   You can also paste a full URL (`https://...`) or a `data:` URL.

Portrait images around **5:6** (e.g. 1000×1200) work best. The cover frames and crops the image with `object-fit: cover`, so keep the subject near the center. The image sits inside the arched, bottom-notched border.
5. **`public/og-image.svg`** — replace with a real 1200×630 PNG if you want a richer link preview, and update the `og:image` tag in `index.html`.
6. **`vite.config.ts`** — set `base` to `/<your-repo-name>/` if you name the GitHub repo something other than `choose-your-own-adventure`.

## Deploy to GitHub Pages

1. Create a GitHub repo named `choose-your-own-adventure` (or update `base` in `vite.config.ts` to match your repo name) and push this project to the `main` branch:

   ```bash
   git remote add origin git@github.com:<username>/<repo>.git
   git push -u origin main
   ```

2. In the repo settings, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually). The workflow typechecks, validates all stories, builds `dist/`, and deploys it.
4. Confirm the live URL works on a phone: `https://<username>.github.io/<repo-name>/`.

`public/.nojekyll` is included so GitHub Pages serves the build without Jekyll processing.

## QR code & Christmas card

- Deploy **first** and verify the URL on a phone.
- Only then generate the QR code for the final URL. Use plain black-on-white, error correction **High**, at least 2.5 cm square with a generous white quiet zone.
- Test the printed QR with 2–3 phones before sealing the card.
- **Do not rename the repository after generating the QR code** — the URL would change.
- If the QR should point at a specific story, include `?story=<story-id>` in the URL before generating the QR.

## State & replay

- Progress persists in `localStorage` under `cyoa_v1:<storyId>`. If a saved page no longer exists after content edits, the app resets to page 1.
- The bookmark ribbon (top-right) lets you jump back to a previous page; answer selections after that page are unwound too.
- **Start over** resets progress. Stories can set `restartPage` (the vacation story restarts at page 1); without it, start-over returns to the cover.
