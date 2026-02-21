export const ZONES = [
  // Classic
  { id: 'durotar', name: 'Durotar', expansion: 'classic', wowhead: 'zone=14' },
  { id: 'tirisfal-glades', name: 'Tirisfal Glades', expansion: 'classic', wowhead: 'zone=85' },
  { id: 'elwynn-forest', name: 'Elwynn Forest', expansion: 'classic', wowhead: 'zone=12' },
  { id: 'teldrassil', name: 'Teldrassil', expansion: 'classic', wowhead: 'zone=141' },
  { id: 'dun-morogh', name: 'Dun Morogh', expansion: 'classic', wowhead: 'zone=1' },
  { id: 'mulgore', name: 'Mulgore', expansion: 'classic', wowhead: 'zone=215' },
  { id: 'stranglethorn-vale', name: 'Stranglethorn Vale', expansion: 'classic', wowhead: 'zone=33' },
  { id: 'eastern-plaguelands', name: 'Eastern Plaguelands', expansion: 'classic', wowhead: 'zone=139' },
  { id: 'western-plaguelands', name: 'Western Plaguelands', expansion: 'classic', wowhead: 'zone=28' },
  { id: 'barrens', name: 'The Barrens', expansion: 'classic', wowhead: 'zone=17' },
  { id: 'ashenvale', name: 'Ashenvale', expansion: 'classic', wowhead: 'zone=331' },
  { id: 'hillsbrad-foothills', name: 'Hillsbrad Foothills', expansion: 'classic', wowhead: 'zone=267' },
  { id: 'arathi-highlands', name: 'Arathi Highlands', expansion: 'classic', wowhead: 'zone=45' },
  { id: 'un-goro-crater', name: "Un'Goro Crater", expansion: 'classic', wowhead: 'zone=490' },
  { id: 'silithus', name: 'Silithus', expansion: 'classic', wowhead: 'zone=1377' },
  { id: 'burning-steppes', name: 'Burning Steppes', expansion: 'classic', wowhead: 'zone=46' },
  { id: 'winterspring', name: 'Winterspring', expansion: 'classic', wowhead: 'zone=618' },
  { id: 'feralas', name: 'Feralas', expansion: 'classic', wowhead: 'zone=357' },
  { id: 'tanaris', name: 'Tanaris', expansion: 'classic', wowhead: 'zone=440' },

  // The Burning Crusade
  { id: 'hellfire-peninsula', name: 'Hellfire Peninsula', expansion: 'tbc', wowhead: 'zone=3483' },
  { id: 'zangarmarsh', name: 'Zangarmarsh', expansion: 'tbc', wowhead: 'zone=3521' },
  { id: 'terokkar-forest', name: 'Terokkar Forest', expansion: 'tbc', wowhead: 'zone=3519' },
  { id: 'nagrand', name: 'Nagrand', expansion: 'tbc', wowhead: 'zone=3518' },
  { id: 'blade-edge-mountains', name: "Blade's Edge Mountains", expansion: 'tbc', wowhead: 'zone=3522' },
  { id: 'netherstorm', name: 'Netherstorm', expansion: 'tbc', wowhead: 'zone=3523' },
  { id: 'shadowmoon-valley', name: 'Shadowmoon Valley', expansion: 'tbc', wowhead: 'zone=3520' },
  { id: 'isle-of-quel-danas', name: "Isle of Quel'Danas", expansion: 'tbc', wowhead: 'zone=4080' },

  // Wrath of the Lich King
  { id: 'borean-tundra', name: 'Borean Tundra', expansion: 'wotlk', wowhead: 'zone=3537' },
  { id: 'howling-fjord', name: 'Howling Fjord', expansion: 'wotlk', wowhead: 'zone=495' },
  { id: 'dragonblight', name: 'Dragonblight', expansion: 'wotlk', wowhead: 'zone=65' },
  { id: 'grizzly-hills', name: 'Grizzly Hills', expansion: 'wotlk', wowhead: 'zone=394' },
  { id: 'zul-drak', name: "Zul'Drak", expansion: 'wotlk', wowhead: 'zone=66' },
  { id: 'sholazar-basin', name: 'Sholazar Basin', expansion: 'wotlk', wowhead: 'zone=3711' },
  { id: 'storm-peaks', name: 'The Storm Peaks', expansion: 'wotlk', wowhead: 'zone=67' },
  { id: 'icecrown', name: 'Icecrown', expansion: 'wotlk', wowhead: 'zone=210' },
  { id: 'crystalsong-forest', name: 'Crystalsong Forest', expansion: 'wotlk', wowhead: 'zone=2817' },

  // Cataclysm
  { id: 'mount-hyjal', name: 'Mount Hyjal', expansion: 'cata', wowhead: 'zone=606' },
  { id: 'vashj-ir', name: "Vashj'ir", expansion: 'cata', wowhead: 'zone=4815' },
  { id: 'deepholm', name: 'Deepholm', expansion: 'cata', wowhead: 'zone=5034' },
  { id: 'uldum', name: 'Uldum', expansion: 'cata', wowhead: 'zone=1527' },
  { id: 'twilight-highlands', name: 'Twilight Highlands', expansion: 'cata', wowhead: 'zone=4922' },
  { id: 'molten-front', name: 'Molten Front', expansion: 'cata', wowhead: 'zone=5723' },

  // Mists of Pandaria
  { id: 'jade-forest', name: 'The Jade Forest', expansion: 'mop', wowhead: 'zone=5785' },
  { id: 'valley-four-winds', name: 'Valley of the Four Winds', expansion: 'mop', wowhead: 'zone=5840' },
  { id: 'krasarang-wilds', name: 'Krasarang Wilds', expansion: 'mop', wowhead: 'zone=5841' },
  { id: 'kun-lai-summit', name: 'Kun-Lai Summit', expansion: 'mop', wowhead: 'zone=5842' },
  { id: 'townlong-steppes', name: 'Townlong Steppes', expansion: 'mop', wowhead: 'zone=5843' },
  { id: 'dread-wastes', name: 'Dread Wastes', expansion: 'mop', wowhead: 'zone=5844' },
  { id: 'vale-eternal-blossoms', name: 'Vale of Eternal Blossoms', expansion: 'mop', wowhead: 'zone=5845' },
  { id: 'isle-of-thunder', name: 'Isle of Thunder', expansion: 'mop', wowhead: 'zone=6138' },

  // Warlords of Draenor
  { id: 'frostfire-ridge', name: 'Frostfire Ridge', expansion: 'wod', wowhead: 'zone=6721' },
  { id: 'tanaan-jungle', name: 'Tanaan Jungle', expansion: 'wod', wowhead: 'zone=7025' },
  { id: 'gorgrond', name: 'Gorgrond', expansion: 'wod', wowhead: 'zone=6941' },
  { id: 'talador', name: 'Talador', expansion: 'wod', wowhead: 'zone=6661' },
  { id: 'spires-of-arak', name: 'Spires of Arak', expansion: 'wod', wowhead: 'zone=7044' },
  { id: 'nagrand-wod', name: 'Nagrand (WoD)', expansion: 'wod', wowhead: 'zone=6720' },

  // Legion
  { id: 'azsuna', name: 'Azsuna', expansion: 'legion', wowhead: 'zone=7546' },
  { id: 'val-sharah', name: "Val'sharah", expansion: 'legion', wowhead: 'zone=7545' },
  { id: 'highmountain', name: 'Highmountain', expansion: 'legion', wowhead: 'zone=7548' },
  { id: 'stormheim', name: 'Stormheim', expansion: 'legion', wowhead: 'zone=7547' },
  { id: 'suramar', name: 'Suramar', expansion: 'legion', wowhead: 'zone=7637' },
  { id: 'broken-shore', name: 'Broken Shore', expansion: 'legion', wowhead: 'zone=7543' },
  { id: 'argus', name: 'Argus', expansion: 'legion', wowhead: 'zone=7805' },

  // Battle for Azeroth
  { id: 'zuldazar', name: "Zuldazar", expansion: 'bfa', wowhead: 'zone=8476' },
  { id: 'nazmir', name: 'Nazmir', expansion: 'bfa', wowhead: 'zone=8479' },
  { id: 'voldun', name: "Vol'dun", expansion: 'bfa', wowhead: 'zone=8573' },
  { id: 'tiragarde-sound', name: 'Tiragarde Sound', expansion: 'bfa', wowhead: 'zone=8253' },
  { id: 'drustvar', name: 'Drustvar', expansion: 'bfa', wowhead: 'zone=8338' },
  { id: 'stormsong-valley', name: 'Stormsong Valley', expansion: 'bfa', wowhead: 'zone=8412' },
  { id: 'nazjatar', name: 'Nazjatar', expansion: 'bfa', wowhead: 'zone=8562' },
  { id: 'mechagon-island', name: 'Mechagon Island', expansion: 'bfa', wowhead: 'zone=8490' },

  // Shadowlands
  { id: 'bastion', name: 'Bastion', expansion: 'shadowlands', wowhead: 'zone=9231' },
  { id: 'maldraxxus', name: 'Maldraxxus', expansion: 'shadowlands', wowhead: 'zone=9118' },
  { id: 'ardenweald', name: 'Ardenweald', expansion: 'shadowlands', wowhead: 'zone=9230' },
  { id: 'revendreth', name: 'Revendreth', expansion: 'shadowlands', wowhead: 'zone=9048' },
  { id: 'the-maw', name: 'The Maw', expansion: 'shadowlands', wowhead: 'zone=9023' },
  { id: 'zereth-mortis', name: 'Zereth Mortis', expansion: 'shadowlands', wowhead: 'zone=12451' },

  // Dragonflight
  { id: 'the-waking-shores', name: 'The Waking Shores', expansion: 'dragonflight', wowhead: 'zone=12989' },
  { id: 'ohnahran-plains', name: "Ohn'ahran Plains", expansion: 'dragonflight', wowhead: 'zone=13000' },
  { id: 'the-azure-span', name: 'The Azure Span', expansion: 'dragonflight', wowhead: 'zone=12999' },
  { id: 'thaldraszus', name: 'Thaldraszus', expansion: 'dragonflight', wowhead: 'zone=12993' },
  { id: 'zaralek-cavern', name: 'Zaralek Cavern', expansion: 'dragonflight', wowhead: 'zone=14717' },
  { id: 'emerald-dream', name: 'The Emerald Dream', expansion: 'dragonflight', wowhead: 'zone=14663' },

  // The War Within
  { id: 'isle-of-dorn', name: 'Isle of Dorn', expansion: 'tww', wowhead: 'zone=15133' },
  { id: 'ringing-deeps', name: 'The Ringing Deeps', expansion: 'tww', wowhead: 'zone=15126' },
  { id: 'hallowfall', name: 'Hallowfall', expansion: 'tww', wowhead: 'zone=15131' },
  { id: 'azj-kahet', name: "Azj-Kahet", expansion: 'tww', wowhead: 'zone=15132' },
]
