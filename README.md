# Mobility · A Hyrule field guide

**Live:** https://siilarsi.github.io/botw-mobility/

A static, mobile-first BOTW mobility route. Two views: Guide and Map. Objectives reveal acquisition instructions, relevant materials and prerequisites. DLC is part of the route; optional objectives can be skipped. Stamina controls are reached through the stamina wheel in the header.

## Deploy and maintain

GitHub Pages publishes the repository root from `main`. Edit the files, run `python3 scripts/update-offline.py` to refresh the offline release, run the checks, commit and push. No build step, backend, paid service or runtime library is required. Keep paths relative for `/botw-mobility/`.

- `guide-data.js`: objective order, acquisition instructions, coordinates, materials and shrines.
- `walkthroughs.js`: native walkthrough sections, shrine solutions, source references and detailed locations. See [WALKTHROUGHS.md](WALKTHROUGHS.md) for the audited coverage.
- `assets/diagrams/`: original local puzzle/orientation SVGs.
- `app.js`, `style.css`, `index.html`: interface and local progress.
- `assets/map/`: self-hosted terrain tiles and coordinate metadata.
- `credits.html`, `CREDITS.md`: sources, font licenses and required terrain attribution.

Progress remains in localStorage under `hyrule-mobility-v1`. Existing route, shrine, vessel and material progress is preserved. Obsolete filter/DLC visibility settings are ignored. New skip states persist. There are no import/export/reset controls in the interface; acquisitions and skipped objectives can be individually undone. Storage is separate for local preview and production.

The terrain is an explicitly licensed geographic relief, not Nintendo's proprietary map texture. It shows real terrain and coastline; the source mesh does not contain roads, buildings or every elevated body of water. Do not remove its noncommercial attribution. See [CREDITS.md](CREDITS.md).

## Preview and check

Start `python3 -m http.server 8765`, then open http://127.0.0.1:8765/.

The optional development test uses Playwright and installed Google Chrome, separate from the deployed site:

```sh
npm install --prefix /tmp/botw-playwright playwright
NODE_PATH="$(npm root --prefix /tmp/botw-playwright)" node tests/playwright.cjs
```

Set `BASE_URL=https://siilarsi.github.io/botw-mobility/` to test production. The suite covers desktop/mobile layouts, guide/map navigation, progressive disclosure, acquisition/skip/undo, legacy localStorage migration, stamina/material bounds, terrain tiles, exact objective anchors, overlapping pins, pan/pinch/wheel/keyboard zoom, scroll preservation and browser errors. Screenshots and reports go to ignored `test-results/` (or `ARTIFACT_DIR`).

Terrain regeneration is optional: download the separately licensed source model and run `python scripts/render-terrain.py /path/to/zelda-botw-world-map.stl` with numpy, scipy and Pillow installed. This is not needed to edit or deploy the guide.

## Native guidance and offline use

Collapsed objective rows keep the same compact layout. Expanded objectives contain the essential route; nested sections reveal puzzles, combat and directions. Select a shrine name in Stamina → Nearby shrines for its solution. “Show locations on map” displays only that section’s lettered destinations; a marker or “Back to walkthrough” returns to the instructions. These markers supplement the 25 numbered objectives.

All required text, fonts, original diagrams and terrain tiles are served from this repository. A small service worker automatically caches the complete site on a successful online visit, including every map zoom level. Subsequent visits work offline in browsers that support service workers and permit storage. The first visit must finish caching while online; private browsing, storage restrictions or browser cache eviction can prevent offline availability. No install prompt, account, backend or extra offline UI is introduced.

The cache is scoped to this site, versioned by file contents and installed atomically. An existing cached release stays coherent while a complete update downloads in the background; reopen or reload after that update activates to read the new release. `sw.js` never clears other sites’ caches. Progress stays in localStorage, separate from the offline files. Changing instructions or assets requires regenerating `offline-manifest.js` before deployment. No build dependencies are needed.

Additional native-content checks: `node tests/content.cjs`. Browser coverage in `tests/native.cjs` checks every shrine solution, nested objectives, map round trips, original diagrams, local-only requests and offline reloads on desktop/mobile, including a repository subpath. Use the same `NODE_PATH`, `BASE_URL` and `ARTIFACT_DIR` options as the existing suite.
