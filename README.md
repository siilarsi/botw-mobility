# Hyrule / Mobility

A static, mobile-first Breath of the Wild mobility guide with an interactive SVG map and locally saved progress.

**Website:** https://siilarsi.github.io/botw-mobility/

## Deployment and maintenance

GitHub Pages publishes the repository root from `main`. Edit `index.html`, commit, and push to `main`; GitHub deploys the update automatically. `.nojekyll` keeps publication static. There is no build step, backend, or runtime dependency. Keep any future asset paths relative so they work under `/botw-mobility/`.

Preview locally with `python3 -m http.server 8765`, then open http://localhost:8765/.

Progress lives in this browser's localStorage under `hyrule-mobility-v1`. Use **Export progress** before clearing browser data or switching browsers/devices; **Import progress** restores that JSON file. Progress is specific to the website origin. A local preview and the live site have separate storage.

## Interaction checks

The optional development test uses Playwright and installed Google Chrome; these are not part of the deployed website:

```sh
npm install --prefix /tmp/botw-playwright playwright
NODE_PATH="$(npm root --prefix /tmp/botw-playwright)" node tests/playwright.cjs
```

Run the local server first. Set `BASE_URL=https://siilarsi.github.io/botw-mobility/` to test production. The suite uses separate desktop (1440×1000) and mobile touch (390×844) contexts and checks tabs, objectives, completion, map markers/zoom/drag/pinch, stamina/material bounds, DLC, localStorage, export/import, malformed data recovery, and console errors. Reports and screenshots go to ignored `test-results/` (or `ARTIFACT_DIR`). Tests modify only their isolated browser contexts.

This is an unofficial fan guide. Game names belong to Nintendo. Guide sources and map credits remain in the page footer.
