const REFERENCE_DATA = {
  "entries": {
    "cooking": {
      "title": "Cooking & elixirs",
      "category": "Movement & equipment",
      "intro": "Use a lit cooking pot, not an ordinary campfire. Meals and elixirs keep their effects in your pouch until eaten.",
      "sections": [],
      "steps": [
        "Open the Materials inventory with +. Select an ingredient, choose Hold and add up to five items. Close the inventory while standing beside the pot, then choose Cook. If its fire is out, ignite the wood beneath it with a torch, fire arrow or flint struck by a metal weapon.",
        "For a meal, use edible plants, mushrooms, fruit, meat or fish. For an elixir, combine a suitable insect or lizard with at least one monster part. Do not mix critters into an ordinary meal.",
        "Use ingredients with one effect. Mixing speed, cold, stamina or other different effects cancels the bonus. A second timed meal replaces your current timed food effect. Enduring stamina recovery is immediate and does not occupy that timer.",
        "Save scarce upgrade materials before making elixirs. Hearts, effect strength and duration are separate: adding more ingredients does not guarantee a stronger effect. The recipes here give normal-cook results; critical cooks may improve them."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Cooking_in_Breath_of_the_Wild",
        "https://tekkub.github.io/botw-cooking/"
      ],
      "related": [],
      "locations": []
    },
    "recipe-enduring": {
      "title": "Enduring carrot dish",
      "category": "Recipes",
      "intro": "One cooked Endura Carrot refills every permanent green stamina wheel and adds ⅖ of a temporary yellow wheel.",
      "sections": [
        {
          "title": "Ingredients",
          "items": [
            "[[reference:endura-carrot|1 Endura Carrot]]"
          ]
        },
        {
          "title": "Prepare & use",
          "body": "Cook the carrot alone in a lit cooking pot. Eat from the Food inventory while climbing, swimming or gliding, before stamina runs out. Yellow stamina is consumed after green stamina and does not regenerate."
        },
        {
          "title": "A longer crossing",
          "body": "Five Endura Carrots in one dish refill green stamina and add two full yellow wheels. For repeated refills, five separate one-carrot dishes are usually more efficient."
        }
      ],
      "steps": [],
      "sources": [
        "https://tekkub.github.io/botw-cooking/enduras/",
        "https://zeldawiki.wiki/wiki/Cooking_in_Breath_of_the_Wild"
      ],
      "related": [],
      "locations": []
    },
    "recipe-energizing": {
      "title": "Energizing mushroom skewer",
      "category": "Recipes",
      "intro": "An early-game green-stamina refill using common mushrooms. This restores stamina; it does not increase your permanent capacity.",
      "sections": [
        {
          "title": "Ingredients",
          "items": [
            "[[reference:stamella-shroom|4 Stamella Shrooms]] → one green wheel restored.",
            "[[reference:stamella-shroom|5 Stamella Shrooms]] → one wheel plus ⅖ restored."
          ]
        },
        {
          "title": "Prepare & use",
          "body": "Cook only the mushrooms together in a cooking pot. Eat while the wheel is partly empty: recovery beyond your current green capacity is wasted. For a full three-wheel refill later, cook three Staminoka Bass together."
        }
      ],
      "steps": [],
      "sources": [
        "https://tekkub.github.io/botw-cooking/stamina/",
        "https://zeldawiki.wiki/wiki/Cooking_in_Breath_of_the_Wild"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "staminoka-bass"
        },
        {
          "kind": "reference",
          "id": "recipe-enduring"
        }
      ],
      "locations": []
    },
    "recipe-speed": {
      "title": "Hasty meal · level 3",
      "category": "Recipes",
      "intro": "Four Fleet-Lotus Seeds or four Swift Violets give level 3 movement speed for four minutes in a normal cook.",
      "sections": [
        {
          "title": "Ingredients",
          "items": [
            "[[reference:fleet-lotus|4 Fleet-Lotus Seeds]] or [[reference:swift-violet|4 Swift Violets]]."
          ]
        },
        {
          "title": "Prepare",
          "body": "Cook all four together. Do not add a different-effect ingredient. Rushrooms and Swift Carrots are weaker: four of either do not reach level 3."
        },
        {
          "title": "Thirty-minute option",
          "body": "Add one [[reference:dragon-horns|dragon horn shard]] as the fifth ingredient. A horn extends this timed meal to 30 minutes. Horn farming is optional; the ordinary recipe is enough to travel efficiently."
        }
      ],
      "steps": [],
      "sources": [
        "https://tekkub.github.io/botw-cooking/speed/",
        "https://tekkub.github.io/botw-cooking/time-boosts/"
      ],
      "related": [],
      "locations": []
    },
    "recipe-cold": {
      "title": "Cold protection recipes",
      "category": "Recipes",
      "intro": "Use a spicy meal for snowy terrain. One level handles mild cold; Hebra’s high slopes and Gerudo Highlands can require two.",
      "sections": [
        {
          "title": "Level 1 · five minutes",
          "body": "[[reference:spicy-pepper|2 Spicy Peppers]] cooked together. Pair this meal with the Warm Doublet for two total protection levels."
        },
        {
          "title": "Level 2 · seven minutes thirty",
          "body": "[[reference:sunshroom|3 Sunshrooms]] cooked together. This gives both levels without using a warm armor slot—useful while wearing loaned Snow Boots."
        },
        {
          "title": "Use",
          "body": "Eat immediately before entering the cold area. Cold-resistant armor and a spicy meal can combine; two separate meals cannot. Snow Boots and Sand Boots are movement equipment, not temperature protection."
        }
      ],
      "steps": [],
      "sources": [
        "https://tekkub.github.io/botw-cooking/cold-resist/",
        "https://zeldawiki.wiki/wiki/Cold_Resistance"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "temperature"
        }
      ],
      "locations": []
    },
    "recipe-heat": {
      "title": "Heat protection · level 2",
      "category": "Recipes",
      "intro": "Three Chillshrooms cooked together give level 2 Heat Resistance for seven minutes thirty. Use this for desert daytime heat, not Death Mountain’s burning air.",
      "sections": [
        {
          "title": "Ingredients",
          "items": [
            "[[reference:chillshroom|3 Chillshrooms]]"
          ]
        },
        {
          "title": "Prepare & use",
          "body": "Cook them together with no conflicting-effect ingredients. Eat before the temperature gauge enters the hot zone. Shade and nighttime reduce desert heat, but nights can become cold. A new timed food replaces this effect."
        },
        {
          "title": "Before entering Gerudo Town",
          "body": "The Gerudo outfit provides one level of Heat Resistance as a full set. Have a chilly meal ready for more severe heat or when swapping pieces."
        }
      ],
      "steps": [],
      "sources": [
        "https://tekkub.github.io/botw-cooking/heat-resist/",
        "https://zeldawiki.wiki/wiki/Heat_Resistance"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "temperature"
        }
      ],
      "locations": []
    },
    "recipe-fireproof": {
      "title": "Fireproof Elixir",
      "category": "Recipes",
      "intro": "Flame Guard prevents Link igniting in Eldin’s volcanic air. It is a different effect from desert Heat Resistance.",
      "sections": [
        {
          "title": "Level 1",
          "body": "[[reference:fireproof-lizard|1 Fireproof Lizard]] plus one ordinary monster part, such as a Bokoblin Horn. Cook in a pot."
        },
        {
          "title": "Level 2",
          "body": "Cook four Smotherwing Butterflies with one monster part. Alternatively, combine one level of Flame Guard armor with a level 1 elixir."
        },
        {
          "title": "Buy instead",
          "body": "Gaile outside Foothill Stable sells one for 60 rupees, two for 110 or three for 150. Use the first to reach [[reference:farm-fireproof-mine|Southern Mine]] and collect ten Fireproof Lizards for Kima’s armor exchange."
        }
      ],
      "steps": [],
      "sources": [
        "https://www.nintendo.com/ph/zelda/botw/discovery/eldin.html",
        "https://zeldawiki.wiki/wiki/Fireproof_Elixir"
      ],
      "related": [],
      "locations": []
    },
    "endura-carrot": {
      "title": "Endura Carrots",
      "category": "Ingredients & materials",
      "intro": "Look around the outer clearing of Cotera’s fountain, uphill from Ta’loh Naeg Shrine. The carrots can be gathered without paying the fairy. Another patch surrounds Satori Mountain’s cherry tree.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "Cook one carrot per dish for repeated full green-stamina refills; use five only when two yellow wheels matter."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Endura_Carrot",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "farm-endura-cotera"
        },
        {
          "kind": "reference",
          "id": "farm-endura-satori"
        }
      ],
      "locations": [
        {
          "label": "Cotera woodland",
          "xy": [
            1977.61,
            -824.6
          ],
          "instruction": "Search this representative Endura Carrot placement; nearby spawns vary.",
          "sourceActor": "Item_Plant_Q"
        },
        {
          "label": "Satori Mountain cherry tree",
          "xy": [
            -2307.93,
            -526.67
          ],
          "instruction": "Search this representative Endura Carrot placement; nearby spawns vary.",
          "sourceActor": "Item_Plant_Q"
        }
      ],
      "art": "endura-carrot"
    },
    "stamella-shroom": {
      "title": "Stamella Shrooms",
      "category": "Ingredients & materials",
      "intro": "Search at tree bases in the Forest of Spirits on the Great Plateau and the woods around Kakariko. Pick the green-topped Stamella variety, not a different-effect mushroom.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "Four cooked together refill one green wheel. A single cooked mushroom restores only ⅕."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Stamella_Shroom",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Plateau woodland",
          "xy": [
            -1458.73,
            -1790.97
          ],
          "instruction": "Search this representative Stamella Shroom placement; nearby spawns vary.",
          "sourceActor": "Item_Mushroom_A"
        },
        {
          "label": "Kakariko woodland",
          "xy": [
            1776.8,
            -981.96
          ],
          "instruction": "Search this representative Stamella Shroom placement; nearby spawns vary.",
          "sourceActor": "Item_Mushroom_A"
        }
      ],
      "art": "stamella-shroom"
    },
    "fleet-lotus": {
      "title": "Fleet-Lotus Seeds",
      "category": "Ingredients & materials",
      "intro": "Look for lily pads in shallow pools of Lanayru Wetlands, west of Zora’s Domain. Wade near the seed pods and collect them; use Cryonis to rest if deeper water drains stamina.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "Four seeds give level 3 Hasty food. Avoid cooking these with stamina or temperature ingredients."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Fleet-Lotus_Seeds",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Lanayru Wetlands shallows",
          "xy": [
            1516.88,
            85.6
          ],
          "instruction": "Search this representative Fleet-Lotus Seeds placement; nearby spawns vary.",
          "sourceActor": "Item_Fruit_E"
        },
        {
          "label": "Dueling Peaks shallows",
          "xy": [
            456.27,
            -2007.45
          ],
          "instruction": "Search this representative Fleet-Lotus Seeds placement; nearby spawns vary.",
          "sourceActor": "Item_Fruit_E"
        }
      ],
      "art": "fleet-lotus"
    },
    "swift-violet": {
      "title": "Swift Violets",
      "category": "Ingredients & materials",
      "intro": "These purple flowers grow on cliff faces, particularly in Tabantha and the Gerudo Highlands. Begin from a ledge above a flower when possible, glide down to it, then return to safe footing.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "They are strong speed ingredients. Do not spend stamina recklessly gathering them before carrying a refill."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Swift_Violet",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Tabantha cliff faces",
          "xy": [
            -3136.51,
            1007.05
          ],
          "instruction": "Search this representative Swift Violet placement; nearby spawns vary.",
          "sourceActor": "Item_Plant_O"
        },
        {
          "label": "Hyrule Ridge cliffs",
          "xy": [
            -1928.79,
            -451.5
          ],
          "instruction": "Search this representative Swift Violet placement; nearby spawns vary.",
          "sourceActor": "Item_Plant_O"
        }
      ],
      "art": "swift-violet"
    },
    "spicy-pepper": {
      "title": "Spicy Peppers",
      "category": "Ingredients & materials",
      "intro": "On the Great Plateau, check the warm edge of the snowy Mount Hylia area and the Old Man’s cabin garden. Gather peppers before entering the snow; the thermometer shows when protection becomes necessary.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "Two peppers cooked together give five minutes of level 1 Cold Resistance. Simply roasting them does not create that buff."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Spicy_Pepper",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Plateau cold-border peppers",
          "xy": [
            -1451.7,
            -1786.44
          ],
          "instruction": "Search this representative Spicy Pepper placement; nearby spawns vary.",
          "sourceActor": "Item_Fruit_I"
        },
        {
          "label": "Old Man’s cabin vicinity",
          "xy": [
            -784.2,
            -2254.4
          ],
          "instruction": "Search this representative Spicy Pepper placement; nearby spawns vary.",
          "sourceActor": "Item_Fruit_I"
        }
      ],
      "art": "spicy-pepper"
    },
    "sunshroom": {
      "title": "Sunshrooms",
      "category": "Ingredients & materials",
      "intro": "Gather orange-red Sunshrooms at tree bases in Tabantha’s woodland and the lower Hebra foothills. Use the [[reference:farm-sunshroom-rito|Tabantha woodland patch]] before attempting the colder high ground.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "Three cooked together give level 2 Cold Resistance. These are mushrooms for meals, not insects for elixirs."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Sunshroom",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Tabantha woodland",
          "xy": [
            -3643.01,
            1823.43
          ],
          "instruction": "Search this representative Sunshroom placement; nearby spawns vary.",
          "sourceActor": "Item_Mushroom_C"
        },
        {
          "label": "Hebra foothills",
          "xy": [
            -3642.52,
            1823.85
          ],
          "instruction": "Search this representative Sunshroom placement; nearby spawns vary.",
          "sourceActor": "Item_Mushroom_C"
        }
      ],
      "art": "sunshroom"
    },
    "chillshroom": {
      "title": "Chillshrooms",
      "category": "Ingredients & materials",
      "intro": "Look beneath trees in Hebra and on cold Mount Lanayru slopes. Wear cold protection while gathering. Blue Chillshrooms provide protection against heat after cooking, despite growing in cold places.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "Three make a level 2 chilly meal. The resulting meal will not prevent burning on Death Mountain."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Chillshroom",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Hebra forest",
          "xy": [
            -2043.23,
            2459.68
          ],
          "instruction": "Search this representative Chillshroom placement; nearby spawns vary.",
          "sourceActor": "Item_Mushroom_B"
        },
        {
          "label": "Mount Lanayru slopes",
          "xy": [
            3501.32,
            -1322.65
          ],
          "instruction": "Search this representative Chillshroom placement; nearby spawns vary.",
          "sourceActor": "Item_Mushroom_B"
        }
      ],
      "art": "chillshroom"
    },
    "keese-wings": {
      "title": "Keese Wings",
      "category": "Ingredients & materials",
      "intro": "Ordinary Keese fly around caves and emerge at night. Shoot individual bats before they reach you, then collect their drops from the ground. Leave a swarm if it is unsafe to fight.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "The Climbing Set needs nine regular wings across all three first upgrades. Electric and Ice Keese Wings do not substitute."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Keese",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Dueling Peaks cave approach",
          "xy": [
            863.3,
            -1690.53
          ],
          "instruction": "Search this representative Keese placement; nearby spawns vary.",
          "sourceActor": "Enemy_Keese"
        },
        {
          "label": "Plateau woodland at dusk",
          "xy": [
            -964.2,
            -1609.9
          ],
          "instruction": "Search this representative Keese placement; nearby spawns vary.",
          "sourceActor": "Enemy_Keese_Swarm_AllDay"
        }
      ]
    },
    "electric-keese": {
      "title": "Electric Keese Wings",
      "category": "Ingredients & materials",
      "intro": "Search Gerudo Desert and canyon approaches at night. Keep outside their electrical aura and use arrows rather than close melee. Collect drops after the bat is down.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "The three second-star Climbing upgrades need fifteen Electric Keese Wings total. Farming is safer before spending food effects on the highlands trip."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Electric_Keese",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Gerudo Desert",
          "xy": [
            -3933.68,
            -2332.47
          ],
          "instruction": "Search this representative Electric Keese placement; nearby spawns vary.",
          "sourceActor": "Enemy_Keese_Electric_AllDay"
        },
        {
          "label": "Gerudo Canyon",
          "xy": [
            -3933.99,
            -2330.71
          ],
          "instruction": "Search this representative Electric Keese placement; nearby spawns vary.",
          "sourceActor": "Enemy_Keese_Electric_AllDay"
        }
      ]
    },
    "hightail-lizard": {
      "title": "Hightail Lizards",
      "category": "Ingredients & materials",
      "intro": "Crouch toward lizards in grass, or cut grass and immediately collect one that appears. Lifting a small rock can reveal one; grab it before it runs. Stealth clothing helps.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "Reserve fifteen for the Climbing upgrades. Beedle also sells them at Lakeside and South Akkala Stables for 10 rupees each; stock is limited."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Hightail_Lizard",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js",
        "https://www.zeldadungeon.net/wiki/Hightail_Lizard"
      ],
      "related": [],
      "locations": [
        {
          "label": "Kakariko grass",
          "xy": [
            3381.02,
            -2115.76
          ],
          "instruction": "Search this representative Hightail Lizard placement; nearby spawns vary.",
          "sourceActor": "Animal_Insect_S"
        },
        {
          "label": "Dueling Peaks grass",
          "xy": [
            3381.02,
            -2115.76
          ],
          "instruction": "Search this representative Hightail Lizard placement; nearby spawns vary.",
          "sourceActor": "Animal_Insect_S"
        }
      ]
    },
    "blue-nightshade": {
      "title": "Blue Nightshade",
      "category": "Ingredients & materials",
      "intro": "Look in shaded woodland around Kakariko and along the path toward Cotera. The blue glowing blossoms are easiest to see at night; they are plants and do not flee.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "The complete Stealth Set uses twenty-four across the first two upgrade tiers. Do not spend your upgrade supply on sneaky meals."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Blue_Nightshade",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Kakariko woodland",
          "xy": [
            1723.62,
            -996.66
          ],
          "instruction": "Search this representative Blue Nightshade placement; nearby spawns vary.",
          "sourceActor": "Item_Plant_I"
        },
        {
          "label": "Cotera approach",
          "xy": [
            1860.79,
            -832.23
          ],
          "instruction": "Search this representative Blue Nightshade placement; nearby spawns vary.",
          "sourceActor": "Item_Plant_I"
        }
      ]
    },
    "sunset-firefly": {
      "title": "Sunset Fireflies",
      "category": "Ingredients & materials",
      "intro": "Visit Kakariko after dark. Crouch and approach the glowing insects slowly, then collect them at close range. Sprinting or swinging a weapon scares nearby fireflies away.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "Fifteen are needed for all three second-star Stealth upgrades. They are elixir critters, not ordinary meal ingredients."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Sunset_Firefly",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Kakariko Village at night",
          "xy": [
            1895.45,
            -997.72
          ],
          "instruction": "Search this representative Sunset Firefly placement; nearby spawns vary.",
          "sourceActor": "Animal_Insect_E"
        },
        {
          "label": "Lanayru Wetlands at night",
          "xy": [
            945.65,
            -260.73
          ],
          "instruction": "Search this representative Sunset Firefly placement; nearby spawns vary.",
          "sourceActor": "Animal_Insect_E"
        }
      ]
    },
    "hyrule-bass": {
      "title": "Hyrule Bass",
      "category": "Ingredients & materials",
      "intro": "Swim slowly toward fish in safe ponds, or shoot from the bank and collect the floating fish. Watch the current and stamina before entering a river; Cryonis gives a resting point.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "Fifteen are needed across all three second-star Zora upgrades. Hyrule Bass do not restore stamina when cooked; Staminoka Bass are a different species."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Hyrule_Bass",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Plateau pond",
          "xy": [
            -895.69,
            -1890.86
          ],
          "instruction": "Search this representative Hyrule Bass placement; nearby spawns vary.",
          "sourceActor": "Animal_Fish_A"
        },
        {
          "label": "Dueling Peaks river",
          "xy": [
            996.81,
            -1759.89
          ],
          "instruction": "Search this representative Hyrule Bass placement; nearby spawns vary.",
          "sourceActor": "Animal_Fish_A"
        }
      ]
    },
    "staminoka-bass": {
      "title": "Staminoka Bass",
      "category": "Ingredients & materials",
      "intro": "Use the Camera’s species label or the inventory name to distinguish them from Hyrule Bass. Approach fish quietly from a bank or a Cryonis platform rather than exhausting stamina in open water.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "One cooked bass restores one green wheel. Three cooked together refill the maximum three wheels."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Staminoka_Bass",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [],
      "locations": [
        {
          "label": "Lanayru water",
          "xy": [
            2077.09,
            5.11
          ],
          "instruction": "Search this representative Staminoka Bass placement; nearby spawns vary.",
          "sourceActor": "Animal_Fish_L"
        },
        {
          "label": "Hyrule Ridge water",
          "xy": [
            -1806.93,
            -1473.26
          ],
          "instruction": "Search this representative Staminoka Bass placement; nearby spawns vary.",
          "sourceActor": "Animal_Fish_L"
        }
      ]
    },
    "fireproof-lizard": {
      "title": "Fireproof Lizards",
      "category": "Ingredients & materials",
      "intro": "At Southern Mine, crouch near ground lizards and lift small rocks. Keep Flame Guard active throughout the search. Start Kima’s Fireproof Lizard Roundup before handing in ten.",
      "sections": [
        {
          "title": "Use & gathering",
          "body": "One lizard plus a monster part makes a level 1 elixir. Keep ten for Kima if you want to avoid buying the armor."
        },
        {
          "title": "Returning later",
          "body": "Collected plants and small wildlife do not instantly refill when you reload or rest. Visit other areas and return later. Enemy camps normally repopulate at a Blood Moon; ingredient respawning follows separate rules."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Fireproof_Lizard",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "farm-fireproof-mine"
        }
      ],
      "locations": [
        {
          "label": "Southern Mine rocks",
          "xy": [
            1634.37,
            1953.27
          ],
          "instruction": "Search this representative Fireproof Lizard placement; nearby spawns vary.",
          "sourceActor": "Animal_Insect_X"
        }
      ]
    },
    "lizalfos-parts": {
      "title": "Lizalfos Horns & Talons",
      "category": "Ingredients & materials",
      "intro": "Hunt Lizalfos along the road from Inogo Bridge to Zora’s Domain. Use cover against arrow sentries and avoid being surrounded.",
      "sections": [
        {
          "title": "Required totals",
          "body": "The complete Zora Set needs nine Lizalfos Horns for ★ and fifteen Talons for ★★. They are separate drops; having enough horns does not mean you have enough talons."
        },
        {
          "title": "Fight & collect",
          "body": "Sidestep their tongue and lunging attacks, then strike during recovery. Use arrows to stagger an exposed head. Pick up drops before leaving the area; many camps can be revisited after a Blood Moon."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Lizalfos_Horn",
        "https://zeldawiki.wiki/wiki/Lizalfos_Talon"
      ],
      "related": [],
      "locations": []
    },
    "farm-endura-cotera": {
      "title": "Cotera carrot clearing",
      "category": "Ingredient locations",
      "intro": "A practical gathering stop for Endura Carrots.",
      "sections": [],
      "steps": [
        "Activate Ta’loh Naeg Shrine above Kakariko. Follow the uphill woodland path northeast from the shrine toward Cotera’s giant flower bud.",
        "Circle the outside of the clearing and collect the orange carrots from the ground. You need not pay Cotera to harvest them. Cook one per dish at a village pot."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Endura_Carrot",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "endura-carrot"
        }
      ],
      "locations": [
        {
          "label": "Cotera woodland",
          "xy": [
            1977.61,
            -824.6
          ],
          "instruction": "Search this representative Endura Carrot placement; nearby spawns vary.",
          "sourceActor": "Item_Plant_Q"
        }
      ]
    },
    "farm-endura-satori": {
      "title": "Satori cherry-tree patch",
      "category": "Ingredient locations",
      "intro": "A practical gathering stop for Endura Carrots.",
      "sections": [],
      "steps": [
        "Start at Mogg Latan Shrine on Satori Mountain. Climb or walk up to the summit’s large cherry tree and pond.",
        "Search around the tree’s grassy base for Endura Carrots. Use Magnesis nearby for the Ancient Bridle’s buried EX chest if you own the DLC."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Endura_Carrot",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "endura-carrot"
        }
      ],
      "locations": [
        {
          "label": "Satori Mountain cherry tree",
          "xy": [
            -2307.93,
            -526.67
          ],
          "instruction": "Search this representative Endura Carrot placement; nearby spawns vary.",
          "sourceActor": "Item_Plant_Q"
        }
      ]
    },
    "farm-sunshroom-rito": {
      "title": "Tabantha woodland Sunshrooms",
      "category": "Ingredient locations",
      "intro": "A practical gathering stop for Sunshrooms.",
      "sections": [],
      "steps": [
        "From Tabantha’s road network, enter the woodland around the marked patch south of the snowy Hebra highlands. Check tree bases for Sunshrooms.",
        "Gather at least three, return to a lit cooking pot, then make the level 2 cold-protection recipe. If snow has already made Link shiver, use a level 1 spicy meal plus the Warm Doublet while gathering."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Sunshroom",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "sunshroom"
        }
      ],
      "locations": [
        {
          "label": "Tabantha woodland",
          "xy": [
            -3643.01,
            1823.43
          ],
          "instruction": "Search this representative Sunshroom placement; nearby spawns vary.",
          "sourceActor": "Item_Mushroom_C"
        }
      ]
    },
    "farm-fireproof-mine": {
      "title": "Southern Mine lizard gathering",
      "category": "Ingredient locations",
      "intro": "A practical gathering stop for Fireproof Lizards.",
      "sections": [],
      "steps": [
        "Buy Fireproof Elixir from Gaile at Foothill Stable. Follow the Death Mountain road past its warning sign to Southern Mine, keeping the elixir active.",
        "Speak to Kima among the workers to start Fireproof Lizard Roundup. Crouch toward lizards and lift the mine’s small rocks; immediately pick up any exposed lizard.",
        "Give Kima ten Fireproof Lizards for the Flamebreaker Armor. Equip it before your elixir runs out. For more severe volcanic heat, add a level 1 elixir or another Flamebreaker piece."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Fireproof_Lizard",
        "https://github.com/MrCheeze/botw-object-map/blob/gh-pages/map_locations.js"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "fireproof-lizard"
        }
      ],
      "locations": [
        {
          "label": "Southern Mine rocks",
          "xy": [
            1634.37,
            1953.27
          ],
          "instruction": "Search this representative Fireproof Lizard placement; nearby spawns vary.",
          "sourceActor": "Animal_Insect_X"
        }
      ]
    },
    "temperature": {
      "title": "Cold, heat & volcanic air",
      "category": "Movement & equipment",
      "intro": "Check the thermometer and environmental effect icons. Desert heat and volcanic burning need different protection.",
      "sections": [
        {
          "title": "Snow",
          "body": "Cold Resistance comes from warm clothing and spicy meals. Mild cold needs one level; severe cold needs two. Warm Doublet and Snowquill Tunic occupy the same torso slot. Snow Boots provide no warmth."
        },
        {
          "title": "Desert",
          "body": "Heat Resistance comes from chilly meals or suitable clothing. The complete Gerudo outfit gives one level; desert nights may require cold protection instead."
        },
        {
          "title": "Volcano",
          "body": "Flame Guard comes from Fireproof Elixir or Flamebreaker pieces. A chilly meal does not stop spontaneous burning. Wooden equipment and drawn Bomb Arrows can ignite; use Remote Bombs in volcanic air."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Temperature",
        "https://www.nintendo.com/ph/zelda/botw/discovery/eldin.html"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "recipe-cold"
        },
        {
          "kind": "reference",
          "id": "recipe-heat"
        },
        {
          "kind": "reference",
          "id": "recipe-fireproof"
        }
      ],
      "locations": []
    },
    "stamina-use": {
      "title": "Climbing, gliding & stamina",
      "category": "Movement & equipment",
      "intro": "Walk on slopes and rest on ledges whenever possible. A full green wheel before a difficult crossing is more valuable than rushing.",
      "sections": [],
      "steps": [
        "Climb with the left stick; jumping spends substantially more stamina than steady climbing. Pause on a wall to inspect your route: remaining still does not drain stamina. Find a ledge broad enough to stand on and refill.",
        "Eat a stamina dish from the inventory before the wheel empties. The inventory pauses normal gameplay, including during climbing, swimming and gliding. Do not wait until you have already fallen or started drowning.",
        "Rain makes ordinary climbing slippery. Wait under shelter or at a fire, find a walkable slope or use Revali’s Gale. Climbing armor improves speed but does not stop rain slipping.",
        "Open the paraglider with X while airborne. Land on intermediate ledges to refill rather than assuming one glide can span a whole valley. Three green wheels require ten purchased vessels; yellow food wheels are temporary."
      ],
      "sources": [
        "https://www.nintendo.com/ph/zelda/botw/discovery/eldin.html",
        "https://zeldawiki.wiki/wiki/Stamina_Wheel"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "recipe-enduring"
        }
      ],
      "locations": []
    },
    "shield-surfing": {
      "title": "Shield surfing",
      "category": "Movement & equipment",
      "intro": "Use a durable shield to descend snow or sand without spending running stamina.",
      "sections": [],
      "steps": [
        "Equip a shield. Hold ZL, jump with X and press A while airborne. On a slope, steer with the left stick; jump with X to clear small obstacles.",
        "Surfing on rock or ordinary ground wears the shield down and it can break mid-descent. Snow and sand avoid the usual terrain wear. Stop before cliffs or switch to the paraglider when airborne."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Shield_Surfing"
      ],
      "related": [],
      "locations": []
    },
    "bullet-time": {
      "title": "Aerial bow aiming",
      "category": "Movement & equipment",
      "intro": "Drawing a bow while airborne slows time and drains stamina. This is the key to Medoh’s targets and Windblight’s updraft openings.",
      "sections": [],
      "steps": [
        "Use an updraft or jump from safe height, then hold ZR to draw the bow. Aim, release ZR to shoot, and keep enough stamina to recover.",
        "Press B to put the bow away, then X to reopen the paraglider before landing. Repeat in short bursts; do not hold slow motion until the wheel empties."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Bullet_Time"
      ],
      "related": [],
      "locations": []
    },
    "magnesis": {
      "title": "Magnesis",
      "category": "Movement & equipment",
      "intro": "Magnesis moves metal objects; it does not move ordinary stone or wooden crates.",
      "sections": [],
      "steps": [
        "Hold D-pad Up and choose Magnesis. Press L to scan, aim at a highlighted metal object and press A to grab it. Move the object into position, then release it with B.",
        "Use it to lift buried EX chests or submerged metal chests onto safe ground. For circuits, keep yourself clear of live metal and electrified water."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Magnesis"
      ],
      "related": [],
      "locations": []
    },
    "cryonis": {
      "title": "Cryonis",
      "category": "Movement & equipment",
      "intro": "Create ice platforms on exposed water, including vertical waterfalls. Keep out of freezing water on the Plateau.",
      "sections": [],
      "steps": [
        "Select Cryonis with D-pad Up and press L. Aim at valid water and press A to make a pillar. Climb it to rest, gain height or cross a gap.",
        "You can keep three pillars at once. Creating a fourth replaces the oldest. Aim at an existing pillar and use the Shatter prompt to remove it. On waterfalls the pillars project outward, making stepping stones."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Cryonis"
      ],
      "related": [],
      "locations": []
    },
    "stasis": {
      "title": "Stasis & stored force",
      "category": "Movement & equipment",
      "intro": "Stasis temporarily stops a valid object. Hitting a frozen object stores force that is released when time resumes.",
      "sections": [],
      "steps": [
        "Choose Stasis with D-pad Up, press L, then aim at a highlighted object and press A. Strike the frozen object from the direction opposite the movement you want. The arrow shows the stored direction and strength.",
        "Wait for the rune to recharge before trying again. Ordinary Stasis does not freeze monsters; Stasis+ is an optional lab upgrade, not a prerequisite for the route’s physical shrine puzzles."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Stasis"
      ],
      "related": [],
      "locations": []
    },
    "perfect-guard": {
      "title": "Perfect guard & Guardian beams",
      "category": "Combat",
      "intro": "A precisely timed shield parry can reflect a Guardian beam. A failed attempt can break the shield or badly injure Link; carrying food is safer than relying on a first try.",
      "sections": [],
      "steps": [
        "Equip a shield and lock on with ZL. Press A just before the attack reaches the shield. The correct moment depends on the beam’s travel distance; do not press merely because a distant Guardian has started aiming.",
        "Practice ordinary weapon parries in Ta’loh Naeg Shrine first. For overworld Guardians, use walls and terrain to break line of sight if your timing is unreliable. Running away or teleporting out is often enough for this mobility route."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Perfect_Guard",
        "https://zeldawiki.wiki/wiki/Guardian_Stalker"
      ],
      "related": [],
      "locations": []
    },
    "flurry-rush": {
      "title": "Dodge & Flurry Rush",
      "category": "Combat",
      "intro": "Lock on and evade an attack at the last moment to trigger a slow-motion counterattack.",
      "sections": [],
      "steps": [
        "Hold ZL. Use a side hop against a vertical swing or a backflip against a horizontal sweep: move the left stick in that direction and press X as the attack arrives.",
        "When the Flurry Rush prompt appears, press Y repeatedly to attack. Maintain stamina and weapon durability for the encounter. Ta’loh Naeg Shrine teaches these timings without requiring a boss fight."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Flurry_Rush"
      ],
      "related": [],
      "locations": []
    },
    "horse-care": {
      "title": "Horses, bonding & ancient gear",
      "category": "Movement & equipment",
      "intro": "A registered horse saves stamina on roads. Ancient gear requires the Expansion Pass and a customizable horse.",
      "sections": [],
      "steps": [
        "Crouch behind a horse, mount with A and tap L to soothe it. Spotted horses are easier early in the game. If stamina is running low during taming, open the inventory and eat an Enduring dish.",
        "Ride to a stable and register for 20 rupees. Soothe the horse after it obeys; feeding apples from your held inventory also increases bond. Maximize bond before changing gear.",
        "At Highland, Outskirt, Woodland or South Akkala Stable, speak to the horse-gear attendant while riding the bonded horse. Choose Change gear and select the acquired bridle and saddle. The main registration counter is a different service.",
        "Epona and the Giant Horse cannot wear custom gear. Ancient Saddle recall does not bring horses into Gerudo Desert, Death Mountain or inaccessible ground."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Horse",
        "https://www.thonky.com/zelda-breath-of-the-wild/ancient-horse-gear"
      ],
      "related": [
        {
          "kind": "objective",
          "id": "bridle"
        },
        {
          "kind": "objective",
          "id": "saddle"
        }
      ],
      "locations": []
    },
    "sand-seal": {
      "title": "Sand-seal riding",
      "category": "Movement & equipment",
      "intro": "Sand seals pull Link across the desert while he stands on a shield. Carry a usable shield even if you normally fight with two-handed weapons.",
      "sections": [],
      "steps": [
        "Equip a shield. Rent a seal at Gerudo Town’s enclosure, or crouch toward a wild seal from behind until the Ride prompt appears.",
        "Press A to attach and ride. Steer around rocks and keep the seal’s pace rather than running after it. Use the dash prompt in open stretches; avoid enemies when doing timed rings."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Sand_Seal"
      ],
      "related": [],
      "locations": []
    },
    "camera-photos": {
      "title": "Recognized quest photographs",
      "category": "Movement & equipment",
      "intro": "A quest photograph needs the Camera Rune and the correct subject—not just a screenshot from the console.",
      "sections": [],
      "steps": [
        "Select Camera with D-pad Up, press L and frame the subject. Move back or zoom until its name is recognized in the viewfinder, then take and save the photo.",
        "Keep the photo in the album until showing it to the relevant NPC. For the Eighth Heroine, include the statue’s head and torso. For Lynel Safari, photograph the red-maned Lynel from cover; fighting it is unnecessary."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Camera",
        "https://zeldawiki.wiki/wiki/Lynel_Safari"
      ],
      "related": [
        {
          "kind": "objective",
          "id": "camera"
        }
      ],
      "locations": []
    },
    "great-fairies": {
      "title": "Great Fairies & armor upgrades",
      "category": "Armor upgrades",
      "intro": "The number of awakened fountains sets the maximum armor tier. Once awake, any of those fairies can perform upgrades up to that tier.",
      "sections": [
        {
          "title": "Unlocks",
          "body": "The first fountain costs 100 rupees, the second 500, the third 1,000 and the fourth 10,000, regardless of which fairy you choose. Two awakened fairies are enough for every mobility set bonus in this guide."
        },
        {
          "title": "Upgrade",
          "body": "Talk to a fairy, choose the armor piece and supply its listed materials. Upgrade each piece to ★ before ★★. In BOTW the upgrade uses materials; the fountain’s awakening fee is separate."
        },
        {
          "title": "Set bonus",
          "body": "Wear all three pieces, each at least ★★. A replacement hood or different boots breaks the full-set bonus, even when that replacement helps movement in another way."
        }
      ],
      "steps": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Great_Fairy_Fountain"
      ],
      "related": [],
      "locations": []
    },
    "dragon-horns": {
      "title": "Optional thirty-minute meals",
      "category": "Ingredients & materials",
      "intro": "A dragon horn shard can extend a timed meal to thirty minutes. Farming one is optional; short ordinary meals cover the guide.",
      "sections": [],
      "steps": [
        "Visit Floria Bridge, near Lakeside Stable. Watch for Farosh emerging around the lake and bridge in the morning. Keep a bow, ordinary arrows and safe footing; its electricity can hurt you.",
        "Ride the updraft if needed and shoot the horn on the dragon’s head. Body, claw and fang hits give different materials. Watch where the shining shard lands and collect it after it falls.",
        "Cook the horn with four strong same-effect food ingredients, such as four Fleet-Lotus Seeds. For an elixir, remember that a horn does not replace the required ordinary monster part."
      ],
      "sources": [
        "https://tekkub.github.io/botw-cooking/time-boosts/",
        "https://zeldawiki.wiki/wiki/Shard_of_Farosh%27s_Horn"
      ],
      "related": [],
      "locations": [
        {
          "label": "Floria Bridge · Farosh watchpoint",
          "xy": [
            1737.902,
            -3467.936
          ],
          "instruction": "Watch the lake in the morning. The dragon is moving: this bridge is a viewing location, not a fixed horn position."
        }
      ]
    },
    "travel": {
      "title": "Fast travel & waypoints",
      "category": "Movement & equipment",
      "intro": "Examine a shrine’s entrance pedestal to register its warp point. You do not need to finish its interior before leaving and returning later.",
      "sections": [],
      "steps": [
        "Open the map with the minus button, choose an activated shrine or tower, then select Travel. A Shrine Quest that has not revealed its shrine cannot be used as a waypoint.",
        "Teleporting is a safe escape from many overworld encounters, including the Travel Medallion chamber. It does not preserve a carried blue-flame torch or an unregistered horse’s location as a new stable entry.",
        "The DLC Travel Medallion creates one movable destination from Key Items. Placing it again replaces that destination. It cannot be placed inside ordinary shrines or Divine Beasts."
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Travel_Gate",
        "https://zeldawiki.wiki/wiki/Travel_Medallion"
      ],
      "related": [],
      "locations": []
    },
    "warm-doublet": {
      "title": "Warm Doublet",
      "category": "Movement & equipment",
      "intro": "One level of Cold Resistance in the torso slot. You can obtain it before leaving the Great Plateau.",
      "steps": [
        "Cook a spicy meal before entering Mount Hylia’s snow. From Owa Daim’s southern ridge, climb toward the summit using broad ledges for rests. Avoid the icy pond on the northern approach; swimming in it is dangerous.",
        "Speak to the Old Man at the summit; he gives you the doublet. Equip it in the Armor inventory. As another early option, make his spicy meat-and-seafood dish from Raw Meat, Hyrule Bass and a Spicy Pepper and show it to him near his cabin.",
        "For severe cold, combine the doublet with warm trousers or a level 1 spicy meal. You cannot equip it together with a Snowquill Tunic because both use the torso slot."
      ],
      "sections": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Warm_Doublet",
        "https://www.thonky.com/zelda-breath-of-the-wild/find-the-great-plateau-shrines"
      ],
      "related": [
        {
          "kind": "reference",
          "id": "recipe-cold"
        }
      ],
      "locations": [
        {
          "label": "Old Man · Mount Hylia",
          "xy": [
            -1293.5,
            -2217
          ],
          "instruction": "Reach the summit using cold protection, then speak to the Old Man.",
          "sourceActor": "Npc_King_Vagrant003"
        }
      ]
    },
    "gale-use": {
      "title": "Using Revali’s Gale",
      "category": "Movement & equipment",
      "intro": "A reliable launch from solid ground, especially when rain makes climbing awkward.",
      "steps": [
        "Stand on solid ground, hold X until the ability charges, then release to launch. Open the paraglider to travel from the updraft. It cannot be activated while clinging to a cliff or inside ordinary shrines.",
        "The ability has three charges. Spend them to start the full recharge: six minutes for the original Gale, two minutes for Gale+. The icon in the Key Items inventory can enable or disable it."
      ],
      "sections": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Revali%27s_Gale"
      ],
      "related": [],
      "locations": [],
      "art": "gale"
    },
    "switches": {
      "title": "Crystal switches & apparatuses",
      "category": "Movement & equipment",
      "intro": "Shrine switches are puzzle devices, not inventory items. The active color shows their current state.",
      "steps": [
        "Strike a crystal with an arrow or weapon to toggle its mechanism. Keep clear of moving platforms and watch which fan, gate or launcher changes. A Remote Bomb can activate a distant switch when you cannot stand beside it.",
        "Motion-control apparatuses are examined with A, then tilted with the controller’s gyro. Use a compatible motion controller, or the Switch’s built-in motion controls in handheld play. After adjusting the mechanism, leave the apparatus and walk the route yourself."
      ],
      "sections": [],
      "sources": [
        "https://zeldawiki.wiki/wiki/Crystal_Switch",
        "https://zeldawiki.wiki/wiki/Motion_Control"
      ],
      "related": [],
      "locations": []
    },
    "combat-preparation": {
      "title": "Preparing for an encounter",
      "category": "Combat",
      "intro": "Mobility rewards should not require fighting every enemy on the way. Sneak past or retreat from optional camps; save weapons and healing for required encounters.",
      "steps": [
        "For a Major Test of Strength, carry several durable weapons, a shield, a bow, arrows and healing meals. Ice and shock attacks create openings; keep replacement weapons because a single weapon may break before the fight ends.",
        "For an optional attack boost, cook four Mighty Bananas together for level 3 Attack Up. Find bananas in Faron’s woodland near Lakeside Stable. For defense instead, cook four Ironshrooms together for level 3 Defense Up; gather them in East Necluda’s woods. Do not mix the two recipes.",
        "Eat your chosen timed meal just before an Illusory Realm rematch. Its effect can carry in, but the rematch supplies a fixed weapon inventory and limited food. Use its specific Blight strategy rather than expecting your usual pouch.",
        "If you cannot finish a shrine fight, activate its outside warp point and return with stronger equipment. Teleporting away is preferable to using your last weapon on an optional enemy."
      ],
      "sections": [],
      "sources": [
        "https://tekkub.github.io/botw-cooking/attack/",
        "https://tekkub.github.io/botw-cooking/defense/",
        "https://zeldawiki.wiki/wiki/Illusory_Realm"
      ],
      "related": [],
      "locations": []
    },
    "remote-bombs": {
      "title": "Remote Bombs",
      "category": "Movement & equipment",
      "intro": "Ja Baij Shrine gives round and cube bombs. They are rune abilities with recharging uses, not consumable Bomb Arrows.",
      "steps": [
        "Hold D-pad Up and choose the round or cube bomb rune. Press L to create a bomb, A to place it or R to throw it. Move clear, then press L again to detonate. Keep the matching rune selected.",
        "Use round bombs in pipes, launchers and wind channels; cubes stay put on slopes and moving platforms. Both can hurt Link. Never detonate one beside yourself, especially during the quarter-heart Obliterator trials."
      ],
      "sections": [],
      "sources": [
        "https://www.thonky.com/zelda-breath-of-the-wild/bomb-trial"
      ],
      "locations": [],
      "related": []
    },
    "rushroom": {
      "title": "Rushrooms",
      "category": "Ingredients & materials",
      "intro": "Save nine for the first upgrade of all three Climbing pieces. These small purple mushrooms grow on cliff faces.",
      "steps": [
        "Search the ledged cliffs around Dueling Peaks. Climb steadily, collect mushrooms within reach, then stand on a ledge to refill stamina. Avoid wet rock and long climbing jumps.",
        "Rushrooms can make speed food, but the four-ingredient Fleet-Lotus or Swift Violet recipe is stronger. Keep the upgrade supply before cooking spares."
      ],
      "sections": [],
      "locations": [
        {
          "label": "Dueling Peaks cliff · Rushroom 1",
          "xy": [
            1294.04,
            -1921.48
          ],
          "instruction": "A fixed mushroom spawn on the cliff; climb to the ledge and approach from secure footing.",
          "sourceActor": "Item_Mushroom_D"
        },
        {
          "label": "Dueling Peaks cliff · Rushroom 2",
          "xy": [
            1232.64,
            -1954.5
          ],
          "instruction": "A fixed mushroom spawn on the cliff; climb to the ledge and approach from secure footing.",
          "sourceActor": "Item_Mushroom_D"
        },
        {
          "label": "Dueling Peaks cliff · Rushroom 3",
          "xy": [
            1287.36,
            -2032.7
          ],
          "instruction": "A fixed mushroom spawn on the cliff; climb to the ledge and approach from secure footing.",
          "sourceActor": "Item_Mushroom_D"
        }
      ],
      "sources": [
        "https://zeldawiki.wiki/wiki/Rushroom",
        "https://www.zeldadungeon.net/wiki/Climbing_Set"
      ],
      "related": [],
      "art": "rushroom"
    },
    "fairy-gift": {
      "title": "A Gift for the Great Fairy",
      "category": "Armor upgrades",
      "intro": "Toren’s optional donation can pay for Kaysa when she is your second awakened fairy. The fountain can also be opened without this quest.",
      "steps": [
        "Speak to Toren at Tabantha Bridge Stable and accept his request; he hands over 500 rupees.",
        "Cross Tabantha Great Bridge. The northern approach over Piper Ridge avoids the steepest ground. Reach Tabantha Tower, then glide south toward the giant flower.",
        "Pay Kaysa. If this is your third or fourth fountain, bring the additional rupees required by that tier. Any awakened fairy can now perform upgrades up to your unlocked tier.",
        "Return to Toren to close the quest when convenient; this final conversation is not required for armor upgrades."
      ],
      "sections": [],
      "locations": [],
      "related": [
        {
          "kind": "reference",
          "id": "great-fairies"
        }
      ],
      "sources": [
        "https://www.zeldadungeon.net/wiki/A_Gift_for_the_Great_Fairy"
      ]
    },
    "tabantha-tower": {
      "title": "Tabantha Tower · malice approach",
      "category": "Movement & equipment",
      "intro": "Bring a bow, ordinary arrows and the paraglider. The malice around the base makes a direct climb awkward.",
      "steps": [
        "Cross Tabantha Great Bridge west from the stable. Climb the hill just beyond the bridge and go northwest, avoiding the flying Guardian’s searchlight and optional camps.",
        "At the tower, climb the separate column southwest of its base. From there, shoot the malice eye on the column to the north. Its support collapses toward the tower.",
        "Use the fallen column as an approach ramp. Climb between the tower’s resting platforms and activate the top terminal. Kaysa’s giant flower lies south of the summit."
      ],
      "sections": [],
      "related": [],
      "sources": [
        "https://www.thonky.com/zelda-breath-of-the-wild/tabantha-tower"
      ],
      "locations": [
        {
          "label": "Tabantha Tower",
          "xy": [
            -3613.7483,
            990.1647
          ],
          "instruction": "Reach the tower from the elevated approach, then climb its resting platforms."
        }
      ]
    },
    "gerudo-tower": {
      "title": "Gerudo Tower · mining-platform approach",
      "category": "Movement & equipment",
      "intro": "Bring Magnesis, the paraglider and stamina food. Do not descend into the tower’s deep chasm; reach it from the surrounding high platforms.",
      "steps": [
        "From Gerudo Town, go northeast to Kara Kara Bazaar, then northwest up the sand slope. Climb the short enemy-held ledge and take the westward slope through the narrow passage.",
        "Ascend the spiral approach, then the northbound ramp on its west side to the mining platforms. Avoid unnecessary fights; stop on safe ledges to refill stamina.",
        "At the paired mining elevator, remove three of its four small metal boxes. Carry a spare box upward using the ladder landings; from the upper ladder, place it on the raised elevator half. One box on each half balances them at the middle.",
        "Board the nearer half. Use Magnesis to move its remaining box onto the opposite half: that heavier side descends and your platform rises. Follow the upper ramp to the covered platform facing the tower.",
        "Glide to the tower’s lowest resting platforms, then climb in stages and activate the terminal. The surrounding highland route remains cold; prepare protection before continuing northwest."
      ],
      "sections": [],
      "related": [],
      "sources": [
        "https://www.thonky.com/zelda-breath-of-the-wild/gerudo-tower"
      ],
      "locations": [
        {
          "label": "Gerudo Tower",
          "xy": [
            -3666.0,
            -1828.6
          ],
          "instruction": "Reach the tower from the elevated approach, then climb its resting platforms."
        }
      ]
    }
  },
  "categories": [
    {
      "id": "recipes",
      "title": "Recipes",
      "entries": [
        {
          "ref": {
            "kind": "reference",
            "id": "recipe-enduring"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "recipe-energizing"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "recipe-speed"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "recipe-cold"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "recipe-heat"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "recipe-fireproof"
          }
        }
      ]
    },
    {
      "id": "ingredients",
      "title": "Ingredients & materials",
      "entries": [
        {
          "ref": {
            "kind": "reference",
            "id": "endura-carrot"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "stamella-shroom"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "rushroom"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "fleet-lotus"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "swift-violet"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "spicy-pepper"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "sunshroom"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "chillshroom"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "keese-wings"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "electric-keese"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "hightail-lizard"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "blue-nightshade"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "sunset-firefly"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "hyrule-bass"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "staminoka-bass"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "fireproof-lizard"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "lizalfos-parts"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "dragon-horns"
          }
        }
      ]
    },
    {
      "id": "upgrades",
      "title": "Armor upgrades",
      "entries": [
        {
          "ref": {
            "kind": "reference",
            "id": "great-fairies"
          }
        },
        {
          "ref": {
            "kind": "walkthrough",
            "id": "climbing-upgrades"
          },
          "label": "Climbing Set ★★"
        },
        {
          "ref": {
            "kind": "walkthrough",
            "id": "zora-upgrades"
          },
          "label": "Zora Set ★★"
        },
        {
          "ref": {
            "kind": "walkthrough",
            "id": "stealth-upgrades"
          },
          "label": "Stealth Set ★★"
        },
        {
          "ref": {
            "kind": "reference",
            "id": "fairy-gift"
          }
        }
      ]
    },
    {
      "id": "movement",
      "title": "Movement & equipment",
      "entries": [
        {
          "ref": {
            "kind": "reference",
            "id": "stamina-use"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "temperature"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "cooking"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "shield-surfing"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "bullet-time"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "horse-care"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "sand-seal"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "camera-photos"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "magnesis"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "cryonis"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "stasis"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "travel"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "warm-doublet"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "gale-use"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "switches"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "remote-bombs"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "tabantha-tower"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "gerudo-tower"
          }
        }
      ]
    },
    {
      "id": "combat",
      "title": "Combat",
      "entries": [
        {
          "ref": {
            "kind": "reference",
            "id": "combat-preparation"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "perfect-guard"
          }
        },
        {
          "ref": {
            "kind": "reference",
            "id": "flurry-rush"
          }
        },
        {
          "ref": {
            "kind": "walkthrough",
            "id": "scout"
          }
        },
        {
          "ref": {
            "kind": "walkthrough",
            "id": "windblight"
          }
        },
        {
          "ref": {
            "kind": "walkthrough",
            "id": "waterblight"
          }
        },
        {
          "ref": {
            "kind": "walkthrough",
            "id": "fireblight"
          }
        },
        {
          "ref": {
            "kind": "walkthrough",
            "id": "thunderblight"
          }
        },
        {
          "ref": {
            "kind": "walkthrough",
            "id": "maz-koshia"
          }
        }
      ]
    }
  ],
  "terms": [
    {
      "text": "cooking pot",
      "ref": {
        "kind": "reference",
        "id": "cooking"
      }
    },
    {
      "text": "cooking pots",
      "ref": {
        "kind": "reference",
        "id": "cooking"
      }
    },
    {
      "text": "elixirs",
      "ref": {
        "kind": "reference",
        "id": "cooking"
      }
    },
    {
      "text": "stamina food",
      "ref": {
        "kind": "reference",
        "id": "recipe-enduring"
      }
    },
    {
      "text": "stamina meals",
      "ref": {
        "kind": "reference",
        "id": "recipe-enduring"
      }
    },
    {
      "text": "Enduring food",
      "ref": {
        "kind": "reference",
        "id": "recipe-enduring"
      }
    },
    {
      "text": "Enduring dish",
      "ref": {
        "kind": "reference",
        "id": "recipe-enduring"
      }
    },
    {
      "text": "stamina refill",
      "ref": {
        "kind": "reference",
        "id": "recipe-energizing"
      }
    },
    {
      "text": "Energizing food",
      "ref": {
        "kind": "reference",
        "id": "recipe-energizing"
      }
    },
    {
      "text": "level 3 speed food",
      "ref": {
        "kind": "reference",
        "id": "recipe-speed"
      }
    },
    {
      "text": "speed food",
      "ref": {
        "kind": "reference",
        "id": "recipe-speed"
      }
    },
    {
      "text": "movement-speed meal",
      "ref": {
        "kind": "reference",
        "id": "recipe-speed"
      }
    },
    {
      "text": "cold-resistance meal",
      "ref": {
        "kind": "reference",
        "id": "recipe-cold"
      }
    },
    {
      "text": "cold-resistant meal",
      "ref": {
        "kind": "reference",
        "id": "recipe-cold"
      }
    },
    {
      "text": "cold protection recipe",
      "ref": {
        "kind": "reference",
        "id": "recipe-cold"
      }
    },
    {
      "text": "cook Spicy Peppers",
      "ref": {
        "kind": "reference",
        "id": "recipe-cold"
      }
    },
    {
      "text": "level 2 cold protection",
      "ref": {
        "kind": "reference",
        "id": "recipe-cold"
      }
    },
    {
      "text": "heat protection",
      "ref": {
        "kind": "reference",
        "id": "recipe-heat"
      }
    },
    {
      "text": "Heat Resistance",
      "ref": {
        "kind": "reference",
        "id": "recipe-heat"
      }
    },
    {
      "text": "Chilly meal",
      "ref": {
        "kind": "reference",
        "id": "recipe-heat"
      }
    },
    {
      "text": "Fireproof Elixir",
      "ref": {
        "kind": "reference",
        "id": "recipe-fireproof"
      }
    },
    {
      "text": "fireproof elixirs",
      "ref": {
        "kind": "reference",
        "id": "recipe-fireproof"
      }
    },
    {
      "text": "Flame Guard",
      "ref": {
        "kind": "reference",
        "id": "recipe-fireproof"
      }
    },
    {
      "text": "Endura Carrot",
      "ref": {
        "kind": "reference",
        "id": "endura-carrot"
      }
    },
    {
      "text": "Endura Carrots",
      "ref": {
        "kind": "reference",
        "id": "endura-carrot"
      }
    },
    {
      "text": "Stamella Shroom",
      "ref": {
        "kind": "reference",
        "id": "stamella-shroom"
      }
    },
    {
      "text": "Stamella Shrooms",
      "ref": {
        "kind": "reference",
        "id": "stamella-shroom"
      }
    },
    {
      "text": "Fleet-Lotus Seeds",
      "ref": {
        "kind": "reference",
        "id": "fleet-lotus"
      }
    },
    {
      "text": "Fleet Lotus Seeds",
      "ref": {
        "kind": "reference",
        "id": "fleet-lotus"
      }
    },
    {
      "text": "Swift Violet",
      "ref": {
        "kind": "reference",
        "id": "swift-violet"
      }
    },
    {
      "text": "Swift Violets",
      "ref": {
        "kind": "reference",
        "id": "swift-violet"
      }
    },
    {
      "text": "Spicy Pepper",
      "ref": {
        "kind": "reference",
        "id": "spicy-pepper"
      }
    },
    {
      "text": "Spicy Peppers",
      "ref": {
        "kind": "reference",
        "id": "spicy-pepper"
      }
    },
    {
      "text": "Sunshroom",
      "ref": {
        "kind": "reference",
        "id": "sunshroom"
      }
    },
    {
      "text": "Sunshrooms",
      "ref": {
        "kind": "reference",
        "id": "sunshroom"
      }
    },
    {
      "text": "Chillshroom",
      "ref": {
        "kind": "reference",
        "id": "chillshroom"
      }
    },
    {
      "text": "Chillshrooms",
      "ref": {
        "kind": "reference",
        "id": "chillshroom"
      }
    },
    {
      "text": "Keese Wings",
      "ref": {
        "kind": "reference",
        "id": "keese-wings"
      }
    },
    {
      "text": "regular Keese Wings",
      "ref": {
        "kind": "reference",
        "id": "keese-wings"
      }
    },
    {
      "text": "Electric Keese Wings",
      "ref": {
        "kind": "reference",
        "id": "electric-keese"
      }
    },
    {
      "text": "Electric Keese",
      "ref": {
        "kind": "reference",
        "id": "electric-keese"
      }
    },
    {
      "text": "Hightail Lizard",
      "ref": {
        "kind": "reference",
        "id": "hightail-lizard"
      }
    },
    {
      "text": "Hightail Lizards",
      "ref": {
        "kind": "reference",
        "id": "hightail-lizard"
      }
    },
    {
      "text": "Blue Nightshade",
      "ref": {
        "kind": "reference",
        "id": "blue-nightshade"
      }
    },
    {
      "text": "Sunset Firefly",
      "ref": {
        "kind": "reference",
        "id": "sunset-firefly"
      }
    },
    {
      "text": "Sunset Fireflies",
      "ref": {
        "kind": "reference",
        "id": "sunset-firefly"
      }
    },
    {
      "text": "Hyrule Bass",
      "ref": {
        "kind": "reference",
        "id": "hyrule-bass"
      }
    },
    {
      "text": "Staminoka Bass",
      "ref": {
        "kind": "reference",
        "id": "staminoka-bass"
      }
    },
    {
      "text": "Fireproof Lizard",
      "ref": {
        "kind": "reference",
        "id": "fireproof-lizard"
      }
    },
    {
      "text": "Fireproof Lizards",
      "ref": {
        "kind": "reference",
        "id": "fireproof-lizard"
      }
    },
    {
      "text": "Lizalfos Horns",
      "ref": {
        "kind": "reference",
        "id": "lizalfos-parts"
      }
    },
    {
      "text": "Lizalfos Talons",
      "ref": {
        "kind": "reference",
        "id": "lizalfos-parts"
      }
    },
    {
      "text": "Lizalfos parts",
      "ref": {
        "kind": "reference",
        "id": "lizalfos-parts"
      }
    },
    {
      "text": "Cotera carrot clearing",
      "ref": {
        "kind": "reference",
        "id": "farm-endura-cotera"
      }
    },
    {
      "text": "Satori cherry-tree patch",
      "ref": {
        "kind": "reference",
        "id": "farm-endura-satori"
      }
    },
    {
      "text": "Tabantha woodland Sunshrooms",
      "ref": {
        "kind": "reference",
        "id": "farm-sunshroom-rito"
      }
    },
    {
      "text": "Southern Mine lizard gathering",
      "ref": {
        "kind": "reference",
        "id": "farm-fireproof-mine"
      }
    },
    {
      "text": "cold resistance",
      "ref": {
        "kind": "reference",
        "id": "temperature"
      }
    },
    {
      "text": "cold protection",
      "ref": {
        "kind": "reference",
        "id": "temperature"
      }
    },
    {
      "text": "cold protection for higher ground",
      "ref": {
        "kind": "reference",
        "id": "temperature"
      }
    },
    {
      "text": "cold-resistant torso piece",
      "ref": {
        "kind": "reference",
        "id": "temperature"
      }
    },
    {
      "text": "Level 2 cold resistance",
      "ref": {
        "kind": "reference",
        "id": "temperature"
      }
    },
    {
      "text": "stamina management",
      "ref": {
        "kind": "reference",
        "id": "stamina-use"
      }
    },
    {
      "text": "stamina wheels",
      "ref": {
        "kind": "reference",
        "id": "stamina-use"
      }
    },
    {
      "text": "rain makes cliff shortcuts unreliable",
      "ref": {
        "kind": "reference",
        "id": "stamina-use"
      }
    },
    {
      "text": "shield surfing",
      "ref": {
        "kind": "reference",
        "id": "shield-surfing"
      }
    },
    {
      "text": "shield-surf",
      "ref": {
        "kind": "reference",
        "id": "shield-surfing"
      }
    },
    {
      "text": "shield surf",
      "ref": {
        "kind": "reference",
        "id": "shield-surfing"
      }
    },
    {
      "text": "bullet time",
      "ref": {
        "kind": "reference",
        "id": "bullet-time"
      }
    },
    {
      "text": "slow-motion eye shots",
      "ref": {
        "kind": "reference",
        "id": "bullet-time"
      }
    },
    {
      "text": "slow-motion",
      "ref": {
        "kind": "reference",
        "id": "bullet-time"
      }
    },
    {
      "text": "Magnesis",
      "ref": {
        "kind": "reference",
        "id": "magnesis"
      }
    },
    {
      "text": "Cryonis",
      "ref": {
        "kind": "reference",
        "id": "cryonis"
      }
    },
    {
      "text": "Stasis",
      "ref": {
        "kind": "reference",
        "id": "stasis"
      }
    },
    {
      "text": "perfect guard",
      "ref": {
        "kind": "reference",
        "id": "perfect-guard"
      }
    },
    {
      "text": "perfect-guard",
      "ref": {
        "kind": "reference",
        "id": "perfect-guard"
      }
    },
    {
      "text": "parry",
      "ref": {
        "kind": "reference",
        "id": "perfect-guard"
      }
    },
    {
      "text": "reflect lasers",
      "ref": {
        "kind": "reference",
        "id": "perfect-guard"
      }
    },
    {
      "text": "timed ZL + A parry",
      "ref": {
        "kind": "reference",
        "id": "perfect-guard"
      }
    },
    {
      "text": "Flurry Rush",
      "ref": {
        "kind": "reference",
        "id": "flurry-rush"
      }
    },
    {
      "text": "flurry rush",
      "ref": {
        "kind": "reference",
        "id": "flurry-rush"
      }
    },
    {
      "text": "horse-gear attendant",
      "ref": {
        "kind": "reference",
        "id": "horse-care"
      }
    },
    {
      "text": "fully bonded registered horse",
      "ref": {
        "kind": "reference",
        "id": "horse-care"
      }
    },
    {
      "text": "horse’s bond",
      "ref": {
        "kind": "reference",
        "id": "horse-care"
      }
    },
    {
      "text": "sand-seal riding",
      "ref": {
        "kind": "reference",
        "id": "sand-seal"
      }
    },
    {
      "text": "sand seal",
      "ref": {
        "kind": "reference",
        "id": "sand-seal"
      }
    },
    {
      "text": "sand seals",
      "ref": {
        "kind": "reference",
        "id": "sand-seal"
      }
    },
    {
      "text": "Camera zoom",
      "ref": {
        "kind": "reference",
        "id": "camera-photos"
      }
    },
    {
      "text": "recognized photo",
      "ref": {
        "kind": "reference",
        "id": "camera-photos"
      }
    },
    {
      "text": "photograph",
      "ref": {
        "kind": "reference",
        "id": "camera-photos"
      }
    },
    {
      "text": "photo only once",
      "ref": {
        "kind": "reference",
        "id": "camera-photos"
      }
    },
    {
      "text": "Two Great Fairies",
      "ref": {
        "kind": "reference",
        "id": "great-fairies"
      }
    },
    {
      "text": "two Great Fairies",
      "ref": {
        "kind": "reference",
        "id": "great-fairies"
      }
    },
    {
      "text": "awakened fairy",
      "ref": {
        "kind": "reference",
        "id": "great-fairies"
      }
    },
    {
      "text": "Great Fairy",
      "ref": {
        "kind": "reference",
        "id": "great-fairies"
      }
    },
    {
      "text": "dragon horn shard",
      "ref": {
        "kind": "reference",
        "id": "dragon-horns"
      }
    },
    {
      "text": "dragon horn",
      "ref": {
        "kind": "reference",
        "id": "dragon-horns"
      }
    },
    {
      "text": "fast travel",
      "ref": {
        "kind": "reference",
        "id": "travel"
      }
    },
    {
      "text": "fast-travel",
      "ref": {
        "kind": "reference",
        "id": "travel"
      }
    },
    {
      "text": "warp point",
      "ref": {
        "kind": "reference",
        "id": "travel"
      }
    },
    {
      "text": "teleport out",
      "ref": {
        "kind": "reference",
        "id": "travel"
      }
    },
    {
      "text": "Warm Doublet",
      "ref": {
        "kind": "reference",
        "id": "warm-doublet"
      }
    },
    {
      "text": "Revali’s Gale",
      "ref": {
        "kind": "reference",
        "id": "gale-use"
      }
    },
    {
      "text": "Revali's Gale",
      "ref": {
        "kind": "reference",
        "id": "gale-use"
      }
    },
    {
      "text": "crystal switch",
      "ref": {
        "kind": "reference",
        "id": "switches"
      }
    },
    {
      "text": "crystal switches",
      "ref": {
        "kind": "reference",
        "id": "switches"
      }
    },
    {
      "text": "motion-control apparatus",
      "ref": {
        "kind": "reference",
        "id": "switches"
      }
    },
    {
      "text": "motion-control apparatuses",
      "ref": {
        "kind": "reference",
        "id": "switches"
      }
    },
    {
      "text": "strong weapons",
      "ref": {
        "kind": "reference",
        "id": "combat-preparation"
      }
    },
    {
      "text": "healing meals",
      "ref": {
        "kind": "reference",
        "id": "combat-preparation"
      }
    },
    {
      "text": "attack meal",
      "ref": {
        "kind": "reference",
        "id": "combat-preparation"
      }
    },
    {
      "text": "defense or attack meal",
      "ref": {
        "kind": "reference",
        "id": "combat-preparation"
      }
    },
    {
      "text": "meal’s effect prepared before entering",
      "ref": {
        "kind": "reference",
        "id": "combat-preparation"
      }
    },
    {
      "text": "Climbing Jump Stamina Up",
      "ref": {
        "kind": "walkthrough",
        "id": "climbing-upgrades"
      }
    },
    {
      "text": "Swim Dash Stamina Up",
      "ref": {
        "kind": "walkthrough",
        "id": "zora-upgrades"
      }
    },
    {
      "text": "Night Speed Up",
      "ref": {
        "kind": "walkthrough",
        "id": "stealth-upgrades"
      }
    },
    {
      "text": "The Eighth Heroine",
      "ref": {
        "kind": "objective",
        "id": "sand"
      }
    },
    {
      "text": "The Forgotten Sword",
      "ref": {
        "kind": "objective",
        "id": "snow"
      }
    },
    {
      "text": "Lynel Safari",
      "ref": {
        "kind": "objective",
        "id": "greaves"
      }
    },
    {
      "text": "Secret of the Cedars",
      "ref": {
        "kind": "objective",
        "id": "boots"
      }
    },
    {
      "text": "Remote Bomb",
      "ref": {
        "kind": "reference",
        "id": "remote-bombs"
      }
    },
    {
      "text": "Remote Bombs",
      "ref": {
        "kind": "reference",
        "id": "remote-bombs"
      }
    },
    {
      "text": "round bomb",
      "ref": {
        "kind": "reference",
        "id": "remote-bombs"
      }
    },
    {
      "text": "round bombs",
      "ref": {
        "kind": "reference",
        "id": "remote-bombs"
      }
    },
    {
      "text": "Rushroom",
      "ref": {
        "kind": "reference",
        "id": "rushroom"
      }
    },
    {
      "text": "Rushrooms",
      "ref": {
        "kind": "reference",
        "id": "rushroom"
      }
    },
    {
      "text": "A Gift for the Great Fairy",
      "ref": {
        "kind": "reference",
        "id": "fairy-gift"
      }
    },
    {
      "text": "Guardian Scout IV",
      "ref": {
        "kind": "walkthrough",
        "id": "scout"
      }
    },
    {
      "text": "Guardian Scout II",
      "ref": {
        "kind": "walkthrough",
        "id": "scout"
      }
    },
    {
      "text": "Guardian Scout",
      "ref": {
        "kind": "walkthrough",
        "id": "scout"
      }
    },
    {
      "text": "Windblight Ganon",
      "ref": {
        "kind": "walkthrough",
        "id": "windblight"
      }
    },
    {
      "text": "Windblight",
      "ref": {
        "kind": "walkthrough",
        "id": "windblight"
      }
    },
    {
      "text": "Waterblight",
      "ref": {
        "kind": "walkthrough",
        "id": "waterblight"
      }
    },
    {
      "text": "Fireblight",
      "ref": {
        "kind": "walkthrough",
        "id": "fireblight"
      }
    },
    {
      "text": "Thunderblight",
      "ref": {
        "kind": "walkthrough",
        "id": "thunderblight"
      }
    },
    {
      "text": "Maz Koshia",
      "ref": {
        "kind": "walkthrough",
        "id": "maz-koshia"
      }
    },
    {
      "text": "Monk Maz Koshia",
      "ref": {
        "kind": "walkthrough",
        "id": "maz-koshia"
      }
    },
    {
      "text": "Final Trial",
      "ref": {
        "kind": "walkthrough",
        "id": "final-trial"
      }
    },
    {
      "text": "Tabantha Tower",
      "ref": {
        "kind": "reference",
        "id": "tabantha-tower"
      }
    },
    {
      "text": "Gerudo Tower",
      "ref": {
        "kind": "reference",
        "id": "gerudo-tower"
      }
    }
  ]
};
