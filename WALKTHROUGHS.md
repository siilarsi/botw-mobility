# Native walkthrough audit

Verified against the linked reference pages on **6 December 2026**. All prose and SVG diagrams are original. No third-party guide prose or diagrams are copied into the repository. The local in-game basemap and selected editorial images have separate provenance in CREDITS.md. Two selected shrine screenshots were subsequently added on 8 December 2026; their editorial use and provenance are documented in CREDITS.md and assets/artwork/sources.json. Sources are attribution and optional reading; no objective requires opening one.

## Coverage

- All 11 objectives that previously offered an external Walkthrough button now have repository-hosted instructions.
- All 42 shrines in the stamina checklist have native entry directions and a solution. The four Plateau trials remain linked to automatic completion; the 12 later DLC emblem shrines do not incorrectly add Spirit Orbs.
- All 16 Champions’ Ballad shrines, all four song challenges and rematches, the Final Trial and Maz Koshia are covered. The other three base-game Divine Beast quests/dungeons are included as optional prerequisites for the Master Cycle.
- Bonus chests are included when needed for mobility equipment, keys or the stated puzzle; this is a mobility route, not a 120-shrine or all-chest completion guide.
- Directions use English landmark names and Switch button labels. Pins use east-positive / north-positive game-world coordinates; NPC destinations and larger challenge areas are navigation landmarks, not turn-by-turn paths.

## Replacement audit

| Objective | Native entry sections | Original optional reference |
| --- | --- | --- |
| Paraglider | `plateau-route` | [Reference](https://www.zeldadungeon.net/breath-of-the-wild-walkthrough/great-plateau/) |
| Climber’s Bandanna | `ree-dahee` | [Reference](https://www.zeldadungeon.net/wiki/Ree_Dahee_Shrine) |
| Revali’s Gale | `medoh-boarding`, `medoh-terminals` | [Reference](https://questfern.com/botw/guides/vah-medoh-walkthrough/) |
| Camera Rune | `camera-route` | [Reference](https://www.zeldadungeon.net/breath-of-the-wild-walkthrough/hateno-village/) |
| Climbing Boots | `tahno-o-ah` | [Reference](https://www.zeldadungeon.net/wiki/Tahno_O%27ah_Shrine) |
| Climbing Gear | `chaas-qeta` | [Reference](https://www.zeldadungeon.net/wiki/Chaas_Qeta_Shrine) |
| Climbing Set ★★ | `climbing-upgrades` | [Reference](https://zeldacentral.com/games/breath-of-the-wild/armor-sets-upgrades/climbing-set/) |
| Zora Armor | `zora-route` | [Reference](https://www.zeldadungeon.net/wiki/Zora_Armor_(Breath_of_the_Wild)) |
| Sand Boots | `highland-photos` | [Reference](https://questfern.com/botw/guides/the-eighth-heroine/) |
| Snow Boots | `highland-photos` | [Reference](https://questfern.com/botw/guides/the-forgotten-sword/) |
| Revali’s Gale+ & Master Cycle | `other-beasts`, `ballad` | [Reference](https://www.zeldadungeon.net/breath-of-the-wild-walkthrough/the-champions-ballad/) |

## Verification decisions

- Twin Memories patterns are oriented with the monk’s gate at the top and the viewing platform below. Rows run from the gate toward the player; columns run left to right. This prevents the reversed-row convention used by some guides.
- Akh Va’quot specifies airflow destinations rather than hit counts, so it remains usable after a player has already moved fans.
- Kihiro Moh’s last orb is described as blue/violet because sources and lighting differ; its count is four. Each color uses one orb in a numbered socket.
- Shrine Guardian Scout combat does not depend on Champion powers. The Ballad’s illusory rematches use supplied gear and the relevant rune strategies.
- Ruta’s shock arrows can be collected without fighting the Lynel; the ordinary Zora Armor objective does not require Ruta at all.
- The Great Fairy Kaysa pin uses the actual fountain at (-3538.73, 746.06), south of Tabantha Tower; it is not in the southern Gerudo Highlands.
- DLC shrine pins are from the sixteen `DgnObj_DLC_ChampionsDungeonEntrance_A_01` object placements. The Forgotten Sword and Eighth Heroine use their separate object placements. Monument destinations use Kass’s associated monument NPC placement.
- Original diagrams are schematics, clearly labeled for orientation; they do not pretend to be measured dungeon floor plans.

## Section reference index

The complete, editable instructions are in `walkthroughs.js`. Parent route sections also inherit the references on their children. Research used Zelda Wiki’s shrine/quest descriptions, Thonky’s step-by-step dungeons, Zelda Dungeon’s puzzle solutions, and Zelda Universe’s DLC solutions. Nintendo Life cross-checks the twin-grid orientation; Gameranx and ZeldaCollection cross-check the final dungeon.

### Guardian Scout combat (`scout`)

- https://zeldawiki.wiki/wiki/Guardian_Scout_IV
- https://zeldawiki.wiki/wiki/Test_of_Strength

### Oman Au Shrine (`oman-au`)

- https://zeldawiki.wiki/wiki/Oman_Au_Shrine

### Ja Baij Shrine (`ja-baij`)

- https://zeldawiki.wiki/wiki/Ja_Baij_Shrine

### Owa Daim Shrine (`owa-daim`)

- https://zeldawiki.wiki/wiki/Owa_Daim_Shrine

### Keh Namut Shrine (`keh-namut`)

- https://zeldawiki.wiki/wiki/Keh_Namut_Shrine

### Bosh Kala Shrine (`bosh-kala`)

- https://zeldawiki.wiki/wiki/Bosh_Kala_Shrine

### Ree Dahee Shrine (`ree-dahee`)

- https://www.zeldadungeon.net/wiki/Ree_Dahee_Shrine

### Ha Dahamar Shrine (`ha-dahamar`)

- https://www.gamesradar.com/legend-of-zelda-breath-of-the-wild-shrine-locations-solutions-guide/

- https://zeldawiki.wiki/wiki/Ha_Dahamar_Shrine

### Ta’loh Naeg Shrine (`ta-loh-naeg`)

- https://zeldawiki.wiki/wiki/Ta%27loh_Naeg_Shrine

### Toto Sah Shrine (`toto-sah`)

- https://zeldawiki.wiki/wiki/Toto_Sah_Shrine

### Shee Vaneer Shrine (`shee-vaneer`)

- https://www.nintendolife.com/guides/zelda-breath-of-the-wild-shee-vaneer-and-shee-venath-shrine-answers-and-solutions

### Shee Venath Shrine (`shee-venath`)

- https://www.nintendolife.com/guides/zelda-breath-of-the-wild-shee-vaneer-and-shee-venath-shrine-answers-and-solutions

### Hila Rao Shrine (`hila-rao`)

- https://zeldawiki.wiki/wiki/Hila_Rao_Shrine

### Rota Ooh Shrine (`rota-ooh`)

- https://zeldawiki.wiki/wiki/Rota_Ooh_Shrine

### Wahgo Katta Shrine (`wahgo-katta`)

- https://zeldawiki.wiki/wiki/Wahgo_Katta_Shrine

### Kaam Ya’tak Shrine (`kaam-ya-tak`)

- https://zeldawiki.wiki/wiki/Kaam_Ya%27tak_Shrine

### Mogg Latan Shrine (`mogg-latan`)

- https://zeldawiki.wiki/wiki/Mogg_Latan_Shrine

### Shae Loya Shrine (`shae-loya`)

- https://zeldawiki.wiki/wiki/Shae_Loya_Shrine

### Akh Va’quot Shrine (`akh-va-quot`)

- https://www.zeldadungeon.net/wiki/Akh_Va%27quot_Shrine

### Sha Warvo Shrine (`sha-warvo`)

- https://zeldawiki.wiki/wiki/Sha_Warvo_Shrine

### Kah Okeo Shrine (`kah-okeo`)

- https://zeldawiki.wiki/wiki/Kah_Okeo_Shrine

### Dunba Taag Shrine (`dunba-taag`)

- https://zeldawiki.wiki/wiki/Dunba_Taag_Shrine

### Rin Oyaa Shrine (`rin-oyaa`)

- https://zeldawiki.wiki/wiki/Rin_Oyaa_Shrine

### Myahm Agana Shrine (`myahm-agana`)

- https://zeldawiki.wiki/wiki/Myahm_Agana_Shrine

### Tahno O’ah Shrine (`tahno-o-ah`)

- https://zeldawiki.wiki/wiki/Tahno_O%27ah_Shrine

### Chaas Qeta Shrine (`chaas-qeta`)

- https://zeldawiki.wiki/wiki/Chaas_Qeta_Shrine

### Dow Na’eh Shrine (`dow-na-eh`)

- https://zeldawiki.wiki/wiki/Dow_Na%27eh_Shrine

### Kam Urog Shrine (`kam-urog`)

- https://zeldawiki.wiki/wiki/Kam_Urog_Shrine

### Daka Tuss Shrine (`daka-tuss`)

- https://zeldawiki.wiki/wiki/Daka_Tuss_Shrine

### Kaya Wan Shrine (`kaya-wan`)

- https://zeldawiki.wiki/wiki/Kaya_Wan_Shrine

### Sheh Rata Shrine (`sheh-rata`)

- https://zeldawiki.wiki/wiki/Sheh_Rata_Shrine

### Ne’ez Yohma Shrine (`ne-ez-yohma`)

- https://www.thonky.com/zelda-breath-of-the-wild/shrine/neez-yohma

- https://zeldawiki.wiki/wiki/Ne%27ez_Yohma_Shrine

### Rucco Maag Shrine (`rucco-maag`)

- https://zeldawiki.wiki/wiki/Rucco_Maag_Shrine

### Jee Noh Shrine (`jee-noh`)

- https://zeldawiki.wiki/wiki/Jee_Noh_Shrine

### Kay Noh Shrine (`kay-noh`)

- https://zeldawiki.wiki/wiki/Kay_Noh_Shrine

### Daqo Chisay Shrine (`daqo-chisay`)

- https://zeldawiki.wiki/wiki/Daqo_Chisay_Shrine

### Dako Tah Shrine (`dako-tah`)

- https://zeldawiki.wiki/wiki/Dako_Tah_Shrine

### Kuh Takkar Shrine (`kuh-takkar`)

- https://zeldawiki.wiki/wiki/Kuh_Takkar_Shrine

### Ka’o Makagh Shrine (`ka-o-makagh`)

- https://zeldawiki.wiki/wiki/Ka%27o_Makagh_Shrine

### Shai Utoh Shrine (`shai-utoh`)

- https://zeldawiki.wiki/wiki/Shai_Utoh_Shrine

### Zalta Wa Shrine (`zalta-wa`)

- https://zeldawiki.wiki/wiki/Zalta_Wa_Shrine

### Soh Kofi Shrine (`soh-kofi`)

- https://zeldawiki.wiki/wiki/Soh_Kofi_Shrine

### Tu Ka’loh Shrine (`tu-ka-loh`)

- https://www.thonky.com/zelda-breath-of-the-wild/shrine/tu-kaloh
- https://www.zeldadungeon.net/wiki/Tu_Ka%27loh_Shrine

### From awakening to paraglider (`plateau-route`)

- https://zeldawiki.wiki/wiki/The_Isolated_Plateau

### Blue flame & Camera Rune (`camera-route`)

- https://zeldawiki.wiki/wiki/Locked_Mementos
- https://zeldawiki.wiki/wiki/Ancient_Furnace

### Gathering the Climbing upgrades (`climbing-upgrades`)

- https://zeldawiki.wiki/wiki/Climbing_Set
- https://zeldawiki.wiki/wiki/Great_Fairy_Fountain

### Road to Zora Armor (`zora-route`)

- https://zeldawiki.wiki/wiki/Divine_Beast_Vah_Ruta_%28Quest%29
- https://zeldawiki.wiki/wiki/Reach_Zora%27s_Domain

### Statue & sword photo route (`highland-photos`)

- https://zeldawiki.wiki/wiki/The_Eighth_Heroine
- https://zeldawiki.wiki/wiki/The_Forgotten_Sword

### Meet Teba & board Medoh (`medoh-boarding`)

- https://www.thonky.com/zelda-breath-of-the-wild/divine-beast-vah-medoh

### Vah Medoh · map & five terminals (`medoh-terminals`)

- https://www.thonky.com/zelda-breath-of-the-wild/divine-beast-vah-medoh
- https://zeldacollection.de/en/walkthroughs/breath-of-the-wild/divine-beast-vah-medoh-terminals-and-treasure-chests/

### Left wing · three terminals (`medoh-left`)

- https://www.thonky.com/zelda-breath-of-the-wild/divine-beast-vah-medoh
- https://zeldacollection.de/en/walkthroughs/breath-of-the-wild/divine-beast-vah-medoh-terminals-and-treasure-chests/

### Right wing · two terminals (`medoh-right`)

- https://www.thonky.com/zelda-breath-of-the-wild/divine-beast-vah-medoh
- https://www.mic.com/articles/171339/zelda-breath-of-the-wild-vah-medoh-walkthrough-guide-how-to-complete-the-rito-dungeon

### Windblight Ganon (`windblight`)

- https://www.thonky.com/zelda-breath-of-the-wild/windblight-ganon
- https://zeldawiki.wiki/wiki/Revali%27s_Gale

### Before the Ballad · the other three Divine Beasts (`other-beasts`)

- See the individually sourced child sections: `ruta-entry`, `ruta-dungeon`, `rudania-entry`, `rudania-dungeon`, `naboris-entry`, `naboris-dungeon`.

### Vah Ruta · quest & boarding (`ruta-entry`)

- https://www.thonky.com/zelda-breath-of-the-wild/divine-beast-vah-ruta
- https://zeldawiki.wiki/wiki/Divine_Beast_Vah_Ruta_%28Quest%29

### Vah Ruta · five terminals (`ruta-dungeon`)

- https://www.thonky.com/zelda-breath-of-the-wild/divine-beast-vah-ruta
- https://zeldawiki.wiki/wiki/Divine_Beast_Vah_Ruta

### Waterblight Ganon (`waterblight`)

- https://www.thonky.com/zelda-breath-of-the-wild/waterblight-ganon
- https://zeldawiki.wiki/wiki/Waterblight_Ganon

### Vah Rudania · Goron City & boarding (`rudania-entry`)

- https://www.thonky.com/zelda-breath-of-the-wild/reach-goron-city
- https://zeldawiki.wiki/wiki/Divine_Beast_Vah_Rudania_%28Quest%29

### Vah Rudania · five terminals (`rudania-dungeon`)

- https://www.thonky.com/zelda-breath-of-the-wild/divine-beast-vah-rudania
- https://zeldawiki.wiki/wiki/Divine_Beast_Vah_Rudania

### Fireblight Ganon (`fireblight`)

- https://www.thonky.com/zelda-breath-of-the-wild/fireblight-ganon
- https://zeldawiki.wiki/wiki/Fireblight_Ganon

### Vah Naboris · Thunder Helm & boarding (`naboris-entry`)

- https://zeldawiki.wiki/wiki/Divine_Beast_Vah_Naboris_%28Quest%29
- https://www.thonky.com/zelda-breath-of-the-wild/reach-gerudo-town
- https://zeldawiki.wiki/wiki/Master_Kohga

### Vah Naboris · five terminals (`naboris-dungeon`)

- https://www.thonky.com/zelda-breath-of-the-wild/divine-beast-vah-naboris
- https://zeldawiki.wiki/wiki/Divine_Beast_Vah_Naboris

### Thunderblight Ganon (`thunderblight`)

- https://www.thonky.com/zelda-breath-of-the-wild/thunderblight-ganon
- https://zeldawiki.wiki/wiki/Thunderblight_Ganon

### The Champions’ Ballad · route (`ballad`)

- https://zeldawiki.wiki/wiki/EX_The_Champions%27_Ballad
- https://zeldawiki.wiki/wiki/One-Hit_Obliterator
- https://zeldawiki.wiki/wiki/Master_Cycle_Zero

### Four Plateau trials (`opening-trials`)

- https://zeldawiki.wiki/wiki/EX_The_Champions%27_Ballad

### Yowaka Ita Shrine (`yowaka-ita`)

- https://zeldawiki.wiki/wiki/Yowaka_Ita_Shrine

### Rohta Chigah Shrine (`rohta-chigah`)

- https://zeldawiki.wiki/wiki/Rohta_Chigah_Shrine

### Ruvo Korbah Shrine (`ruvo-korbah`)

- https://zeldawiki.wiki/wiki/Ruvo_Korbah_Shrine

### Etsu Korima Shrine (`etsu-korima`)

- https://zeldawiki.wiki/wiki/Etsu_Korima_Shrine

### Revali’s Song · Gale+ (`revali-song`)

- https://zeldawiki.wiki/wiki/EX_Champion_Revali%27s_Song

### Shira Gomar Shrine (`shira-gomar`)

- https://zeldawiki.wiki/wiki/Shira_Gomar_Shrine
- https://zeldawiki.wiki/wiki/EX_Champion_Revali%27s_Song

### Kiah Toza Shrine (`kiah-toza`)

- https://zeldauniverse.net/guides/breath-of-the-wild/the-champions-ballad/kiah-toza-shrine-master-the-orb/
- https://zeldawiki.wiki/wiki/Kiah_Toza_Shrine

### Noe Rajee Shrine (`noe-rajee`)

- https://zeldawiki.wiki/wiki/Noe_Rajee_Shrine

### Mipha’s Song (`mipha-song`)

- https://zeldawiki.wiki/wiki/EX_Champion_Mipha%27s_Song

### Kee Dafunia Shrine (`kee-dafunia`)

- https://zeldawiki.wiki/wiki/Kee_Dafunia_Shrine

### Sato Koda Shrine (`sato-koda`)

- https://zeldawiki.wiki/wiki/Sato_Koda_Shrine
- https://www.zeldadungeon.net/wiki/Sato_Koda_Shrine

### Mah Eliya Shrine (`mah-eliya`)

- https://zeldawiki.wiki/wiki/Mah_Eliya_Shrine

### Daruk’s Song (`daruk-song`)

- https://zeldawiki.wiki/wiki/EX_Champion_Daruk%27s_Song

### Kamia Omuna Shrine (`kamia-omuna`)

- https://zeldawiki.wiki/wiki/Kamia_Omuna_Shrine

### Sharo Lun Shrine (`sharo-lun`)

- https://zeldawiki.wiki/wiki/Sharo_Lun_Shrine

### Rinu Honika Shrine (`rinu-honika`)

- https://zeldawiki.wiki/wiki/Rinu_Honika_Shrine

### Urbosa’s Song (`urbosa-song`)

- https://zeldawiki.wiki/wiki/EX_Champion_Urbosa%27s_Song

### Keive Tala Shrine (`keive-tala`)

- https://zeldauniverse.net/guides/breath-of-the-wild/the-champions-ballad/keive-tala-shrine-big-or-small/
- https://zeldawiki.wiki/wiki/Keive_Tala_Shrine

### Takama Shiri Shrine (`takama-shiri`)

- https://www.zeldadungeon.net/wiki/Takama_Shiri_Shrine
- https://zeldauniverse.net/guides/breath-of-the-wild/the-champions-ballad/takama-shiri-shrine-dual-purpose/

### Kihiro Moh Shrine (`kihiro-moh`)

- https://zeldawiki.wiki/wiki/Kihiro_Moh_Shrine

### Final Trial · four locks (`final-trial`)

- https://zeldawiki.wiki/wiki/Final_Trial
- https://gameranx.com/features/id/131779/article/breath-of-the-wild-champions-ballad-final-trial-dungeon-guide/

### Front left · electrical chamber (`final-electric`)

- https://gameranx.com/features/id/131779/article/breath-of-the-wild-champions-ballad-final-trial-dungeon-guide/
- https://zeldacollection.de/en/walkthroughs/breath-of-the-wild/the-final-trial-monk-maz-koshia-and-master-cycle-zero/

### Front right · fire chamber (`final-fire`)

- https://gameranx.com/features/id/131779/article/breath-of-the-wild-champions-ballad-final-trial-dungeon-guide/
- https://zeldacollection.de/en/walkthroughs/breath-of-the-wild/the-final-trial-monk-maz-koshia-and-master-cycle-zero/

### Rear left · water chamber (`final-water`)

- https://zeldacollection.de/en/walkthroughs/breath-of-the-wild/the-final-trial-monk-maz-koshia-and-master-cycle-zero/
- https://gameranx.com/features/id/131779/article/breath-of-the-wild-champions-ballad-final-trial-dungeon-guide/

### Rear right · wind chamber (`final-wind`)

- https://gameranx.com/features/id/131779/article/breath-of-the-wild-champions-ballad-final-trial-dungeon-guide/
- https://zeldacollection.de/en/walkthroughs/breath-of-the-wild/the-final-trial-monk-maz-koshia-and-master-cycle-zero/

### Monk Maz Koshia · final battle (`maz-koshia`)

- https://zeldawiki.wiki/wiki/Monk_Maz_Koshia
- https://zeldacollection.de/en/walkthroughs/breath-of-the-wild/the-final-trial-monk-maz-koshia-and-master-cycle-zero/

## Reader organization · 7 December 2026

The 91 native sections and all 42 shrine solutions remain available through one reader. Shrines are associated with route chapters, including the two southern Faron shrines in Across Faron. Gale+ and Master Cycle are separate outcomes. The Ballad overview retains its instructions; its formerly nested branches are now attached to the appropriate outcome. Meaningful milestones reference walkthrough sections directly, without checkboxes for puzzle instructions. Historical combined completion/skip states migrate to both rewards.


## Contextual depth audit · 9 December 2026

All 26 objectives and all 93 native walkthroughs were reviewed for entry directions, equipment, progression gates, puzzle sequences and acquisition outcomes. The 42 base checklist solutions and 16 DLC solutions retain their scope; the other reference-map shrines are named navigation points, not unimplemented puzzle promises. [assets/data/content-audit.json](assets/data/content-audit.json) records every section, its sources, contextual assumptions, selected gathering coordinates and the final UX review.

The shared Reference library contains 51 concise entries in five categories. Recipes, ingredients, named farming patches, movement/rune mechanics, armor upgrades and combat strategies open the same reader from prose or the library. Existing source sections and six schematic diagrams remain local. Shrine names open their native solution; material names open gathering instructions. Sources stay optional attribution.

Corrections and additions include Tahno O’ah’s actual eastward search beyond Madorna’s aligned cedars; Clavia’s daytime position behind the dye shop; a bow and ordinary arrows before Teba’s test; a Warm Doublet approach without assuming Cryonis; cold-protection alternatives while wearing loaned Snow Boots; and full Zora/Stealth upgrade tiers. No instruction-level checklists were added. Existing material, shrine, vessel and objective identifiers are preserved.

### New supporting research

- [Nintendo’s Eldin field notes](https://www.nintendo.com/ph/zelda/botw/discovery/eldin.html): volcanic air versus heat, fireproof ingredients, lizards, armor and climbing rests.
- [Tekkub’s game-derived cooking tables](https://tekkub.github.io/botw-cooking/): normal-cook ingredient potency, stamina/yellow-wheel recovery, protection levels and duration. Endura Carrots restore all permanent stamina plus 0.4 yellow wheel each; ordinary Stamella Shrooms use the nonlinear Energizing table. Four Fleet-Lotus Seeds or Swift Violets give level 3 speed. Two peppers give level 1 cold resistance for five minutes; three Sunshrooms give level 2 for 7:30. Critical-cook bonuses are explicitly excluded from the stated normal results.
- [Secret of the Cedars](https://www.zeldadungeon.net/wiki/Secret_of_the_Cedars) and [cross-check](https://zeldacentral.com/games/breath-of-the-wild/shrine-quests/secret-of-the-cedars/): clue, NPC and entrance directions.
- [Toren’s donation](https://www.zeldadungeon.net/wiki/A_Gift_for_the_Great_Fairy): optional quest, 500 rupees, approach and return conversation. No Camera or Pikango quest prerequisite is imposed.
- [Thonky’s Bomb Trial](https://www.thonky.com/zelda-breath-of-the-wild/bomb-trial): rune selection, placement, throwing and detonation. Other recurring mechanics retain their individual wiki sources in `reference-data.js`.

### Route accuracy and presentation

[assets/data/route-audit.json](assets/data/route-audit.json) records the source units and selected road rails. Roads follow game-authored RoutePoint curves and junctions. Dotted off-road approaches/climbs are labeled approximate; blue dashed legs are activated-waypoint fast travel. Rito’s lake crossing uses the four bridge object placements. The Hateno furnace, Kaneli and Benja use object-derived positions. Wilderness and cliff legs are approaches, not precise trails. Ingredient pins identify representative source spawns; availability and drops vary.

Long DLC objectives show their overland stages. Dedicated song readers provide the local trial routes and shrine readers explain ring starts, triggers and rematches; a shrine pin is not falsely represented as its ring-course start. Divine Beast and Final Trial interiors use native instructions and schematic diagrams instead of invented overworld paths. Regional travel may require reaching or activating a warp point first, as the stop instructions state.

### Final UX review

The primary overview geometry and chapter progress model are preserved. One full-screen reader replaces nested walkthrough accordions at every width; contextual readers keep separate history snapshots, even when the same entry appears twice. The pinned header and bottom parent action dismiss one level, restoring scroll, attribution disclosure, overview category/chapter state and map camera. A normal reload restores the final local snapshot for the same browser-history entry, avoiding Chrome’s older pre-pagehide history snapshot.

Removed redundant section-map buttons, duplicate non-milestone detail links and a redundant Read action back to an objective already underneath its map. Root views show Route/Reference/Map; contextual views replace that footer rather than adding another bar. Sources are the only remaining reader accordion. Materials live in their shared upgrade readers. Required progression remains independent of reading and skipped optional/DLC outcomes.

The [Tabantha Tower](https://www.thonky.com/zelda-breath-of-the-wild/tabantha-tower) malice approach and [Gerudo Tower](https://www.thonky.com/zelda-breath-of-the-wild/gerudo-tower) mining elevator now have contextual native instructions. The highlands route approaches via Kara Kara Bazaar instead of suggesting a direct ascent from the town gate.
