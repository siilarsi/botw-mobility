# Sources and asset permissions

## Terrain

- **Asset:** Zelda BotW (Breath of the Wild) Hyrule world map by **Curious Maker**.
- **Source:** https://www.printables.com/model/776980-zelda-botwbreath-of-the-wild-hyrule-world-map
- **License shown by the author:** Creative Commons — Attribution — Noncommercial.
- The host's public GraphQL metadata and ordinary `getDownloadLink` endpoint were checked on 2026-12-05; no account or payment was required. Source STL ID: `3310277`, filename `zelda-botw-world-map.stl`, 256,409,484 bytes. SHA-256: `0e09c280cbc5c96754bd5df971ae78e8805d925fe065e1d1b923116ecdef0abd`.
- The author describes generating this unified model from MrCheeze's height data. Original game geography and game names belong to Nintendo.
- **Changes:** orthographic terrain extraction, shaded relief, contour bands, restrained coloring, resampling, WebP tile pyramid. These terrain adaptations retain the source's noncommercial attribution terms. This fan guide is free and has no ads.
- Credit is visible on the Map view and linked to `credits.html`.
- `scripts/render-terrain.py` reproduces the local assets from a separately downloaded source STL. It is a maintenance script, not a build or runtime requirement. Requires Python, numpy, scipy and Pillow.
- The full source mesh is deliberately not checked into Git. The map assets total about 1 MB.

The game map tiles used by ZeldaMods, Zelda Dungeon and other maps were investigated, as were the Wikimedia hydrography vector, Ikebot's map and Kaniksu's terrain model. Their code licenses were not assumed to license Nintendo's imagery. No proprietary map texture, third-party map service, or undocumented external tile dependency is included. The selected asset is a licensed geographic relief, not another schematic. It does not contain roads, structures or all elevated water surfaces; those are not invented. Coast, relief and positional labels orient the player, and acquisition lines connect exact objective anchors.

### Coordinate transform

The model's first horizontal axis runs south; its second runs east. The creator's public `height2stl.py` crops the 3072-sample heightmap at x=312..2816 and y=534..2581, then resamples by 0.5. Original terrain samples span four in-game units. Rendered bounds: west -4896, east 5120, north 4008, south -4180. `assets/map/metadata.json` records the transform. App coordinates use east-positive X and north-positive Y; source object-map coordinates use south-positive Z, so Y=-Z. Overlapping markers keep their exact anchor and use screen-space leader lines.

## Fonts

- Alegreya and Alegreya Sans by Juan Pablo del Peral / Huerta Tipográfica, from Google Fonts.
- SIL Open Font License 1.1; full notices in `assets/fonts/alegreya-OFL.txt` and `assets/fonts/alegreyasans-OFL.txt`.
- Converted from TTF to WOFF2 for local hosting. No third-party font requests occur at runtime.
- Interface icons are original SVG line drawings. No Nintendo UI or item icons were copied.

## Content verification

Original supplied guide content was edited into shorter acquisition instructions. The following references were checked on 2026-12-05:

- Nintendo's [Breath of the Wild feature overview](https://zelda.nintendo.com/features/) and actual Adventure Log, inventory and Sheikah Slate screenshots were studied as visual references, not redistributed assets.
- [MrCheeze object locations](https://github.com/MrCheeze/botw-object-map/blob/master/map_locations.js): chest/NPC/shop/fountain positions for Cotera, Kaysa, Ancient Bridle, Ancient Saddle, Ravio's Hood, Travel Medallion, Purah, Dorephan, Laflat, Zora Helm, Bozai, Vilia and the Rito shop. Stable positions use Tasseren's counter. Existing exact shrine anchors remain available in the stamina tracker.
- [Climbing Set](https://www.zeldadungeon.net/wiki/Climbing_Set): all-three-piece ★★ total 9 Keese Wings, 9 Rushrooms, 15 Electric Keese Wings, 15 Hightail Lizards.
- [Zora Set](https://www.zeldadungeon.net/wiki/Zora_Set): all-three-piece ★★ total 9 Lizalfos Horns, 15 Lizalfos Talons, 15 Hyrule Bass.
- [Stealth Set](https://www.zeldadungeon.net/wiki/Stealth_Set): all-three-piece ★★ total 24 Blue Nightshade and 15 Sunset Fireflies; Night Speed Up requires the full upgraded set.
- [Snowquill Trousers](https://zeldawiki.wiki/wiki/Snowquill_Trousers): 550 rupees and one level of cold resistance. Corrected the original recommendation to combine Warm Doublet and Snowquill Tunic, which occupy the same torso slot. Use the trousers with the doublet, or trousers plus tunic for 1,150 rupees.
- [Kaysa](https://www.zeldadungeon.net/breath-of-the-wild-walkthrough/side-quest-catalogue/a-gift-for-the-great-fairy/): southeast of Tabantha Tower; Toren provides 500 rupees.
- [Ancient Horse Gear](https://www.thonky.com/zelda-breath-of-the-wild/ancient-horse-gear): Satori tree and Malanya Spring; Epona and Giant Horse cannot wear the gear.
- [Lynel Safari](https://zeldawiki.wiki/wiki/Lynel_Safari): photo of a red-maned Lynel; fighting it is unnecessary.
- [The Eighth Heroine](https://questfern.com/botw/guides/the-eighth-heroine/) and [The Forgotten Sword](https://www.zeldadungeon.net/wiki/The_Forgotten_Sword): full Gerudo outfit, Camera Rune, quest order and photograph subjects. The Faron DLC stops are grouped before the Gerudo leg. The optional Stealth Set ★★ upgrade is placed after Kaysa and the climbing kit, so both required fairies are already awake. Snow Boots now locate the actual reward giver rather than an unrelated shrine near Gerudo Summit.

## Native walkthroughs and diagrams

Original text and schematic SVG diagrams were added on 6 December 2026. [WALKTHROUGHS.md](WALKTHROUGHS.md) records the replacement audit, source references, scope and orientation decisions. The guide stores all required instructions and all 42 checklist shrine solutions locally. Sources remain optional attribution. No third-party guide images or screenshots are hotlinked or redistributed.
