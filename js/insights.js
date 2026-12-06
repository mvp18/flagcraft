/* ==========================================================================
   FlagCraft — Global Variety Engine, Seeded PRNG, Dynamic Player Traits,
   Historical Insights & Odd-One-Out Pattern Puzzle Generator
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

(function () {
  // Region mapping for all 199 ISO codes so players can explore any part of the world
  const REGIONS = {
    'asia-pacific': [
      'af','au','bd','bn','bt','cn','fj','fm','id','in','jp','kg','kh','ki','kp','kr','kz',
      'la','lk','mh','mm','mn','mv','my','np','nr','nz','pg','ph','pk','pw','sb','sg','th',
      'tj','tl','tm','to','tv','tw','uz','vn','vu','ws'
    ],
    americas: [
      'ag','ar','bb','bo','br','bs','bz','ca','cl','co','cr','cu','dm','do','ec','gd','gl',
      'gt','gy','hn','ht','jm','kn','lc','mx','ni','pa','pe','pr','py','sr','sv','tt','us',
      'uy','vc','ve'
    ],
    africa: [
      'ao','bf','bi','bj','bw','cd','cf','cg','ci','cm','cv','dj','dz','eg','er','et','ga',
      'gh','gm','gn','gq','gw','ke','km','lr','ls','ly','ma','mg','ml','mr','mu','mw','mz',
      'na','ne','ng','rw','sc','sd','sl','sn','so','ss','st','sz','td','tg','tn','tz','ug',
      'za','zm','zw'
    ],
    europe: [
      'ad','al','am','at','az','ba','be','bg','by','ch','cy','cz','de','dk','ee','es','fi',
      'fr','gb','ge','gr','hr','hu','ie','is','it','li','lt','lu','lv','mc','md','me','mk',
      'mt','nl','no','pl','pt','ro','rs','ru','se','si','sk','sm','tr','ua','va','xk'
    ],
    'middle-east': [
      'ae','bh','eg','il','iq','ir','jo','kw','lb','om','ps','qa','sa','sy','tr','ye'
    ]
  };

  const REGION_LOOKUP = {};
  Object.keys(REGIONS).forEach(reg => {
    REGIONS[reg].forEach(code => {
      if (!REGION_LOOKUP[code]) REGION_LOOKUP[code] = reg;
    });
  });

  // Deterministic seeded PRNG (Mulberry32) for identical multiplayer / group rooms
  function hashSeed(str) {
    let h = 1779033703 ^ String(str).length;
    for (let i = 0; i < String(str).length; i++) {
      h = Math.imul(h ^ String(str).charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return (h >>> 0) || 1;
  }

  function createRng(seedStr) {
    if (!seedStr) return Math.random;
    let a = hashSeed(seedStr);
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleRng(arr, rng) {
    const r = rng || Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /**
   * Builds a guaranteed NO-REPEAT, regionally & visually DIVERSE deck.
   * Round-robins across visual families & world regions so 10-flag rounds
   * pull smoothly from Asia, Americas, Oceania, Africa, Europe & Middle East.
   */
  function buildVariedDeck(pool, count, rng) {
    const r = rng || Math.random;
    if (!pool || !pool.length) return [];

    // Bucket by family so no single family dominates a session
    const byFam = {};
    pool.forEach(f => {
      if (!byFam[f.family]) byFam[f.family] = [];
      byFam[f.family].push(f);
    });
    const famKeys = shuffleRng(Object.keys(byFam), r);
    famKeys.forEach(k => { byFam[k] = shuffleRng(byFam[k], r); });

    const deck = [];
    const seenRegionsRecent = [];
    let guard = 0;

    while (deck.length < Math.min(count, pool.length) && guard < 1000) {
      guard++;
      let addedThisPass = false;
      for (const k of famKeys) {
        if (deck.length >= Math.min(count, pool.length)) break;
        const bucket = byFam[k];
        if (!bucket || !bucket.length) continue;

        // Prefer a flag from a region not just picked
        let pickIdx = bucket.findIndex(f => !seenRegionsRecent.includes(REGION_LOOKUP[f.code]));
        if (pickIdx === -1) pickIdx = 0;
        const [picked] = bucket.splice(pickIdx, 1);
        deck.push(picked);
        seenRegionsRecent.push(REGION_LOOKUP[picked.code]);
        if (seenRegionsRecent.length > 3) seenRegionsRecent.shift();
        addedThisPass = true;
      }
      if (!addedThisPass) break;
    }

    return deck;
  }

  // ==================== DYNAMIC PLAYER TRAITS & HISTORICAL INSIGHTS ====================
  const FAMILY_TRAITS = {
    'pan-arab':           { title: 'Desert Pattern Hawk',    emoji: '🦅', adj: 'Sharp-Eyed' },
    'nordic-cross':       { title: 'Nordic Navigator',       emoji: '🧭', adj: 'Crisp & Steady' },
    'suns-discs':         { title: 'Solar Spotter',          emoji: '☀️', adj: 'Radiant' },
    'euro-tricolor':      { title: 'Tricolor Maestro',       emoji: '🎨', adj: 'Color-Savvy' },
    'pan-african':        { title: 'Rhythm Reader',          emoji: '🥁', adj: 'Vibrant' },
    'stars-stripes':      { title: 'Canton Commander',       emoji: '⭐', adj: 'Eagle-Eyed' },
    'bicolors-bands':     { title: 'Minimalist Ace',         emoji: '🎀', adj: 'Precise' },
    'crescent-star':      { title: 'Night-Sky Scholar',      emoji: '🌙', adj: 'Observant' },
    'triangles-chevrons': { title: 'Geometry Tactician',     emoji: '📐', adj: 'Razor-Sharp' },
    'latin-carib':        { title: 'Americas Pathfinder',    emoji: '🌴', adj: 'Adventurous' },
    'diagonals':          { title: 'Diagonal Daredevil',     emoji: '⚡', adj: 'Dynamic' },
    'island-stars':       { title: 'Ocean Constellation Scout', emoji: '🌊', adj: 'Perceptive' },
    'slavic-crests':      { title: 'Heraldry Detective',     emoji: '🛡️', adj: 'Detail-Driven' },
    'unique-icons':       { title: 'Iconic Legend',          emoji: '🦚', adj: 'Unmistakable' }
  };

  function computePlayerInsights(stats, sessionLog) {
    const FLAGS = window.FlagCraft.FLAGS;
    const FLAG_MAP = window.FlagCraft.FLAG_MAP;
    const FAMILIES = window.FlagCraft.FAMILIES;
    const FAMILY_MAP = window.FlagCraft.FAMILY_MAP;

    stats = stats || {};
    sessionLog = sessionLog || [];

    // 1. Per-family historical accuracy
    const famPerf = FAMILIES.map(fam => {
      let right = 0, wrong = 0;
      fam.flags.forEach(f => {
        const s = stats[f.code];
        if (s) { right += s.right || 0; wrong += s.wrong || 0; }
      });
      const total = right + wrong;
      const acc = total > 0 ? Math.round((right / total) * 100) : null;
      return { fam, right, wrong, total, acc };
    });

    const attemptedFams = famPerf.filter(x => x.total >= 2);
    const strongestFam = attemptedFams.length
      ? [...attemptedFams].sort((a, b) => (b.acc - a.acc) || (b.right - a.right))[0]
      : null;
    const weakestFam = attemptedFams.length
      ? [...attemptedFams].sort((a, b) => (a.acc - b.acc) || (b.wrong - a.wrong))[0]
      : famPerf.find(x => x.total === 0) || famPerf[0];

    // 2. Session accuracy & adjectives
    const sRight = sessionLog.filter(x => x.ok).length;
    const sTotal = sessionLog.length;
    const sAcc = sTotal ? Math.round((sRight / sTotal) * 100) : 100;

    let speedAdj = 'Thoughtful';
    if (sAcc >= 90) speedAdj = 'Unstoppable';
    else if (sAcc >= 75) speedAdj = 'Keen & Agile';
    else if (sAcc >= 55) speedAdj = 'Steady Climber';
    else speedAdj = 'Curious Challenger';

    const baseTrait = strongestFam && FAMILY_TRAITS[strongestFam.fam.id]
      ? FAMILY_TRAITS[strongestFam.fam.id]
      : { title: 'World Flag Explorer', emoji: '🧭', adj: 'Curious' };

    const adjectives = [baseTrait.adj, speedAdj];
    if (sAcc === 100 && sTotal >= 5) adjectives.push('Flawless');

    // 3. Historical strongest flags & common mistakes across all rounds
    const allEntries = Object.keys(stats)
      .filter(code => FLAG_MAP[code])
      .map(code => {
        const s = stats[code];
        return { flag: FLAG_MAP[code], right: s.right || 0, wrong: s.wrong || 0 };
      });

    const topRight = [...allEntries]
      .filter(e => e.right > 0)
      .sort((a, b) => (b.right - b.wrong) - (a.right - a.wrong) || b.right - a.right)
      .slice(0, 5);

    const commonMistakes = [...allEntries]
      .filter(e => e.wrong > 0)
      .sort((a, b) => b.wrong - a.wrong || a.right - b.right)
      .slice(0, 5);

    // 4. Tailored Next Objective based on actual skill gaps
    let objective = null;
    if (weakestFam && weakestFam.total >= 2 && weakestFam.acc < 75) {
      objective = {
        famId: weakestFam.fam.id,
        headline: `Conquer ${weakestFam.fam.emoji} ${weakestFam.fam.name}`,
        detail: `You're currently at ${weakestFam.acc}% accuracy here (${weakestFam.right} right, ${weakestFam.wrong} missed). Run a quick 2-min lesson or Twin Showdown to turn this weakness into a strength!`,
        ctaLabel: `▶ Train ${weakestFam.fam.name}`
      };
    } else {
      const untried = famPerf.find(x => x.total === 0);
      if (untried) {
        objective = {
          famId: untried.fam.id,
          headline: `Explore New Territory: ${untried.fam.emoji} ${untried.fam.name}`,
          detail: `You haven't tested ${untried.fam.name} yet! Branch out beyond your comfort zone to broaden your global range.`,
          ctaLabel: `▶ Discover ${untried.fam.name}`
        };
      } else {
        const lowest = [...famPerf].sort((a, b) => (a.acc || 0) - (b.acc || 0))[0];
        objective = {
          famId: lowest.fam.id,
          headline: `Push ${lowest.fam.emoji} ${lowest.fam.name} to 100%`,
          detail: `Your global pattern skills are strong! Polish ${lowest.fam.name} (${lowest.acc || 0}% accuracy) to reach total mastery.`,
          ctaLabel: `▶ Master ${lowest.fam.name}`
        };
      }
    }

    return {
      traitEmoji: baseTrait.emoji,
      traitTitle: baseTrait.title,
      adjectives,
      strongestFam,
      weakestFam,
      topRight,
      commonMistakes,
      objective,
      sessionAcc: sAcc,
      sessionRight: sRight,
      sessionTotal: sTotal
    };
  }

  // ==================== ODD ONE OUT PATTERN DETECTIVE PUZZLES ====================
  const ODD_RULES = [
    {
      rule: '3 flags have an off-center Nordic Cross; 1 does not!',
      group: ['dk', 'se', 'fi', 'no', 'is'],
      odd: ['ch', 'ge', 'gb', 'to', 'gr']
    },
    {
      rule: '3 flags have a triangle on the left edge; 1 uses a different shape!',
      group: ['ps', 'jo', 'sd', 'cz', 'ph', 'cu', 'pr', 'bs', 'dj', 'ss'],
      odd: ['ae', 'kw', 'om', 'bj', 'mg']
    },
    {
      rule: '3 flags have 3 VERTICAL stripes; 1 has HORIZONTAL stripes!',
      group: ['fr', 'it', 'ie', 'ci', 'be', 'ro', 'td', 'ml', 'gn', 'sn', 'cm', 'ng', 'pe', 'mx'],
      odd: ['de', 'nl', 'lu', 'ru', 'hu', 'bg', 'ee', 'gh', 'bo', 'lt', 'am', 'ga', 'sl']
    },
    {
      rule: '3 flags have 3 HORIZONTAL stripes; 1 stands VERTICAL!',
      group: ['de', 'nl', 'lu', 'ru', 'at', 'hu', 'bg', 'ee', 'gh', 'bo', 'lt', 'am', 'ga', 'sl', 'ye'],
      odd: ['fr', 'it', 'ie', 'ci', 'be', 'ro', 'ml', 'gn', 'ng', 'pe']
    },
    {
      rule: '3 flags feature a Union Jack in the top-left corner; 1 has a different canton!',
      group: ['au', 'nz', 'fj', 'tv'],
      odd: ['us', 'lr', 'cl', 'tw', 'ws', 'my', 'gr', 'to']
    },
    {
      rule: '3 flags feature a bold diagonal slash; 1 has horizontal stripes!',
      group: ['tt', 'tz', 'cd', 'cg', 'na', 'kn', 'sb', 'bn', 'mh'],
      odd: ['bw', 'gm', 'th', 'cr', 'sr', 'la', 'mu']
    },
    {
      rule: '3 flags feature a Crescent Moon; 1 features a Sun or Circle only!',
      group: ['tr', 'tn', 'pk', 'dz', 'sg', 'my', 'az', 'uz', 'ly', 'mr', 'mv', 'tm', 'km'],
      odd: ['jp', 'bd', 'pw', 'la', 'ne', 'kr', 'mk', 'rw']
    },
    {
      rule: '3 flags are from the Gran Colombia / Americas Yellow-Blue-Red family; 1 is NOT!',
      group: ['co', 'ec', 've'],
      odd: ['ro', 'td', 'md', 'ad', 'am']
    },
    {
      rule: '3 flags are simple 2-stripe Bicolors; 1 has 3 stripes!',
      group: ['ua', 'pl', 'id', 'mc', 'mt', 'va', 'sm', 'li', 'ht', 'ao'],
      odd: ['ru', 'nl', 'at', 'de', 'hu', 'ee', 'fr', 'it']
    },
    {
      rule: '3 flags are from Asia & Oceania; 1 is from Europe or the Americas!',
      group: ['jp', 'kr', 'in', 'th', 'vn', 'ph', 'id', 'my', 'sg', 'au', 'nz', 'np', 'bt', 'lk', 'kh'],
      odd: ['br', 'ar', 'ca', 'mx', 'fr', 'de', 'no', 'es', 'pt', 'pl']
    },
    {
      rule: '3 flags use Pan-African Red-Yellow-Green; 1 uses a completely different palette!',
      group: ['ml', 'gn', 'sn', 'cm', 'gh', 'bo', 'et', 'bj', 'gw', 'cg', 'lt', 'mm'],
      odd: ['fr', 'se', 'fi', 'gr', 'ar', 'uy', 'ee', 'bw', 'ua']
    },
    {
      rule: '3 flags feature a single big star in the center; 1 has a circle or crescent!',
      group: ['vn', 'so', 'ma', 'bf', 'gh', 'mm', 'sr'],
      odd: ['jp', 'bd', 'pw', 'tr', 'tn', 'la']
    }
  ];

  function generateOddOneOutRound(rng) {
    const FLAG_MAP = window.FlagCraft.FLAG_MAP;
    const r = rng || Math.random;
    const ruleObj = ODD_RULES[Math.floor(r() * ODD_RULES.length)];
    const validGroup = ruleObj.group.map(c => FLAG_MAP[c]).filter(Boolean);
    const validOdd = ruleObj.odd.map(c => FLAG_MAP[c]).filter(Boolean);
    const trio = shuffleRng(validGroup, r).slice(0, 3);
    const oddOne = shuffleRng(validOdd, r)[0];
    return {
      choices: shuffleRng([...trio, oddOne], r),
      oddFlag: oddOne,
      rule: ruleObj.rule
    };
  }

  window.FlagCraft.Insights = {
    REGIONS,
    REGION_LOOKUP,
    createRng,
    shuffleRng,
    buildVariedDeck,
    computePlayerInsights,
    generateOddOneOutRound
  };
})();
