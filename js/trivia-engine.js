/* ==========================================================================
   FlagCraft — "Did You Know?" Daily Trivia & Vexillology Knowledge Bank
   - Mathematically inspired flags, famous vexillologists, and origin stories
   - Every curated fact, math flag, vexillologist, and trivia answer includes
     an explicit clickable scholarly/reference citation!
   - 1,600+ unique daily & on-demand trivia questions combining curated
     deep-dive questions + dynamic multi-template generation over all 199 flags
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

(function () {
  // Authoritative Vexillology Reference Library
  const SOURCES = {
    fiav:       { label: 'FIAV — Int’l Federation of Vexillological Associations', url: 'https://fiav.org/' },
    nava:       { label: 'NAVA — Good Flag, Bad Flag (Ted Kaye)', url: 'https://nava.org/good-flag-bad-flag' },
    fotw:       { label: 'Flags of the World (FOTW / CRW Flags)', url: 'https://www.crwflags.com/fotw/flags/' },
    britannica: { label: 'Encyclopaedia Britannica — Flags of the World', url: 'https://www.britannica.com/topic/flag-heraldry' },
    flagpedia:  { label: 'Flagpedia Encyclopedia', url: 'https://flagpedia.net/' },
    nepalConst: { label: 'Constitution of Nepal (Schedule 1 — Geometric Method)', url: 'https://www.crwflags.com/fotw/flags/np-const.html' },
    smithBook:  { label: 'Whitney Smith, Flags Through the Ages and Across the World (1975)', url: 'https://fiav.org/whitney-smith/' },
    romanMars:  { label: 'Roman Mars — 99% Invisible / TED Talk on Flag Design', url: 'https://www.ted.com/talks/roman_mars_why_city_flags_may_be_the_worst_designed_thing_you_ve_never_noticed' }
  };

  // Famous vexillologists, scholars & flag designers
  const VEXILLOLOGISTS = [
    {
      name: 'Whitney Smith (1940–2016)',
      badge: 'Father of Vexillology',
      story: 'Coined the word "vexillology" (from Latin vexillum = flag) in 1957–58 while still a teenager! He founded the Flag Research Center, co-founded FIAV, invented the universal 6-symbol FIAV Flag Identification System, and designed Guyana’s "Golden Arrowhead" flag.',
      source: SOURCES.smithBook
    },
    {
      name: 'Fred Brownell (1940–2019)',
      badge: 'Designer of South Africa & Namibia',
      story: 'South Africa’s State Herald sketched the beloved 6-color converging "Y" flag in a single week in 1994 to symbolize unity after apartheid. He also designed Namibia’s sun-and-diagonal national flag in 1990.',
      source: SOURCES.britannica
    },
    {
      name: 'Ted Kaye',
      badge: 'Author of "Good Flag, Bad Flag"',
      story: 'Past Secretary of the North American Vexillological Association (NAVA) who compiled the landmark 16-page guide "Good Flag, Bad Flag", establishing the 5 Principles of Good Flag Design used by flag committees worldwide.',
      source: SOURCES.nava
    },
    {
      name: 'Roman Mars',
      badge: 'Modern Flag Design Evangelist',
      story: 'Creator of the design podcast 99% Invisible whose viral 2015 TED Talk brought NAVA’s 5 principles to millions and sparked a wave of city and state flag redesigns across the United States.',
      source: SOURCES.romanMars
    },
    {
      name: 'Bob Heft (1941–2009)',
      badge: '50-Star U.S. Flag (Age 17!)',
      story: 'Cut up his family’s 48-star flag in 1958 for a high school history project imagining Alaska and Hawaii joining the Union. His teacher gave him a B-minus — then raised it to an A when President Eisenhower chose his design!',
      source: SOURCES.britannica
    },
    {
      name: 'George Stanley (1907–2002)',
      badge: 'Canada’s Maple Leaf Architect',
      story: 'Historian and dean who sketched Canada’s red-white-red vertical layout with a single bold red maple leaf on a 1964 memo, winning out over thousands of far more complex committee proposals.',
      source: SOURCES.britannica
    },
    {
      name: 'Francisco de Miranda (1750–1816)',
      badge: 'Father of Gran Colombia’s Tricolor',
      story: 'Designed the Yellow-Blue-Red tricolor in 1806 — representing golden Latin America separated from bloody Spain by the blue Atlantic — inspiring the flags of Colombia, Ecuador, and Venezuela.',
      source: SOURCES.fotw
    }
  ];

  // Mathematically & Geometrically Inspired Flags
  const MATH_FLAGS = [
    {
      code: 'np',
      title: 'Nepal — Exact Irrational Geometry Proof',
      detail: 'Schedule 1 of Nepal’s Constitution specifies a 24-step compass-and-straightedge construction producing an exact irrational aspect ratio of approximately 1 : 1.21901033… — the only non-rectangular sovereign flag on Earth!',
      source: SOURCES.nepalConst
    },
    {
      code: 'tg',
      title: 'Togo — The Golden Ratio (φ ≈ 1.618)',
      detail: 'Togo’s flag is intentionally proportioned to the mathematical Golden Ratio φ = (1 + √5) / 2 ≈ 1.618034, making it one of the most geometrically harmonious rectangles in national vexillology.',
      source: SOURCES.fotw
    },
    {
      code: 'br',
      title: 'Brazil — Celestial Sphere Star Projection',
      detail: 'The 27 stars inside Brazil’s blue globe map the exact astronomical positions over Rio de Janeiro at 8:30 AM on Nov 15, 1889 — mirrored as seen from OUTSIDE the celestial sphere, with 5 distinct star sizes matching real stellar magnitudes!',
      source: SOURCES.britannica
    },
    {
      code: 'bd',
      title: 'Bangladesh — Optical Wind-Offset Geometry',
      detail: 'Its crimson disc is mathematically shifted to 9/20ths of the flag’s width (toward the flagpole) to counter the foreshortening optical illusion when fabric ripples in the wind.',
      source: SOURCES.fotw
    },
    {
      code: 'ch',
      title: 'Switzerland — Strict 1:1 Square & 7:6 Cross Law',
      detail: 'One of only two 1:1 square sovereign flags (alongside Vatican City). Swiss federal law dictates each arm of the white cross must be exactly 1/6th longer than its width!',
      source: SOURCES.fotw
    },
    {
      code: 'qa',
      title: 'Qatar — World’s Widest 11:28 Ratio',
      detail: 'At 11:28 (more than 2.5× wider than tall!), Qatar holds the record for the widest national flag aspect ratio, bordered by exactly 9 serrated white triangles.',
      source: SOURCES.flagpedia
    },
    {
      code: 'nr',
      title: 'Nauru — Literal Latitude Coordinate Map',
      detail: 'The horizontal yellow line represents the Equator (0°), and the 12-pointed star sits mathematically below it to pinpoint Nauru’s real location at 0.5° south latitude!',
      source: SOURCES.britannica
    },
    {
      code: 'gb',
      title: 'United Kingdom — Counterchanged Asymmetric Saltire',
      detail: 'Look closely at the red diagonal X inside the Union Jack: its red arms are intentionally offset ("pinwheeled") rather than centered so Scotland’s white cross and Ireland’s red cross share equal heraldic precedence!',
      source: SOURCES.fotw
    },
    {
      code: 'co',
      title: 'Colombia & Botswana — Fractional Stripe Ratios',
      detail: 'Unlike equal 1:1:1 tricolors, Colombia splits strictly 2:1:1 (50% yellow), Latvia splits 2:1:2, Spain splits 1:2:1, and Botswana uses a precise 9:1:4:1:9 proportion!',
      source: SOURCES.flagpedia
    }
  ];

  // Curated deep-dive multiple-choice trivia questions with explicit citations!
  const CURATED_QUESTIONS = [
    {
      category: 'Mathematics & Geometry',
      question: 'Which country’s flag is intentionally designed to match the mathematical Golden Ratio (φ ≈ 1 : 1.618)?',
      choices: ['Togo', 'Japan', 'France', 'Greece'],
      answer: 'Togo',
      flagCode: 'tg',
      fact: 'Togo’s dimensions follow φ = (1 + √5)/2 ≈ 1.618 — one of the only national flags built directly on the Golden Ratio!',
      source: SOURCES.fotw
    },
    {
      category: 'Mathematics & Geometry',
      question: 'Which country’s constitution contains a literal 24-step compass-and-straightedge geometric proof for drawing its flag?',
      choices: ['Nepal', 'Switzerland', 'Bhutan', 'Qatar'],
      answer: 'Nepal',
      flagCode: 'np',
      fact: 'Schedule 1 of Nepal’s Constitution walks through exact arcs, perpendiculars, and bisectors to construct its unique double-pennon!',
      source: SOURCES.nepalConst
    },
    {
      category: 'Famous Vexillologists',
      question: 'Who coined the word "vexillology" (at age 17!) and also designed the flag of Guyana?',
      choices: ['Whitney Smith', 'Ted Kaye', 'Fred Brownell', 'Bob Heft'],
      answer: 'Whitney Smith',
      flagCode: 'gy',
      fact: 'Whitney Smith invented the term "vexillology" in 1957–58, co-founded FIAV, and created Guyana’s famous "Golden Arrowhead" design!',
      source: SOURCES.smithBook
    },
    {
      category: 'Vexillology Systems',
      question: 'What does FIAV’s universal 2×3 dot-grid Flag Identification Symbol (invented by Whitney Smith) tell vexillologists at a glance?',
      choices: ['Whether a flag is used on land/sea by civilians, state, or military', 'How many colors appear on the flag', 'The century the flag was adopted', 'Its exact aspect ratio'],
      answer: 'Whether a flag is used on land/sea by civilians, state, or military',
      flagCode: 'gb',
      fact: 'The 6-cell FIAV grid shows Civil/State/War usage across Land (top row) and Sea (bottom row) — letting scholars classify any banner without words!',
      source: SOURCES.fiav
    },
    {
      category: 'Flag Oddities',
      question: 'Which is the ONLY national flag in the entire world that contains ZERO red, white, or blue?',
      choices: ['Jamaica', 'Brazil', 'Sri Lanka', 'Saudi Arabia'],
      answer: 'Jamaica',
      flagCode: 'jm',
      fact: 'Jamaica uses only green, gold, and black! Mauritania used to share this record until it added two red stripes in 2017.',
      source: SOURCES.britannica
    },
    {
      category: 'Flag Oddities',
      question: 'Which TWO sovereign countries share the honor of having purple on their national flags?',
      choices: ['Dominica & Nicaragua', 'Spain & Portugal', 'Qatar & Latvia', 'Bhutan & Nepal'],
      answer: 'Dominica & Nicaragua',
      flagCode: 'dm',
      fact: 'Tyrian purple dye once cost more than gold! Dominica features a purple Sisserou parrot, and Nicaragua hides a tiny purple band in a rainbow inside its crest.',
      source: SOURCES.britannica
    },
    {
      category: 'Olympic History',
      question: 'Which two countries showed up to the 1936 Berlin Olympics and discovered they had the EXACT same Blue-over-Red flag?',
      choices: ['Liechtenstein & Haiti', 'Romania & Chad', 'Indonesia & Monaco', 'Ireland & Ivory Coast'],
      answer: 'Liechtenstein & Haiti',
      flagCode: 'li',
      fact: 'Right after the 1936 Olympic surprise, Liechtenstein added a golden crown to its top-left corner so it would never be confused with Haiti again!',
      source: SOURCES.fotw
    },
    {
      category: 'Flag Protocol',
      question: 'Which country legally flips its flag upside-down (red stripe on top) as an official declaration of war?',
      choices: ['Philippines', 'Czechia', 'Poland', 'Thailand'],
      answer: 'Philippines',
      flagCode: 'ph',
      fact: 'Blue on top signals peace and justice; flipping red to the top officially signals a state of war!',
      source: SOURCES.britannica
    },
    {
      category: 'Flag Oddities',
      question: 'Which country’s flag prints TWO COMPLETELY DIFFERENT emblems on its front and back sides?',
      choices: ['Paraguay', 'Argentina', 'Moldova', 'Croatia'],
      answer: 'Paraguay',
      flagCode: 'py',
      fact: 'Paraguay’s front shows the national coat of arms (a star in a wreath), while the reverse shows the Treasury Seal (a lion guarding a liberty cap)!',
      source: SOURCES.fotw
    },
    {
      category: 'Flag History',
      question: 'Which country holds the Guinness World Record for the oldest national flag still in continuous use (since 1219)?',
      choices: ['Denmark', 'Switzerland', 'Netherlands', 'Japan'],
      answer: 'Denmark',
      flagCode: 'dk',
      fact: 'Known as the Dannebrog, legend says Denmark’s red-and-white cross fell from the sky during a battle in Estonia in 1219 — and inspired every Nordic cross since!',
      source: SOURCES.britannica
    },
    {
      category: 'Astronomy & Science',
      question: 'Which flag displays an accurate star map of its capital’s night sky on November 15, 1889?',
      choices: ['Brazil', 'Australia', 'New Zealand', 'Chile'],
      answer: 'Brazil',
      flagCode: 'br',
      fact: 'Brazil’s blue globe shows the exact constellations over Rio de Janeiro at the moment the Republic was proclaimed — viewed from outside the celestial sphere!',
      source: SOURCES.britannica
    },
    {
      category: 'Flag Designers',
      question: 'Who designed the 50-star U.S. flag as a 17-year-old high school history project (originally earning a B-minus)?',
      choices: ['Bob Heft', 'Whitney Smith', 'George Stanley', 'Fred Brownell'],
      answer: 'Bob Heft',
      flagCode: 'us',
      fact: 'Bob Heft’s teacher joked he’d raise the B-minus to an A if Congress adopted it — and when President Eisenhower chose Bob’s design, the teacher kept his word!',
      source: SOURCES.britannica
    },
    {
      category: 'Optical Engineering',
      question: 'Why did Canadian designers pick an 11-pointed maple leaf in 1965 instead of a more realistic 13-pointed leaf?',
      choices: ['Wind-tunnel tests showed 11 points stayed crisp from afar', 'Canada had 11 provinces at the time', '13 was considered unlucky', 'It used less red dye'],
      answer: 'Wind-tunnel tests showed 11 points stayed crisp from afar',
      flagCode: 'ca',
      fact: 'In actual wind-tunnel tests, 13-pointed leaves blurred together into a blob at distance, while 11 bold points remained razor-sharp!',
      source: SOURCES.britannica
    },
    {
      category: 'Optical Engineering',
      question: 'Why is the red circle on Bangladesh’s flag placed slightly to the LEFT of geometric center?',
      choices: ['So it looks centered when fluttering in the wind', 'To leave space for a coat of arms', 'Because of an old printing error', 'To represent the sun setting in the west'],
      answer: 'So it looks centered when fluttering in the wind',
      flagCode: 'bd',
      fact: 'Placing the disc at 9/20ths of the flag’s width counters perspective foreshortening when the cloth ripples!',
      source: SOURCES.fotw
    },
    {
      category: 'Mathematics & Geometry',
      question: 'Which country has the WIDEST official flag aspect ratio in the world (11:28 — more than 2.5× wider than tall)?',
      choices: ['Qatar', 'Bahrain', 'United States', 'Russia'],
      answer: 'Qatar',
      flagCode: 'qa',
      fact: 'Qatar’s iconic maroon-and-white flag has an extraordinary 11:28 ratio and 9 white serrated triangles!',
      source: SOURCES.flagpedia
    },
    {
      category: 'Geography on Flags',
      question: 'Which Pacific nation’s 9 yellow stars form an actual geographic map of its 9 islands when hung vertically?',
      choices: ['Tuvalu', 'Fiji', 'Micronesia', 'Samoa'],
      answer: 'Tuvalu',
      flagCode: 'tv',
      fact: 'Turn Tuvalu’s flag sideways and the 9 stars trace the exact north-to-south layout of its islands across the Pacific!',
      source: SOURCES.britannica
    },
    {
      category: 'Cultural Craft',
      question: 'What do the 5 intricate geometric medallions inside Turkmenistan’s vertical maroon band represent?',
      choices: ['Traditional woven carpet motifs ("guls") of its 5 major tribes', 'Five mountain peaks', 'Five Silk Road rivers', 'Five ancient constellations'],
      answer: 'Traditional woven carpet motifs ("guls") of its 5 major tribes',
      flagCode: 'tm',
      fact: 'Turkmenistan’s carpet guls make it one of the most detailed national flags on Earth, honoring centuries of world-famous Turkmen rug weaving!',
      source: SOURCES.britannica
    },
    {
      category: 'Flag Oddities',
      question: 'Which is the ONLY sovereign national flag in the world that features human beings as a major emblem?',
      choices: ['Belize', 'Ecuador', 'Mexico', 'Kenya'],
      answer: 'Belize',
      flagCode: 'bz',
      fact: 'Belize’s white seal shows two woodcutters (one holding an axe, one a paddle) honoring its historic mahogany logging heritage!',
      source: SOURCES.fotw
    },
    {
      category: 'Flag Protocol',
      question: 'Why is Saudi Arabia’s green flag NEVER flown at half-mast — even during national mourning?',
      choices: ['It bears the sacred Shahada inscription', 'Its flagpole design cannot lower', 'It is stitched vertically', 'Only royal flags can be lowered'],
      answer: 'It bears the sacred Shahada inscription',
      flagCode: 'sa',
      fact: 'Out of reverence for the Islamic declaration of faith written on it, Saudi Arabia’s flag is also stitched from two pieces back-to-back so the Arabic reads right-to-left on both sides!',
      source: SOURCES.britannica
    },
    {
      category: 'Flag History',
      question: 'Which FOUR historic Arab dynasties do the Pan-Arab colors (Black, White, Green, Red) represent?',
      choices: ['Abbasids, Umayyads, Fatimids & Hashemites', 'Ottomans, Persians, Romans & Greeks', 'Mamluks, Mughals, Seljuks & Safavids', 'Phoenicians, Nabataeans, Assyrians & Babylonians'],
      answer: 'Abbasids, Umayyads, Fatimids & Hashemites',
      flagCode: 'ae',
      fact: 'Born in the 1916 Arab Revolt, those 4 dynasty colors explain why UAE, Kuwait, Palestine, Jordan, and Sudan all share the same palette!',
      source: SOURCES.britannica
    },
    {
      category: 'Hidden Puzzles',
      question: 'Which European flag secretly contains SIX other countries’ flags (Indonesia, Poland, Finland, France, Netherlands & Thailand) hidden inside its geometry?',
      choices: ['Norway', 'Sweden', 'United Kingdom', 'Greece'],
      answer: 'Norway',
      flagCode: 'no',
      fact: 'Crop different rectangles out of Norway’s red-white-blue Nordic cross and you can literally slice out 6 other national flags!',
      source: SOURCES.flagpedia
    },
    {
      category: 'Geography on Flags',
      question: 'Which country’s yellow circle is NOT a sun — it actually represents a calm FULL MOON over the ocean?',
      choices: ['Palau', 'Japan', 'Bangladesh', 'Rwanda'],
      answer: 'Palau',
      flagCode: 'pw',
      fact: 'In Palauan culture, the full moon is the best time for fishing, harvesting, and community celebrations — a peaceful sky-blue moon!',
      source: SOURCES.britannica
    },
    {
      category: 'Mathematics & Geometry',
      question: 'Which TWO sovereign countries are the ONLY ones whose official national flags are perfect 1:1 squares?',
      choices: ['Switzerland & Vatican City', 'Monaco & San Marino', 'Nepal & Bhutan', 'Malta & Cyprus'],
      answer: 'Switzerland & Vatican City',
      flagCode: 'ch',
      fact: 'Every other UN nation uses a rectangle (except double-triangular Nepal!). Note: Monaco is a stubby 4:5 rectangle, not quite square.',
      source: SOURCES.fotw
    },
    {
      category: 'Flag Designers',
      question: 'How long did Fred Brownell have to design South Africa’s iconic 6-color "Y" flag in 1994?',
      choices: ['About 1 week', '2 years', '6 months', '10 years'],
      answer: 'About 1 week',
      flagCode: 'za',
      fact: 'It was originally meant to be a temporary interim flag for the 1994 election — citizens loved its joyful unity symbol so much it became permanent!',
      source: SOURCES.britannica
    },
    {
      category: 'Flag Oddities',
      question: 'Which country’s flag prints a copper-colored MAP of its own island because the country’s name literally means "copper"?',
      choices: ['Cyprus', 'Kosovo', 'Malta', 'Iceland'],
      answer: 'Cyprus',
      flagCode: 'cy',
      fact: 'Cyprus and Kosovo are the only two flags showing their own geographic map — and Cyprus chose copper-orange plus olive branches for peace!',
      source: SOURCES.britannica
    },
    {
      category: 'Flag History',
      question: 'Which African country inspired the Pan-African Red-Yellow-Green colors by resisting European colonization?',
      choices: ['Ethiopia', 'Ghana', 'Kenya', 'Nigeria'],
      answer: 'Ethiopia',
      flagCode: 'et',
      fact: 'Ghana was the first newly independent nation (1957) to honor Ethiopia by adopting its Red-Yellow-Green palette and adding the Black Star!',
      source: SOURCES.smithBook
    }
  ];

  // Dynamic Procedural Question Generator across all 199 flags (generates 1,600+ unique questions!)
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
      const target = pick(FLAGS);
      const others = Ins.shuffleRng(FLAGS.filter(f => f.code !== target.code), rng).slice(0, 3);
      return {
        category: 'Visual Clue Trivia',
        question: `Which country’s flag matches this visual secret: “${target.cue}”`,
        choices: Ins.shuffleRng([target, ...others], rng).map(f => f.name),
        answer: target.name,
        flagCode: target.code,
        fact: `${target.name} belongs to the ${FAMILY_MAP[target.family].emoji} ${FAMILY_MAP[target.family].name} family!`,
        source: SOURCES.flagpedia
      };
    }

    if (template === 1) {
      const withTwins = FLAGS.filter(f => f.twins && f.twins.length >= 2);
      const target = pick(withTwins);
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
        fact: `${chosenTwin.name}: ${chosenTwin.cue}`,
        source: SOURCES.fotw
      };
    }

    if (template === 2) {
      const fam = pick(FAMILIES);
      const member = pick(fam.flags);
      const outsiders = Ins.shuffleRng(FLAGS.filter(f => f.family !== fam.id), rng).slice(0, 3);
      return {
        category: 'Pattern Families',
        question: `Which of these countries belongs to the “${fam.emoji} ${fam.name}” visual family?`,
        choices: Ins.shuffleRng([member, ...outsiders], rng).map(f => f.name),
        answer: member.name,
        flagCode: member.code,
        fact: `${member.name}: ${member.cue}`,
        source: SOURCES.nava
      };
    }

    if (template === 3) {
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
        fact: `${target.name}: ${target.cue}`,
        source: SOURCES.flagpedia
      };
    }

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
      fact: `${target.name} (${regNames[chosenReg]}): ${target.cue}`,
      source: SOURCES.britannica
    };
  }

  function getDailyTrivia(dateStr) {
    const Ins = window.FlagCraft.Insights;
    const rng = Ins.createRng(`DAILY-TRIVIA-${dateStr}`);
    const useCurated = rng() < 0.7;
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
    if (rng() < 0.5) {
      const q = CURATED_QUESTIONS[Math.floor(rng() * CURATED_QUESTIONS.length)];
      return { ...q, choices: Ins.shuffleRng(q.choices, rng), isDaily: false };
    }
    return { ...generateProceduralQuestion(seed), isDaily: false };
  }

  function getDailyDidYouKnow(dateStr) {
    const Ins = window.FlagCraft.Insights;
    const allFacts = [
      ...MATH_FLAGS.map(m => ({ tag: '📐 Mathematical Flag', title: m.title, body: m.detail, code: m.code, source: m.source })),
      ...VEXILLOLOGISTS.map(v => ({ tag: '🎓 Famous Vexillologist', title: `${v.name} · ${v.badge}`, body: v.story, code: null, source: v.source })),
      ...CURATED_QUESTIONS.map(q => ({ tag: `💡 ${q.category}`, title: q.answer, body: q.fact, code: q.flagCode, source: q.source }))
    ];
    const rng = Ins.createRng(`DYK-${dateStr}`);
    return allFacts[Math.floor(rng() * allFacts.length)];
  }

  window.FlagCraft.Trivia = {
    SOURCES,
    VEXILLOLOGISTS,
    MATH_FLAGS,
    CURATED_QUESTIONS,
    TOTAL_BANK_ESTIMATE: CURATED_QUESTIONS.length + 199 * 8,
    getDailyTrivia,
    getRandomTrivia,
    getDailyDidYouKnow
  };
})();
