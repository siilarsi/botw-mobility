# Mobility · A Hyrule field guide

**Live:** https://siilarsi.github.io/botw-mobility/

A static, mobile-first BOTW mobility companion. Eight compact chapters lead to a shared reader for equipment, quests, shrine solutions and stamina. On desktop the reader sits beside the route. One bottom navigation bar returns to the route from any reading depth or switches between reading and its map.

## Deploy and maintain

GitHub Pages publishes the repository root from `main`. Edit the files, run `python3 scripts/update-offline.py`, run the checks, commit and push. No build step, backend, paid service or runtime framework is required. Keep paths relative for `/botw-mobility/`.

- `guide-data.js`: 26 objectives, chapter assignments, acquisition instructions, milestone outcomes, materials and 42 shrines.
- `walkthroughs.js`: 91 native sections with original instructions, diagrams and optional source references. See [WALKTHROUGHS.md](WALKTHROUGHS.md).
- `app.js`: progression, reading state, history, shared reader and map context.
- `terrain.js`: local terrain rendering, camera state, exact anchors and marker selection.
- `index.html`, `style.css`: the interface and responsive layout.
- `assets/`: local fonts, original SVG diagrams, terrain tiles and selected authentic game illustrations. `assets/artwork/sources.json` records per-image provenance and unresolved rights considerations.
- `credits.html`, `CREDITS.md`: source and asset attribution. Preserve the terrain’s noncommercial license attribution.

## Navigation and progression

Only the current required chapter expands on a first visit. Chapter and global route counts measure required objectives; optional acquisitions and DLC never block the next-objective highlight. Optional-only chapters report acquired or skipped objectives. Players can expand other chapters independently. Each chapter provides its relevant shrines behind one disclosure.

Reading is independent of progression. Opening an objective does not advance it. The reader keeps its title visible and preserves its scroll and disclosures. The bottom Route action restores the exact overview position and chapter/list state. Native browser Back/Forward works between route, reader and map. Hash URLs support direct reader/map entry and offline reloads.

Map labels, markers and cameras use the same context. Context maps show only their relevant locations; route exploration shows all numbered acquisitions. Markers select a location without leaving Map; Read returns to the relevant instructions. Each context remembers its own camera. The renderer never resizes its canvas while hidden and always schedules a redraw when shown; pixel-based regressions protect against a blank terrain layer.

Milestones are limited to meaningful outcomes in Vah Medoh, Gale+ and Master Cycle. Their checkboxes share the associated walkthrough headers. The final reward completes its objective and implies its preceding outcomes. Undoing that reward preserves earlier outcomes; undoing an earlier outcome also clears the final reward. Acquisitions remain individually reversible. No per-instruction checklists, filters, settings, nested dialogs or additional permanent navigation bars are used.

## Saved progress

The existing key `hyrule-mobility-v1` is retained; its payload is normalized to schema version 2. Completed objectives, cleared shrines, materials, vessels and skips survive migration. An old completed `cycle` implies both Gale+ and Master Cycle plus their milestones; an old skipped `cycle` skips both. Obsolete visibility filters are ignored. Newly recording or restoring an outcome updates progression without navigating away.

Reading uses a separate key, `hyrule-mobility-reading-v2`: expanded chapters and shrine lists, independent route/reader scroll positions, disclosures, camera positions and current navigation context. Opening content never writes completion. Storage is separate for local preview and production. Progress remains usable in memory if browser storage is unavailable, with a single storage-failure notice.

## Preview and check

Start `python3 -m http.server 8765`, then open http://127.0.0.1:8765/.

The development browser tests use Playwright and installed Google Chrome, separate from the deployed site:

```sh
npm install --prefix /tmp/botw-playwright playwright
node tests/content.cjs
NODE_PATH="$(npm root --prefix /tmp/botw-playwright)" node tests/playwright.cjs
NODE_PATH="$(npm root --prefix /tmp/botw-playwright)" node tests/native.cjs
NODE_PATH="$(npm root --prefix /tmp/botw-playwright)" node tests/artwork.cjs
```

Set `BASE_URL=https://siilarsi.github.io/botw-mobility/` for production. `ARTIFACT_DIR` chooses the screenshot/report folder; the default `test-results/` is ignored. The browser suites cover 320px and 390px mobile widths and 1440px desktop. Scenarios include new games, completed chapters, previously acquired objectives, optional DLC, deep Divine Beast reading, exact scroll restoration, browser history, reloads, material/stamina bounds, legacy reward/skip migrations, all shrine solutions, all diagrams, map selection/zoom/pinch, rendered terrain pixels, offline use and unavailable storage.

## Offline use

Everything required is repository-hosted. A service worker caches the complete site, including every map zoom level, on a successful online visit. Subsequent visits work offline when the browser supports service workers and permits storage. The first visit must finish caching while online; private browsing, storage restrictions or browser cache eviction can prevent offline availability.

The cache is scoped to this site, versioned by file contents and installed atomically. A coherent cached release remains usable while a full update downloads; reload after activation to read the new release. No install prompt or extra offline UI is introduced. Regenerate `offline-manifest.js` whenever site files or assets change. Progress and reading state remain separate from this cache.

The terrain relief contains real heights and coastline, not Nintendo’s proprietary map texture, roads or every elevated body of water. Optional regeneration: run `python scripts/render-terrain.py /path/to/zelda-botw-world-map.stl` with numpy, scipy and Pillow. No regeneration is needed for routine maintenance.

## Artwork maintenance

The restrained Hybrid treatment replaces selected objective numbers with real inventory imagery, adds faint regional screenshots within existing chapter/header geometry, and keeps two shrine images inside walkthrough depth. Unillustrated objectives retain their numbers. No AI artwork or external image requests are used. Acquisition and reading storage schemas are unchanged.

Keep selected assets reduced and local; preserve item silhouettes and names. Record sources, contributor credit, the use-specific rights assessment, retrieval date, image dimensions and SHA-256 in `assets/artwork/sources.json`, and update `credits.html` / `CREDITS.md`. These Nintendo images are not open-licensed; see the documented editorial-use assessment before adding or reusing files. Do not import complete asset collections. Run `python3 scripts/update-offline.py` after edits; all selected images are available offline after caching. Intrinsic image dimensions prevent layout shifts; walkthrough images load lazily when exposed.
