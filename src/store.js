import charactersRaw from "../data/characters.js";
import spellsRaw from "../data/spells.js";

export const SPELLS = spellsRaw.map(s => {
  if (!s) return s;
  let spell = s;
  // Если у заклинания нет id, используем уникальный slug в качестве id
  if (!spell.id) {
    spell = { ...spell, id: spell.slug };
  }
  if (!/\[.*\]/.test(spell.name || "")) {
    const en = (spell.nameEn || "").trim();
    if (en) {
      spell = { ...spell, name: `${spell.name} [${en}]` };
    }
  }
  return spell;
});

// Соответствие ID заклинаний редакции D&D 2024 из Long Story Short классическим ID SRD (340 заклинаний)
export const LSS_2024_ALIASES = {
  "698197b2a5dc6923c7028a63": "poison-spray",
  "698197b3a5dc6923c7028a7f": "true-strike",
  "698197b6a5dc6923c7028ae8": "acid-splash",
  "698197baa5dc6923c7028b82": "druidcraft",
  "698197bca5dc6923c7028bcf": "elementalism",
  "698197bfa5dc6923c7028c23": "starry-wisp",
  "698197c5a5dc6923c7028cfc": "chill-touch",
  "698197c5a5dc6923c7028d03": "ray-of-frost",
  "698197c7a5dc6923c7028d3b": "mage-hand",
  "698197c8a5dc6923c7028d50": "minor-illusion",
  "698197c9a5dc6923c7028d88": "prestidigitation",
  "698197cba5dc6923c7028dce": "guidance",
  "698197cfa5dc6923c7028e4c": "fire-bolt",
  "698197d5a5dc6923c7028f17": "dancing-lights",
  "698197daa5dc6923c7028faa": "eldritch-blast",
  "698197daa5dc6923c7028fb1": "mending",
  "698197e3a5dc6923c70290ec": "light",
  "698197e4a5dc6923c7029108": "sacred-flame",
  "698197e9a5dc6923c70291b0": "produce-flame",
  "698197eaa5dc6923c70291d3": "message",
  "698197eaa5dc6923c70291da": "resistance",
  "698197eba5dc6923c70291e1": "spare-the-dying",
  "698197eda5dc6923c7029220": "thaumaturgy",
  "698197f3a5dc6923c70292f9": "sorcerous-burst",
  "698197f4a5dc6923c7029307": "shillelagh",
  "698197f4a5dc6923c7029315": "shocking-grasp",
  "698197f5a5dc6923c702932a": "vicious-mockery",
  "698197afa5dc6923c7028a01": "hellish-rebuke",
  "698197b0a5dc6923c7028a32": "hideous-laughter",
  "698197b0a5dc6923c7028a39": "bless",
  "698197b0a5dc6923c7028a40": "divine-smite",
  "698197b4a5dc6923c7028aa9": "magic-missile",
  "698197b7a5dc6923c7028b20": "heroism",
  "698197b8a5dc6923c7028b3c": "thunderwave",
  "698197b9a5dc6923c7028b5f": "dissonant-whispers",
  "698197baa5dc6923c7028b6d": "goodberry",
  "698197baa5dc6923c7028b7b": "animal-friendship",
  "698197bba5dc6923c7028ba5": "searing-smite",
  "698197bea5dc6923c7028c00": "protection-from-evil-and-good",
  "698197c0a5dc6923c7028c54": "disguise-self",
  "698197c1a5dc6923c7028c69": "illusory-script",
  "698197c2a5dc6923c7028c8c": "cure-wounds",
  "698197c2a5dc6923c7028c93": "healing-word",
  "698197c6a5dc6923c7028d0a": "ice-knife",
  "698197c6a5dc6923c7028d1f": "false-life",
  "698197c7a5dc6923c7028d2d": "ray-of-sickness",
  "698197c7a5dc6923c7028d42": "mage-armor",
  "698197c8a5dc6923c7028d5e": "grease",
  "698197caa5dc6923c7028dab": "hunters-mark",
  "698197caa5dc6923c7028db2": "divine-favor",
  "698197cba5dc6923c7028dc0": "inflict-wounds",
  "698197cba5dc6923c7028dc7": "guiding-bolt",
  "698197cca5dc6923c7028ddc": "unseen-servant",
  "698197cca5dc6923c7028de3": "silent-image",
  "698197cda5dc6923c7028dff": "fog-cloud",
  "698197cda5dc6923c7028e0d": "detect-evil-and-good",
  "698197cda5dc6923c7028e1b": "detect-magic",
  "698197cea5dc6923c7028e29": "detect-poison-and-disease",
  "698197d0a5dc6923c7028e7d": "identify",
  "698197d1a5dc6923c7028e84": "entangle",
  "698197d1a5dc6923c7028e8b": "ensnaring-strike",
  "698197d2a5dc6923c7028eb5": "purify-food-and-drink",
  "698197d3a5dc6923c7028eca": "floating-disk",
  "698197d4a5dc6923c7028ef4": "feather-fall",
  "698197d8a5dc6923c7028f80": "comprehend-languages",
  "698197d8a5dc6923c7028f87": "bane",
  "698197d9a5dc6923c7028fa3": "expeditious-retreat",
  "698197daa5dc6923c7028fc6": "charm-person",
  "698197dca5dc6923c702900c": "find-familiar",
  "698197dda5dc6923c7029021": "command",
  "698197dfa5dc6923c7029060": "jump",
  "698197e0a5dc6923c702907c": "burning-hands",
  "698197e1a5dc6923c7029098": "speak-with-animals",
  "698197e4a5dc6923c702910f": "hex",
  "698197e4a5dc6923c7029116": "alarm",
  "698197e6a5dc6923c702914e": "longstrider",
  "698197e9a5dc6923c70291a2": "create-or-destroy-water",
  "698197eaa5dc6923c70291cc": "sleep",
  "698197efa5dc6923c7029274": "sanctuary",
  "698197f2a5dc6923c70292c8": "faerie-fire",
  "698197f2a5dc6923c70292dd": "chromatic-orb",
  "698197f3a5dc6923c70292e4": "color-spray",
  "698197f4a5dc6923c702931c": "shield",
  "698197f5a5dc6923c7029323": "shield-of-faith",
  "699198d55cdd824d27d668ef": "pass-without-trace",
  "698197b3a5dc6923c7028a86": "continual-flame",
  "698197b3a5dc6923c7028a8d": "see-invisibility",
  "698197b3a5dc6923c7028a94": "suggestion",
  "698197b4a5dc6923c7028ab0": "magic-weapon",
  "698197b5a5dc6923c7028abe": "arcane-lock",
  "698197b5a5dc6923c7028ad3": "magic-mouth",
  "698197b7a5dc6923c7028b0b": "augury",
  "698197baa5dc6923c7028b89": "barkskin",
  "698197bba5dc6923c7028b90": "dragons-breath",
  "698197bca5dc6923c7028bb3": "animal-messenger",
  "698197bea5dc6923c7028bf9": "enthrall",
  "698197bfa5dc6923c7028c15": "protection-from-poison",
  "698197bfa5dc6923c7028c1c": "warding-bond",
  "698197bfa5dc6923c7028c31": "mirror-image",
  "698197c1a5dc6923c7028c70": "alter-self",
  "698197c2a5dc6923c7028c9a": "prayer-of-healing",
  "698197c3a5dc6923c7028cb6": "acid-arrow",
  "698197c5a5dc6923c7028cee": "levitate",
  "698197c6a5dc6923c7028d26": "moonbeam",
  "698197c7a5dc6923c7028d34": "arcanists-magic-aura",
  "698197caa5dc6923c7028d96": "zone-of-truth",
  "698197cba5dc6923c7028dd5": "invisibility",
  "698197cca5dc6923c7028df1": "lesser-restoration",
  "698197cca5dc6923c7028df8": "darkvision",
  "698197cda5dc6923c7028e14": "find-traps",
  "698197cea5dc6923c7028e22": "detect-thoughts",
  "698197cfa5dc6923c7028e45": "flame-blade",
  "698197d0a5dc6923c7028e76": "scorching-ray",
  "698197d1a5dc6923c7028e99": "ray-of-enfeeblement",
  "698197d2a5dc6923c7028ebc": "hold-person",
  "698197d3a5dc6923c7028ed1": "web",
  "698197d3a5dc6923c7028ed8": "spider-climb",
  "698197d6a5dc6923c7028f3a": "locate-animals-or-plants",
  "698197d6a5dc6923c7028f41": "locate-object",
  "698197d8a5dc6923c7028f79": "aid",
  "698197d9a5dc6923c7028f8e": "gust-of-wind",
  "698197d9a5dc6923c7028f9c": "gentle-repose",
  "698197dba5dc6923c7028fd4": "spiritual-weapon",
  "698197dca5dc6923c7029005": "find-steed",
  "698197e0a5dc6923c7029075": "flaming-sphere",
  "698197e0a5dc6923c7029091": "shatter",
  "698197e1a5dc6923c70290ad": "heat-metal",
  "698197e1a5dc6923c70290b4": "blur",
  "698197e4a5dc6923c702911d": "phantasmal-force",
  "698197e6a5dc6923c7029147": "shining-smite",
  "698197e6a5dc6923c7029155": "blindness-or-deafness",
  "698197eba5dc6923c70291e8": "calm-emotions",
  "698197eca5dc6923c7029212": "knock",
  "698197eea5dc6923c702925f": "silence",
  "698197efa5dc6923c7029266": "misty-step",
  "698197efa5dc6923c702926d": "darkness",
  "698197f0a5dc6923c7029282": "enlarge-or-reduce",
  "698197f0a5dc6923c702929e": "mind-spike",
  "698197f1a5dc6923c70292b3": "enhance-ability",
  "698197f2a5dc6923c70292cf": "rope-trick",
  "698197f4a5dc6923c702930e": "spike-growth",
  "698197b4a5dc6923c7028aa2": "revivify",
  "698197b6a5dc6923c7028aef": "call-lightning",
  "698197b7a5dc6923c7028b12": "gaseous-form",
  "698197b9a5dc6923c7028b66": "daylight",
  "698197bba5dc6923c7028b97": "water-breathing",
  "698197bca5dc6923c7028bc8": "hypnotic-pattern",
  "698197bda5dc6923c7028be4": "slow",
  "698197bea5dc6923c7028c0e": "protection-from-energy",
  "698197c3a5dc6923c7028caf": "vampiric-touch",
  "698197c4a5dc6923c7028ccb": "counterspell",
  "698197c7a5dc6923c7028d49": "magic-circle",
  "698197c9a5dc6923c7028d7a": "mass-healing-word",
  "698197c9a5dc6923c7028d8f": "blink",
  "698197cca5dc6923c7028dea": "nondetection",
  "698197cfa5dc6923c7028e5a": "fireball",
  "698197d0a5dc6923c7028e68": "animate-dead",
  "698197d7a5dc6923c7028f5d": "tongues",
  "698197d8a5dc6923c7028f6b": "major-image",
  "698197d8a5dc6923c7028f72": "fly",
  "698197d9a5dc6923c7028f95": "sending",
  "698197dba5dc6923c7028fdb": "spirit-guardians",
  "698197dba5dc6923c7028fe9": "conjure-animals",
  "698197dea5dc6923c7029044": "bestow-curse",
  "698197dfa5dc6923c7029067": "sleet-storm",
  "698197e1a5dc6923c702909f": "speak-with-dead",
  "698197e1a5dc6923c70290a6": "speak-with-plants",
  "698197e2a5dc6923c70290c2": "dispel-magic",
  "698197e3a5dc6923c70290de": "plant-growth",
  "698197e3a5dc6923c70290f3": "beacon-of-hope",
  "698197e7a5dc6923c702915c": "meld-into-stone",
  "698197e8a5dc6923c7029186": "stinking-cloud",
  "698197e8a5dc6923c7029194": "remove-curse",
  "698197e8a5dc6923c702919b": "create-food-and-water",
  "698197eba5dc6923c70291ef": "wind-wall",
  "698197eca5dc6923c7029204": "glyph-of-warding",
  "698197f0a5dc6923c7029290": "lightning-bolt",
  "698197f0a5dc6923c7029297": "fear",
  "698197f1a5dc6923c70292ba": "haste",
  "698197f2a5dc6923c70292c1": "phantom-steed",
  "699196855cdd824d27d668b0": "tiny-hut",
  "698197f2a5dc6923c70292d6": "water-walk",
  "698197f5a5dc6923c7029331": "clairvoyance",
  "698197afa5dc6923c7028a16": "aura-of-life",
  "698197b3a5dc6923c7028a78": "faithful-hound",
  "698197b4a5dc6923c7028ab7": "arcane-eye",
  "698197b6a5dc6923c7028af6": "greater-invisibility",
  "698197b8a5dc6923c7028b27": "giant-insect",
  "698197b8a5dc6923c7028b43": "dimension-door",
  "699198325cdd824d27d668d9": "vitriolic-sphere",
  "698197bda5dc6923c7028beb": "confusion",
  "698197bea5dc6923c7028c07": "death-ward",
  "698197c0a5dc6923c7028c3f": "banishment",
  "698197c0a5dc6923c7028c46": "fabricate",
  "698197c1a5dc6923c7028c62": "hallucinatory-terrain",
  "698197c3a5dc6923c7028ca1": "stoneskin",
  "698197c5a5dc6923c7028cf5": "ice-storm",
  "698197c6a5dc6923c7028d18": "private-sanctum",
  "698197cea5dc6923c7028e3e": "wall-of-fire",
  "698197d0a5dc6923c7028e61": "fire-shield",
  "698197d6a5dc6923c7028f2c": "dominate-beast",
  "698197d7a5dc6923c7028f4f": "locate-creature",
  "698197d7a5dc6923c7028f64": "polymorph",
  "698197daa5dc6923c7028fbf": "stone-shape",
  "698197dba5dc6923c7028fcd": "charm-monster",
  "698197dca5dc6923c7028ff0": "conjure-woodland-beings",
  "698197dca5dc6923c7028ff7": "conjure-minor-elementals",
  "698197dda5dc6923c7029028": "compulsion",
  "698197dea5dc6923c702904b": "divination",
  "698197e3a5dc6923c70290fa": "freedom-of-movement",
  "698197e5a5dc6923c7029132": "resilient-sphere",
  "698197eca5dc6923c702920b": "guardian-of-faith",
  "698197eda5dc6923c702922e": "secret-chest",
  "698197efa5dc6923c702927b": "phantasmal-killer",
  "698197f0a5dc6923c7029289": "blight",
  "698197f1a5dc6923c70292a5": "control-water",
  "698197f4a5dc6923c7029300": "black-tentacles",
  "698197b0a5dc6923c7028a24": "antilife-shell",
  "698197b1a5dc6923c7028a47": "commune",
  "698197b2a5dc6923c7028a5c": "contagion",
  "698197b4a5dc6923c7028a9b": "raise-dead",
  "698197b6a5dc6923c7028afd": "greater-restoration",
  "698197b7a5dc6923c7028b19": "geas",
  "698197baa5dc6923c7028b74": "tree-stride",
  "698197bba5dc6923c7028b9e": "commune-with-nature",
  "698197c0a5dc6923c7028c38": "legend-lore",
  "698197c3a5dc6923c7028ca8": "wall-of-stone",
  "698197c4a5dc6923c7028cd2": "cone-of-cold",
  "698197c4a5dc6923c7028ce0": "teleportation-circle",
  "698197c6a5dc6923c7028d11": "seeming",
  "698197c8a5dc6923c7028d57": "modify-memory",
  "698197c9a5dc6923c7028d73": "mass-cure-wounds",
  "698197cda5dc6923c7028e06": "mislead",
  "698197cfa5dc6923c7028e53": "flame-strike",
  "698197d0a5dc6923c7028e6f": "animate-objects",
  "698197d1a5dc6923c7028e92": "hallow",
  "698197d2a5dc6923c7028ec3": "hold-monster",
  "698197d4a5dc6923c7028f02": "planar-binding",
  "698197d6a5dc6923c7028f25": "dominate-person",
  "698197dba5dc6923c7028fe2": "summon-dragon",
  "698197dda5dc6923c702901a": "conjure-elemental",
  "698197dda5dc6923c702902f": "awaken",
  "698197dfa5dc6923c7029059": "passwall",
  "698197e2a5dc6923c70290bb": "dispel-evil-and-good",
  "698197e2a5dc6923c70290d0": "reincarnate",
  "698197e2a5dc6923c70290d7": "insect-plague",
  "698197e3a5dc6923c70290e5": "arcane-hand",
  "698197e4a5dc6923c7029101": "contact-other-plane",
  "698197e5a5dc6923c702912b": "wall-of-force",
  "698197e8a5dc6923c702917f": "cloudkill",
  "698197e8a5dc6923c702918d": "dream",
  "698197eda5dc6923c7029227": "scrying",
  "698197eda5dc6923c7029235": "creation",
  "698197eda5dc6923c702923c": "telekinesis",
  "69919ad844cae2c3e5342dd9": "telepathic-bond",
  "698197b0a5dc6923c7028a2b": "irresistible-dance",
  "698197b8a5dc6923c7028b35": "eyebite",
  "698197b9a5dc6923c7028b4a": "move-earth",
  "698197b9a5dc6923c7028b51": "disintegrate",
  "698197bda5dc6923c7028bd6": "contingency",
  "698197bda5dc6923c7028bf2": "forbiddance",
  "698197c0a5dc6923c7028c4d": "heal",
  "698197c1a5dc6923c7028c77": "true-seeing",
  "698197c4a5dc6923c7028cc4": "magic-jar",
  "698197c4a5dc6923c7028cd9": "circle-of-death",
  "698197c8a5dc6923c7028d65": "mass-suggestion",
  "698197c9a5dc6923c7028d81": "instant-summons",
  "698197cba5dc6923c7028db9": "freezing-sphere",
  "698197d2a5dc6923c7028eae": "guards-and-wards",
  "698197d3a5dc6923c7028edf": "transport-via-plants",
  "698197d4a5dc6923c7028eed": "heroes-feast",
  "698197d5a5dc6923c7028f09": "planar-ally",
  "698197d5a5dc6923c7028f10": "flesh-to-stone",
  "698197d5a5dc6923c7028f1e": "harm",
  "698197d7a5dc6923c7028f48": "find-the-path",
  "698197dda5dc6923c7029013": "conjure-fey",
  "698197dea5dc6923c7029036": "programmed-illusion",
  "698197dfa5dc6923c702906e": "wind-walk",
  "698197e7a5dc6923c7029163": "word-of-recall",
  "698197e9a5dc6923c70291a9": "create-undead",
  "698197eaa5dc6923c70291c5": "sunbeam",
  "698197eba5dc6923c70291f6": "blade-barrier",
  "698197eba5dc6923c70291fd": "wall-of-ice",
  "698197eca5dc6923c7029219": "globe-of-invulnerability",
  "698197eea5dc6923c7029251": "wall-of-thorns",
  "698197f3a5dc6923c70292eb": "chain-lightning",
  "698197b1a5dc6923c7028a4e": "divine-word",
  "698197b2a5dc6923c7028a71": "magnificent-mansion",
  "698197b5a5dc6923c7028ac5": "arcane-sword",
  "698197b5a5dc6923c7028acc": "mirage-arcane",
  "698197b5a5dc6923c7028ada": "resurrection",
  "698197b7a5dc6923c7028b04": "etherealness",
  "698197c1a5dc6923c7028c5b": "sequester",
  "698197cea5dc6923c7028e30": "reverse-gravity",
  "698197cea5dc6923c7028e37": "fire-storm",
  "698197d2a5dc6923c7028ea7": "delayed-blast-fireball",
  "698197d4a5dc6923c7028ee6": "finger-of-death",
  "698197d4a5dc6923c7028efb": "plane-shift",
  "698197dca5dc6923c7028ffe": "conjure-celestial",
  "698197dea5dc6923c702903d": "project-image",
  "698197e0a5dc6923c702908a": "prismatic-spray",
  "698197e2a5dc6923c70290c9": "regenerate",
  "698197e5a5dc6923c7029124": "forcecage",
  "698197e5a5dc6923c7029139": "symbol",
  "698197e6a5dc6923c7029140": "simulacrum",
  "698197eea5dc6923c702924a": "teleport",
  "698197afa5dc6923c7028a08": "antipathy-or-sympathy",
  "698197afa5dc6923c7028a1d": "holy-aura",
  "698197b2a5dc6923c7028a55": "glibness",
  "698197b8a5dc6923c7028b2e": "incendiary-cloud",
  "698197b9a5dc6923c7028b58": "demiplane",
  "698197bca5dc6923c7028bba": "animal-shapes",
  "698197bfa5dc6923c7028c2a": "earthquake",
  "698197c3a5dc6923c7028cbd": "clone",
  "698197c5a5dc6923c7028ce7": "maze",
  "698197d6a5dc6923c7028f33": "dominate-monster",
  "698197d7a5dc6923c7028f56": "antimagic-field",
  "698197dfa5dc6923c7029052": "feeblemind",
  "698197e7a5dc6923c7029178": "power-word-stun",
  "698197e9a5dc6923c70291b7": "mind-blank",
  "698197eaa5dc6923c70291be": "sunburst",
  "698197f1a5dc6923c70292ac": "control-weather",
  "698197f3a5dc6923c70292f2": "tsunami",
  "698197afa5dc6923c7028a0f": "astral-projection",
  "698197b2a5dc6923c7028a6a": "storm-of-vengeance",
  "698197b6a5dc6923c7028ae1": "gate",
  "698197bba5dc6923c7028bac": "wish",
  "698197bca5dc6923c7028bc1": "weird",
  "698197bda5dc6923c7028bdd": "imprisonment",
  "698197c2a5dc6923c7028c7e": "true-resurrection",
  "698197c2a5dc6923c7028c85": "true-polymorph",
  "698197c8a5dc6923c7028d6c": "mass-heal",
  "698197caa5dc6923c7028d9d": "shapechange",
  "698197caa5dc6923c7028da4": "meteor-swarm",
  "698197d1a5dc6923c7028ea0": "time-stop",
  "698197daa5dc6923c7028fb8": "foresight",
  "698197e0a5dc6923c7029083": "prismatic-wall",
  "698197e7a5dc6923c702916a": "power-word-heal",
  "698197e7a5dc6923c7029171": "power-word-kill",
  "698197c9a5dc6923c7028d08": "disguise-self",
};

export const SPELL_BY_SLUG = new Map(SPELLS.map(s => [s.slug, s]));

export const SPELL_BY_ID = new Map();

function registerSpellId(key, spell) {
  if (!key) return;
  const k = String(key).trim().toLowerCase();
  if (k) SPELL_BY_ID.set(k, spell);
}

SPELLS.forEach(s => {
  if (s.id) registerSpellId(s.id, s);
  if (s.slug) registerSpellId(s.slug, s);
  if (Array.isArray(s.aliases)) {
    s.aliases.forEach(a => registerSpellId(a, s));
  }
});

for (const [aliasId, slug] of Object.entries(LSS_2024_ALIASES)) {
  const target = SPELL_BY_SLUG.get(slug);
  if (target) {
    registerSpellId(aliasId, target);
  }
}

const origGet = SPELL_BY_ID.get.bind(SPELL_BY_ID);
const origHas = SPELL_BY_ID.has.bind(SPELL_BY_ID);

SPELL_BY_ID.get = function(key) {
  if (!key) return undefined;
  const k = String(key).trim().toLowerCase();
  return origGet(k) || SPELL_BY_SLUG.get(LSS_2024_ALIASES[k]);
};

SPELL_BY_ID.has = function(key) {
  if (!key) return false;
  const k = String(key).trim().toLowerCase();
  return origHas(k) || Boolean(LSS_2024_ALIASES[k]);
};

const LS_KEY = "dnd-sheet-v4";

export let characters = load();

function unpack(doc) {
  return { ...doc, data: typeof doc.data === "string" ? JSON.parse(doc.data) : doc.data };
}

function load() {
  try {
    const saved = localStorage.getItem(LS_KEY) || localStorage.getItem("dnd-sheet-v3");
    if (saved) {
      const list = JSON.parse(saved).map(unpack);
      // Гарантируем, что оба дефолтных персонажа (За-яйц и Шлек) всегда присутствуют в списке
      const existingKeys = new Set(list.map(charKey));
      let changed = false;
      for (const defChar of charactersRaw.map(unpack)) {
        if (!existingKeys.has(charKey(defChar))) {
          list.push(defChar);
          changed = true;
        }
      }
      if (changed || !localStorage.getItem(LS_KEY)) {
        try {
          localStorage.setItem(LS_KEY, JSON.stringify(list.map(c => ({ ...c, data: c.data }))));
        } catch {}
      }
      return list;
    }
  } catch (e) { console.warn("localStorage restore failed", e); }
  return charactersRaw.map(unpack);
}

let saveTimer = null;

export function flushSave() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(characters));
  } catch (e) { console.warn("save failed", e); }
}

export function save(immediate = false) {
  if (immediate) {
    flushSave();
    return;
  }
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(flushSave, 150);
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", () => { if (saveTimer) flushSave(); });
  window.addEventListener("beforeunload", () => { if (saveTimer) flushSave(); });
}

export function reset() {
  localStorage.removeItem(LS_KEY);
  characters = charactersRaw.map(unpack);
}

/* сигнатура персонажа — чтобы при импорте не плодить дубли */
function charKey(c) {
  const d = c.data || {};
  const i = d.info || {};
  return [d.name?.value || "", i.level?.value || "", i.race?.value || "", i.charClass?.value || ""].join("|");
}

export function importCharacters(input) {
  // принимаем и массив персонажей (экспорт списка), и одного персонажа (экспорт карточки)
  const arr = Array.isArray(input)
    ? input
    : (input && typeof input === "object" ? [input] : []);
  if (!arr.length) throw new Error("В файле нет ни одного персонажа");
  const incoming = arr.map(unpack);
  // как на сайте: персонажи с такими же именем/уровнем/классом заменяются, новые — добавляются
  let added = 0, replaced = 0;
  for (const c of incoming) {
    const key = charKey(c);
    const idx = characters.findIndex(x => charKey(x) === key);
    if (idx >= 0) { characters[idx] = c; replaced++; }
    else { characters.push(c); added++; }
  }
  save(true);
  return { added, replaced, total: characters.length };
}

export function exportCharacters() {
  return JSON.stringify(
    characters.map(c => ({ ...c, data: JSON.stringify(c.data) })),
    null, 2,
  );
}

/* ============ Создание нового персонажа (шаблон «default») ============ */
const hex = (n = 12) => Array.from({ length: n }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");

const SKILL_IDS = [
  ["acrobatics", "dex"], ["sleight of hand", "dex"], ["stealth", "dex"],
  ["athletics", "str"],
  ["arcana", "int"], ["history", "int"], ["investigation", "int"], ["nature", "int"], ["religion", "int"],
  ["insight", "wis"], ["perception", "wis"], ["survival", "wis"], ["medicine", "wis"], ["animal handling", "wis"],
  ["deception", "cha"], ["intimidation", "cha"], ["performance", "cha"], ["persuasion", "cha"],
];

export function blankCharacter() {
  const stats = {};
  const saves = {};
  for (const st of ["str", "dex", "con", "int", "wis", "cha"]) {
    stats[st] = { name: st, score: 10 };
    saves[st] = { name: st, isProf: false };
  }
  const skills = {};
  for (const [id, base] of SKILL_IDS) skills[id] = { baseStat: base, name: id };

  return {
    tags: [],
    rooms: [],
    disabledBlocks: {
      "info-left": [], "info-right": [], "subinfo-left": [], "subinfo-right": [],
      "notes-left": [], "notes-right": [], _id: hex(24),
    },
    edition: "2024",
    sheetEdition: "2024",
    spells: {
      mode: "cards", prepared: [], book: [], slotless: [],
      edition: "2024", granted: [], pending: [],
    },
    linkAccess: "none",
    data: {
      jsonType: "character",
      template: "default",
      name: { value: "" },
      info: {
        charClass: { name: "charClass", value: "" },
        charSubclass: { name: "charSubclass", value: "" },
        level: { name: "level", value: 1 },
        background: { name: "background", value: "" },
        playerName: { name: "playerName", value: "" },
        race: { name: "race", value: "" },
        alignment: { name: "alignment", value: "" },
        experience: { name: "experience", value: "" },
      },
      subInfo: {
        age: { name: "age", value: "" },
        height: { name: "height", value: "" },
        weight: { name: "weight", value: "" },
        eyes: { name: "eyes", value: "" },
        skin: { name: "skin", value: "" },
        hair: { name: "hair", value: "" },
      },
      spellsInfo: {
        base: { name: "base", value: "" },
        save: { name: "save", value: "" },
        mod: { name: "mod", value: "" },
      },
      spells: {},
      spellsPact: {},
      bonuses: {},
      proficiency: 2,
      stats,
      saves,
      skills,
      vitality: {
        "hp-dice-current": { value: 1 },
        "hp-dice-multi": {},
        darkvision: { value: 0 },
      },
      attunementsList: [{ id: "attunement-" + Date.now(), checked: false, value: "" }],
      weaponsList: [{ id: "weapon-" + Date.now(), name: { value: "" }, dmg: { value: "" } }],
      text: {},
      coins: {},
      resources: {},
      conditions: [],
    },
    jsonType: "character",
    version: 2,
  };
}

export function addCharacter(c) {
  characters.push(c);
  save(true);
  return characters.length - 1;
}

export function removeCharacter(i) {
  characters.splice(i, 1);
  save(true);
}

export function duplicateCharacter(i) {
  const copy = JSON.parse(JSON.stringify(characters[i]));
  copy.data.name.value = (copy.data.name.value || "Безымянный персонаж") + " (копия)";
  characters.splice(i + 1, 0, copy);
  save(true);
  return i + 1;
}
