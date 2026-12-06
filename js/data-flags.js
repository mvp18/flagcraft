/* ==========================================================================
   FlagCraft — Complete World Dataset: 199 Flags across 14 Visual Families
   Includes ALL 195 UN-Recognized Sovereign Nations + 4 Notable Territories
   (Taiwan, Kosovo, Greenland, Puerto Rico).
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

window.FlagCraft.FAMILIES = [
  // ===================== DAY 1 FAMILIES (7 units) =====================
  {
    id: 'pan-arab',
    day: 1,
    name: 'Pan-Arab Cousins',
    emoji: '🏜️',
    accent: '#C96A52',
    tagline: 'Same 4 colors — spot the shape on the left!',
    secret:
      'Look at the LEFT side first! Red vertical bar = UAE. Black trapezoid = Kuwait. Red triangle = Palestine (+7-point star = Jordan). Green triangle = Sudan. No left shape? Check the middle of Red-White-Black (Yemen is blank, Egypt has a gold eagle, Iraq has green script)!'
  },
  {
    id: 'nordic-cross',
    day: 1,
    name: 'Nordic & Cross Club',
    emoji: '❄️',
    accent: '#5A759E',
    tagline: 'Off-center Scandinavian crosses & bold centered crosses.',
    secret:
      'Nordic crosses lean LEFT toward the flagpole. Denmark (red+white) and Finland (white+blue) are simple 2-color crosses. Sweden is blue+gold. Norway (red) and Iceland (blue) are exact color-inverts with double-bordered crosses! Tonga puts a tiny red Swiss cross in a corner box.'
  },
  {
    id: 'suns-discs',
    day: 1,
    name: 'Suns, Moons & Circles',
    emoji: '☀️',
    accent: '#D89635',
    tagline: 'Round badges, rising suns, and glowing discs.',
    secret:
      'Japan, Bangladesh, and Palau are the "Three Dots": white+red = Japan, green+red = Bangladesh, sky blue+yellow = Palau! Look for rising suns on Malawi (red half-sun on black) and Kiribati (gold sun over waves).'
  },
  {
    id: 'euro-tricolor',
    day: 1,
    name: 'Classic Tricolors',
    emoji: '🎨',
    accent: '#5B8C75',
    tagline: '3 clean stripes — vertical or horizontal!',
    secret:
      'Check DIRECTION first (standing up vs lying down), then read LEFT-to-RIGHT or TOP-to-BOTTOM. Ireland starts with Green; Ivory Coast starts with Orange. Gabon is Green-Yellow-Blue; Sierra Leone is Green-White-Blue; Armenia ends in apricot Orange!'
  },
  {
    id: 'pan-african',
    day: 1,
    name: 'Red-Yellow-Green Rhythm',
    emoji: '🥁',
    accent: '#4F8A64',
    tagline: 'Vibrant warm stripes, stars, and color-order puzzles.',
    secret:
      'Vertical: Mali is G-Y-R, Guinea is R-Y-G (reverse!). Add a green star to Mali = Senegal. Swap yellow & red with a yellow star = Cameroon. Horizontal R-Y-G + black star = Ghana; no star = Bolivia!'
  },
  {
    id: 'stars-stripes',
    day: 1,
    name: 'Stars, Stripes & Cantons',
    emoji: '⭐',
    accent: '#526B94',
    tagline: 'Union Jacks, corner boxes, and bold horizontal stripes.',
    secret:
      'Australia has a big 7-point star under the Union Jack + white stars; New Zealand has 4 RED stars; Fiji & Tuvalu use SKY BLUE! Taiwan has a 12-ray sun in its blue corner box; Samoa has 5 Southern Cross stars!'
  },
  {
    id: 'bicolors-bands',
    day: 1,
    name: 'Bicolors & Bold Bands',
    emoji: '🎀',
    accent: '#9A6B78',
    tagline: 'Crisp two-color splits, 4-stripe rainbows, and framed flags.',
    secret:
      'Haiti and Liechtenstein are both Blue-over-Red: Liechtenstein wears a golden CROWN top-left; Haiti has a white emblem box in the middle! Malta is White|Red with a tiny silver cross; Vatican City is Yellow|White with crossed keys!'
  },

  // ===================== DAY 2 FAMILIES (7 units) =====================
  {
    id: 'crescent-star',
    day: 2,
    name: 'Crescent & Star Night',
    emoji: '🌙',
    accent: '#7A6396',
    tagline: 'Moons and stars across red, green, and blue skies.',
    secret:
      'Turkey is solid red; Tunisia puts the moon inside a white circle! Pakistan has a white bar on the left; Algeria splits 50/50 green-white. Turkmenistan adds a woven red carpet band; Comoros hides its moon inside a green triangle!'
  },
  {
    id: 'triangles-chevrons',
    day: 2,
    name: 'Triangles & Chevrons',
    emoji: '📐',
    accent: '#C97B4B',
    tagline: 'Sharp triangles, arrows, and Y-highways cutting into stripes.',
    secret:
      'Czechia = blue triangle into white/red. South Africa & Vanuatu both use a bold "Y" road! Eritrea’s red triangle stretches all the way across; Antigua & Barbuda forms a giant "V" sunset; St. Lucia shows twin volcano peaks!'
  },
  {
    id: 'latin-carib',
    day: 2,
    name: 'Americas & Caribbean',
    emoji: '🌴',
    accent: '#3F888F',
    tagline: 'Gran Colombia gold, Central American blues, and island hues.',
    secret:
      'Gran Colombia trio (Yellow-Blue-Red): Colombia = double yellow top; Ecuador = +condor crest; Venezuela = equal stripes + 8-star arc! St. Vincent puts 3 green diamonds in a "V" for Vincent; Belize has red top/bottom trim!'
  },
  {
    id: 'diagonals',
    day: 2,
    name: 'Diagonal Slashes & Rays',
    emoji: '⚡',
    accent: '#B5637A',
    tagline: 'Dynamic diagonal ribbons, sunbursts, and bold corner splits.',
    secret:
      'Trinidad & Tobago slashes top-left DOWN to bottom-right. Tanzania, DR Congo, Namibia, St. Kitts & Nevis, Solomon Islands, and Marshall Islands all slash bottom-left UP to top-right! Bosnia puts a yellow triangle + diagonal stars!'
  },
  {
    id: 'island-stars',
    day: 2,
    name: 'Pacific & Island Stars',
    emoji: '🌊',
    accent: '#3B7EA1',
    tagline: 'Deep ocean blues studded with island constellations and suns.',
    secret:
      'Count the stars & ocean lines! Micronesia = 4 white stars in a compass diamond. Nauru = yellow equator line + 12-point star below it. Cabo Verde = 10 gold stars in a ring. Grenada = red frame with 6 yellow stars & a nutmeg!'
  },
  {
    id: 'slavic-crests',
    day: 2,
    name: 'Crests, Shields & Eagles',
    emoji: '🛡️',
    accent: '#7D705B',
    tagline: 'Tricolors and banners crowned with a distinctive coat of arms.',
    secret:
      'Slavic White-Blue-Red trio: Russia is plain; Slovakia puts a double-cross shield on the left; Slovenia puts a tiny 3-peak mountain shield high in the top-left! Montenegro frames its red eagle in a shiny golden border!'
  },
  {
    id: 'unique-icons',
    day: 2,
    name: 'Unmistakable Icons',
    emoji: '🦚',
    accent: '#5B8C75',
    tagline: 'Maple leaves, parrots, hats, dragons, and one-of-a-kind silhouettes.',
    secret:
      'Instant-recognition champions: Canada (maple leaf), Lesotho (straw hat), Dominica (purple parrot!), Cyprus & Kosovo (country maps!), Zambia (orange-black-red corner block + eagle), Nepal (only double-triangle flag!).'
  }
];

window.FlagCraft.FLAGS = [
  // ===================== 1. PAN-ARAB COUSINS (Day 1 — 12 flags) =====================
  {
    code: 'ae', name: 'United Arab Emirates', family: 'pan-arab', day: 1,
    cue: 'Red Upright pillar on the left ("U" for UAE) + Green-White-Black stripes.',
    shapes: ['red left bar', '3 horizontal stripes'],
    twins: ['kw', 'ps', 'jo', 'sd', 'om'],
    svg: { type: 'hoist-bar', bar: '#FF0000', stripes: ['#00732F', '#FFFFFF', '#000000'] }
  },
  {
    code: 'kw', name: 'Kuwait', family: 'pan-arab', day: 1,
    cue: 'Black "K"ickstand trapezoid on the left + Green-White-Red stripes.',
    shapes: ['black trapezoid', '3 horizontal stripes'],
    twins: ['ae', 'ps', 'jo', 'sd'],
    svg: { type: 'hoist-trap', trap: '#000000', stripes: ['#007A3D', '#FFFFFF', '#CE1126'] }
  },
  {
    code: 'ps', name: 'Palestine', family: 'pan-arab', day: 1,
    cue: 'Red triangle on the left + Black-White-Green stripes (NO star!).',
    shapes: ['red triangle', '3 horizontal stripes'],
    twins: ['jo', 'sd', 'ae', 'kw'],
    svg: { type: 'hoist-tri', tri: '#CE1126', stripes: ['#000000', '#FFFFFF', '#007A3D'] }
  },
  {
    code: 'jo', name: 'Jordan', family: 'pan-arab', day: 1,
    cue: 'Exact twin of Palestine, PLUS a white 7-pointed star inside the red triangle!',
    shapes: ['red triangle', 'white star', '3 horizontal stripes'],
    twins: ['ps', 'sd', 'ae', 'kw'],
    svg: { type: 'hoist-tri', tri: '#CE1126', stripes: ['#000000', '#FFFFFF', '#007A3D'], star: { color: '#FFFFFF', points: 7 } }
  },
  {
    code: 'sd', name: 'Sudan', family: 'pan-arab', day: 1,
    cue: 'GREEN triangle on the left (green Nile delta!) + Red-White-Black stripes.',
    shapes: ['green triangle', '3 horizontal stripes'],
    twins: ['ps', 'jo', 'ae', 'kw'],
    svg: { type: 'hoist-tri', tri: '#007229', stripes: ['#D21034', '#FFFFFF', '#000000'] }
  },
  {
    code: 'ye', name: 'Yemen', family: 'pan-arab', day: 1,
    cue: 'Pure Red-White-Black horizontal stripes with a completely clean white middle.',
    shapes: ['3 horizontal stripes'],
    twins: ['eg', 'iq', 'sy', 'sd'],
    svg: { type: 'h3', colors: ['#CE1126', '#FFFFFF', '#000000'] }
  },
  {
    code: 'eg', name: 'Egypt', family: 'pan-arab', day: 1,
    cue: 'Red-White-Black stripes with a golden Eagle of Saladin perched in the center.',
    shapes: ['3 horizontal stripes', 'gold eagle'],
    twins: ['ye', 'iq', 'sy'],
    complex: true,
    svg: { type: 'h3', colors: ['#CE1126', '#FFFFFF', '#000000'], emblem: 'gold-eagle' }
  },
  {
    code: 'iq', name: 'Iraq', family: 'pan-arab', day: 1,
    cue: 'Red-White-Black stripes with bold green Arabic calligraphy across the white band.',
    shapes: ['3 horizontal stripes', 'green script'],
    twins: ['eg', 'ye', 'sy'],
    complex: true,
    svg: { type: 'h3', colors: ['#CE1126', '#FFFFFF', '#000000'], emblem: 'green-script' }
  },
  {
    code: 'sy', name: 'Syria', family: 'pan-arab', day: 1,
    cue: 'Green-White-Black stripes with 3 red stars lined up in the white center.',
    shapes: ['3 horizontal stripes', '3 stars'],
    twins: ['eg', 'iq', 'ye', 'ae'],
    svg: { type: 'h3', colors: ['#007A3D', '#FFFFFF', '#000000'], stars: { count: 3, color: '#CE1126' } }
  },
  {
    code: 'om', name: 'Oman', family: 'pan-arab', day: 1,
    cue: 'Red T-shape (red left bar + red middle stripe) with white on top and green below.',
    shapes: ['red left bar', '3 horizontal stripes', 'emblem'],
    twins: ['ae', 'kw', 'bh'],
    complex: true,
    svg: { type: 'hoist-bar', bar: '#DB161B', stripes: ['#FFFFFF', '#DB161B', '#008000'], emblem: 'oman-crest' }
  },
  {
    code: 'bh', name: 'Bahrain', family: 'pan-arab', day: 1,
    cue: 'Bright RED with 5 crisp white zigzag triangles on the left (5 pillars of Islam).',
    shapes: ['zigzag', '2 colors'],
    twins: ['qa', 'om'],
    svg: { type: 'zigzag', left: '#FFFFFF', right: '#CE1126', teeth: 5 }
  },
  {
    code: 'qa', name: 'Qatar', family: 'pan-arab', day: 1,
    cue: 'Deep MAROON (not bright red!) with 9 tiny zigzag teeth — Bahrain’s wider, darker cousin.',
    shapes: ['zigzag', 'maroon'],
    twins: ['bh', 'om'],
    svg: { type: 'zigzag', left: '#FFFFFF', right: '#8A1538', teeth: 9 }
  },

  // ===================== 2. NORDIC & CROSS CLUB (Day 1 — 11 flags) =====================
  {
    code: 'dk', name: 'Denmark', family: 'nordic-cross', day: 1,
    cue: 'The oldest national flag: pure red with a crisp white Nordic cross.',
    shapes: ['nordic cross', 'red & white'],
    twins: ['no', 'ch', 'fi', 'se'],
    svg: { type: 'nordic', bg: '#C60C30', cross: '#FFFFFF' }
  },
  {
    code: 'se', name: 'Sweden', family: 'nordic-cross', day: 1,
    cue: 'IKEA colors! Sunny yellow Nordic cross on a sky-blue field.',
    shapes: ['nordic cross', 'blue & yellow'],
    twins: ['fi', 'dk', 'is', 'no'],
    svg: { type: 'nordic', bg: '#006AA7', cross: '#FECC02' }
  },
  {
    code: 'fi', name: 'Finland', family: 'nordic-cross', day: 1,
    cue: 'Snowy white field with a cool blue Nordic cross (snow & lakes!).',
    shapes: ['nordic cross', 'white & blue'],
    twins: ['se', 'is', 'gr', 'dk'],
    svg: { type: 'nordic', bg: '#FFFFFF', cross: '#003580' }
  },
  {
    code: 'no', name: 'Norway', family: 'nordic-cross', day: 1,
    cue: 'Denmark’s red+white cross with a deep BLUE cross tucked inside it.',
    shapes: ['nordic cross', 'outlined cross'],
    twins: ['is', 'dk', 'fi', 'se'],
    svg: { type: 'nordic', bg: '#BA0C2F', cross: '#00205B', border: '#FFFFFF' }
  },
  {
    code: 'is', name: 'Iceland', family: 'nordic-cross', day: 1,
    cue: 'Norway flipped inside-out! Icy BLUE background with a volcanic RED cross.',
    shapes: ['nordic cross', 'outlined cross'],
    twins: ['no', 'fi', 'se', 'gb'],
    svg: { type: 'nordic', bg: '#02529C', cross: '#DC1E35', border: '#FFFFFF' }
  },
  {
    code: 'ch', name: 'Switzerland', family: 'nordic-cross', day: 1,
    cue: 'A big, friendly white plus-sign floating right in the middle of a red flag (never touches the edges!).',
    shapes: ['centered plus', 'red & white'],
    twins: ['dk', 'to', 'ge', 'at'],
    svg: { type: 'cross', bg: '#DA291C', cross: '#FFFFFF', floating: true }
  },
  {
    code: 'to', name: 'Tonga', family: 'nordic-cross', day: 1,
    cue: 'Switzerland tucked into a corner! Solid red flag with a white canton holding a bold RED plus-sign.',
    shapes: ['canton cross', 'red & white'],
    twins: ['ch', 'dk', 'ge', 'ws'],
    svg: { type: 'custom', name: 'tonga' }
  },
  {
    code: 'ge', name: 'Georgia', family: 'nordic-cross', day: 1,
    cue: 'One giant red cross PLUS four tiny red crosses tucked into every corner (5 crosses total!).',
    shapes: ['centered cross', '5 crosses'],
    twins: ['ch', 'gb', 'dk', 'to'],
    svg: { type: 'custom', name: 'georgia' }
  },
  {
    code: 'gb', name: 'United Kingdom', family: 'nordic-cross', day: 1,
    cue: 'The Union Jack: red plus-sign layered on top of red-and-white diagonal X crosses on navy blue.',
    shapes: ['union jack', 'cross + saltire'],
    twins: ['is', 'au', 'nz', 'no'],
    svg: { type: 'custom', name: 'uk' }
  },
  {
    code: 'gr', name: 'Greece', family: 'nordic-cross', day: 1,
    cue: '9 blue-and-white Mediterranean wave stripes with a white cross in the top-left square.',
    shapes: ['canton cross', 'horizontal stripes'],
    twins: ['uy', 'fi', 'us', 'il'],
    svg: { type: 'custom', name: 'greece' }
  },
  {
    code: 'do', name: 'Dominican Republic', family: 'nordic-cross', day: 1,
    cue: 'White center cross dividing alternating blue & red squares, with a little crest in the middle.',
    shapes: ['centered cross', '4 quarters'],
    twins: ['pa', 'ht', 'cl', 'is'],
    complex: true,
    svg: { type: 'custom', name: 'dominican' }
  },

  // ===================== 3. SUNS, MOONS & CIRCLES (Day 1 — 13 flags) =====================
  {
    code: 'jp', name: 'Japan', family: 'suns-discs', day: 1,
    cue: 'Land of the Rising Sun: one crisp crimson circle centered on pure white.',
    shapes: ['center circle', 'white & red'],
    twins: ['bd', 'pw', 'kr', 'gl'],
    svg: { type: 'circle', bg: '#FFFFFF', circle: '#BC002D', cx: 150, cy: 100, r: 56 }
  },
  {
    code: 'bd', name: 'Bangladesh', family: 'suns-discs', day: 1,
    cue: 'Red sun over lush green fields — nudged slightly LEFT so it looks centered when flying!',
    shapes: ['off-center circle', 'green & red'],
    twins: ['jp', 'pw', 'pk', 'ne'],
    svg: { type: 'circle', bg: '#006A4E', circle: '#F42A41', cx: 136, cy: 100, r: 54 }
  },
  {
    code: 'pw', name: 'Palau', family: 'suns-discs', day: 1,
    cue: 'Golden full moon floating on a calm sky-blue ocean (shifted slightly left like Bangladesh!).',
    shapes: ['off-center circle', 'blue & yellow'],
    twins: ['jp', 'bd', 'kz', 'ua'],
    svg: { type: 'circle', bg: '#4AADD6', circle: '#FFDE00', cx: 134, cy: 100, r: 54 }
  },
  {
    code: 'kr', name: 'South Korea', family: 'suns-discs', day: 1,
    cue: 'Red-and-blue Yin-Yang circle on white, framed by 4 black striped trigram bars.',
    shapes: ['center circle', '4 corner bars'],
    twins: ['jp', 'la', 'in', 'tw'],
    svg: { type: 'custom', name: 'south-korea' }
  },
  {
    code: 'la', name: 'Laos', family: 'suns-discs', day: 1,
    cue: 'Full white moon glowing over the wide blue Mekong River, framed by red banks top and bottom.',
    shapes: ['center circle', '3 horizontal stripes'],
    twins: ['th', 'cr', 'jp', 'kh'],
    svg: { type: 'h3', colors: ['#CE1126', '#002868', '#CE1126'], weights: [1, 2, 1], centerCircle: { color: '#FFFFFF', r: 36 } }
  },
  {
    code: 'ne', name: 'Niger', family: 'suns-discs', day: 1,
    cue: 'Orange-White-Green stripes with a bright ORANGE sun dot in the middle (India’s simpler cousin!).',
    shapes: ['center circle', '3 horizontal stripes'],
    twins: ['in', 'ie', 'ci', 'hu'],
    svg: { type: 'h3', colors: ['#E05206', '#FFFFFF', '#0DB02B'], centerCircle: { color: '#E05206', r: 24 } }
  },
  {
    code: 'in', name: 'India', family: 'suns-discs', day: 1,
    cue: 'Saffron-White-Green stripes with a navy blue 24-spoke Ashoka wheel right in the center.',
    shapes: ['center wheel', '3 horizontal stripes'],
    twins: ['ne', 'ie', 'hu', 'ir'],
    svg: { type: 'h3', colors: ['#FF9933', '#FFFFFF', '#138808'], emblem: 'ashoka-wheel' }
  },
  {
    code: 'gl', name: 'Greenland', family: 'suns-discs', day: 1, territory: true,
    cue: 'A half-and-half circle split across white ice and red sea — like a sun dipping into the Arctic!',
    shapes: ['split circle', '2 horizontal halves'],
    twins: ['jp', 'pl', 'id', 'sg'],
    svg: { type: 'custom', name: 'greenland' }
  },
  {
    code: 'mk', name: 'North Macedonia', family: 'suns-discs', day: 1,
    cue: 'A golden sun blasting 8 wide yellow rays to the edges of a red sky.',
    shapes: ['sunburst', 'red & yellow'],
    twins: ['kg', 'vn', 'cn', 'al'],
    svg: { type: 'custom', name: 'north-macedonia' }
  },
  {
    code: 'kg', name: 'Kyrgyzstan', family: 'suns-discs', day: 1,
    cue: 'Red field with a golden 40-ray sun enclosing the crossed roof of a traditional yurt!',
    shapes: ['sun emblem', 'red & yellow'],
    twins: ['mk', 'kz', 'vn', 'cn'],
    complex: true,
    svg: { type: 'custom', name: 'kyrgyzstan' }
  },
  {
    code: 'kz', name: 'Kazakhstan', family: 'suns-discs', day: 1,
    cue: 'Turquoise sky with a golden sun, soaring eagle underneath, and ornamental gold ribbon on the left.',
    shapes: ['sun & eagle', 'turquoise'],
    twins: ['pw', 'ua', 'kg', 'rw'],
    complex: true,
    svg: { type: 'custom', name: 'kazakhstan' }
  },
  {
    code: 'mw', name: 'Malawi', family: 'suns-discs', day: 1,
    cue: 'Black-Red-Green stripes with a glowing RED rising half-sun beaming from the black top!',
    shapes: ['rising red sun', '3 horizontal stripes'],
    twins: ['ke', 'ly', 'af', 'ki'],
    svg: { type: 'custom', name: 'malawi' }
  },
  {
    code: 'ki', name: 'Kiribati', family: 'suns-discs', day: 1,
    cue: 'A golden rising sun & soaring frigatebird floating over wavy blue-and-white Pacific ocean stripes!',
    shapes: ['rising sun', 'ocean waves', 'bird'],
    twins: ['mw', 'ag', 'fj', 'rw'],
    complex: true,
    svg: { type: 'custom', name: 'kiribati' }
  },

  // ===================== 4. CLASSIC TRICOLORS (Day 1 — 20 flags) =====================
  {
    code: 'fr', name: 'France', family: 'euro-tricolor', day: 1,
    cue: 'Standing upright: Blue-White-Red (think of the Eiffel Tower standing tall!).',
    shapes: ['3 vertical stripes'],
    twins: ['nl', 'ru', 'it', 'ro'],
    svg: { type: 'v3', colors: ['#002395', '#FFFFFF', '#ED2939'] }
  },
  {
    code: 'it', name: 'Italy', family: 'euro-tricolor', day: 1,
    cue: 'Pizza Margherita standing up: Green basil, White mozzarella, Red tomato!',
    shapes: ['3 vertical stripes'],
    twins: ['ie', 'mx', 'hu', 'bg'],
    svg: { type: 'v3', colors: ['#009246', '#FFFFFF', '#CE2B37'] }
  },
  {
    code: 'ie', name: 'Ireland', family: 'euro-tricolor', day: 1,
    cue: 'Starts with GREEN on the left (Emerald Isle!), then White, then Orange.',
    shapes: ['3 vertical stripes'],
    twins: ['ci', 'it', 'in', 'ne'],
    svg: { type: 'v3', colors: ['#169B62', '#FFFFFF', '#FF883E'] }
  },
  {
    code: 'ci', name: 'Ivory Coast', family: 'euro-tricolor', day: 1,
    cue: 'Ireland in a mirror! Starts with warm ORANGE on the left, then White, then Green.',
    shapes: ['3 vertical stripes'],
    twins: ['ie', 'it', 'ne', 'in'],
    svg: { type: 'v3', colors: ['#F77F00', '#FFFFFF', '#009E60'] }
  },
  {
    code: 'be', name: 'Belgium', family: 'euro-tricolor', day: 1,
    cue: 'Standing upright: Black-Yellow-Red (Germany’s colors, but vertical with yellow in the middle!).',
    shapes: ['3 vertical stripes'],
    twins: ['de', 'ro', 'td', 'fr'],
    svg: { type: 'v3', colors: ['#000000', '#FAE042', '#ED2939'] }
  },
  {
    code: 'de', name: 'Germany', family: 'euro-tricolor', day: 1,
    cue: 'Lying flat: Black on top, Red in the middle, Gold at the bottom.',
    shapes: ['3 horizontal stripes'],
    twins: ['be', 'ug', 'ao', 'at'],
    svg: { type: 'h3', colors: ['#000000', '#DD0000', '#FFCE00'] }
  },
  {
    code: 'nl', name: 'Netherlands', family: 'euro-tricolor', day: 1,
    cue: 'Horizontal Red-White-DEEP Blue (France tipped over sideways!).',
    shapes: ['3 horizontal stripes'],
    twins: ['lu', 'ru', 'fr', 'py'],
    svg: { type: 'h3', colors: ['#AE1C28', '#FFFFFF', '#21468B'] }
  },
  {
    code: 'lu', name: 'Luxembourg', family: 'euro-tricolor', day: 1,
    cue: 'Netherlands’ pastel cousin! Red-White-LIGHT SKY BLUE at the bottom.',
    shapes: ['3 horizontal stripes'],
    twins: ['nl', 'ru', 'fr', 'ee'],
    svg: { type: 'h3', colors: ['#EA141D', '#FFFFFF', '#51ADDA'] }
  },
  {
    code: 'ru', name: 'Russia', family: 'euro-tricolor', day: 1,
    cue: 'White snow on top, Blue sky in the middle, Red earth at the bottom.',
    shapes: ['3 horizontal stripes'],
    twins: ['nl', 'lu', 'sk', 'si'],
    svg: { type: 'h3', colors: ['#FFFFFF', '#0039A6', '#D52B1E'] }
  },
  {
    code: 'at', name: 'Austria', family: 'euro-tricolor', day: 1,
    cue: 'Red-White-Red sandwich with equal wide stripes.',
    shapes: ['3 horizontal stripes', 'red & white'],
    twins: ['lv', 'pe', 'ca', 'lb'],
    svg: { type: 'h3', colors: ['#ED2939', '#FFFFFF', '#ED2939'] }
  },
  {
    code: 'lv', name: 'Latvia', family: 'euro-tricolor', day: 1,
    cue: 'Dark MAROON-White-Maroon with a skinny white stripe in the middle (Austria’s darker, thinner twin!).',
    shapes: ['3 horizontal stripes', 'maroon'],
    twins: ['at', 'qa', 'pe'],
    svg: { type: 'h3', colors: ['#9E3039', '#FFFFFF', '#9E3039'], weights: [2, 1, 2] }
  },
  {
    code: 'hu', name: 'Hungary', family: 'euro-tricolor', day: 1,
    cue: 'Horizontal Red-White-Green (Italy lying down on its side!).',
    shapes: ['3 horizontal stripes'],
    twins: ['bg', 'it', 'ir', 'tj'],
    svg: { type: 'h3', colors: ['#CD2A3E', '#FFFFFF', '#436F4D'] }
  },
  {
    code: 'bg', name: 'Bulgaria', family: 'euro-tricolor', day: 1,
    cue: 'White snow on top, Green forest in the middle, Red at the bottom.',
    shapes: ['3 horizontal stripes'],
    twins: ['hu', 'ru', 'ee', 'lt'],
    svg: { type: 'h3', colors: ['#FFFFFF', '#00966E', '#D62612'] }
  },
  {
    code: 'ee', name: 'Estonia', family: 'euro-tricolor', day: 1,
    cue: 'A winter landscape! Blue sky, Black tree line, White snow on the ground.',
    shapes: ['3 horizontal stripes'],
    twins: ['bw', 'fi', 'ru', 'bg'],
    svg: { type: 'h3', colors: ['#0072CE', '#000000', '#FFFFFF'] }
  },
  {
    code: 'am', name: 'Armenia', family: 'euro-tricolor', day: 1,
    cue: 'Horizontal Red, Deep Blue, and warm APRICOT ORANGE at the bottom!',
    shapes: ['3 horizontal stripes', 'orange bottom'],
    twins: ['co', 'ru', 'de', 'az'],
    svg: { type: 'h3', colors: ['#D90012', '#0033A0', '#F2A800'] }
  },
  {
    code: 'ga', name: 'Gabon', family: 'euro-tricolor', day: 1,
    cue: 'Horizontal Green rainforest, sunny Yellow equator, Blue Atlantic ocean!',
    shapes: ['3 horizontal stripes'],
    twins: ['sl', 'gm', 'lt', 'bo'],
    svg: { type: 'h3', colors: ['#009E60', '#FCD116', '#3A75C4'] }
  },
  {
    code: 'sl', name: 'Sierra Leone', family: 'euro-tricolor', day: 1,
    cue: 'Gabon’s cooler twin! Green mountains on top, WHITE peace in the middle, Blue ocean below.',
    shapes: ['3 horizontal stripes'],
    twins: ['ga', 'uz', 'ls', 'dj'],
    svg: { type: 'h3', colors: ['#1EB53A', '#FFFFFF', '#0072C6'] }
  },
  {
    code: 'gm', name: 'Gambia', family: 'euro-tricolor', day: 1,
    cue: 'Red earth on top, Green fields below, and the white-edged BLUE Gambia River flowing right through the middle!',
    shapes: ['3 horizontal stripes', 'white borders'],
    twins: ['ga', 'sl', 'bw', 'nl'],
    svg: { type: 'h5', colors: ['#CE1126', '#FFFFFF', '#0C1C8C', '#FFFFFF', '#3A7728'], weights: [6, 1, 4, 1, 6] }
  },
  {
    code: 'ro', name: 'Romania', family: 'euro-tricolor', day: 1,
    cue: 'Vertical Blue-Yellow-Red (medium bright blue; Moldova adds an eagle, Chad is darker navy!).',
    shapes: ['3 vertical stripes'],
    twins: ['td', 'md', 'ad', 'be'],
    svg: { type: 'v3', colors: ['#002B7F', '#FCD116', '#CE1126'] }
  },
  {
    code: 'td', name: 'Chad', family: 'euro-tricolor', day: 1,
    cue: 'Romania’s nearly identical twin — look for the noticeably DARKER navy blue on the left!',
    shapes: ['3 vertical stripes'],
    twins: ['ro', 'md', 'be', 'ml'],
    svg: { type: 'v3', colors: ['#002664', '#FECB00', '#C60C30'] }
  },

  // ===================== 5. PAN-AFRICAN R-Y-G RHYTHM (Day 1 — 14 flags) =====================
  {
    code: 'ml', name: 'Mali', family: 'pan-african', day: 1,
    cue: 'Vertical Green-Yellow-Red (pure stripes, NO star — Guinea is the exact reverse!).',
    shapes: ['3 vertical stripes'],
    twins: ['gn', 'sn', 'cm', 'gh'],
    svg: { type: 'v3', colors: ['#14B53A', '#FCD116', '#CE1126'] }
  },
  {
    code: 'gn', name: 'Guinea', family: 'pan-african', day: 1,
    cue: 'Mali in reverse! Vertical RED-Yellow-Green (starts with Red on the left!).',
    shapes: ['3 vertical stripes'],
    twins: ['ml', 'sn', 'cm', 'bo'],
    svg: { type: 'v3', colors: ['#CE1126', '#FCD116', '#009460'] }
  },
  {
    code: 'sn', name: 'Senegal', family: 'pan-african', day: 1,
    cue: 'Mali (Green-Yellow-Red) PLUS a crisp GREEN star right in the yellow center!',
    shapes: ['3 vertical stripes', 'green star'],
    twins: ['ml', 'cm', 'gn', 'gh'],
    svg: { type: 'v3', colors: ['#00853F', '#FDEF42', '#E31B23'], star: { color: '#00853F' } }
  },
  {
    code: 'cm', name: 'Cameroon', family: 'pan-african', day: 1,
    cue: 'Vertical Green-RED-Yellow with a bright YELLOW star in the red center!',
    shapes: ['3 vertical stripes', 'yellow star'],
    twins: ['sn', 'ml', 'gn', 'gh'],
    svg: { type: 'v3', colors: ['#007A5E', '#CE1126', '#FCD116'], star: { color: '#FCD116' } }
  },
  {
    code: 'gh', name: 'Ghana', family: 'pan-african', day: 1,
    cue: 'Horizontal Red-Yellow-Green with a bold BLACK star right in the middle.',
    shapes: ['3 horizontal stripes', 'black star'],
    twins: ['bo', 'et', 'sn', 'bf'],
    svg: { type: 'h3', colors: ['#CF0921', '#FCD20F', '#006B3D'], star: { color: '#000000' } }
  },
  {
    code: 'bo', name: 'Bolivia', family: 'pan-african', day: 1,
    cue: 'Horizontal Red-Yellow-Green — just like Ghana, but WITHOUT the black star!',
    shapes: ['3 horizontal stripes'],
    twins: ['gh', 'lt', 'et', 'gn'],
    svg: { type: 'h3', colors: ['#D52B1E', '#F9E300', '#007934'] }
  },
  {
    code: 'lt', name: 'Lithuania', family: 'pan-african', day: 1,
    cue: 'Yellow sun on top, Green forests in the middle, Red earth on bottom!',
    shapes: ['3 horizontal stripes'],
    twins: ['bo', 'gh', 'mm', 'bg'],
    svg: { type: 'h3', colors: ['#FDB913', '#006A44', '#C1272D'] }
  },
  {
    code: 'mm', name: 'Myanmar', family: 'pan-african', day: 1,
    cue: 'Lithuania’s colors (Yellow-Green-Red) with a HUGE white star right in the middle!',
    shapes: ['3 horizontal stripes', 'big white star'],
    twins: ['lt', 'gh', 'bf', 'cm'],
    svg: { type: 'h3', colors: ['#FECB00', '#34B233', '#EA2839'], star: { color: '#FFFFFF', big: true } }
  },
  {
    code: 'et', name: 'Ethiopia', family: 'pan-african', day: 1,
    cue: 'Horizontal Green-Yellow-Red with a bright blue circle & golden pentagram star in the middle.',
    shapes: ['3 horizontal stripes', 'blue disc & star'],
    twins: ['gh', 'bo', 'sn', 'ml'],
    svg: { type: 'h3', colors: ['#078930', '#FCDD09', '#DA121A'], emblem: 'ethiopia-star' }
  },
  {
    code: 'bj', name: 'Benin', family: 'pan-african', day: 1,
    cue: 'Fat GREEN vertical bar on the left; Yellow over Red on the right ("B"enin = Big green block!).',
    shapes: ['green left bar', '2 horizontal stripes'],
    twins: ['gw', 'mg', 'ml', 'gn'],
    svg: { type: 'hoist-bar', bar: '#008751', barWidth: 115, stripes: ['#FCD116', '#E8112D'] }
  },
  {
    code: 'gw', name: 'Guinea-Bissau', family: 'pan-african', day: 1,
    cue: 'Benin’s cousin! RED left bar (with a black star) + Yellow over Green on the right.',
    shapes: ['red left bar', 'black star'],
    twins: ['bj', 'gh', 'gn', 'mg'],
    svg: { type: 'hoist-bar', bar: '#CE1126', barWidth: 105, stripes: ['#FCD116', '#009E49'], barStar: '#000000' }
  },
  {
    code: 'bf', name: 'Burkina Faso', family: 'pan-african', day: 1,
    cue: 'Red top half, Green bottom half, and one bright yellow star sitting right on the seam!',
    shapes: ['2 horizontal stripes', 'yellow star'],
    twins: ['gh', 'cm', 'bj', 'vn'],
    svg: { type: 'h2', colors: ['#EF2B2D', '#009E49'], star: { color: '#FCD116' } }
  },
  {
    code: 'tg', name: 'Togo', family: 'pan-african', day: 1,
    cue: '5 alternating green & yellow stripes with a red square + white star in the top-left corner.',
    shapes: ['red canton', '5 stripes', 'white star'],
    twins: ['lr', 'gh', 'bj', 'my'],
    svg: { type: 'canton', stripes: ['#006A4E', '#FFCE00', '#006A4E', '#FFCE00', '#006A4E'], canton: '#D21034', star: '#FFFFFF' }
  },
  {
    code: 'cf', name: 'Central African Republic', family: 'pan-african', day: 1,
    cue: '4 stripes (Blue-White-Green-Yellow) with a bold RED vertical ribbon down the center + yellow star top-left!',
    shapes: ['4 stripes', 'red center pillar', 'yellow star'],
    twins: ['mu', 'km', 'sc', 'tg'],
    svg: { type: 'custom', name: 'car' }
  },

  // ===================== 6. STARS, STRIPES & CANTONS (Day 1 — 13 flags) =====================
  {
    code: 'us', name: 'United States', family: 'stars-stripes', day: 1,
    cue: '13 red-and-white stripes with a navy blue canton packed with 50 white stars.',
    shapes: ['blue canton', '13 stripes', '50 stars'],
    twins: ['lr', 'my', 'cl', 'gr'],
    svg: { type: 'custom', name: 'usa' }
  },
  {
    code: 'lr', name: 'Liberia', family: 'stars-stripes', day: 1,
    cue: 'Looks like the USA, but has ONLY ONE big white star in the blue square (11 stripes).',
    shapes: ['blue canton', '1 star', '11 stripes'],
    twins: ['us', 'my', 'cl', 'tg'],
    svg: { type: 'canton', stripes: ['#BF0A30','#FFFFFF','#BF0A30','#FFFFFF','#BF0A30','#FFFFFF','#BF0A30','#FFFFFF','#BF0A30','#FFFFFF','#BF0A30'], canton: '#002868', star: '#FFFFFF' }
  },
  {
    code: 'au', name: 'Australia', family: 'stars-stripes', day: 1,
    cue: 'Union Jack in the corner + BIG 7-pointed white star below it + 5 white Southern Cross stars.',
    shapes: ['union jack', 'white stars'],
    twins: ['nz', 'gb', 'fj', 'tv'],
    svg: { type: 'custom', name: 'australia' }
  },
  {
    code: 'nz', name: 'New Zealand', family: 'stars-stripes', day: 1,
    cue: 'Union Jack in the corner + NO star underneath + 4 RED stars outlined in white!',
    shapes: ['union jack', '4 red stars'],
    twins: ['au', 'gb', 'fj', 'tv'],
    svg: { type: 'custom', name: 'new-zealand' }
  },
  {
    code: 'fj', name: 'Fiji', family: 'stars-stripes', day: 1,
    cue: 'LIGHT SKY-BLUE background + Union Jack in the corner + Fijian shield (no stars!) on the right.',
    shapes: ['union jack', 'sky blue', 'shield'],
    twins: ['tv', 'au', 'nz', 'gb'],
    complex: true,
    svg: { type: 'custom', name: 'fiji' }
  },
  {
    code: 'tv', name: 'Tuvalu', family: 'stars-stripes', day: 1,
    cue: 'LIGHT SKY-BLUE background + Union Jack + 9 sunny YELLOW stars mapped like Tuvalu’s 9 islands!',
    shapes: ['union jack', 'sky blue', '9 yellow stars'],
    twins: ['fj', 'au', 'nz', 'gb'],
    svg: { type: 'custom', name: 'tuvalu' }
  },
  {
    code: 'tw', name: 'Taiwan', family: 'stars-stripes', day: 1, territory: true,
    cue: 'Bright red flag with a navy blue top-left box holding a crisp 12-ray WHITE SUN!',
    shapes: ['blue canton', '12-ray sun', 'red field'],
    twins: ['ws', 'cl', 'mm', 'cn'],
    svg: { type: 'custom', name: 'taiwan' }
  },
  {
    code: 'ws', name: 'Samoa', family: 'stars-stripes', day: 1,
    cue: 'Taiwan’s twin! Bright red flag with a navy blue canton holding 5 white Southern Cross stars (instead of a sun).',
    shapes: ['blue canton', '5 white stars', 'red field'],
    twins: ['tw', 'cl', 'nz', 'to'],
    svg: { type: 'custom', name: 'samoa' }
  },
  {
    code: 'cl', name: 'Chile', family: 'stars-stripes', day: 1,
    cue: 'White over Red halves, with a neat blue square + single white star in the top-left.',
    shapes: ['blue canton', '1 star', '2 stripes'],
    twins: ['cu', 'pr', 'cz', 'ws'],
    svg: { type: 'canton', stripes: ['#FFFFFF', '#D52B1E'], canton: '#0039A6', star: '#FFFFFF', cantonRows: 1 }
  },
  {
    code: 'pa', name: 'Panama', family: 'stars-stripes', day: 1,
    cue: '4 neat quarters: white with blue star, red, blue, white with red star!',
    shapes: ['4 quarters', '2 stars'],
    twins: ['do', 'cl', 'cu', 'cr'],
    svg: { type: 'quarters', tl: '#FFFFFF', tr: '#DA121A', bl: '#072357', br: '#FFFFFF', tlStar: '#072357', brStar: '#DA121A' }
  },
  {
    code: 'th', name: 'Thailand', family: 'stars-stripes', day: 1,
    cue: '5 symmetrical stripes: Red-White-WIDE BLUE-White-Red (blue belt in the middle!).',
    shapes: ['5 horizontal stripes', 'wide blue center'],
    twins: ['cr', 'la', 'nl', 'kp'],
    svg: { type: 'h5', colors: ['#A51931', '#F4F5F8', '#2D2A4A', '#F4F5F8', '#A51931'], weights: [1, 1, 2, 1, 1] }
  },
  {
    code: 'cr', name: 'Costa Rica', family: 'stars-stripes', day: 1,
    cue: 'Thailand flipped! Blue-White-WIDE RED-White-Blue (red belt in the middle!).',
    shapes: ['5 horizontal stripes', 'wide red center'],
    twins: ['th', 'la', 'kp', 'pa'],
    svg: { type: 'h5', colors: ['#002B7F', '#FFFFFF', '#CE1126', '#FFFFFF', '#002B7F'], weights: [1, 1, 2, 1, 1] }
  },
  {
    code: 'kp', name: 'North Korea', family: 'stars-stripes', day: 1,
    cue: 'Costa Rica’s blue-white-red-white-blue stripes PLUS a white circle with a red star on the left.',
    shapes: ['5 horizontal stripes', 'circle & star'],
    twins: ['cr', 'th', 'la', 'cu'],
    svg: { type: 'custom', name: 'north-korea' }
  },

  // ===================== 7. BICOLORS & BOLD BANDS (Day 1 — 12 flags) =====================
  {
    code: 'ua', name: 'Ukraine', family: 'bicolors-bands', day: 1,
    cue: 'Blue sky over golden wheat fields — clean 2-stripe beauty!',
    shapes: ['2 horizontal stripes'],
    twins: ['se', 'pw', 'pl', 'sm'],
    svg: { type: 'h2', colors: ['#0057B7', '#FFD700'] }
  },
  {
    code: 'pl', name: 'Poland', family: 'bicolors-bands', day: 1,
    cue: 'WHITE on top, RED on bottom ("P"oland = Polar white snow on top!).',
    shapes: ['2 horizontal stripes'],
    twins: ['id', 'mc', 'sg', 'mt'],
    svg: { type: 'h2', colors: ['#FFFFFF', '#DC143C'] }
  },
  {
    code: 'id', name: 'Indonesia', family: 'bicolors-bands', day: 1,
    cue: 'RED on top, WHITE on bottom — wider 2:3 rectangle (opposite of Poland!).',
    shapes: ['2 horizontal stripes'],
    twins: ['mc', 'pl', 'sg', 'at'],
    svg: { type: 'h2', colors: ['#CE1126', '#FFFFFF'] }
  },
  {
    code: 'mc', name: 'Monaco', family: 'bicolors-bands', day: 1,
    cue: 'Red over White just like Indonesia, but noticeably taller & squarer (4:5)!',
    shapes: ['2 horizontal stripes', 'square-ish'],
    twins: ['id', 'pl', 'sg', 'va'],
    svg: { type: 'h2', colors: ['#CE1126', '#FFFFFF'], squareish: true }
  },
  {
    code: 'mt', name: 'Malta', family: 'bicolors-bands', day: 1,
    cue: 'Vertical WHITE (left) & RED (right) with a little silver George Cross medal in the top-left!',
    shapes: ['2 vertical halves', 'silver cross'],
    twins: ['pl', 'id', 'va', 'ge'],
    complex: true,
    svg: { type: 'custom', name: 'malta' }
  },
  {
    code: 'va', name: 'Vatican City', family: 'bicolors-bands', day: 1,
    cue: 'Square vertical YELLOW (left) & WHITE (right) with the Pope’s crossed gold-and-silver keys!',
    shapes: ['2 vertical halves', 'crossed keys', 'square-ish'],
    twins: ['mt', 'sm', 'mc', 'ch'],
    complex: true,
    svg: { type: 'custom', name: 'vatican' }
  },
  {
    code: 'sm', name: 'San Marino', family: 'bicolors-bands', day: 1,
    cue: 'Soft WHITE over SKY-BLUE halves with a crowned 3-castle-tower crest in the center.',
    shapes: ['2 horizontal stripes', 'castle crest'],
    twins: ['va', 'ua', 'ht', 'li'],
    complex: true,
    svg: { type: 'h2', colors: ['#FFFFFF', '#5EB6E4'], emblem: 'shield' }
  },
  {
    code: 'li', name: 'Liechtenstein', family: 'bicolors-bands', day: 1,
    cue: 'Blue over Red halves with a tiny GOLDEN CROWN tucked into the top-left (Haiti’s royal twin!).',
    shapes: ['2 horizontal stripes', 'gold crown'],
    twins: ['ht', 'sm', 'ao', 'id'],
    svg: { type: 'custom', name: 'liechtenstein' }
  },
  {
    code: 'ht', name: 'Haiti', family: 'bicolors-bands', day: 1,
    cue: 'Blue over Red halves (just like Liechtenstein!), with a WHITE box & coat of arms in the center!',
    shapes: ['2 horizontal stripes', 'white center box'],
    twins: ['li', 'do', 'sm', 'ao'],
    complex: true,
    svg: { type: 'custom', name: 'haiti' }
  },
  {
    code: 'ao', name: 'Angola', family: 'bicolors-bands', day: 1,
    cue: 'Bold RED over BLACK halves with a golden half-gear, machete & star right in the middle!',
    shapes: ['2 horizontal stripes', 'gold gear & star'],
    twins: ['pg', 'ht', 'bf', 'al'],
    svg: { type: 'custom', name: 'angola' }
  },
  {
    code: 'mu', name: 'Mauritius', family: 'bicolors-bands', day: 1,
    cue: '4 crisp, cheerful equal stripes stacked like a sunset rainbow: Red, Blue, Yellow, Green!',
    shapes: ['4 horizontal stripes'],
    twins: ['cf', 'am', 'ga', 'sc'],
    svg: { type: 'h4', colors: ['#EA2839', '#1A206D', '#FFD500', '#00A551'] }
  },
  {
    code: 'by', name: 'Belarus', family: 'bicolors-bands', day: 1,
    cue: 'Wide Red over narrow Green, with a vertical red-and-white folk embroidery ribbon on the left!',
    shapes: ['folk pattern left', 'red & green'],
    twins: ['tm', 'mg', 'pt', 'om'],
    svg: { type: 'custom', name: 'belarus' }
  },

  // ===================== 8. CRESCENT & STAR NIGHT (Day 2 — 13 flags) =====================
  {
    code: 'tr', name: 'Turkey', family: 'crescent-star', day: 2,
    cue: 'Pure crimson red sky with a crisp white crescent moon and 5-pointed star.',
    shapes: ['crescent & star', 'red & white'],
    twins: ['tn', 'sg', 'pk', 'az'],
    svg: { type: 'crescent', bg: '#E30A17', color: '#FFFFFF' }
  },
  {
    code: 'tn', name: 'Tunisia', family: 'crescent-star', day: 2,
    cue: 'Turkey’s cousin! Red flag with a WHITE CIRCLE in the middle holding a red crescent & star.',
    shapes: ['center circle', 'crescent & star'],
    twins: ['tr', 'jp', 'dz', 'sg'],
    svg: { type: 'crescent', bg: '#E70013', circle: '#FFFFFF', color: '#E70013' }
  },
  {
    code: 'pk', name: 'Pakistan', family: 'crescent-star', day: 2,
    cue: 'White vertical strip on the left + deep green field with a tilted white crescent & star.',
    shapes: ['white left bar', 'crescent & star'],
    twins: ['dz', 'tr', 'bd', 'tm'],
    svg: { type: 'crescent', bg: '#01411C', leftBar: '#FFFFFF', color: '#FFFFFF' }
  },
  {
    code: 'dz', name: 'Algeria', family: 'crescent-star', day: 2,
    cue: 'Split 50/50 Green (left) and White (right), with a RED crescent & star straddling the center line!',
    shapes: ['2 vertical halves', 'red crescent & star'],
    twins: ['pk', 'tn', 'tr', 'ly'],
    svg: { type: 'crescent', leftHalf: '#006233', bg: '#FFFFFF', color: '#D21034' }
  },
  {
    code: 'sg', name: 'Singapore', family: 'crescent-star', day: 2,
    cue: 'Indonesia’s Red-over-White PLUS a white crescent and a neat ring of 5 little stars in the top-left!',
    shapes: ['2 horizontal stripes', 'crescent & 5 stars'],
    twins: ['id', 'tr', 'my', 'pl'],
    svg: { type: 'custom', name: 'singapore' }
  },
  {
    code: 'my', name: 'Malaysia', family: 'crescent-star', day: 2,
    cue: '14 red-and-white stripes like the USA, but with a GOLDEN crescent & 14-point sun in the blue box!',
    shapes: ['blue canton', 'crescent & sun', '14 stripes'],
    twins: ['us', 'lr', 'sg', 'tr'],
    svg: { type: 'custom', name: 'malaysia' }
  },
  {
    code: 'az', name: 'Azerbaijan', family: 'crescent-star', day: 2,
    cue: 'Sky Blue, Red, Green horizontal stripes with a white crescent & 8-pointed star in the red center.',
    shapes: ['3 horizontal stripes', 'crescent & star'],
    twins: ['uz', 'ly', 'tr', 'am'],
    svg: { type: 'h3', colors: ['#00B5E2', '#EF3340', '#509E2F'], centerCrescent: '#FFFFFF' }
  },
  {
    code: 'uz', name: 'Uzbekistan', family: 'crescent-star', day: 2,
    cue: 'Blue-White-Green stripes with thin red pin-stripes, plus a white crescent & 12 stars in the top-left.',
    shapes: ['3 horizontal stripes', 'crescent & 12 stars'],
    twins: ['az', 'sl', 'tm', 'pk'],
    svg: { type: 'custom', name: 'uzbekistan' }
  },
  {
    code: 'tm', name: 'Turkmenistan', family: 'crescent-star', day: 2,
    cue: 'Emerald green flag with a vertical woven MAROON carpet stripe on the left + white crescent & 5 stars!',
    shapes: ['carpet band', 'crescent & 5 stars'],
    twins: ['pk', 'by', 'uz', 'sa'],
    complex: true,
    svg: { type: 'custom', name: 'turkmenistan' }
  },
  {
    code: 'ly', name: 'Libya', family: 'crescent-star', day: 2,
    cue: 'Red-WIDE BLACK-Green horizontal stripes with a white crescent & star glowing on the black band.',
    shapes: ['3 horizontal stripes', 'crescent & star'],
    twins: ['az', 'ps', 'eg', 'mw'],
    svg: { type: 'h3', colors: ['#E70013', '#000000', '#239E46'], weights: [1, 2, 1], centerCrescent: '#FFFFFF' }
  },
  {
    code: 'mr', name: 'Mauritania', family: 'crescent-star', day: 2,
    cue: 'Green flag with red top/bottom borders and a smiling golden crescent & star lying flat like a boat!',
    shapes: ['smiling crescent', 'green & red'],
    twins: ['pk', 'dz', 'mv', 'tr'],
    svg: { type: 'custom', name: 'mauritania' }
  },
  {
    code: 'mv', name: 'Maldives', family: 'crescent-star', day: 2,
    cue: 'A thick red picture-frame around a green rectangle with a single white crescent (NO star!).',
    shapes: ['red frame', 'green center', 'crescent only'],
    twins: ['pk', 'mr', 'me', 'bd'],
    svg: { type: 'custom', name: 'maldives' }
  },
  {
    code: 'km', name: 'Comoros', family: 'crescent-star', day: 2,
    cue: '4 stripes (Yellow-White-Red-Blue) with a GREEN triangle on the left holding a white crescent & 4 stars!',
    shapes: ['green triangle', '4 stripes', 'crescent & 4 stars'],
    twins: ['sd', 'mu', 'dj', 'mz'],
    svg: { type: 'custom', name: 'comoros' }
  },

  // ===================== 9. TRIANGLES & CHEVRONS (Day 2 — 18 flags) =====================
  {
    code: 'cz', name: 'Czechia', family: 'triangles-chevrons', day: 2,
    cue: 'Poland (White over Red) with a sharp BLUE triangle wedged in from the left!',
    shapes: ['blue triangle', '2 horizontal stripes'],
    twins: ['ph', 'pl', 'cl', 'cu'],
    svg: { type: 'hoist-tri', tri: '#11457E', stripes: ['#FFFFFF', '#D7141A'] }
  },
  {
    code: 'ph', name: 'Philippines', family: 'triangles-chevrons', day: 2,
    cue: 'Blue over Red with a WHITE triangle on the left holding a golden sun & 3 stars!',
    shapes: ['white triangle', 'sun & 3 stars'],
    twins: ['cz', 'cu', 'dj', 'my'],
    svg: { type: 'hoist-tri', tri: '#FFFFFF', stripes: ['#0038A8', '#CE1126'], sun: '#FCD116' }
  },
  {
    code: 'za', name: 'South Africa', family: 'triangles-chevrons', day: 2,
    cue: '6-color rainbow icon: a bold GREEN "Y" road splitting Red (top) and Blue (bottom), with a black triangle!',
    shapes: ['green Y-shape', 'black triangle', '6 colors'],
    twins: ['vu', 'jm', 'mz', 'gy'],
    svg: { type: 'y-shape', top: '#E03C31', bot: '#001489', tri: '#000000', yColor: '#007749', yBorder: '#FFFFFF', triBorder: '#FFB81C' }
  },
  {
    code: 'vu', name: 'Vanuatu', family: 'triangles-chevrons', day: 2,
    cue: 'South Africa’s Pacific cousin! Red over Green split by a gold-inside-black "Y" + boar tusk in the black triangle!',
    shapes: ['black & gold Y', 'red & green'],
    twins: ['za', 'jm', 'mz', 'gy'],
    svg: { type: 'custom', name: 'vanuatu' }
  },
  {
    code: 'cu', name: 'Cuba', family: 'triangles-chevrons', day: 2,
    cue: '5 blue-and-white stripes with a RED triangle + single white star on the left.',
    shapes: ['red triangle', 'white star', '5 stripes'],
    twins: ['pr', 'cl', 'ph', 'cz'],
    svg: { type: 'hoist-tri', tri: '#CF142B', stripes: ['#002A8F','#FFFFFF','#002A8F','#FFFFFF','#002A8F'], star: { color: '#FFFFFF', points: 5 } }
  },
  {
    code: 'pr', name: 'Puerto Rico', family: 'triangles-chevrons', day: 2, territory: true,
    cue: 'Cuba’s exact color-swap! 5 RED-and-white stripes with a BLUE triangle + white star!',
    shapes: ['blue triangle', 'white star', '5 stripes'],
    twins: ['cu', 'cl', 'us', 'ph'],
    svg: { type: 'hoist-tri', tri: '#0050F0', stripes: ['#ED0000','#FFFFFF','#ED0000','#FFFFFF','#ED0000'], star: { color: '#FFFFFF', points: 5 } }
  },
  {
    code: 'bs', name: 'Bahamas', family: 'triangles-chevrons', day: 2,
    cue: 'Turquoise ocean, golden sand, turquoise ocean — with a sleek BLACK triangle on the left!',
    shapes: ['black triangle', 'turquoise & yellow'],
    twins: ['bb', 'jm', 'dj', 'lc'],
    svg: { type: 'hoist-tri', tri: '#000000', stripes: ['#00778B', '#FFC72C', '#00778B'] }
  },
  {
    code: 'dj', name: 'Djibouti', family: 'triangles-chevrons', day: 2,
    cue: 'Sky blue over grass green, with a white triangle + single RED star on the left.',
    shapes: ['white triangle', 'red star', 'blue & green'],
    twins: ['ph', 'cz', 'sd', 'gq'],
    svg: { type: 'hoist-tri', tri: '#FFFFFF', stripes: ['#6AB2E7', '#12AD2B'], star: { color: '#D7141A', points: 5 } }
  },
  {
    code: 'gq', name: 'Equatorial Guinea', family: 'triangles-chevrons', day: 2,
    cue: 'Green-White-Red stripes + a SKY BLUE triangle on the left + a silk-cotton tree emblem in the white center.',
    shapes: ['blue triangle', '3 horizontal stripes'],
    twins: ['dj', 'cz', 'sd', 'km'],
    complex: true,
    svg: { type: 'hoist-tri', tri: '#0073CE', stripes: ['#3E9A00', '#FFFFFF', '#E32118'], centerTree: true }
  },
  {
    code: 'er', name: 'Eritrea', family: 'triangles-chevrons', day: 2,
    cue: 'A giant RED wedge stretching all the way to the right tip (holding a golden olive wreath!), Green top, Blue bottom!',
    shapes: ['full-width red triangle', 'gold wreath'],
    twins: ['gy', 'tl', 'sd', 'ss'],
    svg: { type: 'custom', name: 'eritrea' }
  },
  {
    code: 'gy', name: 'Guyana', family: 'triangles-chevrons', day: 2,
    cue: 'The "Golden Arrowhead": a giant yellow arrow pointing all the way across green, with a red triangle inside!',
    shapes: ['nested triangles', 'arrow'],
    twins: ['er', 'za', 'tl', 'st'],
    svg: { type: 'custom', name: 'guyana' }
  },
  {
    code: 'tl', name: 'Timor-Leste', family: 'triangles-chevrons', day: 2,
    cue: 'Solid red flag with a black triangle (white star inside) layered on top of a yellow triangle.',
    shapes: ['double triangle', 'white star'],
    twins: ['gy', 'st', 'ps', 'cu'],
    svg: { type: 'custom', name: 'timor-leste' }
  },
  {
    code: 'ag', name: 'Antigua & Barbuda', family: 'triangles-chevrons', day: 2,
    cue: 'Two bold red curtains opening on a giant "V" of Black night, a rising golden SUN, Blue sea & White sand!',
    shapes: ['red side triangles', 'V sunset'],
    twins: ['lc', 'ki', 'gy', 'bs'],
    svg: { type: 'custom', name: 'antigua' }
  },
  {
    code: 'lc', name: 'St. Lucia', family: 'triangles-chevrons', day: 2,
    cue: 'Calm sky-blue ocean framing a sleek black-and-white volcano peak with a golden triangle in front (the Pitons!).',
    shapes: ['center mountain triangle', 'sky blue'],
    twins: ['ag', 'bs', 'bb', 'pw'],
    svg: { type: 'custom', name: 'st-lucia' }
  },
  {
    code: 'st', name: 'São Tomé & Príncipe', family: 'triangles-chevrons', day: 2,
    cue: 'Red triangle on the left + Green-Yellow-Green stripes with TWO black stars in the yellow band.',
    shapes: ['red triangle', '2 black stars'],
    twins: ['gh', 'ps', 'bs', 'sd'],
    svg: { type: 'hoist-tri', tri: '#D21034', stripes: ['#12AD2B', '#FFCE00', '#12AD2B'], midStars: { count: 2, color: '#000000' } }
  },
  {
    code: 'mz', name: 'Mozambique', family: 'triangles-chevrons', day: 2,
    cue: 'Green-Black-Yellow horizontal stripes with a red triangle holding a yellow star & open book.',
    shapes: ['red triangle', 'yellow star'],
    twins: ['zw', 'za', 'ss', 'ke'],
    complex: true,
    svg: { type: 'hoist-tri', tri: '#D21034', stripes: ['#007168', '#000000', '#FCE100'], star: { color: '#FCE100', points: 5 } }
  },
  {
    code: 'zw', name: 'Zimbabwe', family: 'triangles-chevrons', day: 2,
    cue: '7 colorful stripes (Green-Yellow-Red-Black-Red-Yellow-Green) + white triangle with a red star & bird.',
    shapes: ['white triangle', '7 stripes'],
    twins: ['mz', 'za', 'ss', 'ke'],
    complex: true,
    svg: { type: 'hoist-tri', tri: '#FFFFFF', stripes: ['#319208','#FFD200','#DE2010','#000000','#DE2010','#FFD200','#319208'], star: { color: '#DE2010', points: 5 } }
  },
  {
    code: 'ss', name: 'South Sudan', family: 'triangles-chevrons', day: 2,
    cue: 'Kenya’s Black-Red-Green stripes + a BLUE triangle on the left with a golden star!',
    shapes: ['blue triangle', 'gold star'],
    twins: ['sd', 'ke', 'mz', 'zw'],
    svg: { type: 'hoist-tri', tri: '#0F47AF', stripes: ['#000000', '#DA121A', '#078930'], fimbriate: '#FFFFFF', star: { color: '#FCDD09', points: 5 } }
  },

  // ===================== 10. AMERICAS & CARIBBEAN (Day 2 — 16 flags) =====================
  {
    code: 'br', name: 'Brazil', family: 'latin-carib', day: 2,
    cue: 'Lush green rainforest, giant golden diamond, and a starry blue globe with a white banner!',
    shapes: ['yellow diamond', 'blue globe'],
    twins: ['ar', 'co', 'jm', 'gy'],
    svg: { type: 'custom', name: 'brazil' }
  },
  {
    code: 'ar', name: 'Argentina', family: 'latin-carib', day: 2,
    cue: 'Sky-Blue, White, Sky-Blue with a friendly golden smiling Sun of May in the center.',
    shapes: ['3 horizontal stripes', 'smiling sun'],
    twins: ['uy', 'hn', 'ni', 'sv'],
    svg: { type: 'h3', colors: ['#74ACDF', '#FFFFFF', '#74ACDF'], emblem: 'sun-of-may' }
  },
  {
    code: 'uy', name: 'Uruguay', family: 'latin-carib', day: 2,
    cue: '9 white-and-blue stripes with Argentina’s golden Sun of May tucked into the top-left white box!',
    shapes: ['sun canton', '9 stripes'],
    twins: ['ar', 'gr', 'us', 'hn'],
    svg: { type: 'custom', name: 'uruguay' }
  },
  {
    code: 'co', name: 'Colombia', family: 'latin-carib', day: 2,
    cue: 'Gran Colombia #1: DOUBLE-TALL Yellow top (50%), then thin Blue (25%) and Red (25%) — NO emblem!',
    shapes: ['double yellow top', '3 horizontal stripes'],
    twins: ['ec', 've', 'ro', 'am'],
    svg: { type: 'h3', colors: ['#FCD116', '#003893', '#CE1126'], weights: [2, 1, 1] }
  },
  {
    code: 'ec', name: 'Ecuador', family: 'latin-carib', day: 2,
    cue: 'Gran Colombia #2: Colombia’s double-tall Yellow-Blue-Red PLUS a detailed Andean condor crest!',
    shapes: ['double yellow top', 'coat of arms'],
    twins: ['co', 've', 'bo', 'pe'],
    complex: true,
    svg: { type: 'h3', colors: ['#FFD100', '#0072CE', '#EF3340'], weights: [2, 1, 1], emblem: 'shield' }
  },
  {
    code: 've', name: 'Venezuela', family: 'latin-carib', day: 2,
    cue: 'Gran Colombia #3: 3 EQUAL Yellow-Blue-Red stripes + a smiling rainbow arc of 8 white stars!',
    shapes: ['3 equal stripes', 'arc of 8 stars'],
    twins: ['co', 'ec', 'ro', 'bo'],
    svg: { type: 'h3', colors: ['#FCE300', '#0033A0', '#EF3340'], emblem: 'star-arc' }
  },
  {
    code: 'pe', name: 'Peru', family: 'latin-carib', day: 2,
    cue: 'Vertical Red-White-Red (Canada without the maple leaf!).',
    shapes: ['3 vertical stripes', 'red & white'],
    twins: ['ca', 'at', 'lv', 'gt'],
    svg: { type: 'v3', colors: ['#D91023', '#FFFFFF', '#D91023'] }
  },
  {
    code: 'mx', name: 'Mexico', family: 'latin-carib', day: 2,
    cue: 'Italy’s vertical Green-White-Red PLUS an eagle holding a snake on a cactus in the center!',
    shapes: ['3 vertical stripes', 'eagle emblem'],
    twins: ['it', 'ie', 'hu', 'gt'],
    complex: true,
    svg: { type: 'v3', colors: ['#006847', '#FFFFFF', '#CE1126'], emblem: 'mexico-eagle' }
  },
  {
    code: 'gt', name: 'Guatemala', family: 'latin-carib', day: 2,
    cue: 'The ONLY Central American flag with VERTICAL Sky-Blue, White, Sky-Blue stripes (+ quetzal emblem).',
    shapes: ['3 vertical stripes', 'sky blue'],
    twins: ['hn', 'ni', 'sv', 'ar'],
    complex: true,
    svg: { type: 'v3', colors: ['#4997D0', '#FFFFFF', '#4997D0'], emblem: 'shield' }
  },
  {
    code: 'bz', name: 'Belize', family: 'latin-carib', day: 2,
    cue: 'Royal blue flag with red top/bottom ribbons and a big white center seal (the ONLY national flag showing humans!).',
    shapes: ['blue field', 'red borders', 'white seal'],
    twins: ['sv', 'ni', 'gt', 'la'],
    complex: true,
    svg: { type: 'custom', name: 'belize' }
  },
  {
    code: 'hn', name: 'Honduras', family: 'latin-carib', day: 2,
    cue: 'Turquoise-White-Turquoise with 5 little stars arranged in an "H" / X shape!',
    shapes: ['3 horizontal stripes', '5 stars'],
    twins: ['ni', 'sv', 'ar', 'gt'],
    svg: { type: 'h3', colors: ['#00BCE4', '#FFFFFF', '#00BCE4'], emblem: 'honduras-stars' }
  },
  {
    code: 'ni', name: 'Nicaragua', family: 'latin-carib', day: 2,
    cue: 'Blue-White-Blue with a tiny TRIANGLE volcano emblem in the white middle.',
    shapes: ['3 horizontal stripes', 'triangle crest'],
    twins: ['sv', 'hn', 'ar', 'gt'],
    complex: true,
    svg: { type: 'h3', colors: ['#0067C6', '#FFFFFF', '#0067C6'], emblem: 'triangle-crest' }
  },
  {
    code: 'sv', name: 'El Salvador', family: 'latin-carib', day: 2,
    cue: 'Deep cobalt Blue-White-Blue with a round golden-wreath coat of arms in the center.',
    shapes: ['3 horizontal stripes', 'round crest'],
    twins: ['ni', 'hn', 'ar', 'bz'],
    complex: true,
    svg: { type: 'h3', colors: ['#0F47AF', '#FFFFFF', '#0F47AF'], emblem: 'shield' }
  },
  {
    code: 'bb', name: 'Barbados', family: 'latin-carib', day: 2,
    cue: 'Vertical Ocean-Blue, Golden-Sand, Ocean-Blue with Poseidon’s black TRIDENT in the center!',
    shapes: ['3 vertical stripes', 'black trident'],
    twins: ['vc', 'bs', 'gt', 'ua'],
    svg: { type: 'v3', colors: ['#00267F', '#FFC726', '#00267F'], emblem: 'trident' }
  },
  {
    code: 'vc', name: 'St. Vincent & the Grenadines', family: 'latin-carib', day: 2,
    cue: 'Vertical Blue, WIDE Yellow, Green with 3 green diamonds forming a "V" ("V" for Vincent!).',
    shapes: ['3 vertical stripes', '3 green diamonds'],
    twins: ['bb', 'bs', 'lc', 'gd'],
    svg: { type: 'custom', name: 'st-vincent' }
  },
  {
    code: 'sr', name: 'Suriname', family: 'latin-carib', day: 2,
    cue: 'Green-White-Wide Red-White-Green with one giant golden star right in the middle.',
    shapes: ['5 horizontal stripes', 'gold star'],
    twins: ['cr', 'th', 'gh', 'vn'],
    svg: { type: 'h5', colors: ['#377E3F', '#FFFFFF', '#B40A2D', '#FFFFFF', '#377E3F'], weights: [2, 1, 4, 1, 2], star: '#ECC81D' }
  },

  // ===================== 11. DIAGONAL SLASHES & RAYS (Day 2 — 15 flags) =====================
  {
    code: 'jm', name: 'Jamaica', family: 'diagonals', day: 2,
    cue: 'The ONLY national flag with NO red, white, or blue! A bold golden X between green & black triangles.',
    shapes: ['golden X saltire', 'no R/W/B'],
    twins: ['za', 'tz', 'bs', 'gy'],
    svg: { type: 'saltire', topBot: '#009B3A', leftRight: '#000000', cross: '#FED100' }
  },
  {
    code: 'tt', name: 'Trinidad & Tobago', family: 'diagonals', day: 2,
    cue: 'Bright red flag slashed TOP-LEFT to BOTTOM-RIGHT by a white-bordered black seatbelt!',
    shapes: ['diagonal slash', 'red & black'],
    twins: ['tz', 'cd', 'na', 'bn'],
    svg: { type: 'diag', bg: '#DA1A35', band: '#000000', border: '#FFFFFF', dir: 'tl-br' }
  },
  {
    code: 'tz', name: 'Tanzania', family: 'diagonals', day: 2,
    cue: 'Green (top-left) and Sky-Blue (bottom-right) split by a gold-bordered BLACK diagonal slash UP-right!',
    shapes: ['diagonal slash', 'green & blue'],
    twins: ['cd', 'kn', 'sb', 'cg'],
    svg: { type: 'diag', topLeft: '#1EB53A', botRight: '#00A3DD', band: '#000000', border: '#FCD116', dir: 'bl-tr' }
  },
  {
    code: 'kn', name: 'St. Kitts & Nevis', family: 'diagonals', day: 2,
    cue: 'Tanzania’s Caribbean twin! Green & Red split by a gold-edged BLACK diagonal carrying 2 WHITE STARS!',
    shapes: ['diagonal slash', '2 white stars'],
    twins: ['tz', 'cd', 'cg', 'sb'],
    svg: { type: 'custom', name: 'st-kitts' }
  },
  {
    code: 'sb', name: 'Solomon Islands', family: 'diagonals', day: 2,
    cue: 'Blue (top-left with 5 white stars!) and Green (bottom-right) split by a clean YELLOW diagonal slash!',
    shapes: ['diagonal slash', '5 white stars'],
    twins: ['tz', 'kn', 'cd', 'mh'],
    svg: { type: 'custom', name: 'solomon' }
  },
  {
    code: 'mh', name: 'Marshall Islands', family: 'diagonals', day: 2,
    cue: 'Deep blue ocean with a growing orange-and-white diagonal ray shooting up-right + 24-point white star!',
    shapes: ['diagonal ray', '24-point star'],
    twins: ['sb', 'sc', 'nr', 'fm'],
    svg: { type: 'custom', name: 'marshall' }
  },
  {
    code: 'cd', name: 'DR Congo', family: 'diagonals', day: 2,
    cue: 'Sky-blue flag with a gold-edged RED diagonal slash going up-right + a big yellow star top-left!',
    shapes: ['diagonal slash', 'yellow star'],
    twins: ['tz', 'na', 'cg', 'kn'],
    svg: { type: 'diag', bg: '#007FFF', band: '#CE1021', border: '#F7D618', dir: 'bl-tr', tlStar: '#F7D618' }
  },
  {
    code: 'cg', name: 'Republic of the Congo', family: 'diagonals', day: 2,
    cue: 'Clean diagonal Pan-African flag: Green (top-left), bold Yellow slash, Red (bottom-right)!',
    shapes: ['diagonal stripe', 'pan-african'],
    twins: ['tz', 'cd', 'kn', 'ml'],
    svg: { type: 'diag', topLeft: '#009543', botRight: '#DC241F', band: '#FBDE4A', dir: 'bl-tr' }
  },
  {
    code: 'na', name: 'Namibia', family: 'diagonals', day: 2,
    cue: 'Blue (top-left with golden sun!) and Green (bottom-right), split by a white-edged RED diagonal!',
    shapes: ['diagonal slash', 'golden sun'],
    twins: ['tz', 'cd', 'tt', 'sc'],
    svg: { type: 'diag', topLeft: '#003580', botRight: '#009543', band: '#D21034', border: '#FFFFFF', dir: 'bl-tr', tlSun: '#FFCE00' }
  },
  {
    code: 'ba', name: 'Bosnia & Herzegovina', family: 'diagonals', day: 2,
    cue: 'Royal blue European flag with a bold right-angled YELLOW triangle + a diagonal staircase of white stars!',
    shapes: ['yellow triangle', 'diagonal stars'],
    twins: ['xk', 'mh', 'sb', 'sc'],
    svg: { type: 'custom', name: 'bosnia' }
  },
  {
    code: 'sc', name: 'Seychelles', family: 'diagonals', day: 2,
    cue: '5 colorful rainbow rays fanning out from the bottom-left corner: Blue, Yellow, Red, White, Green!',
    shapes: ['5 fan rays', 'rainbow'],
    twins: ['za', 'na', 'tz', 'mh'],
    svg: { type: 'custom', name: 'seychelles' }
  },
  {
    code: 'bn', name: 'Brunei', family: 'diagonals', day: 2,
    cue: 'Bright yellow flag with twin white-and-black diagonal stripes + a red royal emblem in the center.',
    shapes: ['diagonal slash', 'yellow field'],
    twins: ['tt', 'bt', 'pg', 'na'],
    complex: true,
    svg: { type: 'custom', name: 'brunei' }
  },
  {
    code: 'bt', name: 'Bhutan', family: 'diagonals', day: 2,
    cue: 'Split diagonally Yellow & Orange with a legendary white Thunder Dragon right across the middle!',
    shapes: ['diagonal split', 'white dragon'],
    twins: ['pg', 'lk', 'bn', 'np'],
    complex: true,
    svg: { type: 'diag', topLeft: '#FFD520', botRight: '#FF4E12', dir: 'bl-tr', emblem: 'dragon' }
  },
  {
    code: 'pg', name: 'Papua New Guinea', family: 'diagonals', day: 2,
    cue: 'Diagonal split: Red top-right (golden Bird of Paradise) & Black bottom-left (white Southern Cross).',
    shapes: ['diagonal split', 'bird & stars'],
    twins: ['bt', 'au', 'nz', 'ao'],
    complex: true,
    svg: { type: 'custom', name: 'papua-new-guinea' }
  },
  {
    code: 'bi', name: 'Burundi', family: 'diagonals', day: 2,
    cue: 'White X cross separating red & green triangles, with a white circle holding 3 red stars in the center!',
    shapes: ['white X', 'center circle', '3 stars'],
    twins: ['jm', 'gd', 'tz', 'cd'],
    svg: { type: 'custom', name: 'burundi' }
  },

  // ===================== 12. PACIFIC & ISLAND STARS (Day 2 — 6 flags) =====================
  {
    code: 'fm', name: 'Micronesia', family: 'island-stars', day: 2,
    cue: 'Peaceful sky-blue Pacific ocean with 4 white stars arranged like a tiny compass diamond!',
    shapes: ['4 white stars', 'sky blue'],
    twins: ['so', 'nr', 'pw', 'hn'],
    svg: { type: 'custom', name: 'micronesia' }
  },
  {
    code: 'nr', name: 'Nauru', family: 'island-stars', day: 2,
    cue: 'Navy blue ocean cut by a thin YELLOW equator line, with a 12-point white star sitting just south of it!',
    shapes: ['yellow equator line', '12-point star'],
    twins: ['fm', 'cv', 'mh', 'so'],
    svg: { type: 'custom', name: 'nauru' }
  },
  {
    code: 'cv', name: 'Cabo Verde', family: 'island-stars', day: 2,
    cue: 'Deep blue ocean with a low white-red-white stripe + a golden RING of 10 stars circling the left side!',
    shapes: ['ring of 10 stars', 'low red stripe'],
    twins: ['nr', 'ba', 'mh', 'xk'],
    svg: { type: 'custom', name: 'cabo-verde' }
  },
  {
    code: 'gd', name: 'Grenada', family: 'island-stars', day: 2,
    cue: 'Red frame with 6 yellow stars, 4 green & gold triangles inside, plus a little NUTMEG spice on the left!',
    shapes: ['red star border', '4 triangles', 'nutmeg'],
    twins: ['bi', 'jm', 'vc', 'dm'],
    svg: { type: 'custom', name: 'grenada' }
  },
  {
    code: 'so', name: 'Somalia', family: 'island-stars', day: 2,
    cue: 'Peaceful sky-blue flag with ONE crisp white star right in the center (Vietnam in blue & white!).',
    shapes: ['1 white star', 'sky blue'],
    twins: ['fm', 'vn', 'pw', 'nr'],
    svg: { type: 'solid', bg: '#4189DD', star: { color: '#FFFFFF', big: true } }
  },
  {
    code: 'xk', name: 'Kosovo', family: 'island-stars', day: 2, territory: true,
    cue: 'Royal blue field with a golden MAP of Kosovo crowned by a tidy arc of 6 white stars!',
    shapes: ['gold map', '6 white stars'],
    twins: ['cy', 'ba', 'cv', 'fm'],
    svg: { type: 'custom', name: 'kosovo' }
  },

  // ===================== 13. CRESTS, SHIELDS & EAGLES (Day 2 — 13 flags) =====================
  {
    code: 'sk', name: 'Slovakia', family: 'slavic-crests', day: 2,
    cue: 'Russia’s White-Blue-Red PLUS a large red shield with a white double-cross slightly left of center.',
    shapes: ['3 horizontal stripes', 'double-cross shield'],
    twins: ['si', 'ru', 'rs', 'hr'],
    complex: true,
    svg: { type: 'h3', colors: ['#FFFFFF', '#0B4EA2', '#EE1C25'], emblem: 'left-shield-red' }
  },
  {
    code: 'si', name: 'Slovenia', family: 'slavic-crests', day: 2,
    cue: 'Russia’s White-Blue-Red PLUS a SMALL blue shield (3 snowy peaks + 3 stars) tucked in the TOP-LEFT!',
    shapes: ['3 horizontal stripes', 'top-left mountain shield'],
    twins: ['sk', 'ru', 'rs', 'hr'],
    complex: true,
    svg: { type: 'h3', colors: ['#FFFFFF', '#005DA4', '#ED1C24'], emblem: 'top-left-shield' }
  },
  {
    code: 'rs', name: 'Serbia', family: 'slavic-crests', day: 2,
    cue: 'Russia UPSIDE-DOWN (Red-Blue-White) + crowned double-headed white eagle slightly left of center!',
    shapes: ['3 horizontal stripes', 'crowned eagle'],
    twins: ['sk', 'si', 'hr', 'me'],
    complex: true,
    svg: { type: 'h3', colors: ['#C6363C', '#0C4076', '#FFFFFF'], emblem: 'left-shield-gold' }
  },
  {
    code: 'me', name: 'Montenegro', family: 'slavic-crests', day: 2,
    cue: 'Regal red flag wrapped in a shiny GOLDEN picture frame, with a golden double-headed eagle inside!',
    shapes: ['gold border', 'gold double eagle'],
    twins: ['al', 'rs', 'mv', 'lk'],
    complex: true,
    svg: { type: 'custom', name: 'montenegro' }
  },
  {
    code: 'hr', name: 'Croatia', family: 'slavic-crests', day: 2,
    cue: 'Netherlands’ Red-White-Blue PLUS the iconic red-and-white CHECKERBOARD shield right in the center!',
    shapes: ['3 horizontal stripes', 'checkerboard shield'],
    twins: ['nl', 'py', 'rs', 'sk'],
    complex: true,
    svg: { type: 'h3', colors: ['#FF0000', '#FFFFFF', '#171796'], emblem: 'checker-shield' }
  },
  {
    code: 'py', name: 'Paraguay', family: 'slavic-crests', day: 2,
    cue: 'Netherlands’ Red-White-Blue PLUS a small round golden emblem in the middle (unique: different on the back!).',
    shapes: ['3 horizontal stripes', 'round seal'],
    twins: ['nl', 'hr', 'lu', 'ar'],
    complex: true,
    svg: { type: 'h3', colors: ['#D52B1E', '#FFFFFF', '#0038A8'], emblem: 'round-seal' }
  },
  {
    code: 'es', name: 'Spain', family: 'slavic-crests', day: 2,
    cue: 'Red, DOUBLE-TALL sunny Yellow, Red — with the royal Spanish coat of arms slightly to the left.',
    shapes: ['wide yellow center', 'coat of arms'],
    twins: ['pt', 'ad', 'md', 'co'],
    complex: true,
    svg: { type: 'h3', colors: ['#AA151B', '#F1BF00', '#AA151B'], weights: [1, 2, 1], emblem: 'left-shield-gold' }
  },
  {
    code: 'pt', name: 'Portugal', family: 'slavic-crests', day: 2,
    cue: 'Vertical Green (narrow left) & Red (wide right) with a golden sphere & shield right on the seam!',
    shapes: ['2 vertical stripes', 'golden sphere'],
    twins: ['es', 'by', 'mg', 'dz'],
    complex: true,
    svg: { type: 'v2', colors: ['#006600', '#FF0000'], weights: [2, 3], emblem: 'portugal-sphere' }
  },
  {
    code: 'md', name: 'Moldova', family: 'slavic-crests', day: 2,
    cue: 'Romania’s vertical Blue-Yellow-Red PLUS a brown eagle shield right in the yellow center.',
    shapes: ['3 vertical stripes', 'eagle shield'],
    twins: ['ro', 'td', 'ad', 'mx'],
    complex: true,
    svg: { type: 'v3', colors: ['#0046AE', '#FFD200', '#CC092F'], emblem: 'shield' }
  },
  {
    code: 'ad', name: 'Andorra', family: 'slavic-crests', day: 2,
    cue: 'Romania’s Blue-Yellow-Red PLUS a quartered golden crest in the middle (Moldova has an eagle, Andorra has a shield!).',
    shapes: ['3 vertical stripes', 'quartered shield'],
    twins: ['md', 'ro', 'td', 'es'],
    complex: true,
    svg: { type: 'v3', colors: ['#10069F', '#FEDD00', '#D50032'], emblem: 'shield' }
  },
  {
    code: 'af', name: 'Afghanistan', family: 'slavic-crests', day: 2,
    cue: 'Vertical Black-Red-Green tricolor crowned by a detailed white mosque & wheat-wreath emblem in the center.',
    shapes: ['3 vertical stripes', 'white emblem'],
    twins: ['mw', 'ke', 'ir', 'tj'],
    complex: true,
    svg: { type: 'v3', colors: ['#000000', '#BF0000', '#009900'], emblem: 'white-mosque' }
  },
  {
    code: 'ir', name: 'Iran', family: 'slavic-crests', day: 2,
    cue: 'Green-White-Red horizontal stripes (like Hungary upside-down!) with a red tulip-shaped emblem in the center.',
    shapes: ['3 horizontal stripes', 'red emblem'],
    twins: ['hu', 'tj', 'in', 'af'],
    complex: true,
    svg: { type: 'h3', colors: ['#239F40', '#FFFFFF', '#DA0000'], emblem: 'iran-tulip' }
  },
  {
    code: 'tj', name: 'Tajikistan', family: 'slavic-crests', day: 2,
    cue: 'Red-WIDE WHITE-Green horizontal stripes with a golden crown topped by an arc of 7 little stars!',
    shapes: ['3 horizontal stripes', 'gold crown'],
    twins: ['ir', 'hu', 'uz', 'bg'],
    complex: true,
    svg: { type: 'h3', colors: ['#CC0000', '#FFFFFF', '#006600'], weights: [2, 3, 2], emblem: 'gold-crown' }
  },

  // ===================== 14. UNMISTAKABLE ICONS (Day 2 — 24 flags) =====================
  {
    code: 'ca', name: 'Canada', family: 'unique-icons', day: 2,
    cue: 'Red-White-Red vertical bars with one giant, unmistakable red MAPLE LEAF right in the center!',
    shapes: ['red maple leaf', '3 vertical stripes'],
    twins: ['pe', 'lb', 'at', 'ch'],
    svg: { type: 'custom', name: 'canada' }
  },
  {
    code: 'lb', name: 'Lebanon', family: 'unique-icons', day: 2,
    cue: 'Red-WIDE WHITE-Red horizontal stripes with a lush green CEDAR TREE standing in the middle!',
    shapes: ['green cedar tree', '3 horizontal stripes'],
    twins: ['at', 'ca', 'pe', 'lv'],
    svg: { type: 'custom', name: 'lebanon' }
  },
  {
    code: 'cn', name: 'China', family: 'unique-icons', day: 2,
    cue: 'Bright red flag with 1 big yellow star + 4 tiny yellow stars curving beside it in the top-left.',
    shapes: ['5 yellow stars', 'red field'],
    twins: ['vn', 'tr', 'ma', 'kg'],
    svg: { type: 'custom', name: 'china' }
  },
  {
    code: 'vn', name: 'Vietnam', family: 'unique-icons', day: 2,
    cue: 'Bright red flag with ONE giant golden 5-pointed star right in the dead center!',
    shapes: ['1 big yellow star', 'red field'],
    twins: ['cn', 'ma', 'so', 'tr'],
    svg: { type: 'solid', bg: '#DA251D', star: { color: '#FFFF00', big: true } }
  },
  {
    code: 'ma', name: 'Morocco', family: 'unique-icons', day: 2,
    cue: 'Deep red flag with a thin, woven GREEN 5-pointed star outline right in the center.',
    shapes: ['green star outline', 'red field'],
    twins: ['vn', 'cn', 'tr', 'al'],
    svg: { type: 'custom', name: 'morocco' }
  },
  {
    code: 'il', name: 'Israel', family: 'unique-icons', day: 2,
    cue: 'White flag with two horizontal blue stripes and a blue 6-pointed Star of David in the center.',
    shapes: ['star of david', 'blue & white'],
    twins: ['gr', 'fi', 'hn', 'ar'],
    svg: { type: 'custom', name: 'israel' }
  },
  {
    code: 'np', name: 'Nepal', family: 'unique-icons', day: 2,
    cue: 'The ONLY non-rectangular national flag on Earth! Two stacked crimson triangles with moon & sun.',
    shapes: ['double triangle', 'moon & sun'],
    twins: ['bt', 'lk', 'in', 'ch'],
    svg: { type: 'custom', name: 'nepal' }
  },
  {
    code: 'dm', name: 'Dominica', family: 'unique-icons', day: 2,
    cue: 'Green flag with a Yellow-Black-White cross & a red circle holding a PURPLE PARROT (one of only 2 flags with purple!).',
    shapes: ['purple parrot', '3-color cross'],
    twins: ['gd', 'jm', 'zm', 'ug'],
    complex: true,
    svg: { type: 'custom', name: 'dominica' }
  },
  {
    code: 'ls', name: 'Lesotho', family: 'unique-icons', day: 2,
    cue: 'Blue-White-Green horizontal stripes with a cute black traditional Basotho STRAW HAT right in the middle!',
    shapes: ['black straw hat', '3 horizontal stripes'],
    twins: ['sl', 'uz', 'bw', 'sz'],
    svg: { type: 'custom', name: 'lesotho' }
  },
  {
    code: 'sz', name: 'Eswatini', family: 'unique-icons', day: 2,
    cue: 'Blue-Gold-Wide Crimson-Gold-Blue stripes crowned by a bold black-and-white Nguni shield & feathered spears!',
    shapes: ['black & white shield', '5 stripes'],
    twins: ['ke', 'ls', 'ug', 'bw'],
    complex: true,
    svg: { type: 'custom', name: 'eswatini' }
  },
  {
    code: 'zm', name: 'Zambia', family: 'unique-icons', day: 2,
    cue: 'Solid bright GREEN flag with a tiny vertical Red-Black-Orange stripe block & soaring eagle in the bottom-right corner!',
    shapes: ['green field', 'bottom-right corner block'],
    twins: ['dm', 'ng', 'sa', 'ug'],
    svg: { type: 'custom', name: 'zambia' }
  },
  {
    code: 'mn', name: 'Mongolia', family: 'unique-icons', day: 2,
    cue: 'Vertical Red-Blue-Red with the tall golden Soyombo tower (fire, sun & moon!) on the left red bar.',
    shapes: ['3 vertical stripes', 'gold soyombo'],
    twins: ['pe', 'kh', 'la', 'kp'],
    svg: { type: 'custom', name: 'mongolia' }
  },
  {
    code: 'sa', name: 'Saudi Arabia', family: 'unique-icons', day: 2,
    cue: 'Rich emerald green with crisp white Arabic script floating above a sleek horizontal white sword.',
    shapes: ['white sword & script', 'solid green'],
    twins: ['pk', 'ng', 'bd', 'zm'],
    complex: true,
    svg: { type: 'custom', name: 'saudi' }
  },
  {
    code: 'ke', name: 'Kenya', family: 'unique-icons', day: 2,
    cue: 'Black-Red-Green stripes (with thin white outlines) crowned by a traditional Maasai shield & spears!',
    shapes: ['maasai shield', '3 stripes'],
    twins: ['sz', 'ss', 'ug', 'mw'],
    complex: true,
    svg: { type: 'custom', name: 'kenya' }
  },
  {
    code: 'ug', name: 'Uganda', family: 'unique-icons', day: 2,
    cue: '6 stripes of Black-Yellow-Red repeated twice, with a cute Grey Crowned Crane in a white circle!',
    shapes: ['6 stripes', 'crane in circle'],
    twins: ['de', 'ke', 'zw', 'sz'],
    complex: true,
    svg: { type: 'custom', name: 'uganda' }
  },
  {
    code: 'lk', name: 'Sri Lanka', family: 'unique-icons', day: 2,
    cue: 'Golden-bordered maroon box holding a sword-wielding golden lion, beside green & orange stripes.',
    shapes: ['golden lion', 'gold frame'],
    twins: ['bt', 'me', 'mv', 'np'],
    complex: true,
    svg: { type: 'custom', name: 'sri-lanka' }
  },
  {
    code: 'al', name: 'Albania', family: 'unique-icons', day: 2,
    cue: 'Bold red flag with a striking jet-black double-headed eagle spread wide in the center!',
    shapes: ['black double eagle', 'red field'],
    twins: ['me', 'vn', 'ma', 'tr'],
    complex: true,
    svg: { type: 'custom', name: 'albania' }
  },
  {
    code: 'cy', name: 'Cyprus', family: 'unique-icons', day: 2,
    cue: 'Pure white flag showing a copper-orange MAP of the island itself above two green olive branches!',
    shapes: ['island map', 'olive branches'],
    twins: ['xk', 'jp', 'kr', 'gr'],
    complex: true,
    svg: { type: 'custom', name: 'cyprus' }
  },
  {
    code: 'kh', name: 'Cambodia', family: 'unique-icons', day: 2,
    cue: 'Blue-WIDE RED-Blue horizontal stripes with the white silhouette of Angkor Wat temple in the middle.',
    shapes: ['temple silhouette', 'blue & red'],
    twins: ['la', 'th', 'cr', 'mn'],
    complex: true,
    svg: { type: 'custom', name: 'cambodia' }
  },
  {
    code: 'ng', name: 'Nigeria', family: 'unique-icons', day: 2,
    cue: 'Clean, calm vertical Green-White-Green sandwich (so simple and soothing!).',
    shapes: ['3 vertical stripes', 'green & white'],
    twins: ['pk', 'ie', 'pe', 'zm'],
    svg: { type: 'v3', colors: ['#008751', '#FFFFFF', '#008751'] }
  },
  {
    code: 'bw', name: 'Botswana', family: 'unique-icons', day: 2,
    cue: 'Calm sky-blue flag with a sleek white-outlined BLACK horizontal stripe right across the middle!',
    shapes: ['sky blue', 'black center band'],
    twins: ['ee', 'gm', 'tz', 'ls'],
    svg: { type: 'h5', colors: ['#75AADB', '#FFFFFF', '#000000', '#FFFFFF', '#75AADB'], weights: [9, 1, 4, 1, 9] }
  },
  {
    code: 'mg', name: 'Madagascar', family: 'unique-icons', day: 2,
    cue: 'White vertical bar on the left; Red over Green on the right (Benin’s cool island twin!).',
    shapes: ['white left bar', 'red & green'],
    twins: ['bj', 'gw', 'by', 'om'],
    svg: { type: 'hoist-bar', bar: '#FFFFFF', barWidth: 100, stripes: ['#FC3D32', '#007E3A'] }
  },
  {
    code: 'rw', name: 'Rwanda', family: 'unique-icons', day: 2,
    cue: 'Tall sky-blue top (with a cheerful golden sun in the top-RIGHT!), then thin yellow and green.',
    shapes: ['top-right sun', '3 horizontal stripes'],
    twins: ['kz', 'ua', 'co', 'pw'],
    svg: { type: 'custom', name: 'rwanda' }
  }
];

// Build quick lookup maps
window.FlagCraft.FLAG_MAP = {};
window.FlagCraft.FLAGS.forEach(f => { window.FlagCraft.FLAG_MAP[f.code] = f; });

window.FlagCraft.FAMILY_MAP = {};
window.FlagCraft.FAMILIES.forEach(fam => {
  fam.flags = window.FlagCraft.FLAGS.filter(f => f.family === fam.id);
  window.FlagCraft.FAMILY_MAP[fam.id] = fam;
});
