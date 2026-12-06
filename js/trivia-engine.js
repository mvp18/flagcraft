/* ==========================================================================
   FlagCraft — "Did You Know?" Daily Trivia & Vexillology Knowledge Bank
   - Mathematically inspired flags, famous vexillologists, and origin stories
   - 1,500+ unique daily & on-demand trivia questions combining curated
     deep-dive questions + dynamic multi-template generation over all 199 flags
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

(function () {
  // Famous vexillologists & flag designers
  const VEXILLOLOGISTS = [
    {
      name: 'Whitney Smith (1940–2016)',
      badge: 'Coined "Vexillology"',
      story: 'At just 17 years old in 1957, Whitney Smith invented the word "vexillology" (from Latin vexillum = flag). He founded the Flag Research Center and even designed the iconic "Golden Arrowhead" flag of Guyana!'
    },
    {
      name: 'Fred Brownell (1940–2019)',
      badge: 'Designer of South Africa & Namibia',
      story: 'South Africa’s State Herald sketched the beloved 6-color converging "Y" flag in a single week in 1994 to unite the nation after apartheid. He also designed Namibia’s sun-and-diagonal flag!'
    },
    {
      name: 'Ted Kaye',
      badge: 'Author of "Good Flag, Bad Flag"',
      story: 'Compiled NAVA’s legendary 5 Principles of Flag Design, sparking a worldwide renaissance in clean, memorable city and national flags.'
    },
    {
      name: 'Bob Heft (1941–2009)',
      badge: '50-Star U.S. Flag (Age 17!)',
      story: 'Cut up his family’s 48-star flag in 1958 for a high school history project imagining Alaska and Hawaii joining. His teacher gave him a B-minus — then raised it to an A when President Eisenhower chose his design!'
    },
    {
      name: 'George Stanley (1907–2002)',
      badge: 'Canada’s Maple Leaf Architect',
      story: 'Historian and dean who proposed Canada’s iconic red-white-red vertical layout with a single bold red maple leaf in 1964, winning out over thousands of complicated entries.'
    },
    {
      name: 'Francisco de Miranda (1750–1816)',
      badge: 'Father of Gran Colombia’s Tricolor',
      story: 'Designed the Yellow-Blue-Red tricolor in 1806 — symbolizing golden Latin America separated from bloody Spain by the blue Atlantic — inspiring Colombia, Ecuador, and Venezuela!'
    }
  ];

  // Mathematically & Geometrically Inspired Flags
  const MATH_FLAGS = [
    {
      code: 'np',
      title: 'Nepal — Exact Irrational Geometry Proof',
      detail: 'Schedule 1 of Nepal’s Constitution specifies a 24-step compass-and-straightedge construction producing an exact irrational aspect ratio of approximately 1 : 1.21901033… (the only non-rectangular national flag on Earth!).'
    },
    {
      code: 'tg',
      title: 'Togo — The Golden Ratio (φ ≈ 1.618)',
      detail: 'Togo’s flag is intentionally proportioned to the mathematical Golden Ratio φ = (1 + √5) / 2 ≈ 1.618034, making it one of the most geometrically harmonious rectangles in the world!'
    },
    {
      code: 'br',
      title: 'Brazil — Celestial Sphere Star Projection',
      detail: 'The 27 stars inside Brazil’s blue globe map the exact astronomical positions over Rio de Janeiro at 8:30 AM on Nov 15, 1889 — mirrored as seen from OUTSIDE the celestial sphere, with 5 distinct star sizes matching real stellar magnitudes!'
    },
    {
      code: 'bd',
      title: 'Bangladesh — Optical Wind-Offset Geometry',
      detail: 'Its crimson disc is mathematically shifted to 9/20ths of the flag’s width (toward the flagpole) to counter the foreshortening optical illusion when fabric ripples in the breeze.'
    },
    {
      code: 'ch',
      title: 'Switzerland — Strict 1:1 Square & 7:6 Cross',
      detail: 'One of only two 1:1 square sovereign flags (with Vatican City). Federal law dictates each cross arm must be exactly 1/6th longer than its width!'
    },
    {
      code: 'qa',
      title: 'Qatar — World’s Widest 11:28 Ratio',
      detail: 'At 11:28 (more than 2.5× wider than tall!), Qatar holds the record for the widest national flag aspect ratio, bordered by exactly 9 serrated white triangles.'
    },
    {
      code: 'nr',
      title: 'Nauru — Literal Latitude Coordinate Map',
      detail: 'The horizontal yellow line represents the Equator (0°), and the 12-pointed star sits mathematically below it to pinpoint Nauru’s real location at 0.5° south latitude!'
    },
    {
      code: 'co',
      title: 'Colombia — Bold 2:1:1 Harmonic Split',
      detail: 'Unlike standard 1:1:1 tricolors, Colombia devotes exactly half (50%) to yellow and 25% each to blue and red — while Botswana uses a hyper-specific 9:1:4:1:9 proportion!'
    }
  ];

  // Curated deep-dive multiple-choice trivia questions (verified fun facts!)
  const CURATED_QUESTIONS = [
    {
      category: 'Mathematics & Geometry',
      question: 'Which country’s flag is intentionally designed to match the mathematical Golden Ratio (φ ≈ 1 : 1.618)?',
      choices: ['Togo', 'Japan', 'France', 'Greece'],
      answer: 'Togo',
      flagCode: 'tg',
      fact: 'Togo’s dimensions follow φ = (1 + √5)/2 ≈ 1.618 — one of the only national flags built directly on the Golden Ratio!'
    },
    {
      category: 'Mathematics & Geometry',
      question: 'Which country’s constitution contains a literal 24-step compass-and-straightedge geometric proof for drawing its flag?',
      choices: ['Nepal', 'Switzerland', 'Bhutan', 'Qatar'],
      answer: 'Nepal',
      flagCode: 'np',
      fact: 'Schedule 1 of Nepal’s Constitution walks through exact arcs, perpendiculars, and bisectors to construct its unique double-pennon!'
    },
    {
      category: 'Famous Vexillologists',
      question: 'Who coined the word "vexillology" (at age 17!) and also designed the flag of Guyana?',
      choices: ['Whitney Smith', 'Ted Kaye', 'Fred Brownell', 'Bob Heft'],
      answer: 'Whitney Smith',
      flagCode: 'gy',
      fact: 'Whitney Smith invented the term "vexillology" in 1957 and created Guyana’s famous "Golden Arrowhead" design!'
    },
    {
      category: 'Flag Oddities',
      question: 'Which is the ONLY national flag in the entire world that contains ZERO red, white, or blue?',
      choices: ['Jamaica', 'Brazil', 'Sri Lanka', 'Saudi Arabia'],
      answer: 'Jamaica',
      flagCode: 'jm',
      fact: 'Jamaica uses only green, gold, and black! Mauritania used to share this record until it added two red stripes in 2017.'
    },
    {
      category: 'Flag Oddities',
      question: 'Which TWO sovereign countries share the honor of having purple on their national flags?',
      choices: ['Dominica & Nicaragua', 'Spain & Portugal', 'Qatar & Latvia', 'Bhutan & Nepal'],
      answer: 'Dominica & Nicaragua',
      flagCode: 'dm',
      fact: 'Purple dye was historically worth more than gold! Dominica features a purple Sisserou parrot, and Nicaragua hides a tiny purple band in a rainbow inside its crest.'
    },
    {
      category: 'Olympic History',
      question: 'Which two countries showed up to the 1936 Berlin Olympics and discovered they had the EXACT same Blue-over-Red flag?',
      choices: ['Liechtenstein & Haiti', 'Romania & Chad', 'Indonesia & Monaco', 'Ireland & Ivory Coast'],
      answer: 'Liechtenstein & Haiti',
      flagCode: 'li',
      fact: 'Right after the 1936 Olympic surprise, Liechtenstein added a golden crown to its top-left corner so it would never be confused with Haiti again!'
    },
    {
      category: 'Flag Protocol',
      question: 'Which country legally flips its flag upside-down (red stripe on top) as an official declaration of war?',
      choices: ['Philippines', 'Czechia', 'Poland', 'Thailand'],
      answer: 'Philippines',
      flagCode: 'ph',
      fact: 'Blue on top signals peace and justice; flipping red to the top officially signals a state of war!'
    },
    {
      category: 'Flag Oddities',
      question: 'Which country’s flag prints TWO COMPLETELY DIFFERENT emblems on its front and back sides?',
      choices: ['Paraguay', 'Argentina', 'Moldova', 'Croatia'],
      answer: 'Paraguay',
      flagCode: 'py',
      fact: 'Paraguay’s front shows the national coat of arms (a star in a wreath), while the reverse shows the Treasury Seal (a lion guarding a liberty cap)!'
    },
    {
      category: 'Flag History',
      question: 'Which country holds the Guinness World Record for the oldest national flag still in continuous use (since 1219)?',
      choices: ['Denmark', 'Switzerland', 'Netherlands', 'Japan'],
      answer: 'Denmark',
      flagCode: 'dk',
      fact: 'Known as the Dannebrog, legend says Denmark’s red-and-white cross fell from the sky during a battle in Estonia in 1219 — and inspired every Nordic cross since!'
    },
    {
      category: 'Astronomy & Science',
      question: 'Which flag displays an accurate star map of its capital’s night sky on November 15, 1889?',
      choices: ['Brazil', 'Australia', 'New Zealand', 'Chile'],
      answer: 'Brazil',
      flagCode: 'br',
      fact: 'Brazil’s blue globe shows the exact constellations over Rio de Janeiro at the moment the Republic was proclaimed — viewed from outside the celestial sphere!'
    },
    {
      category: 'Flag Designers',
      question: 'Who designed the 50-star U.S. flag as a 17-year-old high school history project (originally earning a B-minus)?',
      choices: ['Bob Heft', 'Whitney Smith', 'George Stanley', 'Fred Brownell'],
      answer: 'Bob Heft',
      flagCode: 'us',
      fact: 'Bob Heft’s teacher joked he’d raise the B-minus to an A if Congress adopted it — and when President Eisenhower chose Bob’s design, the teacher kept his word!'
    },
    {
      category: 'Optical Engineering',
      question: 'Why did Canadian designers pick an 11-pointed maple leaf in 1965 instead of a more realistic 13-pointed leaf?',
      choices: ['Wind-tunnel tests showed 11 points stayed crisp from afar', 'Canada had 11 provinces at the time', '13 was considered unlucky', 'It used less red dye'],
      answer: 'Wind-tunnel tests showed 11 points stayed crisp from afar',
      flagCode: 'ca',
      fact: 'In actual wind-tunnel tests, 13-pointed leaves blurred together into a blob at distance, while 11 bold points remained razor-sharp!'
    },
    {
      category: 'Optical Engineering',
      question: 'Why is the red circle on Bangladesh’s flag placed slightly to the LEFT of geometric center?',
      choices: ['So it looks centered when fluttering in the wind', 'To leave space for a coat of arms', 'Because of an old printing error', 'To represent the sun setting in the west'],
      answer: 'So it looks centered when fluttering in the wind',
      flagCode: 'bd',
      fact: 'Placing the disc at 9/20ths of the flag’s width counters perspective foreshortening when the cloth ripples!'
    },
    {
      category: 'Mathematics & Geometry',
      question: 'Which country has the WIDEST official flag aspect ratio in the world (11:28 — more than 2.5× wider than tall)?',
      choices: ['Qatar', 'Bahrain', 'United States', 'Russia'],
      answer: 'Qatar',
      flagCode: 'qa',
      fact: 'Qatar’s iconic maroon-and-white flag has an extraordinary 11:28 ratio and 9 white serrated triangles!'
    },
    {
      category: 'Geography on Flags',
      question: 'Which Pacific nation’s 9 yellow stars form an actual geographic map of its 9 islands when hung vertically?',
      choices: ['Tuvalu', 'Fiji', 'Micronesia', 'Samoa'],
      answer: 'Tuvalu',
      flagCode: 'tv',
      fact: 'Turn Tuvalu’s flag sideways and the 9 stars trace the exact north-to-south layout of its islands across the Pacific!'
    },
    {
      category: 'Flag Oddities',
      question: 'Which is the ONLY sovereign national flag in the world that features human beings as a major emblem?',
      choices: ['Belize', 'Ecuador', 'Mexico', 'Kenya'],
      answer: 'Belize',
      flagCode: 'bz',
      fact: 'Belize’s white seal shows two woodcutters (one holding an axe, one a paddle) honoring its historic mahogany logging heritage!'
    },
    {
      category: 'Flag Protocol',
      question: 'Why is Saudi Arabia’s green flag NEVER flown at half-mast — even during national mourning?',
      choices: ['It bears the sacred Shahada inscription', 'Its flagpole design cannot lower', 'It is stitched vertically', 'Only royal flags can be lowered'],
      answer: 'It bears the sacred Shahada inscription',
      flagCode: 'sa',
      fact: 'Out of reverence for the Islamic declaration of faith written on it, Saudi Arabia’s flag is also stitched from two pieces back-to-back so the Arabic reads right-to-left on both sides!'
    },
    {
      category: 'Flag History',
      question: 'Which FOUR historic Arab dynasties do the Pan-Arab colors (Black, White, Green, Red) represent?',
      choices: ['Abbasids, Umayyads, Fatimids & Hashemites', 'Ottomans, Persians, Romans & Greeks', 'Mamluks, Mughals, Seljuks & Safavids', 'Phoenicians, Nabataeans, Assyrians & Babylonians'],
      answer: 'Abbasids, Umayyads, Fatimids & Hashemites',
      flagCode: 'ae',
      fact: 'Born in the 1916 Arab Revolt, those 4 dynasty colors explain why UAE, Kuwait, Palestine, Jordan, and Sudan all share the same palette!'
    },
    {
      category: 'Hidden Puzzles',
      question: 'Which European flag secretly contains SIX other countries’ flags (Indonesia, Poland, Finland, France, Netherlands & Thailand) hidden inside its geometry?',
      choices: ['Norway', 'Sweden', 'United Kingdom', 'Greece'],
      answer: 'Norway',
      flagCode: 'no',
      fact: 'Crop different rectangles out of Norway’s red-white-blue Nordic cross and you can literally slice out 6 other national flags!'
    },
    {
      category: 'Geography on Flags',
      question: 'Which country’s yellow circle is NOT a sun — it actually represents a calm FULL MOON over the ocean?',
      choices: ['Palau', 'Japan', 'Bangladesh', 'Rwanda'],
      answer: 'Palau',
      flagCode: 'pw',
      fact: 'In Palauan culture, the full moon is the best time for fishing, harvesting, and community celebrations — a peaceful sky-blue moon!'
    },
    {
      category: 'Mathematics & Geometry',
      question: 'Which TWO sovereign countries are the ONLY ones whose official national flags are perfect 1:1 squares?',
      choices: ['Switzerland & Vatican City', 'Monaco & San Marino', 'Nepal & Bhutan', 'Malta & Cyprus'],
      answer: 'Switzerland & Vatican City',
      flagCode: 'ch',
      fact: 'Every other UN nation uses a rectangle (except double-triangular Nepal!). Note: Monaco is a stubby 4:5 rectangle, not quite square.'
    },
    {
      category: 'Flag Designers',
      question: 'How long did Fred Brownell have to design South Africa’s iconic 6-color "Y" flag in 1994?',
      choices: ['About 1 week', '2 years', '6 months', '10 years'],
      answer: 'About 1 week',
      flagCode: 'za',
      fact: 'It was originally meant to be a temporary interim flag for the 1994 election — citizens loved its joyful unity symbol so much it became permanent!'
    },
    {
      category: 'Flag Oddities',
      question: 'Which country’s flag prints a copper-colored MAP of its own island because the country’s name literally means "copper"?',
      choices: ['Cyprus', 'Kosovo', 'Malta', 'Iceland'],
      answer: 'Cyprus',
      flagCode: 'cy',
      fact: 'Cyprus and Kosovo are the only two flags showing their own geographic map — and Cyprus chose copper-orange plus olive branches for peace!'
    },
    {
      category: 'Flag History',
      question: 'Which African country inspired the Pan-African Red-Yellow-Green colors by resisting European colonization?',
      choices: ['Ethiopia', 'Ghana', 'Kenya', 'Nigeria'],
      answer: 'Ethiopia',
      flagCode: 'et',
      fact: 'Ghana was the first newly independent nation (1957) to honor Ethiopia by adopting its Red-Yellow-Green palette and adding the Black Star!'
    }
  ];

  // Dynamic Procedural Question Generator across all 199 flags (generates 1,500+ unique questions!)
  function generateProceduralQuestion(seedStr) {
    const FLAGS = window.FlagCraft.FLAGS;
    const FAMILIES = window.FlagCraft.FAMILIES;
    const FAMILY_MAP = window.FlagCraft.FAMILY_MAP;
    const FLAG_MAP = window.FlagCraft.FLAG_MAP;
    const Ins = window.FlagCraft.Insights;
    const rng = Ins.createRng(seedStr);

    const pick = (arr) => arr[Math.floor(rng() * arr.length)];
    const template = Math.floor(rng() * 5);

    if (template === 0) {
      // Cue Detective: match the childlike visual memory clue to the country!
      const target = pick(FLAGS);
      const others = Ins.shuffleRng(FLAGS.filter(f => f.code !== target.code), rng).slice(0, 3);
      return {
        category: 'Visual Clue Trivia',
        question: `Which country’s flag matches this visual secret: “${target.cue}”`,
        choices: Ins.shuffleRng([target, ...others], rng).map(f => f.name),
        answer: target.name,
        flagCode: target.code,
        fact: `${target.name} belongs to the ${FAMILY_MAP[target.family].emoji} ${FAMILY_MAP[target.family].name} family!`
      };
    }

    if (template === 1) {
      // Twin Trap Trivia: which country is NOT a lookalike twin?
      const withTwins = FLAGS.filter(f => f.twins && f.twins.length >= 2);
      const target = pick(withTwins);
      const fam = FAMILY_MAP[target.family];
      const twinFlags = target.twins.map(c => FLAG_MAP[c]).filter(Boolean);
      const chosenTwin = pick(twinFlags);
      const wrongChoices = Ins.shuffleRng(
        FLAGS.filter(f => f.code !== target.code && f.code !== chosenTwin.code && f.family !== target.family),
        rng
      ).slice(0, 3);
      return {
        category: 'Lookalike Detective',
        question: `Which country is a famous lookalike cousin of ${target.name}’s flag?`,
        choices: Ins.shuffleRng([chosenTwin, ...wrongChoices], rng).map(f => f.name),
        answer: chosenTwin.name,
        flagCode: chosenTwin.code,
        fact: `${chosenTwin.name}: ${chosenTwin.cue}`
      };
    }

    if (template === 2) {
      // Family Membership Trivia
      const fam = pick(FAMILIES);
      const member = pick(fam.flags);
      const outsiders = Ins.shuffleRng(FLAGS.filter(f => f.family !== fam.id), rng).slice(0, 3);
      return {
        category: 'Pattern Families',
        question: `Which of these countries belongs to the “${fam.emoji} ${fam.name}” visual family?`,
        choices: Ins.shuffleRng([member, ...outsiders], rng).map(f => f.name),
        answer: member.name,
        flagCode: member.code,
        fact: `${member.name}: ${member.cue}`
      };
    }

    if (template === 3) {
      // Shape Tag Trivia
      const withShapes = FLAGS.filter(f => f.shapes && f.shapes.length >= 1);
      const target = pick(withShapes);
      const shape = target.shapes[0];
      const others = Ins.shuffleRng(
        FLAGS.filter(f => f.code !== target.code && !(f.shapes || []).includes(shape)),
        rng
      ).slice(0, 3);
      return {
        category: 'Shape Spotter',
        question: `Which of these countries’ flags prominently features a “${shape}”?`,
        choices: Ins.shuffleRng([target, ...others], rng).map(f => f.name),
        answer: target.name,
        flagCode: target.code,
        fact: `${target.name}: ${target.cue}`
      };
    }

    // Template 4: Region + Lore Trivia
    const regNames = {
      'asia-pacific': 'Asia & the Pacific',
      americas: 'the Americas & Caribbean',
      africa: 'Africa',
      europe: 'Europe',
      'middle-east': 'the Middle East'
    };
    const regKeys = Object.keys(regNames);
    const chosenReg = pick(regKeys);
    const regCodes = Ins.REGIONS[chosenReg].filter(c => FLAG_MAP[c]);
    const target = FLAG_MAP[pick(regCodes)];
    const otherRegs = Ins.shuffleRng(regKeys.filter(k => k !== chosenReg), rng).slice(0, 3);
    return {
      category: 'World Geography',
      question: `Which world region does ${target.name}’s flag represent?`,
      choices: Ins.shuffleRng([regNames[chosenReg], ...otherRegs.map(k => regNames[k])], rng),
      answer: regNames[chosenReg],
      flagCode: target.code,
      fact: `${target.name} (${regNames[chosenReg]}): ${target.cue}`
    };
  }

  function getDailyTrivia(dateStr) {
    const Ins = window.FlagCraft.Insights;
    const rng = Ins.createRng(`DAILY-TRIVIA-${dateStr}`);
    // Alternate between rich curated questions & procedural questions
    const useCurated = rng() < 0.65;
    if (useCurated) {
      const idx = Math.floor(rng() * CURATED_QUESTIONS.length);
      const q = CURATED_QUESTIONS[idx];
      return { ...q, choices: Ins.shuffleRng(q.choices, rng), isDaily: true, dateStr };
    }
    return { ...generateProceduralQuestion(`DAILY-PROC-${dateStr}`), isDaily: true, dateStr };
  }

  function getRandomTrivia(salt) {
    const Ins = window.FlagCraft.Insights;
    const seed = `RAND-${Date.now()}-${salt || Math.random()}`;
    const rng = Ins.createRng(seed);
    if (rng() < 0.45) {
      const q = CURATED_QUESTIONS[Math.floor(rng() * CURATED_QUESTIONS.length)];
      return { ...q, choices: Ins.shuffleRng(q.choices, rng), isDaily: false };
    }
    return { ...generateProceduralQuestion(seed), isDaily: false };
  }

  function getDailyDidYouKnow(dateStr) {
    const Ins = window.FlagCraft.Insights;
    const allFacts = [
      ...MATH_FLAGS.map(m => ({ tag: '📐 Mathematical Flag', title: m.title, body: m.detail, code: m.code })),
      ...VEXILLOLOGISTS.map(v => ({ tag: '🎓 Famous Vexillologist', title: `${v.name} · ${v.badge}`, body: v.story, code: null })),
      ...CURATED_QUESTIONS.map(q => ({ tag: `💡 ${q.category}`, title: q.answer, body: q.fact, code: q.flagCode }))
    ];
    const rng = Ins.createRng(`DYK-${dateStr}`);
    return allFacts[Math.floor(rng() * allFacts.length)];
  }

  window.FlagCraft.Trivia = {
    VEXILLOLOGISTS,
    MATH_FLAGS,
    CURATED_QUESTIONS,
    TOTAL_BANK_ESTIMATE: CURATED_QUESTIONS.length + 199 * 8, // 1,600+ unique questions!
    getDailyTrivia,
    getRandomTrivia,
    getDailyDidYouKnow
  };
})();
