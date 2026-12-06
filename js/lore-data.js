/* ==========================================================================
   FlagCraft — "Fun With Flags" Optional Vexillology Lore & Field Guide
   Progressive-disclosure nerd notes: hidden behind optional toggles so
   casual learners stay relaxed while curious flag fans can geek out!
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

// Deep historical & heraldic context per visual family (optional collapsible box)
window.FlagCraft.FAMILY_LORE = {
  'pan-arab':
    'The 4 Pan-Arab colors come from the 1916 Arab Revolt flag and represent four great historic dynasties: Black (Abbasids), White (Umayyads), Green (Fatimids), and Red (Hashemites). That is why UAE, Kuwait, Palestine, Jordan, and Sudan all remix the exact same four colors with different hoist shapes!',
  'nordic-cross':
    'Every Nordic Cross traces back to Denmark’s Dannebrog — the oldest continuously used national flag on Earth (legend dates it to 1219). The vertical bar is intentionally shifted toward the hoist (flagpole) so the cross stays visually balanced when flying in strong northern winds.',
  'suns-discs':
    'Bangladesh and Palau deliberately shift their circles slightly toward the flagpole (hoist). Why? Because of an optical illusion in vexillology: a geometrically centered circle looks like it is drifting off the far end when cloth ripples in the wind!',
  'euro-tricolor':
    'Modern tricolors exploded after the 1572 Dutch Prince’s Flag (horizontal) and the 1794 French Revolutionary Tricolore (vertical). In heraldry, the "Rule of Tincture" says you shouldn’t put two dark colors touching without white or yellow ("metals") separating them — which is why white or yellow sits in the middle of almost every European tricolor!',
  'pan-african':
    'Red, Yellow, and Green became the Pan-African palette to honor Ethiopia — the only African nation to successfully resist European colonization. Ghana was the first newly independent nation (1957) to adopt Ethiopia’s colors and add the Black Star of African freedom.',
  'stars-stripes':
    'The top-left corner of a flag is called the "canton" — the position of highest honor because it stays visible even when the wind dies down and the flag hangs limp. That is why the USA, Australia, New Zealand, Chile, and Greece place their most prized symbols there.',
  'bicolors-bands':
    'Two-band flags are classic medieval heraldic "livery banners" derived from a royal coat of arms’ two primary colors. Watch out for aspect ratios: Monaco (4:5) and Indonesia (2:3) share the exact same Red-over-White design, and Vatican City is one of only TWO square sovereign flags on Earth (alongside Switzerland)!',
  'crescent-star':
    'The star-and-crescent motif predates Islam by over a thousand years (it appeared on coins of ancient Byzantium) before becoming the iconic emblem of the Ottoman Empire, inspiring Turkey, Tunisia, Algeria, Pakistan, Malaysia, and Central Asian republics.',
  'triangles-chevrons':
    'A triangle emerging from the left edge is called a "hoist chevron" or "pile". Vexillologists love it because it breaks up horizontal stripes with dynamic forward motion — and South Africa’s 1994 Y-shaped "pall" was designed in just one week to symbolize diverse paths converging into one nation!',
  'latin-carib':
    'Colombia, Ecuador, and Venezuela all descend from the 1819 Republic of Gran Colombia, whose Yellow-Blue-Red tricolor was designed by revolutionary Francisco de Miranda. Meanwhile, Central America’s Blue-White-Blue flags echo the 1823 United Provinces of Central America (two oceans flanking the land!).',
  'diagonals':
    'In heraldry, a diagonal band from top-left to bottom-right is a "bend" (Trinidad & Tobago), while bottom-left up to top-right is a "bend sinister" (Tanzania, DR Congo, Namibia). Thin white or yellow edges outlining a dark diagonal are called "fimbriation" — they boost contrast from a mile away!',
  'island-stars':
    'Many Pacific flags double as actual star-charts and geography maps! Nauru places its 12-pointed star just below the yellow line to show its exact location 1° south of the Equator, and Tuvalu arranges its 9 yellow stars in the exact geographic map of its 9 islands (when hung vertically)!',
  'slavic-crests':
    'Russia’s 1699 White-Blue-Red naval ensign (inspired by Peter the Great’s visit to the Netherlands!) sparked the Pan-Slavic color family. When Slovakia and Slovenia gained independence in the 1990s, both added shields to stand apart from Russia — which is why checking shield position is the ultimate trick.',
  'unique-icons':
    'When a country breaks every geometric convention, it often creates a vexillological legend: Nepal’s double-pennon is the ONLY non-rectangular national flag on Earth, Dominica is one of only TWO sovereign flags containing purple, and Canada’s 1965 11-point maple leaf was wind-tunnel tested for crispness from 100 yards!'
};

// Specific flag-level "Fun With Flags" nerd notes (for ~45 famous / quirky flags + smart auto-fallback)
window.FlagCraft.FLAG_LORE = {
  np: 'Nepal’s Constitution (Schedule 1) actually includes a 24-step compass-and-straightedge geometry proof specifying how to construct its exact double-triangle ratio — the only mathematically scripted non-rectangular flag on Earth!',
  ch: 'Switzerland is one of only TWO square national flags in the world (the other is Vatican City). Fun fact: the Red Cross emblem is Switzerland’s flag inverted to honor Swiss founder Henry Dunant!',
  va: 'Vatican City is the only other square sovereign flag besides Switzerland. Its gold and silver keys represent the Keys of Heaven — and breaking heraldry’s "Rule of Tincture" (gold touching silver/white) was done intentionally to show spiritual supremacy!',
  dk: 'Known as the "Dannebrog", Denmark’s flag holds the Guinness World Record as the oldest state flag still in continuous use. Legend says it literally fell from the sky during a battle in Estonia in 1219.',
  jm: 'Jamaica is the ONLY national flag in the entire world that contains ZERO red, white, or blue! (Mauritania used to share this record until it added two red bands in 2017.)',
  dm: 'Purple dye used to cost more than its weight in gold (made from tiny Mediterranean sea snails), so almost no nation used it on flags. Dominica’s purple Sisserou parrot makes it one of only TWO sovereign flags with purple (the other is a microscopic rainbow inside Nicaragua’s crest!).',
  ni: 'Look with a magnifying glass at the tiny rainbow inside Nicaragua’s center triangle — that microscopic purple band makes Nicaragua one of only TWO national flags on Earth containing purple!',
  ph: 'The Philippines is the ONLY country that legally flies its flag upside-down as an official signal: Blue on top means Peace; Red on top means the country is at War!',
  py: 'Paraguay is famous among flag nerds for being one of the only national flags with TWO DIFFERENT SIDES: the front shows the national coat of arms, while the reverse shows the Treasury Seal (a lion guarding a liberty cap)!',
  bz: 'Belize is the ONLY sovereign national flag in the world that features human beings as a major design element (two woodcutters holding an axe and paddle inside the white seal)!',
  ro: 'Romania and Chad have almost identical Blue-Yellow-Red vertical stripes. In 2004, Chad actually appealed to the United Nations over the lookalike, but Romania refused to budge — the only difference is Chad’s slightly darker indigo blue!',
  td: 'Chad adopted its tricolor in 1959 (combining France’s blue/red with Pan-African yellow/red) while Romania’s flag still had a communist emblem in the middle. When Romania removed its emblem in 1989, the two became instant twins!',
  id: 'Indonesia and Monaco are identical Red-over-White banners! When Monaco protested Indonesia’s adoption in 1945, Indonesia pointed out its Majapahit Empire used red-and-white in 1293 — centuries before Monaco. Today you tell them apart by ratio: Indonesia is wide (2:3), Monaco is taller (4:5).',
  mc: 'Monaco’s Red-over-White derives from the heraldic colors of the House of Grimaldi (1339). Because its official aspect ratio is 4:5 (almost square), it looks noticeably stubbier than Indonesia’s 2:3 flag.',
  bd: 'Bangladesh’s red disc is deliberately placed at 9/20ths of the flag’s width (slightly toward the hoist) so that when it waves in the wind, the human eye perceives it as dead center!',
  pw: 'Even though Palau’s disc looks like a sun, it is actually a FULL MOON! In Palauan tradition, the full moon is the calmest, most auspicious time for fishing, planting, and celebrations.',
  ca: 'Before settling on the 11-pointed maple leaf in 1965, Canadian designers tested a 13-pointed leaf in a wind tunnel — at high speed the 13 points blurred into a blob, while 11 bold points stayed razor-sharp!',
  za: 'South Africa’s 1994 flag was meant to be temporary, designed in a single week by State Herald Fred Brownell! Citizens loved its 6-color converging "Y" (representing unity after apartheid) so much it became permanent.',
  ae: 'Each of the UAE’s four colors carries a classic Arabic poetic meaning from 14th-century poet Safi al-Din al-Hilli: Green (fertile plains), White (pure deeds), Black (battles), and Red (courage).',
  jo: 'The 7 points of Jordan’s white star represent two things at once: the 7 verses of the opening chapter (Al-Fatiha) of the Quran, and the 7 hills upon which ancient Amman was built!',
  kw: 'Kuwait’s black trapezoid on the hoist is unique among sovereign nations — vexillologists call it a "truncated pile". It makes Kuwait instantaneously recognizable next to Palestine and UAE!',
  bh: 'Bahrain used to have 8 white zigzag points until 2002, when it trimmed them down to exactly 5 points so they represent the Five Pillars of Islam — and cleanly distinguish it from Qatar’s 9 points!',
  qa: 'Qatar has the widest official aspect ratio of any national flag in the world (11:28 — more than twice as wide as it is tall!) and uses a unique purple-brown maroon shade called "Qatar Maroon" born from sun-baked Phoenician purple dye.',
  nr: 'Nauru’s flag is a literal GPS coordinate! The yellow horizontal stripe is the Equator, and the 12-pointed star sits just below it to mark Nauru’s exact spot 1° south of the Equator (with 12 points for its 12 original tribes).',
  tv: 'Tuvalu’s 9 yellow stars aren’t scattered randomly — turn the flag sideways (hanging vertically) and the stars form an accurate geographic map of Tuvalu’s 9 Pacific islands!',
  mh: 'The Marshall Islands’ white star has 24 points for its 24 districts, with 4 extra-long compass points for the major cultural centers — and the rising orange-and-white ray widens as it climbs to symbolize growing prosperity!',
  li: 'Fun Olympic blunder! At the 1936 Berlin Olympics, Liechtenstein and Haiti showed up and discovered they had the EXACT SAME plain Blue-over-Red flag! Liechtenstein promptly added a golden crown in 1937 so it would never happen again.',
  ht: 'After discovering at the 1936 Olympics that their Blue-over-Red flag was identical to Liechtenstein’s, Haiti kept its centered white coat-of-arms rectangle while Liechtenstein added a top-left crown!',
  sa: 'Because Saudi Arabia’s flag bears the sacred Shahada inscription, it is NEVER flown at half-mast (even during mourning) and is stitched from two separate pieces back-to-back so the Arabic reads right-to-left correctly on BOTH sides!',
  br: 'Brazil’s starry blue globe isn’t decorative — it is an exact astronomical map of the night sky over Rio de Janeiro at 8:30 AM on November 15, 1889 (the moment the Republic of Brazil was proclaimed), viewed from outside the celestial sphere!',
  us: 'The 50-star layout of the U.S. flag was actually designed in 1958 by a 17-year-old high school student named Bob Heft for a history class project! His teacher originally gave him a B-minus — and promised to raise it to an A if Congress adopted it (which President Eisenhower did!).',
  gb: 'Look closely at the red diagonal X inside the Union Jack: the red stripes are NOT centered inside the white diagonals — they are intentionally offset ("counterchanged") so Scotland’s white St. Andrew’s cross and Ireland’s red St. Patrick’s cross share equal status. Flying it upside-down is a subtle faux pas!',
  kr: 'South Korea’s 4 black corner trigrams (geon, gon, gam, ri) come from the I Ching and represent opposing harmonies: Heaven & Earth, Water & Fire — balancing the red-and-blue Taegeuk yin-yang in the center.',
  cy: 'Cyprus (alongside Kosovo) is one of the only national flags that prints an actual map of its own country — colored copper-orange because the very name "Cyprus" comes from copper!',
  xk: 'Kosovo’s 2008 design competition forbade using any single ethnic group’s national colors (no red-black or red-blue-white), resulting in a calm European-blue banner with a golden country silhouette and 6 stars for its 6 ethnic communities.',
  lk: 'Sri Lanka’s sword-wielding golden lion sits inside a maroon box framed by 4 sacred Bo leaves (representing kindness, compassion, joy, and equanimity), while the green and orange bars on the hoist honor its Muslim and Tamil minorities.',
  bt: 'Bhutan calls itself "Druk Yul" — Land of the Thunder Dragon. Notice the dragon on the flag holds gleaming white jewels in all four claws to symbolize the country’s wealth and perfection!',
  sc: 'Adopted in 1996, Seychelles’ 5 fanning rays are beloved by vexillologists as one of the freshest modern designs ever created: Blue (sky/sea), Yellow (sun), Red (people), White (harmony), and Green (land).',
  no: 'Norway’s 1821 flag was designed by a parliament member’s 12-year-old son (or inspired by combining Denmark’s red-white and Sweden’s blue) — and it hides SIX other flags inside its geometry (Indonesia, Poland, Finland, France, Netherlands, and Thailand)!',
  in: 'The navy wheel in India’s center is the Ashoka Chakra (Wheel of Dharma) from the 3rd-century BCE Lion Capital of Ashoka; its 24 spokes symbolize the 24 hours of a day of continuous righteous progress.',
  jp: 'Japan’s Hinomaru ("circle of the sun") is widely praised by vexillology designers as the gold standard of simplicity: recognizable as a 1-inch icon, drawable by a 5-year-old from memory, and unmistakable from a mile away.'
};

// Vexillology Almanac (Optional "Fun With Flags" Field Notes modal in All Flags)
window.FlagCraft.ALMANAC = {
  principles: [
    { num: 1, title: 'Keep It Simple', desc: 'A flag should be so simple that a child can draw it from memory (think Japan, Ukraine, or Jamaica!).' },
    { num: 2, title: 'Use Meaningful Symbolism', desc: 'Colors and shapes should tell a story — like Estonia’s winter sky, black forest, and white snow.' },
    { num: 3, title: 'Use 2 to 3 Basic Colors', desc: 'Too many colors turn muddy from afar. Stick to high-contrast combinations that pop against a blue sky.' },
    { num: 4, title: 'No Lettering or Tiny Seals', desc: 'Text is unreadable in wind and backwards on the reverse side! (That’s why Saudi Arabia stitches two sides together.)' },
    { num: 5, title: 'Be Distinctive — or Be Related', desc: 'Avoid accidental twins (like Romania & Chad), OR intentionally echo your neighbors to show shared heritage (like the Nordic Crosses!).' }
  ],
  glossary: [
    { term: 'Hoist & Fly', def: 'The HOIST is the left side tied to the flagpole (stays readable even with no wind). The FLY is the fluttering right edge.' },
    { term: 'Canton', def: 'The top-left quarter of highest honor — where the USA puts its stars and Australia puts the Union Jack.' },
    { term: 'Fimbriation', def: 'A thin white or yellow border separating two dark colors so they pop cleanly (like Norway’s white outline around its blue cross, or South Africa’s white/gold edges!).' },
    { term: 'Saltire', def: 'A diagonal X-shaped cross stretching corner to corner (Jamaica, Burundi, and Scotland inside the UK flag).' },
    { term: 'Rule of Tincture', def: 'An ancient heraldry rule: never put a dark color directly against another dark color without a "metal" (white or yellow) in between!' },
    { term: 'Nordic Cross', def: 'A cross whose vertical bar leans toward the flagpole — born from Denmark’s 1219 Dannebrog.' }
  ],
  oddities: [
    { code: 'np', title: 'Only Non-Rectangular Flag', fact: 'Nepal’s double-triangle flag is defined by a 24-step geometric proof in its constitution.' },
    { code: 'dm', title: 'Purple on a National Flag!', fact: 'Only Dominica (parrot) and Nicaragua (tiny rainbow) use purple — once the costliest dye on Earth.' },
    { code: 'ch', title: 'The Only 2 Square Flags', fact: 'Switzerland and Vatican City are the only two square sovereign national flags.' },
    { code: 'jm', title: 'No Red, White, or Blue', fact: 'Jamaica is the ONLY sovereign flag on Earth with none of the big three colors.' },
    { code: 'li', title: 'The 1936 Olympic Twin Shock', fact: 'Liechtenstein & Haiti accidentally arrived at the 1936 Olympics with the exact same flag!' },
    { code: 'ph', title: 'Flipped Upside-Down in War', fact: 'The Philippines flies Blue on top in peacetime and flips Red on top during wartime.' },
    { code: 'py', title: 'Two Different Sides', fact: 'Paraguay prints one emblem on the front and a completely different Treasury Seal on the back!' },
    { code: 'nr', title: 'Literal Equator GPS Map', fact: 'Nauru’s star sits just beneath a yellow equator line marking its exact Pacific coordinates.' }
  ]
};
