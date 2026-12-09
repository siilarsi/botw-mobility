# Mobility · A Hyrule field guide

**Live:** https://siilarsi.github.io/botw-mobility/

A static, mobile-first BOTW mobility companion. Eight compact chapters lead to a shared reader for equipment, quests, shrine solutions and stamina. The same full-screen reader works on mobile and desktop. Route, Reference and Map are compact root views; inside a reader or contextual map, one bottom parent action returns to the exact previous position.

## Deploy and maintain

GitHub Pages publishes the repository root from `main`. Edit the files, run `python3 scripts/update-offline.py`, run the checks, commit and push. No build step, backend, paid service or runtime framework is required. Keep paths relative for `/botw-mobility/`.

- `guide-data.js`: 26 objectives, chapter assignments, acquisition instructions, milestone outcomes, materials and 42 shrines.
- `walkthroughs.js`: 93 native sections with original instructions, diagrams and optional source references. See [WALKTHROUGHS.md](WALKTHROUGHS.md).
- `reference-data.js`: 51 shared supporting entries; `route-data.js`: objective stops, selected road geometry and travel modes.
- `app.js`: progression, reading state, history, shared reader and map context.
- `terrain.js`: local tiled-map rendering, camera state, exact anchors, reference density and marker selection.
- `map-data.js`: all 136 shrines, 15 towers, 15 stables, 12 settlements, Hyrule Castle and source-authored geographic labels.
- `index.html`, `style.css`: the interface and responsive layout.
- `assets/`: local fonts, original SVG diagrams, in-game map tiles and symbols, and selected authentic game illustrations. `assets/artwork/sources.json` records per-image provenance and unresolved rights considerations.
- `credits.html`, `CREDITS.md`: source and asset attribution. Preserve the documented game-image rights assessment and the map-symbol contributors’ licence notices.

## Navigation and progression

Only the current required chapter expands on a first visit. Chapter and global route counts measure required objectives; optional acquisitions and DLC never block the next-objective highlight. Optional-only chapters report acquired or skipped objectives. Players can expand other chapters independently. Each chapter provides its relevant shrines behind one disclosure.

Reading is independent of progression. Opening an objective does not advance it. The reader keeps its title visible and preserves its scroll and disclosures. The bottom parent action and header close restore the exact previous view, scroll and disclosure state. Multiple levels of references use one visible reader and a reversible history trail. Native browser Back/Forward works between route, reader and map. Hash URLs support direct reader/map entry and offline reloads.

Map labels, markers and cameras use the same context. Context maps keep relevant guide locations dominant while a smaller reference layer provides orientation. The independent world map emphasizes major places; stables and shrines appear as you zoom in. Context maps suppress unrelated acquisition markers. References are collision-culled at exact anchors, never displaced. Context route stops remain dominant; geographic references are smaller and collision-culled. Markers select a location without leaving Map; Read returns to the relevant instructions. Each context remembers its own camera. The renderer never resizes its canvas while hidden and always schedules a redraw when shown; pixel-based regressions protect against a blank terrain layer.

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
NODE_PATH="$(npm root --prefix /tmp/botw-playwright)" node tests/map-reference.cjs
```

Set `BASE_URL=https://siilarsi.github.io/botw-mobility/` for production. `ARTIFACT_DIR` chooses the screenshot/report folder; the default `test-results/` is ignored. The browser suites cover 320px and 390px mobile widths and 1440px desktop. Scenarios include new games, completed chapters, previously acquired objectives, optional DLC, deep Divine Beast reading, exact scroll restoration, browser history, reloads, material/stamina bounds, legacy reward/skip migrations, all shrine solutions, all diagrams, map selection/zoom/pinch, rendered terrain pixels, and offline use.

## Offline use

Everything required is repository-hosted. A service worker caches the complete site, including every map zoom level, on a successful online visit. Subsequent visits work offline when the browser supports service workers and permits storage. The first visit must finish caching while online; private browsing, storage restrictions or browser cache eviction can prevent offline availability.

The cache is scoped to this site, versioned by file contents and installed atomically. Background prefetch uses four concurrent downloads to avoid flooding the static host or competing with active reading/map requests. A coherent cached release remains usable while a full update downloads; reload after activation to read the new release. No install prompt or extra offline UI is introduced. Regenerate `offline-manifest.js` whenever site files or assets change. Progress and reading state remain separate from this cache.

The map uses a cropped, locally tiled in-game basemap so roads, rivers, elevated lakes and terrain contours agree with the in-game map. Four detail levels and all map symbols are cached locally; the complete offline site is about 3.7 MB. No regeneration is needed for routine maintenance. `scripts/render-terrain.py` is the historical relief-map generator, not the current basemap pipeline.

## Artwork maintenance

The restrained Hybrid treatment replaces selected objective numbers with real inventory imagery, adds faint regional screenshots within existing chapter/header geometry, and keeps two shrine images inside walkthrough depth. Unillustrated objectives retain their numbers. No AI artwork or external image requests are used. Acquisition and reading storage schemas are unchanged.

Keep selected assets reduced and local; preserve item silhouettes and names. Record sources, contributor credit, the use-specific rights assessment, retrieval date, image dimensions and SHA-256 in `assets/artwork/sources.json`, and update `credits.html` / `CREDITS.md`. These Nintendo images are not open-licensed; see the documented editorial-use assessment before adding or reusing files. Do not import complete asset collections. Run `python3 scripts/update-offline.py` after edits; all selected images are available offline after caching. Intrinsic image dimensions prevent layout shifts; walkthrough images load lazily when exposed.

## Reference map maintenance

The dataset comes from ZeldaMods’ game-file `MainField/Static` location markers and English location/dungeon messages. All 120 base shrines and 16 DLC shrines use their exterior map-marker coordinates. In addition to the nine villages, settlements include Kara Kara Bazaar, Southern Mine and Abandoned North Mine. The 58 native shrine walkthroughs (42 base plus 16 DLC) are linked; other shrines remain named reference points. Selecting any marker stays in Map. Read opens a selected native shrine. The parent action returns to the original reader; it is not duplicated as a second Read control. On the independent map, the selected shrine name itself opens its reader. A shrine reader opened from Map returns to that exact map with its existing Map action or browser Back. No extra permanent controls or filters are added. Reading a DLC shrine introduces no extra checklist; saved progression schemas are unchanged.

`assets/map/sources.json` records upstream URLs, retrieval date, source checksums, icon credit/licence, the projection and alignment checks. Input filenames for regeneration are in `scripts/update-map.py`; download the identified sources into a separate directory, then run `python3 scripts/update-map.py /path/to/source-inputs` with Pillow. Full-size upstream images and unrelated object/collectible collections stay outside the repository. Regenerate the offline manifest and run all checks after updating. Preserve the per-file sources and `assets/map/icons/COPYING.txt`.

Coordinates are east-positive X and north-positive -Z. The original 6000×5000 basemap covers X -6000…6000 / north -5000…5000. Its crop [552,496,5560,4590] matches the pre-existing relief bounds X -4896…5120 / north -4180…4008 exactly, without a guessed offset. All 42 existing shrine anchors agree within one game unit; `tests/content.cjs` guards counts, uniqueness, all Dungeon000…135 IDs and alignment. `tests/map-reference.cjs` verifies edge markers, symbol types, exact on-screen anchors, zoom density, touch drag/pinch, reader/reload/history continuity, offline resources, frame timings and browser errors at 320px, 390px and desktop.


## Contextual content and route maintenance

Inline `[[reference:id|label]]`, `[[walkthrough:id|label]]`, `[[shrine:id|label]]` and `[[objective:id|label]]` references open the same canonical reader used by the library. Shared terminology adds links for common mechanics and native shrine names. Explicit `[[location:objective:id~stop-id|label]]` links frame a particular route stop. Location mentions also link to their stop. Keep essential prose concise and supporting information in one shared entry; do not add another modal or nested walkthrough accordion.

`route-data.js` is committed runtime data: no build step is required. Stops follow acquisition order; road curves, approximate approaches, glides and activated-waypoint warps have different meanings. Avoid drawing an apparently exact trail through unknown terrain. Keep source records in `assets/data/route-audit.json` and content verification in `assets/data/content-audit.json` / `WALKTHROUGHS.md`.

For geometry maintenance only, download the eighty `mubin/[A-J]-[1-8]_Static.xml` units from the source recorded in the route audit into a separate directory. Run `python3 scripts/extract-roads.py /path/to/units /tmp/road-rails.json`, then `python3 scripts/update-routes.py /tmp/road-rails.json`. These standard-library scripts extract render-enabled road rails, traverse explicit graph junctions, sample relative cubic handles and retain only selected route geometry. Curated stops/aliases live in `scripts/update-routes.py`; the renderer never runs pathfinding or calls a map service. Preserve the geographic coordinate convention and update provenance if changing inputs.

Reading history now stores an independent snapshot per visit to an entry, plus the originating shell state. Existing progress stays at schema 2 with unchanged identifiers. A history-entry ID lets reload use the latest final local snapshot without overwriting a different tab’s reading position. The service worker still installs the entire release atomically with four concurrent downloads. Run the browser suites serially against production to avoid unnecessary host traffic.
