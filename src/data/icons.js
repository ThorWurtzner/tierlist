// WoWhead icon CDN: https://wow.zamimg.com/images/wow/icons/medium/{icon}.jpg
// Maps item IDs → WoWhead icon slug (all served lowercase)
import { DUNGEONS } from './dungeons.js'
import { getDungeonImageUrl } from './dungeonImages.js'
import { ZONES } from './zones.js'
import { getZoneImageUrl } from './zoneImages.js'

export const ICON_CDN = 'https://wow.zamimg.com/images/wow/icons/medium'

// Fallback icon per expansion — shown when the specific item icon 404s
export const EXPANSION_ICONS = {
  classic:      'achievement_character_human_male',
  tbc:          'achievement_zone_hellfire',
  wotlk:        'achievement_zone_icecrown',
  cata:         'achievement_zone_deepholm',
  mop:          'achievement_zone_kunlaissummit',
  wod:          'achievement_zone_gorgrond',
  legion:       'achievement_zone_suramar',
  bfa:          'achievement_zone_zuldazar',
  shadowlands:  'achievement_zone_bastion',
  dragonflight: 'classicon_evoker',
  tww:          'achievement_character_earthendwarf_male',
  midnight:     'achievement_zone_azjkahet',
}

export const ICONS = {
  // ─── Races ───────────────────────────────────────────────────────────────
  'human':                    'achievement_character_human_male',
  'dwarf':                    'achievement_character_dwarf_male',
  'night-elf':                'achievement_character_nightelf_male',
  'gnome':                    'achievement_character_gnome_male',
  'orc':                      'achievement_character_orc_male',
  'undead':                   'achievement_character_undead_male',
  'tauren':                   'achievement_character_tauren_male',
  'troll':                    'achievement_character_troll_male',
  'draenei':                  'achievement_character_draenei_male',
  'blood-elf':                'achievement_character_bloodelf_male',
  'worgen':                   'ability_racial_twoforms',
  'goblin':                   'ability_racial_rocketjump',
  'pandaren':                 'achievement_character_pandaren_female',
  'void-elf':                 'achievement_alliedrace_voidelf',
  'lightforged-draenei':      'achievement_alliedrace_lightforgeddraenei',
  'dark-iron-dwarf':          'achievement_alliedrace_darkirondwarf',
  'kul-tiran':                'achievement_alliedrace_kultiranhuman',
  'mechagnome':               'achievement_alliedrace_mechagnome',
  'nightborne':               'achievement_alliedrace_nightborne',
  'highmountain-tauren':      'achievement_alliedrace_highmountaintauren',
  'mag-har-orc':              'achievement_alliedrace_magharorc',
  'zandalari-troll':          'achievement_alliedrace_zandalaritroll',
  'vulpera':                  'achievement_alliedrace_vulpera',
  'dracthyr':                 'classicon_evoker',
  'earthen-alliance':         'inv_achievement_alliedrace_earthen',
  'earthen-horde':            'inv_achievement_alliedrace_earthen',
  'haranir':                  'achievement_character_nightelf_female',
  'death-knight':             'classicon_deathknight',
  'demon-hunter':             'classicon_demonhunter',
  'evoker':                   'classicon_evoker',

  // ─── Classic Dungeons ────────────────────────────────────────────────────
  'ragefire-chasm':           'achievement_dungeon_ragefireChasm',
  'deadmines':                'achievement_dungeon_deadmines',
  'wailing-caverns':          'achievement_dungeon_wailingcaverns',
  'shadowfang-keep':          'achievement_dungeon_shadowfangkeep',
  'blackfathom-deeps':        'achievement_dungeon_blackfathomdeeps',
  'stockade':                 'achievement_dungeon_stormwindstockade',
  'gnomeregan':               'achievement_dungeon_gnomeregan',
  'razorfen-kraul':           'achievement_dungeon_razorfenkraul',
  'scarlet-monastery':        'achievement_dungeon_scarletmonastery',
  'razorfen-downs':           'achievement_dungeon_razorfendowns',
  'uldaman':                  'achievement_dungeon_uldaman',
  'zulfarrak':                'achievement_dungeon_zulfarrak',
  'maraudon':                 'achievement_dungeon_maraudon',
  'sunken-temple':            'achievement_dungeon_sunkentemple',
  'blackrock-depths':         'achievement_dungeon_blackrockdepths',
  'lower-blackrock-spire':    'achievement_dungeon_lowerblackrockspire',
  'upper-blackrock-spire':    'achievement_dungeon_upperblackrockspire',
  'dire-maul':                'achievement_dungeon_diremaul',
  'stratholme':               'achievement_dungeon_stratholme',
  'scholomance':              'achievement_dungeon_scholomance',

  // ─── TBC Dungeons ────────────────────────────────────────────────────────
  'hellfire-ramparts':        'achievement_dungeon_hellfire_ramparts',
  'blood-furnace':            'achievement_dungeon_bloodfurnace',
  'slave-pens':               'achievement_dungeon_slavepens',
  'underbog':                 'achievement_dungeon_underbog',
  'mana-tombs':               'achievement_dungeon_mana-tombs',
  'auchenai-crypts':          'achievement_dungeon_auchenaiCrypt',
  'sethekk-halls':            'achievement_dungeon_sethekkhalls',
  'shadow-labyrinth':         'achievement_dungeon_shadowlabyrinth',
  'steamvault':               'achievement_dungeon_steamvault',
  'botanica':                 'achievement_dungeon_botanica',
  'arcatraz':                 'achievement_dungeon_arcatraz',
  'mechanar':                 'achievement_dungeon_mechanar',
  'shattered-halls':          'achievement_dungeon_shatteredhalls',
  'magisters-terrace':        'achievement_dungeon_magistersrterrace',
  'old-hillsbrad':            'achievement_dungeon_caverns_of_time_hillsbrad',
  'black-morass':             'achievement_dungeon_caverns_of_time_dark_portal',

  // ─── WotLK Dungeons ──────────────────────────────────────────────────────
  'utgarde-keep':             'achievement_dungeon_utgardekeep_heroic',
  'the-nexus':                'achievement_dungeon_nexus10_heroic',
  'azjol-nerub':              'achievement_dungeon_azjolnerub_heroic',
  'ahnkahet':                 'achievement_dungeon_oldkingdom',
  'draktharon-keep':          'achievement_dungeon_draktharonnormal',
  'violet-hold':              'achievement_dungeon_violethold_heroic',
  'gundrak':                  'achievement_dungeon_gundrak_heroic',
  'halls-of-stone':           'achievement_dungeon_hallsofstone_heroic',
  'halls-of-lightning':       'achievement_dungeon_hallsoflightning_heroic',
  'the-oculus':               'achievement_dungeon_theoculus_heroic',
  'utgarde-pinnacle':         'achievement_dungeon_utgardepinnacle_heroic',
  'culling-of-stratholme':    'achievement_dungeon_cullingofstratholme_heroic',
  'trial-of-champion':        'achievement_dungeon_trialgrand_heroic',
  'forge-of-souls':           'achievement_dungeon_forgeofsouls',
  'pit-of-saron':             'achievement_dungeon_pitofsaron',
  'halls-of-reflection':      'achievement_dungeon_hallsofreflection',

  // ─── Cata Dungeons ───────────────────────────────────────────────────────
  'blackrock-caverns':        'achievement_dungeon_blackrockcaverns',
  'throne-of-tides':          'achievement_dungeon_throneofthetides',
  'vortex-pinnacle':          'achievement_dungeon_vortexpinnacle',
  'stonecore':                'achievement_dungeon_thestonecore',
  'lost-city':                'achievement_dungeon_lostcityoftolvir',
  'halls-of-origination':     'achievement_dungeon_hallsoforigination',
  'grim-batol':               'achievement_dungeon_grimbatol',
  'deadmines-cata':           'achievement_dungeon_deadmines',
  'shadowfang-keep-cata':     'achievement_dungeon_shadowfangkeep',
  'well-of-eternity':         'achievement_dungeon_wellofeternity',
  'hour-of-twilight':         'achievement_dungeon_houroftwilightdungeons',
  'end-time':                 'achievement_dungeon_endtime',
  'zulaman':                  'achievement_dungeon_zulaman',
  'zulgurub':                 'achievement_dungeon_zulgurub',

  // ─── MoP Dungeons ────────────────────────────────────────────────────────
  'temple-jade-serpent':      'achievement_dungeon_templeofthejadeserpent',
  'stormstout-brewery':       'achievement_dungeon_stormstoutbrewery',
  'shado-pan-monastery':      'achievement_dungeon_shadopanmonastery',
  'siege-niuzao':             'achievement_dungeon_siegeofniuzaotemple',
  'mogushan-palace':          'achievement_dungeon_mogshanpalace',
  'gate-of-setting-sun':      'achievement_dungeon_gateofthesettingsun',
  'scarlet-halls':            'achievement_dungeon_scarlethalls',
  'scarlet-monastery-mop':    'achievement_dungeon_scarletmonastery',
  'scholomance-mop':          'achievement_dungeon_scholomance',

  // ─── WoD Dungeons ────────────────────────────────────────────────────────
  'bloodmaul-slag-mines':     'achievement_dungeon_bloodmaulslag_mines',
  'iron-docks':               'achievement_dungeon_irondocks',
  'auchindoun':               'achievement_dungeon_auchindoun',
  'skyreach':                 'achievement_dungeon_skyreach',
  'shadowmoon-burial-grounds':'achievement_dungeon_shadowmoonburialgrounds',
  'grimrail-depot':           'achievement_dungeon_grimraildepot',
  'everbloom':                'achievement_dungeon_theeverbloom',
  'upper-blackrock-spire-wod':'achievement_dungeon_upperblackrockspire',

  // ─── Legion Dungeons ─────────────────────────────────────────────────────
  'eye-of-azshara':           'achievement_dungeon_eyeofazshara',
  'darkheart-thicket':        'achievement_dungeon_darkheartthicket',
  'halls-of-valor':           'achievement_dungeon_hallsofvalor',
  'neltharions-lair':         'achievement_dungeon_neltharionslair',
  'vault-of-the-wardens':     'achievement_dungeon_vaultofthewardens',
  'maw-of-souls':             'achievement_dungeon_mawofsouls',
  'assault-on-violet-hold':   'achievement_dungeon_violethold_heroic',
  'court-of-stars':           'achievement_dungeon_courtofstars',
  'arcway':                   'achievement_dungeon_thearcway',
  'black-rook-hold':          'achievement_dungeon_blackrookhold',
  'cathedral-eternal-night':  'achievement_dungeon_cathedralofeternalnight',
  'seat-triumvirate':         'achievement_dungeon_seatofthetriumvirate',
  'karazhan':                 'achievement_dungeon_karazhan',

  // ─── BfA Dungeons ────────────────────────────────────────────────────────
  'atal-dazar':               'achievement_dungeon_ataldazar',
  'freehold':                 'achievement_dungeon_freehold',
  'tol-dagor':                'achievement_dungeon_toldagor',
  'the-motherlode':           'achievement_dungeon_themotherlode',
  'waycrest-manor':           'achievement_dungeon_waycrestmanor',
  'kings-rest':               'achievement_dungeon_kingsrest',
  'shrine-storms':            'achievement_dungeon_shrineofthestorm',
  'temple-sethraliss':        'achievement_dungeon_templeofsethraliss',
  'underrot':                 'achievement_dungeon_theunderrot',
  'siege-boralus':            'achievement_dungeon_siegeofboralus',
  'mechagon-workshop':        'achievement_dungeon_mechagonworkshop',
  'mechagon-junkyard':        'achievement_dungeon_mechagonjunkyard',

  // ─── Shadowlands Dungeons ────────────────────────────────────────────────
  'necrotic-wake':            'achievement_dungeon_thenecroticwake',
  'plaguefall':               'achievement_dungeon_plaguefall',
  'mists-tirna-scithe':       'achievement_dungeon_mistsoftirna_scithe',
  'halls-of-atonement':       'achievement_dungeon_hallsofatonement',
  'spires-of-ascension':      'achievement_dungeon_spiresofascension',
  'theater-of-pain':          'achievement_dungeon_theaterofpain',
  'de-other-side':            'achievement_dungeon_deotherside',
  'sanguine-depths':          'achievement_dungeon_sanguinedepths',
  'tazavesh-streets':         'achievement_dungeon_tazavesh_streets',
  'tazavesh-soleahs':         'achievement_dungeon_tazavesh_soleahs_gambit',

  // ─── Dragonflight Dungeons ───────────────────────────────────────────────
  'ruby-life-pools':          'achievement_dungeon_rubylifepools',
  'the-nokhud-offensive':     'achievement_dungeon_thenokhudoffensive',
  'the-azure-vault':          'achievement_dungeon_theazurevault',
  'algeth-ar-academy':        'achievement_dungeon_algethAr_academy',
  'uldaman-legacy':           'achievement_dungeon_uldamanlegacyoftyr',
  'neltharus':                'achievement_dungeon_neltharus',
  'brackenhide-hollow':       'achievement_dungeon_brackenhidehollow',
  'halls-of-infusion':        'achievement_dungeon_hallsofinfusion',
  'dawn-of-the-infinite-gal': 'achievement_dungeon_dawnoftheinfinite',
  'dawn-of-the-infinite-mul': 'achievement_dungeon_dawnoftheinfinite',

  // ─── TWW Dungeons ────────────────────────────────────────────────────────
  'stonevault':               'achievement_dungeon_thestonevault',
  'city-of-threads':          'achievement_dungeon_cityofthreads',
  'ara-kara':                 'achievement_dungeon_ara_kara',
  'darkflame-cleft':          'achievement_dungeon_darkflamecleft',
  'the-dawnbreaker':          'achievement_dungeon_thedawnbreaker',
  'mists-of-tirna-scithe-tww':'achievement_dungeon_mistsoftirna_scithe',
  'siege-of-boralus-tww':     'achievement_dungeon_siegeofboralus',
  'priory-sacred-flame':      'achievement_dungeon_prioryofthesacredflame',
  'operation-floodgate':      'achievement_dungeon_operationfloodgate',
  'cinderbrew-meadery':       'achievement_dungeon_cinderbrewmeadery',
  'theater-of-pain-tww':      'achievement_dungeon_theaterofpain',
  'rookery':                  'achievement_dungeon_therookery',

  // ─── Classic Zones ───────────────────────────────────────────────────────
  'durotar':                  'achievement_zone_durotar',
  'tirisfal-glades':          'achievement_zone_tirisfalglades',
  'elwynn-forest':            'achievement_zone_elwynnforest',
  'teldrassil':               'achievement_zone_teldrassil',
  'dun-morogh':               'achievement_zone_dunmorogh',
  'mulgore':                  'achievement_zone_mulgore',
  'stranglethorn-vale':       'achievement_zone_stranglethorn',
  'eastern-plaguelands':      'achievement_zone_easternplaguelands',
  'western-plaguelands':      'achievement_zone_westernplaguelands',
  'barrens':                  'achievement_zone_thebarrens',
  'ashenvale':                'achievement_zone_ashenvale',
  'hillsbrad-foothills':      'achievement_zone_hillsbrad',
  'arathi-highlands':         'achievement_zone_arathihighlands',
  'un-goro-crater':           'achievement_zone_ungorocrater',
  'silithus':                 'achievement_zone_silithus',
  'burning-steppes':          'achievement_zone_burningsteppes',
  'winterspring':             'achievement_zone_winterspring',
  'feralas':                  'achievement_zone_feralas',
  'tanaris':                  'achievement_zone_tanaris',

  // ─── TBC Zones ───────────────────────────────────────────────────────────
  'hellfire-peninsula':       'achievement_zone_hellfire',
  'zangarmarsh':              'achievement_zone_zangarmarsh',
  'terokkar-forest':          'achievement_zone_terokkar',
  'nagrand':                  'achievement_zone_nagrand',
  'blade-edge-mountains':     'achievement_zone_bladesedgemountains',
  'netherstorm':              'achievement_zone_netherstorm',
  'shadowmoon-valley':        'achievement_zone_shadowmoonvalley',
  'isle-of-quel-danas':       'achievement_zone_isleofqueldanas',

  // ─── WotLK Zones ─────────────────────────────────────────────────────────
  'borean-tundra':            'achievement_zone_boreantundra',
  'howling-fjord':            'achievement_zone_howlingfjord',
  'dragonblight':             'achievement_zone_dragonblight',
  'grizzly-hills':            'achievement_zone_grizzlyhills',
  'zul-drak':                 'achievement_zone_zuldrak',
  'sholazar-basin':           'achievement_zone_sholazarbasin',
  'storm-peaks':              'achievement_zone_thestormpeaks',
  'icecrown':                 'achievement_zone_icecrown',
  'crystalsong-forest':       'achievement_zone_crystalsongforest',

  // ─── Cata Zones ──────────────────────────────────────────────────────────
  'mount-hyjal':              'achievement_zone_hyjal',
  'vashj-ir':                 'achievement_zone_vashjir',
  'deepholm':                 'achievement_zone_deepholm',
  'uldum':                    'achievement_zone_uldum',
  'twilight-highlands':       'achievement_zone_twilighthighlands',
  'molten-front':             'achievement_zone_hyjal',

  // ─── MoP Zones ───────────────────────────────────────────────────────────
  'jade-forest':              'achievement_zone_jadeforest',
  'valley-four-winds':        'achievement_zone_valleyofthefourwinds',
  'krasarang-wilds':          'achievement_zone_krasarangwilds',
  'kun-lai-summit':           'achievement_zone_kunlaissummit',
  'townlong-steppes':         'achievement_zone_townlongsteppes',
  'dread-wastes':             'achievement_zone_dreadwastes',
  'vale-eternal-blossoms':    'achievement_zone_valeofeternalblossoms',
  'isle-of-thunder':          'achievement_zone_isleofthunder',

  // ─── WoD Zones ───────────────────────────────────────────────────────────
  'frostfire-ridge':          'achievement_zone_frostfireridge',
  'tanaan-jungle':            'achievement_zone_tanaanjungle',
  'gorgrond':                 'achievement_zone_gorgrond',
  'talador':                  'achievement_zone_talador',
  'spires-of-arak':           'achievement_zone_spiresofarak',
  'nagrand-wod':              'achievement_zone_nagrand',

  // ─── Legion Zones ────────────────────────────────────────────────────────
  'azsuna':                   'achievement_zone_azsuna',
  'val-sharah':               'achievement_zone_valsharah',
  'highmountain':             'achievement_zone_highmountain',
  'stormheim':                'achievement_zone_stormheim',
  'suramar':                  'achievement_zone_suramar',
  'broken-shore':             'achievement_zone_brokenshore',
  'argus':                    'achievement_zone_argus',

  // ─── BfA Zones ───────────────────────────────────────────────────────────
  'zuldazar':                 'achievement_zone_zuldazar',
  'nazmir':                   'achievement_zone_nazmir',
  'voldun':                   'achievement_zone_voldun',
  'tiragarde-sound':          'achievement_zone_tiragarde',
  'drustvar':                 'achievement_zone_drustvar',
  'stormsong-valley':         'achievement_zone_stormsongvalley',
  'nazjatar':                 'achievement_zone_nazjatar',
  'mechagon-island':          'achievement_zone_mechagonisland',

  // ─── Shadowlands Zones ───────────────────────────────────────────────────
  'bastion':                  'achievement_zone_bastion',
  'maldraxxus':               'achievement_zone_maldraxxus',
  'ardenweald':               'achievement_zone_ardenweald',
  'revendreth':               'achievement_zone_revendreth',
  'the-maw':                  'achievement_zone_themaw',
  'zereth-mortis':            'achievement_zone_zerethmortis',

  // ─── Dragonflight Zones ──────────────────────────────────────────────────
  'the-waking-shores':        'achievement_zone_thewakingshores',
  'ohnahran-plains':          'achievement_zone_ohnahranplains',
  'the-azure-span':           'achievement_zone_theazurespan',
  'thaldraszus':              'achievement_zone_thaldraszus',
  'zaralek-cavern':           'achievement_zone_zaralakcavern',
  'emerald-dream':            'achievement_zone_theemeralddream',

  // ─── TWW Zones ───────────────────────────────────────────────────────────
  'isle-of-dorn':             'achievement_zone_isleofdorn',
  'ringing-deeps':            'achievement_zone_theringingdeeps',
  'hallowfall':               'achievement_zone_hallowfall',
  'azj-kahet':                'achievement_zone_azjkahet',
}

export function getExpansionIconUrl(expansionId) {
  const icon = EXPANSION_ICONS[expansionId]
  if (!icon) return null
  return `${ICON_CDN}/${icon.toLowerCase()}.jpg`
}

export function getItemIconUrl(itemId) {
  let icon = ICONS[itemId]
  if (!icon && (itemId.endsWith('-male') || itemId.endsWith('-female'))) {
    const baseId = itemId.replace(/-(male|female)$/, '')
    icon = ICONS[baseId]
  }
  if (!icon) return null
  return `${ICON_CDN}/${icon.toLowerCase()}.jpg`
}

const DUNGEON_ID_SET = new Set(DUNGEONS.map(d => d.id))
const ZONE_ID_SET = new Set(ZONES.map(z => z.id))

export function getBestIconUrl(itemId, expansionId) {
  if (DUNGEON_ID_SET.has(itemId)) {
    return getDungeonImageUrl(itemId) || getExpansionIconUrl(expansionId)
  }
  if (ZONE_ID_SET.has(itemId)) {
    return getZoneImageUrl(itemId) || getItemIconUrl(itemId) || getExpansionIconUrl(expansionId)
  }
  return getItemIconUrl(itemId) || getExpansionIconUrl(expansionId)
}
