# Where Should We Go Next?

A mobile-first, 1980s-paperback-style **Choose Your Own Adventure** vacation picker. Scan the QR code on the Christmas card, read a few pages, tap a choice, and discover where you're going.

Built with React 18 + TypeScript + Vite, vanilla CSS, and `localStorage`. No backend, no router, no runtime dependencies beyond React.

## Local development

```bash
npm install
npm run dev       # Vite dev server (also validates the book graph in dev)
npm run validate  # Validate page graph (broken targets, dead ends, reachability)
npm run typecheck # tsc --noEmit
npm run build     # Typecheck + production build to dist/
npm run preview   # Preview the production build
```

`npm run validate` requires Node 22.6+ (it runs the TypeScript file directly).

## Make it yours (placeholder TODOs)

Search the repo for `TODO`:

1. **`src/book/pages.ts`** — replace the four placeholder destinations (`Mountain Cabin`, `Beach Resort`, `Big City`, `Road Trip`), their notes, and their photos. Keep page IDs sparse and non-sequential; keep every non-ending page at least two choices; run `npm run validate` after editing.
2. **`src/components/Cover.tsx`** — replace `[Her Name]`, `[Your Name]`, and the year.
3. **`src/components/EndingPage.tsx`** — replace the epilogue message / booking link.
4. **`public/destinations/*.svg`** — swap in real destination photos (or edit the `image` paths in `pages.ts`). Put images in `public/destinations/` and reference them as `'destinations/<file>'`.
5. **`public/og-image.svg`** — replace with a real 1200×630 PNG if you want a richer link preview, and update the `og:image` tag in `index.html`.
6. **`vite.config.ts`** — set `base` to `/<your-repo-name>/` if you name the GitHub repo something other than `choose-your-own-adventure`.

## Deploy to GitHub Pages

1. Create a GitHub repo named `choose-your-own-adventure` (or update `base` in `vite.config.ts` to match your repo name) and push this project to the `main` branch:

   ```bash
   git remote add origin git@github.com:<username>/<repo>.git
   git push -u origin main
   ```

2. In the repo settings, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually). The workflow typechecks, validates the book, builds `dist/`, and deploys it.
4. Confirm the live URL works on a phone: `https://<username>.github.io/<repo-name>/`.

`public/.nojekyll` is included so GitHub Pages serves the build without Jekyll processing.

## QR code & Christmas card

- Deploy **first** and verify the URL on a phone.
- Only then generate the QR code for the final URL. Use plain black-on-white, error correction **High**, at least 2.5 cm square with a generous white quiet zone.
- Test the printed QR with 2–3 phones before sealing the card.
- **Do not rename the repository after generating the QR code** — the URL would change.

## State & replay

- Progress persists in `localStorage` under `cyoa_v1`. If a saved page no longer exists after content edits, the app resets to page 1.
- The bookmark ribbon (top-right) lets you jump back to a previous page.
- **Start over** on any ending returns to the cover and clears progress.
