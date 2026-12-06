/* ==========================================================================
   FlagCraft — Procedural SVG Flag Engine + Interactive Shape Composer
   Renders all 154 flags cleanly offline at 300x200 viewBox, with optional
   high-detail SVG upgrade for complex coats of arms when online.
   ========================================================================== */

window.FlagCraft = window.FlagCraft || {};

(function () {
  function starPoints(cx, cy, outerR, innerR, points, rotDeg) {
    points = points || 5;
    rotDeg = rotDeg !== undefined ? rotDeg : -90;
    const coords = [];
    const step = Math.PI / points;
    let angle = (rotDeg * Math.PI) / 180;
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      coords.push(`${(cx + Math.cos(angle) * r).toFixed(1)},${(cy + Math.sin(angle) * r).toFixed(1)}`);
      angle += step;
    }
    return coords.join(' ');
  }

  function starSVG(cx, cy, r, color, points) {
    points = points || 5;
    const inner = points === 7 ? r * 0.45 : r * 0.39;
    return `<polygon points="${starPoints(cx, cy, r, inner, points)}" fill="${color}"/>`;
  }

  function unionJackSVG(w, h) {
    const cx = w / 2, cy = h / 2;
    return `
      <g>
        <rect width="${w}" height="${h}" fill="#012169"/>
        <path d="M0,0 L${w},${h} M${w},0 L0,${h}" stroke="#FFFFFF" stroke-width="${h * 0.2}"/>
        <path d="M0,0 L${w},${h} M${w},0 L0,${h}" stroke="#C8102E" stroke-width="${h * 0.08}"/>
        <path d="M${cx},0 V${h} M0,${cy} H${w}" stroke="#FFFFFF" stroke-width="${h * 0.33}"/>
        <path d="M${cx},0 V${h} M0,${cy} H${w}" stroke="#C8102E" stroke-width="${h * 0.2}"/>
      </g>
    `;
  }

  function crescentSVG(cx, cy, r, color, bgCut, tilt) {
    const shift = r * 0.32;
    const r2 = r * 0.82;
    const tr = tilt ? ` transform="rotate(${tilt} ${cx} ${cy})"` : '';
    return `
      <g${tr}>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>
        <circle cx="${cx + shift}" cy="${cy}" r="${r2}" fill="${bgCut}"/>
      </g>
    `;
  }

  function renderEmblem(type) {
    switch (type) {
      case 'gold-eagle':
        return `<g transform="translate(150,100)">
          <path d="M-16,-14 L0,-22 L16,-14 L12,16 L0,22 L-12,16 Z" fill="#C09300"/>
          <path d="M-8,-6 L8,-6 L6,12 L-6,12 Z" fill="#FFFDF5" opacity="0.5"/>
          <circle cx="0" cy="-16" r="5" fill="#C09300"/>
        </g>`;
      case 'green-script':
        return `<g fill="#007A3D" font-family="serif" font-weight="700" font-size="22" text-anchor="middle">
          <text x="150" y="108">الله أكبر</text>
        </g>`;
      case 'oman-crest':
        return `<g transform="translate(42,36)" stroke="#FFFFFF" stroke-width="3" fill="none">
          <path d="M-14,-12 L14,12 M14,-12 L-14,12"/>
          <path d="M-6,-14 L6,-14 L0,14 Z" fill="#FFFFFF" stroke="none"/>
        </g>`;
      case 'ashoka-wheel': {
        let spokes = '';
        for (let i = 0; i < 12; i++) {
          const a = (i * 15 * Math.PI) / 180;
          spokes += `<line x1="${(150 - Math.cos(a) * 23).toFixed(1)}" y1="${(100 - Math.sin(a) * 23).toFixed(1)}" x2="${(150 + Math.cos(a) * 23).toFixed(1)}" y2="${(100 + Math.sin(a) * 23).toFixed(1)}" stroke="#000080" stroke-width="1.5"/>`;
        }
        return `<g><circle cx="150" cy="100" r="24" fill="none" stroke="#000080" stroke-width="3.2"/>${spokes}<circle cx="150" cy="100" r="4" fill="#000080"/></g>`;
      }
      case 'ethiopia-star':
        return `<g>
          <circle cx="150" cy="100" r="42" fill="#0F47AF"/>
          <polygon points="${starPoints(150, 100, 29, 12, 5)}" fill="none" stroke="#FCDD09" stroke-width="4"/>
        </g>`;
      case 'sun-of-may':
        return `<g>
          <circle cx="150" cy="100" r="21" fill="#F6B40E" stroke="#85340A" stroke-width="1.5"/>
          <polygon points="${starPoints(150, 100, 29, 18, 12)}" fill="#F6B40E" opacity="0.85"/>
          <circle cx="150" cy="100" r="14" fill="#F6B40E"/>
        </g>`;
      case 'star-arc': {
        let out = '';
        for (let i = 0; i < 8; i++) {
          const deg = -148 + i * 16.5;
          const rad = (deg * Math.PI) / 180;
          const x = 150 + Math.cos(rad) * 56;
          const y = 132 + Math.sin(rad) * 44;
          out += starSVG(x, y, 7.5, '#FFFFFF', 5);
        }
        return out;
      }
      case 'honduras-stars':
        return (
          starSVG(150, 100, 9, '#00BCE4') +
          starSVG(112, 84, 9, '#00BCE4') +
          starSVG(112, 116, 9, '#00BCE4') +
          starSVG(188, 84, 9, '#00BCE4') +
          starSVG(188, 116, 9, '#00BCE4')
        );
      case 'trident':
        return `<g transform="translate(150,100)" fill="#000000">
          <rect x="-4" y="-26" width="8" height="58"/>
          <path d="M-24,-22 L-16,-34 L-12,-20 L-14,10 L-4,10 L-4,20 L-22,20 Z"/>
          <path d="M24,-22 L16,-34 L12,-20 L14,10 L4,10 L4,20 L22,20 Z"/>
          <polygon points="0,-38 -9,-20 9,-20"/>
        </g>`;
      case 'triangle-crest':
        return `<g transform="translate(150,100)">
          <circle cx="0" cy="0" r="24" fill="none" stroke="#D4AF37" stroke-width="3"/>
          <polygon points="0,-16 -15,12 15,12" fill="#74ACDF" stroke="#D4AF37" stroke-width="2"/>
        </g>`;
      case 'mexico-eagle':
        return `<g transform="translate(150,100)">
          <circle cx="0" cy="0" r="24" fill="#006847" opacity="0.18"/>
          <path d="M-16,-10 Q0,-22 16,-10 L10,12 L-10,12 Z" fill="#6E4427"/>
          <path d="M-14,14 Q0,24 14,14" fill="none" stroke="#006847" stroke-width="4" stroke-linecap="round"/>
        </g>`;
      case 'left-shield-red':
        return `<g transform="translate(95,100)">
          <path d="M-24,-30 H24 V2 C24,22 0,34 0,34 C0,34 -24,22 -24,2 Z" fill="#EE1C25" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M0,-22 V20 M-11,-12 H11 M-15,-2 H15" stroke="#FFFFFF" stroke-width="5"/>
        </g>`;
      case 'top-left-shield':
        return `<g transform="translate(78,62)">
          <path d="M-18,-22 H18 V2 C18,16 0,24 0,24 C0,24 -18,16 -18,2 Z" fill="#005DA4" stroke="#ED1C24" stroke-width="2.5"/>
          <polygon points="-12,10 -5,-4 0,4 5,-6 12,10" fill="#FFFFFF"/>
          ${starSVG(0, -12, 3.5, '#FFD700')}
        </g>`;
      case 'left-shield-gold':
        return `<g transform="translate(96,100)">
          <path d="M-22,-26 H22 V4 C22,22 0,32 0,32 C0,32 -22,22 -22,4 Z" fill="#C6363C" stroke="#F1BF00" stroke-width="3"/>
          <circle cx="0" cy="-2" r="10" fill="#F1BF00"/>
        </g>`;
      case 'checker-shield':
        return `<g transform="translate(150,100)">
          <path d="M-22,-24 H22 V6 C22,24 0,32 0,32 C0,32 -22,24 -22,6 Z" fill="#FFFFFF" stroke="#171796" stroke-width="2.5"/>
          <rect x="-18" y="-20" width="12" height="12" fill="#FF0000"/>
          <rect x="6" y="-20" width="12" height="12" fill="#FF0000"/>
          <rect x="-6" y="-8" width="12" height="12" fill="#FF0000"/>
          <rect x="-18" y="4" width="12" height="12" fill="#FF0000"/>
          <rect x="6" y="4" width="12" height="12" fill="#FF0000"/>
        </g>`;
      case 'round-seal':
        return `<g transform="translate(150,100)">
          <circle cx="0" cy="0" r="20" fill="none" stroke="#D4AF37" stroke-width="3.5"/>
          ${starSVG(0, 0, 10, '#D4AF37')}
        </g>`;
      case 'portugal-sphere':
        return `<g transform="translate(120,100)">
          <circle cx="0" cy="0" r="34" fill="#FCD116" stroke="#B8860B" stroke-width="2"/>
          <path d="M-16,-18 H16 V4 C16,18 0,24 0,24 C0,24 -16,18 -16,4 Z" fill="#DA291C"/>
          <path d="M-10,-12 H10 V2 C10,12 0,16 0,16 C0,16 -10,12 -10,2 Z" fill="#FFFFFF"/>
        </g>`;
      case 'iran-tulip':
        return `<g transform="translate(150,100)" fill="#DA0000">
          <circle cx="0" cy="0" r="18" fill="none" stroke="#DA0000" stroke-width="4.5"/>
          <rect x="-2.5" y="-22" width="5" height="44"/>
        </g>`;
      case 'gold-crown':
        return `<g transform="translate(150,104)" fill="#F8C300">
          <path d="M-20,10 L-16,-10 L-6,2 L0,-14 L6,2 L16,-10 L20,10 Z"/>
          ${starSVG(0, -24, 4.5, '#F8C300')}
          ${starSVG(-18, -18, 4, '#F8C300')}
          ${starSVG(18, -18, 4, '#F8C300')}
        </g>`;
      case 'dragon':
        return `<g transform="translate(150,100) rotate(-32)">
          <path d="M-55,8 Q-30,-20 0,0 T55,-8" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/>
          <circle cx="52" cy="-10" r="10" fill="#FFFFFF"/>
        </g>`;
      case 'white-mosque':
        return `<g transform="translate(150,100)" fill="none" stroke="#FFFFFF" stroke-width="3">
          <circle cx="0" cy="0" r="24"/>
          <path d="M-12,12 V-4 Q0,-18 12,-4 V12 Z" fill="#FFFFFF"/>
        </g>`;
      case 'shield':
      default:
        return `<g transform="translate(150,100)">
          <path d="M-18,-22 H18 V4 C18,18 0,26 0,26 C0,26 -18,18 -18,4 Z" fill="#D4AF37" stroke="#6E4E1B" stroke-width="2"/>
          <circle cx="0" cy="-2" r="7" fill="#CE1126"/>
        </g>`;
    }
  }

  function renderCustom(name) {
    switch (name) {
      case 'uk':
        return unionJackSVG(300, 200);
      case 'georgia': {
        const mini = (x, y) => `<g transform="translate(${x},${y})" fill="#FF0000"><rect x="-15" y="-5" width="30" height="10"/><rect x="-5" y="-15" width="10" height="30"/></g>`;
        return `<rect width="300" height="200" fill="#FFFFFF"/>
          <rect x="130" y="0" width="40" height="200" fill="#FF0000"/>
          <rect x="0" y="80" width="300" height="40" fill="#FF0000"/>
          ${mini(65, 40)}${mini(235, 40)}${mini(65, 160)}${mini(235, 160)}`;
      }
      case 'greece': {
        let s = '';
        const sh = 200 / 9;
        for (let i = 0; i < 9; i++) {
          s += `<rect y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.5).toFixed(2)}" fill="${i % 2 === 0 ? '#0D5EAF' : '#FFFFFF'}"/>`;
        }
        const cw = sh * 5;
        return `${s}<rect width="${cw.toFixed(1)}" height="${cw.toFixed(1)}" fill="#0D5EAF"/>
          <rect x="${(sh * 2).toFixed(1)}" y="0" width="${sh.toFixed(1)}" height="${cw.toFixed(1)}" fill="#FFFFFF"/>
          <rect x="0" y="${(sh * 2).toFixed(1)}" width="${cw.toFixed(1)}" height="${sh.toFixed(1)}" fill="#FFFFFF"/>`;
      }
      case 'dominican':
        return `<rect width="150" height="100" fill="#002D62"/>
          <rect x="150" width="150" height="100" fill="#CE1126"/>
          <rect y="100" width="150" height="100" fill="#CE1126"/>
          <rect x="150" y="100" width="150" height="100" fill="#002D62"/>
          <rect x="130" width="40" height="200" fill="#FFFFFF"/>
          <rect y="80" width="300" height="40" fill="#FFFFFF"/>
          ${renderEmblem('shield')}`;
      case 'south-korea':
        return `<rect width="300" height="200" fill="#FFFFFF"/>
          <g transform="translate(150,100) rotate(-33)">
            <path d="M-46,0 A46,46 0 0,1 46,0 A23,23 0 0,1 0,0 A23,23 0 0,0 -46,0 Z" fill="#CD2E3A"/>
            <path d="M-46,0 A46,46 0 0,0 46,0 A23,23 0 0,0 0,0 A23,23 0 0,1 -46,0 Z" fill="#0047A0"/>
          </g>
          <g stroke="#000000" stroke-width="6">
            <g transform="translate(72,52) rotate(-56)"><line x1="-22" y1="-10" x2="22" y2="-10"/><line x1="-22" y1="0" x2="22" y2="0"/><line x1="-22" y1="10" x2="22" y2="10"/></g>
            <g transform="translate(228,148) rotate(-56)"><line x1="-22" y1="-10" x2="-3" y2="-10"/><line x1="3" y1="-10" x2="22" y2="-10"/><line x1="-22" y1="0" x2="-3" y2="0"/><line x1="3" y1="0" x2="22" y2="0"/><line x1="-22" y1="10" x2="-3" y2="10"/><line x1="3" y1="10" x2="22" y2="10"/></g>
            <g transform="translate(228,52) rotate(56)"><line x1="-22" y1="-10" x2="-3" y2="-10"/><line x1="3" y1="-10" x2="22" y2="-10"/><line x1="-22" y1="0" x2="22" y2="0"/><line x1="-22" y1="10" x2="-3" y2="10"/><line x1="3" y1="10" x2="22" y2="10"/></g>
            <g transform="translate(72,148) rotate(56)"><line x1="-22" y1="-10" x2="22" y2="-10"/><line x1="-22" y1="0" x2="-3" y2="0"/><line x1="3" y1="0" x2="22" y2="0"/><line x1="-22" y1="10" x2="22" y2="10"/></g>
          </g>`;
      case 'greenland':
        return `<rect width="300" height="100" fill="#FFFFFF"/>
          <rect y="100" width="300" height="100" fill="#D00C33"/>
          <path d="M58,100 A58,58 0 0,1 174,100 Z" fill="#D00C33"/>
          <path d="M58,100 A58,58 0 0,0 174,100 Z" fill="#FFFFFF"/>`;
      case 'north-macedonia':
        return `<rect width="300" height="200" fill="#D20000"/>
          <g fill="#FFE600">
            <polygon points="0,0 45,0 150,100 0,30"/>
            <polygon points="300,0 255,0 150,100 300,30"/>
            <polygon points="0,200 45,200 150,100 0,170"/>
            <polygon points="300,200 255,200 150,100 300,170"/>
            <polygon points="132,0 168,0 150,100"/>
            <polygon points="132,200 168,200 150,100"/>
            <polygon points="0,84 0,116 150,100"/>
            <polygon points="300,84 300,116 150,100"/>
            <circle cx="150" cy="100" r="34" stroke="#D20000" stroke-width="6"/>
          </g>`;
      case 'kyrgyzstan':
        return `<rect width="300" height="200" fill="#E8112D"/>
          <polygon points="${starPoints(150, 100, 56, 38, 24)}" fill="#FFEF00"/>
          <circle cx="150" cy="100" r="34" fill="#E8112D" stroke="#FFEF00" stroke-width="4"/>
          <path d="M126,84 Q150,116 174,84 M126,116 Q150,84 174,116" fill="none" stroke="#FFEF00" stroke-width="3.5"/>`;
      case 'kazakhstan':
        return `<rect width="300" height="200" fill="#00AFCA"/>
          <rect x="14" y="14" width="16" height="172" fill="#FEC50C" opacity="0.9"/>
          <polygon points="${starPoints(162, 86, 40, 28, 20)}" fill="#FEC50C"/>
          <circle cx="162" cy="86" r="24" fill="#FEC50C"/>
          <path d="M110,136 Q162,158 214,136 Q162,144 110,136 Z" fill="#FEC50C"/>`;
      case 'usa': {
        let s = '';
        const sh = 200 / 13;
        for (let i = 0; i < 13; i++) {
          s += `<rect y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.4).toFixed(2)}" fill="${i % 2 === 0 ? '#B22234' : '#FFFFFF'}"/>`;
        }
        let stars = '';
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 6; c++) {
            stars += `<circle cx="${14 + c * 19}" cy="${14 + r * 20}" r="3.4" fill="#FFFFFF"/>`;
          }
        }
        return `${s}<rect width="124" height="${(sh * 7).toFixed(1)}" fill="#3C3B6E"/>${stars}`;
      }
      case 'australia':
        return `<rect width="300" height="200" fill="#00008B"/>
          ${unionJackSVG(150, 100)}
          ${starSVG(75, 150, 22, '#FFFFFF', 7)}
          ${starSVG(225, 42, 10, '#FFFFFF', 7)}
          ${starSVG(192, 92, 10, '#FFFFFF', 7)}
          ${starSVG(255, 84, 10, '#FFFFFF', 7)}
          ${starSVG(225, 162, 11, '#FFFFFF', 7)}
          ${starSVG(242, 118, 6, '#FFFFFF', 5)}`;
      case 'new-zealand':
        return `<rect width="300" height="200" fill="#00247D"/>
          ${unionJackSVG(150, 100)}
          <g stroke="#FFFFFF" stroke-width="2.5">
            ${starSVG(226, 44, 11, '#CC142B', 5)}
            ${starSVG(194, 92, 11, '#CC142B', 5)}
            ${starSVG(258, 84, 10, '#CC142B', 5)}
            ${starSVG(226, 160, 12, '#CC142B', 5)}
          </g>`;
      case 'north-korea':
        return `<rect width="300" height="200" fill="#024FA2"/>
          <rect y="34" width="300" height="132" fill="#FFFFFF"/>
          <rect y="42" width="300" height="116" fill="#ED1C27"/>
          <circle cx="102" cy="100" r="44" fill="#FFFFFF"/>
          ${starSVG(102, 100, 34, '#ED1C27', 5)}`;
      case 'singapore':
        return `<rect width="300" height="100" fill="#EF3340"/>
          <rect y="100" width="300" height="100" fill="#FFFFFF"/>
          ${crescentSVG(68, 50, 32, '#FFFFFF', '#EF3340')}
          ${starSVG(104, 30, 6.5, '#FFFFFF')}
          ${starSVG(120, 44, 6.5, '#FFFFFF')}
          ${starSVG(114, 64, 6.5, '#FFFFFF')}
          ${starSVG(94, 64, 6.5, '#FFFFFF')}
          ${starSVG(88, 44, 6.5, '#FFFFFF')}`;
      case 'malaysia': {
        let s = '';
        const sh = 200 / 14;
        for (let i = 0; i < 14; i++) {
          s += `<rect y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.4).toFixed(2)}" fill="${i % 2 === 0 ? '#CC0001' : '#FFFFFF'}"/>`;
        }
        return `${s}<rect width="150" height="${(sh * 8).toFixed(1)}" fill="#010066"/>
          ${crescentSVG(60, 56, 32, '#FFCC00', '#010066')}
          ${starSVG(98, 56, 22, '#FFCC00', 14)}`;
      }
      case 'uzbekistan':
        return `<rect width="300" height="64" fill="#0099B5"/>
          <rect y="64" width="300" height="4" fill="#CE1126"/>
          <rect y="68" width="300" height="64" fill="#FFFFFF"/>
          <rect y="132" width="300" height="4" fill="#CE1126"/>
          <rect y="136" width="300" height="64" fill="#1EB53A"/>
          ${crescentSVG(46, 32, 20, '#FFFFFF', '#0099B5')}
          ${starSVG(82, 20, 4.5, '#FFFFFF')}${starSVG(98, 20, 4.5, '#FFFFFF')}${starSVG(114, 20, 4.5, '#FFFFFF')}
          ${starSVG(82, 34, 4.5, '#FFFFFF')}${starSVG(98, 34, 4.5, '#FFFFFF')}${starSVG(114, 34, 4.5, '#FFFFFF')}
          ${starSVG(82, 48, 4.5, '#FFFFFF')}${starSVG(98, 48, 4.5, '#FFFFFF')}${starSVG(114, 48, 4.5, '#FFFFFF')}`;
      case 'mauritania':
        return `<rect width="300" height="200" fill="#006233"/>
          <rect width="300" height="32" fill="#D01C1F"/>
          <rect y="168" width="300" height="32" fill="#D01C1F"/>
          <circle cx="150" cy="96" r="46" fill="#FFC400"/>
          <circle cx="150" cy="80" r="44" fill="#006233"/>
          ${starSVG(150, 74, 18, '#FFC400')}`;
      case 'maldives':
        return `<rect width="300" height="200" fill="#D21034"/>
          <rect x="44" y="42" width="212" height="116" fill="#007E3A"/>
          ${crescentSVG(158, 100, 34, '#FFFFFF', '#007E3A')}`;
      case 'guyana':
        return `<rect width="300" height="200" fill="#009E49"/>
          <polygon points="0,0 300,100 0,200" fill="#FFFFFF"/>
          <polygon points="0,10 270,100 0,190" fill="#FCD116"/>
          <polygon points="0,0 150,100 0,200" fill="#000000"/>
          <polygon points="0,14 130,100 0,186" fill="#CE1126"/>`;
      case 'timor-leste':
        return `<rect width="300" height="200" fill="#DC241F"/>
          <polygon points="0,0 165,100 0,200" fill="#FFC726"/>
          <polygon points="0,0 112,100 0,200" fill="#000000"/>
          ${starSVG(42, 100, 24, '#FFFFFF')}`;
      case 'brazil':
        return `<rect width="300" height="200" fill="#009C3B"/>
          <polygon points="150,22 272,100 150,178 28,100" fill="#FFDF00"/>
          <circle cx="150" cy="100" r="46" fill="#002776"/>
          <path d="M106,92 Q150,74 194,108" fill="none" stroke="#FFFFFF" stroke-width="10"/>`;
      case 'uruguay': {
        let s = '';
        const sh = 200 / 9;
        for (let i = 0; i < 9; i++) {
          s += `<rect y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.5).toFixed(2)}" fill="${i % 2 === 0 ? '#FFFFFF' : '#0038A8'}"/>`;
        }
        return `${s}<rect width="112" height="${(sh * 5).toFixed(1)}" fill="#FFFFFF"/>
          <polygon points="${starPoints(56, 55, 34, 20, 12)}" fill="#FCD116"/>
          <circle cx="56" cy="55" r="20" fill="#FCD116" stroke="#7B3F00" stroke-width="1.5"/>`;
      }
      case 'seychelles':
        return `<rect width="300" height="200" fill="#007A3D"/>
          <polygon points="0,200 0,0 105,0" fill="#003F87"/>
          <polygon points="0,200 105,0 210,0" fill="#FCD856"/>
          <polygon points="0,200 210,0 300,0 300,66" fill="#D62828"/>
          <polygon points="0,200 300,66 300,134" fill="#FFFFFF"/>`;
      case 'brunei':
        return `<rect width="300" height="200" fill="#F7E017"/>
          <polygon points="0,22 300,136 300,168 0,54" fill="#FFFFFF"/>
          <polygon points="0,54 300,168 300,196 0,82" fill="#000000"/>
          <g transform="translate(150,100)" fill="#CF1126">
            <circle cx="0" cy="6" r="24" fill="none" stroke="#CF1126" stroke-width="6"/>
            <rect x="-5" y="-28" width="10" height="44"/>
          </g>`;
      case 'papua-new-guinea':
        return `<polygon points="0,0 300,0 300,200" fill="#CE1126"/>
          <polygon points="0,0 0,200 300,200" fill="#000000"/>
          ${starSVG(66, 110, 11, '#FFFFFF')}${starSVG(46, 138, 10, '#FFFFFF')}${starSVG(88, 134, 10, '#FFFFFF')}${starSVG(66, 174, 11, '#FFFFFF')}
          <path d="M188,62 Q220,30 256,56 Q230,78 214,92 Q204,74 188,62 Z" fill="#FCD116"/>`;
      case 'burundi':
        return `<polygon points="0,0 300,0 150,100" fill="#CE1126"/>
          <polygon points="0,200 300,200 150,100" fill="#CE1126"/>
          <polygon points="0,0 0,200 150,100" fill="#1EB53A"/>
          <polygon points="300,0 300,200 150,100" fill="#1EB53A"/>
          <path d="M0,0 L300,200 M300,0 L0,200" stroke="#FFFFFF" stroke-width="26"/>
          <circle cx="150" cy="100" r="46" fill="#FFFFFF"/>
          ${starSVG(150, 76, 10, '#CE1126', 6)}${starSVG(130, 112, 10, '#CE1126', 6)}${starSVG(170, 112, 10, '#CE1126', 6)}`;
      case 'canada':
        return `<rect width="75" height="200" fill="#FF0000"/>
          <rect x="75" width="150" height="200" fill="#FFFFFF"/>
          <rect x="225" width="75" height="200" fill="#FF0000"/>
          <path d="M150,36 L160,64 L178,56 L172,82 L196,76 L186,96 L200,104 L174,118 L178,132 L154,126 L154,164 L146,164 L146,126 L122,132 L126,118 L100,104 L114,96 L104,76 L128,82 L122,56 L140,64 Z" fill="#FF0000"/>`;
      case 'lebanon':
        return `<rect width="300" height="50" fill="#ED1C24"/>
          <rect y="50" width="300" height="100" fill="#FFFFFF"/>
          <rect y="150" width="300" height="50" fill="#ED1C24"/>
          <path d="M150,58 L122,94 L134,94 L114,120 L130,120 L118,134 L144,134 L144,144 L156,144 L156,134 L182,134 L170,120 L186,120 L166,94 L178,94 Z" fill="#00A651"/>`;
      case 'china':
        return `<rect width="300" height="200" fill="#DE2910"/>
          ${starSVG(56, 54, 28, '#FFDE00')}
          ${starSVG(104, 24, 9, '#FFDE00')}
          ${starSVG(120, 44, 9, '#FFDE00')}
          ${starSVG(120, 70, 9, '#FFDE00')}
          ${starSVG(104, 90, 9, '#FFDE00')}`;
      case 'morocco':
        return `<rect width="300" height="200" fill="#C1272D"/>
          <polygon points="${starPoints(150, 100, 46, 18, 5)}" fill="none" stroke="#006233" stroke-width="7" stroke-linejoin="miter"/>`;
      case 'israel':
        return `<rect width="300" height="200" fill="#FFFFFF"/>
          <rect y="22" width="300" height="24" fill="#0038B8"/>
          <rect y="154" width="300" height="24" fill="#0038B8"/>
          <polygon points="150,58 186,120 114,120" fill="none" stroke="#0038B8" stroke-width="6"/>
          <polygon points="150,142 186,80 114,80" fill="none" stroke="#0038B8" stroke-width="6"/>`;
      case 'nepal':
        return `<rect width="300" height="200" fill="transparent"/>
          <g transform="translate(65,6)">
            <polygon points="10,6 150,94 60,94 160,188 10,188" fill="#DC143C" stroke="#003893" stroke-width="10" stroke-linejoin="miter"/>
            <circle cx="52" cy="66" r="16" fill="#FFFFFF"/>
            <circle cx="52" cy="58" r="14" fill="#DC143C"/>
            ${starSVG(54, 146, 20, '#FFFFFF', 12)}
          </g>`;
      case 'saudi':
        return `<rect width="300" height="200" fill="#006C35"/>
          <g fill="#FFFFFF" font-family="serif" font-weight="700" font-size="24" text-anchor="middle">
            <text x="150" y="92">لا إله إلا الله</text>
          </g>
          <path d="M78,136 H216 L224,132 L216,128 H78 Z" fill="#FFFFFF"/>
          <rect x="206" y="122" width="5" height="20" fill="#FFFFFF"/>`;
      case 'kenya':
        return `<rect width="300" height="60" fill="#000000"/>
          <rect y="60" width="300" height="10" fill="#FFFFFF"/>
          <rect y="70" width="300" height="60" fill="#BB0000"/>
          <rect y="130" width="300" height="10" fill="#FFFFFF"/>
          <rect y="140" width="300" height="60" fill="#006600"/>
          <g transform="translate(150,100)">
            <line x1="-26" y1="-56" x2="26" y2="56" stroke="#FFFFFF" stroke-width="4"/>
            <line x1="26" y1="-56" x2="-26" y2="56" stroke="#FFFFFF" stroke-width="4"/>
            <ellipse cx="0" cy="0" rx="22" ry="44" fill="#BB0000" stroke="#000000" stroke-width="4"/>
            <ellipse cx="0" cy="0" rx="6" ry="12" fill="#FFFFFF"/>
          </g>`;
      case 'uganda': {
        const cols = ['#000000', '#FCDC04', '#D90000', '#000000', '#FCDC04', '#D90000'];
        let s = '';
        cols.forEach((c, i) => { s += `<rect y="${(i * 33.33).toFixed(1)}" width="300" height="34" fill="${c}"/>`; });
        return `${s}<circle cx="150" cy="100" r="34" fill="#FFFFFF"/>
          <path d="M144,122 L148,96 L142,84 L154,84 L162,102 L156,122 Z" fill="#555555"/>
          <circle cx="147" cy="81" r="6" fill="#D90000"/>`;
      }
      case 'sri-lanka':
        return `<rect width="300" height="200" fill="#FFBE29"/>
          <rect x="14" y="14" width="36" height="172" fill="#00534E"/>
          <rect x="50" y="14" width="36" height="172" fill="#EB7400"/>
          <rect x="98" y="14" width="188" height="172" fill="#8D153A"/>
          <path d="M146,126 Q172,72 220,86 Q236,110 218,136 L146,136 Z" fill="#FFBE29"/>
          <line x1="142" y1="112" x2="142" y2="62" stroke="#FFBE29" stroke-width="6"/>`;
      case 'albania':
        return `<rect width="300" height="200" fill="#E41E20"/>
          <g transform="translate(150,100)" fill="#000000">
            <path d="M-46,-24 L-12,-8 L-16,-34 L-4,-24 L0,-40 L4,-24 L16,-34 L12,-8 L46,-24 L36,10 L14,8 L22,42 L0,28 L-22,42 L-14,8 L-36,10 Z"/>
          </g>`;
      case 'cyprus':
        return `<rect width="300" height="200" fill="#FFFFFF"/>
          <path d="M98,108 Q128,74 166,78 L206,56 L186,98 Q152,122 106,118 Z" fill="#D57800"/>
          <path d="M108,144 Q150,164 192,144" fill="none" stroke="#4E5B31" stroke-width="7" stroke-linecap="round"/>`;
      case 'cambodia':
        return `<rect width="300" height="50" fill="#032EA1"/>
          <rect y="50" width="300" height="100" fill="#E00025"/>
          <rect y="150" width="300" height="50" fill="#032EA1"/>
          <path d="M106,134 V104 L118,86 L130,104 V92 L150,64 L170,92 V104 L182,86 L194,104 V134 Z" fill="#FFFFFF" stroke="#888" stroke-width="1.5"/>`;
      case 'rwanda':
        return `<rect width="300" height="100" fill="#20603D"/>
          <rect width="300" height="100" fill="#00A1DE"/>
          <rect y="100" width="300" height="50" fill="#FAD201"/>
          <rect y="150" width="300" height="50" fill="#20603D"/>
          <polygon points="${starPoints(238, 48, 26, 16, 16)}" fill="#E5BE01"/>
          <circle cx="238" cy="48" r="14" fill="#E5BE01"/>`;
      case 'tonga':
        return `<rect width="300" height="200" fill="#C10000"/>
          <rect width="128" height="100" fill="#FFFFFF"/>
          <rect x="52" y="18" width="24" height="64" fill="#C10000"/>
          <rect x="32" y="38" width="64" height="24" fill="#C10000"/>`;
      case 'malawi':
        return `<rect width="300" height="67" fill="#000000"/>
          <rect y="66.6" width="300" height="67" fill="#CE1126"/>
          <rect y="133.3" width="300" height="67" fill="#339E35"/>
          <path d="M106,64 A44,44 0 0,1 194,64 Z" fill="#CE1126"/>
          <path d="M98,62 L112,50 M112,38 L124,42 M134,20 L140,34 M150,14 L150,28 M166,20 L160,34 M188,38 L176,42 M202,62 L188,50" stroke="#CE1126" stroke-width="5" stroke-linecap="round"/>`;
      case 'kiribati':
        return `<rect width="300" height="122" fill="#CE1126"/>
          <polygon points="${starPoints(150, 114, 52, 34, 16)}" fill="#FCD116"/>
          <circle cx="150" cy="114" r="32" fill="#FCD116"/>
          <path d="M96,44 Q130,22 150,42 Q170,22 204,44 Q174,40 150,50 Q126,40 96,44 Z" fill="#FCD116"/>
          <rect y="118" width="300" height="82" fill="#003F87"/>
          <path d="M0,126 Q25,114 50,126 T100,126 T150,126 T200,126 T250,126 T300,126" fill="none" stroke="#FFFFFF" stroke-width="11"/>
          <path d="M0,154 Q25,142 50,154 T100,154 T150,154 T200,154 T250,154 T300,154" fill="none" stroke="#FFFFFF" stroke-width="11"/>
          <path d="M0,182 Q25,170 50,182 T100,182 T150,182 T200,182 T250,182 T300,182" fill="none" stroke="#FFFFFF" stroke-width="11"/>`;
      case 'car':
        return `<rect y="0" width="300" height="50.5" fill="#003082"/>
          <rect y="50" width="300" height="50.5" fill="#FFFFFF"/>
          <rect y="100" width="300" height="50.5" fill="#289728"/>
          <rect y="150" width="300" height="50" fill="#FFCE00"/>
          <rect x="126" width="48" height="200" fill="#D21034"/>
          ${starSVG(46, 25, 16, '#FFCE00')}`;
      case 'fiji':
        return `<rect width="300" height="200" fill="#68BFE5"/>
          ${unionJackSVG(150, 100)}
          <g transform="translate(226,110)">
            <path d="M-26,-36 H26 V6 C26,30 0,44 0,44 C0,44 -26,30 -26,6 Z" fill="#FFFFFF" stroke="#B5002A" stroke-width="3"/>
            <rect x="-24" y="-34" width="48" height="18" fill="#CE1126"/>
            <path d="M0,-16 V40 M-24,8 H24" stroke="#CE1126" stroke-width="5"/>
          </g>`;
      case 'tuvalu':
        return `<rect width="300" height="200" fill="#5B97B1"/>
          ${unionJackSVG(150, 100)}
          ${starSVG(168, 162, 9, '#FFCE00')}${starSVG(198, 134, 9, '#FFCE00')}${starSVG(200, 174, 9, '#FFCE00')}
          ${starSVG(224, 152, 9, '#FFCE00')}${starSVG(234, 118, 9, '#FFCE00')}${starSVG(248, 86, 9, '#FFCE00')}
          ${starSVG(262, 128, 9, '#FFCE00')}${starSVG(274, 70, 9, '#FFCE00')}${starSVG(276, 36, 9, '#FFCE00')}`;
      case 'taiwan':
        return `<rect width="300" height="200" fill="#FE0000"/>
          <rect width="150" height="100" fill="#000095"/>
          <polygon points="${starPoints(75, 50, 34, 17, 12)}" fill="#FFFFFF"/>
          <circle cx="75" cy="50" r="18" fill="#000095"/>
          <circle cx="75" cy="50" r="14" fill="#FFFFFF"/>`;
      case 'samoa':
        return `<rect width="300" height="200" fill="#CE1126"/>
          <rect width="150" height="100" fill="#002B7F"/>
          ${starSVG(75, 22, 11, '#FFFFFF')}${starSVG(46, 48, 10, '#FFFFFF')}${starSVG(104, 42, 10, '#FFFFFF')}
          ${starSVG(75, 80, 12, '#FFFFFF')}${starSVG(90, 62, 6, '#FFFFFF')}`;
      case 'malta':
        return `<rect width="150" height="200" fill="#FFFFFF"/>
          <rect x="150" width="150" height="200" fill="#CF142B"/>
          <g transform="translate(36,36)">
            <rect x="-16" y="-6" width="32" height="12" fill="#CCCCCC" stroke="#CF142B" stroke-width="2"/>
            <rect x="-6" y="-16" width="12" height="32" fill="#CCCCCC" stroke="#CF142B" stroke-width="2"/>
          </g>`;
      case 'vatican':
        return `<rect width="150" height="200" fill="#FFE000"/>
          <rect x="150" width="150" height="200" fill="#FFFFFF"/>
          <g transform="translate(225,104)">
            <path d="M-24,-24 L24,24" stroke="#B8860B" stroke-width="6" stroke-linecap="round"/>
            <path d="M24,-24 L-24,24" stroke="#9E9E9E" stroke-width="6" stroke-linecap="round"/>
            <circle cx="-22" cy="22" r="8" fill="none" stroke="#9E9E9E" stroke-width="4"/>
            <circle cx="22" cy="22" r="8" fill="none" stroke="#B8860B" stroke-width="4"/>
            <path d="M-16,-28 Q0,-52 16,-28 Z" fill="#FFE000" stroke="#B8860B" stroke-width="2.5"/>
          </g>`;
      case 'liechtenstein':
        return `<rect width="300" height="100" fill="#002B7F"/>
          <rect y="100" width="300" height="100" fill="#CE1126"/>
          <g transform="translate(64,54)" fill="#FFD83D" stroke="#000" stroke-width="1.5">
            <path d="M-26,12 L-22,-10 Q-12,-20 0,-12 Q12,-20 22,-10 L26,12 Z"/>
            <rect x="-24" y="10" width="48" height="8" rx="3"/>
            <path d="M0,-24 V-12 M-5,-19 H5" stroke="#FFD83D" stroke-width="3"/>
          </g>`;
      case 'haiti':
        return `<rect width="300" height="100" fill="#00209F"/>
          <rect y="100" width="300" height="100" fill="#D21034"/>
          <rect x="116" y="72" width="68" height="56" fill="#FFFFFF"/>
          <path d="M126,118 Q150,96 174,118 Z" fill="#016A16"/>
          <rect x="147" y="82" width="6" height="32" fill="#8B5A2B"/>
          <circle cx="150" cy="84" r="10" fill="#016A16"/>`;
      case 'angola':
        return `<rect width="300" height="100" fill="#CC092F"/>
          <rect y="100" width="300" height="100" fill="#000000"/>
          <g transform="translate(150,100)" fill="none" stroke="#FFCB00" stroke-width="9">
            <path d="M-8,-44 A44,44 0 0,1 26,38" stroke-dasharray="10 6"/>
            <path d="M-36,20 L38,-14" stroke-width="7" stroke-linecap="round"/>
          </g>
          ${starSVG(144, 88, 16, '#FFCB00')}`;
      case 'belarus':
        return `<rect width="300" height="133.4" fill="#D22730"/>
          <rect y="133.4" width="300" height="66.6" fill="#009739"/>
          <rect width="38" height="200" fill="#FFFFFF"/>
          <g fill="#D22730">
            <polygon points="19,8 32,26 19,44 6,26"/>
            <polygon points="19,52 32,70 19,88 6,70"/>
            <polygon points="19,96 32,114 19,132 6,114"/>
            <polygon points="19,140 32,158 19,176 6,158"/>
          </g>`;
      case 'turkmenistan':
        return `<rect width="300" height="200" fill="#00843D"/>
          <rect x="34" width="42" height="200" fill="#D22630"/>
          <g fill="#FFCD00">
            <ellipse cx="55" cy="26" rx="14" ry="10"/><ellipse cx="55" cy="64" rx="14" ry="10"/>
            <ellipse cx="55" cy="102" rx="14" ry="10"/><ellipse cx="55" cy="140" rx="14" ry="10"/>
            <ellipse cx="55" cy="176" rx="14" ry="10"/>
          </g>
          <path d="M138,34 A26,26 0 1,1 114,76 A21,21 0 1,0 138,34 Z" fill="#FFFFFF"/>
          ${starSVG(98, 42, 6, '#FFFFFF')}${starSVG(112, 34, 6, '#FFFFFF')}${starSVG(98, 56, 6, '#FFFFFF')}
          ${starSVG(112, 48, 6, '#FFFFFF')}${starSVG(106, 66, 6, '#FFFFFF')}`;
      case 'comoros':
        return `<rect y="0" width="300" height="50.5" fill="#FFC61E"/>
          <rect y="50" width="300" height="50.5" fill="#FFFFFF"/>
          <rect y="100" width="300" height="50.5" fill="#CE1126"/>
          <rect y="150" width="300" height="50" fill="#3A75C4"/>
          <polygon points="0,0 146,100 0,200" fill="#3D8E33"/>
          ${crescentSVG(46, 100, 32, '#FFFFFF', '#3D8E33')}
          ${starSVG(62, 76, 6, '#FFFFFF')}${starSVG(62, 92, 6, '#FFFFFF')}${starSVG(62, 108, 6, '#FFFFFF')}${starSVG(62, 124, 6, '#FFFFFF')}`;
      case 'vanuatu':
        return `<rect width="300" height="100" fill="#D21034"/>
          <rect y="100" width="300" height="100" fill="#009543"/>
          <path d="M0,0 L126,100 L0,200 M118,100 H300" fill="none" stroke="#000000" stroke-width="50"/>
          <path d="M0,12 L116,100 L0,188 M116,100 H300" fill="none" stroke="#FDCE12" stroke-width="18"/>
          <path d="M0,22 L104,100 L0,178 M104,100 H300" fill="none" stroke="#000000" stroke-width="6"/>
          <polygon points="0,18 104,100 0,182" fill="#000000"/>
          <circle cx="38" cy="100" r="22" fill="none" stroke="#FDCE12" stroke-width="5" stroke-dasharray="105 30"/>`;
      case 'eritrea':
        return `<polygon points="0,0 300,0 300,100" fill="#12AD2B"/>
          <polygon points="0,200 300,200 300,100" fill="#4189DD"/>
          <polygon points="0,0 300,100 0,200" fill="#EA0437"/>
          <circle cx="72" cy="100" r="28" fill="none" stroke="#FFC726" stroke-width="6" stroke-dasharray="130 22"/>
          <line x1="72" y1="78" x2="72" y2="122" stroke="#FFC726" stroke-width="5"/>`;
      case 'antigua':
        return `<rect width="300" height="80" fill="#000000"/>
          <polygon points="${starPoints(150, 80, 48, 24, 16)}" fill="#FCD116"/>
          <rect y="80" width="300" height="44" fill="#0072C6"/>
          <rect y="124" width="300" height="76" fill="#FFFFFF"/>
          <polygon points="0,0 150,200 0,200" fill="#CE1126"/>
          <polygon points="300,0 150,200 300,200" fill="#CE1126"/>`;
      case 'st-lucia':
        return `<rect width="300" height="200" fill="#66CCFF"/>
          <polygon points="150,22 222,178 78,178" fill="#FFFFFF"/>
          <polygon points="150,42 210,178 90,178" fill="#000000"/>
          <polygon points="150,104 222,178 78,178" fill="#FCD116"/>`;
      case 'belize':
        return `<rect width="300" height="200" fill="#171696"/>
          <rect width="300" height="22" fill="#D90F19"/>
          <rect y="178" width="300" height="22" fill="#D90F19"/>
          <circle cx="150" cy="100" r="56" fill="#FFFFFF"/>
          <circle cx="150" cy="100" r="46" fill="none" stroke="#2D8B4E" stroke-width="6" stroke-dasharray="8 4"/>
          ${renderEmblem('shield')}`;
      case 'st-vincent':
        return `<rect width="75" height="200" fill="#0072C6"/>
          <rect x="75" width="150" height="200" fill="#FCD116"/>
          <rect x="225" width="75" height="200" fill="#009E60"/>
          <g fill="#009E60">
            <polygon points="124,70 138,94 124,118 110,94"/>
            <polygon points="176,70 190,94 176,118 162,94"/>
            <polygon points="150,114 164,138 150,162 136,138"/>
          </g>`;
      case 'st-kitts':
        return `<polygon points="0,0 300,0 0,200" fill="#009E49"/>
          <polygon points="300,0 300,200 0,200" fill="#CE1126"/>
          <path d="M-20,213 L320,-13" stroke="#FCD116" stroke-width="68"/>
          <path d="M-20,213 L320,-13" stroke="#000000" stroke-width="48"/>
          ${starSVG(100, 134, 18, '#FFFFFF')}${starSVG(200, 66, 18, '#FFFFFF')}`;
      case 'solomon':
        return `<polygon points="0,0 300,0 0,200" fill="#0051BA"/>
          <polygon points="300,0 300,200 0,200" fill="#215B33"/>
          <path d="M-20,213 L320,-13" stroke="#FCD116" stroke-width="26"/>
          ${starSVG(34, 28, 10, '#FFFFFF')}${starSVG(88, 28, 10, '#FFFFFF')}
          ${starSVG(61, 52, 10, '#FFFFFF')}
          ${starSVG(34, 76, 10, '#FFFFFF')}${starSVG(88, 76, 10, '#FFFFFF')}`;
      case 'marshall':
        return `<rect width="300" height="200" fill="#003893"/>
          <polygon points="0,196 300,12 300,66 0,200" fill="#DD7500"/>
          <polygon points="0,198 300,66 300,120 0,200" fill="#FFFFFF"/>
          <polygon points="${starPoints(66, 66, 40, 14, 24)}" fill="#FFFFFF"/>`;
      case 'bosnia':
        return `<rect width="300" height="200" fill="#002395"/>
          <polygon points="88,0 248,0 248,200" fill="#FECB00"/>
          ${starSVG(62, 14, 12, '#FFFFFF')}${starSVG(84, 42, 12, '#FFFFFF')}${starSVG(106, 70, 12, '#FFFFFF')}
          ${starSVG(128, 98, 12, '#FFFFFF')}${starSVG(150, 126, 12, '#FFFFFF')}${starSVG(172, 154, 12, '#FFFFFF')}
          ${starSVG(194, 182, 12, '#FFFFFF')}`;
      case 'micronesia':
        return `<rect width="300" height="200" fill="#75B2DD"/>
          ${starSVG(150, 44, 18, '#FFFFFF')}${starSVG(150, 156, 18, '#FFFFFF')}
          ${starSVG(92, 100, 18, '#FFFFFF')}${starSVG(208, 100, 18, '#FFFFFF')}`;
      case 'nauru':
        return `<rect width="300" height="200" fill="#002B7F"/>
          <rect y="92" width="300" height="16" fill="#FFC61E"/>
          <polygon points="${starPoints(78, 146, 30, 14, 12)}" fill="#FFFFFF"/>`;
      case 'cabo-verde': {
        let ring = '';
        for (let i = 0; i < 10; i++) {
          const a = (i * 36 - 90) * Math.PI / 180;
          ring += starSVG(112 + Math.cos(a) * 46, 132 + Math.sin(a) * 46, 8, '#F7D116');
        }
        return `<rect width="300" height="200" fill="#003893"/>
          <rect y="108" width="300" height="44" fill="#FFFFFF"/>
          <rect y="122" width="300" height="16" fill="#CF2027"/>
          ${ring}`;
      }
      case 'grenada':
        return `<rect width="300" height="200" fill="#CE1126"/>
          <polygon points="28,28 272,28 150,100" fill="#FCD116"/>
          <polygon points="28,172 272,172 150,100" fill="#FCD116"/>
          <polygon points="28,28 28,172 150,100" fill="#007A5E"/>
          <polygon points="272,28 272,172 150,100" fill="#007A5E"/>
          <circle cx="150" cy="100" r="28" fill="#CE1126"/>
          ${starSVG(150, 100, 20, '#FCD116')}
          ${starSVG(72, 14, 9, '#FCD116')}${starSVG(150, 14, 9, '#FCD116')}${starSVG(228, 14, 9, '#FCD116')}
          ${starSVG(72, 186, 9, '#FCD116')}${starSVG(150, 186, 9, '#FCD116')}${starSVG(228, 186, 9, '#FCD116')}
          <ellipse cx="56" cy="100" rx="10" ry="15" fill="#FCD116" stroke="#CE1126" stroke-width="3"/>`;
      case 'kosovo': {
        let stars = '';
        for (let i = 0; i < 6; i++) {
          const deg = -132 + i * 17;
          const rad = (deg * Math.PI) / 180;
          stars += starSVG(150 + Math.cos(rad) * 76, 118 + Math.sin(rad) * 76, 9, '#FFFFFF');
        }
        return `<rect width="300" height="200" fill="#244AA5"/>
          <path d="M126,86 L154,72 L182,102 L166,144 L142,158 L120,124 Z" fill="#D0A650"/>
          ${stars}`;
      }
      case 'montenegro':
        return `<rect width="300" height="200" fill="#D4AF37"/>
          <rect x="12" y="12" width="276" height="176" fill="#C40308"/>
          <g transform="translate(150,100)" fill="#D4AF37">
            <path d="M-44,-22 L-10,-8 L-14,-32 L0,-22 L14,-32 L10,-8 L44,-22 L34,12 L14,10 L20,38 L0,26 L-20,38 L-14,10 L-34,12 Z"/>
            <rect x="-12" y="-6" width="24" height="22" rx="4" fill="#1F5CA9" stroke="#D4AF37" stroke-width="2"/>
          </g>`;
      case 'dominica':
        return `<rect width="300" height="200" fill="#006B3F"/>
          <rect x="124" width="52" height="200" fill="#FCD116"/>
          <rect y="74" width="300" height="52" fill="#FCD116"/>
          <rect x="134" width="32" height="200" fill="#000000"/>
          <rect y="84" width="300" height="32" fill="#000000"/>
          <rect x="144" width="12" height="200" fill="#FFFFFF"/>
          <rect y="94" width="300" height="12" fill="#FFFFFF"/>
          <circle cx="150" cy="100" r="40" fill="#D41C30"/>
          <ellipse cx="150" cy="100" rx="14" ry="22" fill="#7C3AED"/>
          <circle cx="150" cy="82" r="9" fill="#006B3F"/>`;
      case 'lesotho':
        return `<rect width="300" height="60" fill="#00209F"/>
          <rect y="60" width="300" height="80" fill="#FFFFFF"/>
          <rect y="140" width="300" height="60" fill="#009543"/>
          <g transform="translate(150,102)" fill="#000000">
            <path d="M-28,22 Q0,-4 28,22 Q0,28 -28,22 Z"/>
            <path d="M-12,6 L0,-26 L12,6 Z"/>
            <circle cx="0" cy="-24" r="5" fill="none" stroke="#000000" stroke-width="3"/>
          </g>`;
      case 'eswatini':
        return `<rect width="300" height="38" fill="#3E5EB9"/>
          <rect y="38" width="300" height="12" fill="#FFD900"/>
          <rect y="50" width="300" height="100" fill="#B10C0C"/>
          <rect y="150" width="300" height="12" fill="#FFD900"/>
          <rect y="162" width="300" height="38" fill="#3E5EB9"/>
          <line x1="72" y1="100" x2="228" y2="100" stroke="#FFD900" stroke-width="5"/>
          <ellipse cx="150" cy="100" rx="46" ry="26" fill="#FFFFFF" stroke="#000000" stroke-width="3"/>
          <path d="M150,74 A46,26 0 0,0 150,126 Z" fill="#000000"/>`;
      case 'zambia':
        return `<rect width="300" height="200" fill="#198A00"/>
          <rect x="200" y="106" width="33.4" height="94" fill="#DE2010"/>
          <rect x="233.3" y="106" width="33.4" height="94" fill="#000000"/>
          <rect x="266.6" y="106" width="33.4" height="94" fill="#EF7D00"/>
          <path d="M214,68 Q250,42 286,68 Q266,76 250,86 Q234,76 214,68 Z" fill="#EF7D00"/>`;
      case 'mongolia':
        return `<rect width="100" height="200" fill="#DA2032"/>
          <rect x="100" width="100" height="200" fill="#0066B3"/>
          <rect x="200" width="100" height="200" fill="#DA2032"/>
          <g transform="translate(50,100)" fill="#FFD900">
            <rect x="-24" y="-36" width="8" height="72"/>
            <rect x="16" y="-36" width="8" height="72"/>
            <circle cx="0" cy="-42" r="9"/>
            <circle cx="0" cy="0" r="12"/>
            <polygon points="-10,-28 10,-28 0,-18"/>
            <polygon points="-10,18 10,18 0,28"/>
            <rect x="-12" y="-16" width="24" height="4"/>
            <rect x="-12" y="12" width="24" height="4"/>
          </g>`;
      default:
        return `<rect width="300" height="200" fill="#DDD"/>`;
    }
  }

  function renderRecipe(svg) {
    if (!svg) return '<rect width="300" height="200" fill="#E6DDD0"/>';

    switch (svg.type) {
      case 'h3': {
        const w = svg.weights || [1, 1, 1];
        const sum = w[0] + w[1] + w[2];
        const h0 = (200 * w[0]) / sum;
        const h1 = (200 * w[1]) / sum;
        const h2 = (200 * w[2]) / sum;
        let out = `
          <rect y="0" width="300" height="${h0 + 0.5}" fill="${svg.colors[0]}"/>
          <rect y="${h0}" width="300" height="${h1 + 0.5}" fill="${svg.colors[1]}"/>
          <rect y="${h0 + h1}" width="300" height="${h2 + 0.5}" fill="${svg.colors[2]}"/>
        `;
        if (svg.star) out += starSVG(150, 100, svg.star.big ? 48 : 26, svg.star.color, 5);
        if (svg.stars) {
          const count = svg.stars.count;
          const gap = 54;
          const start = 150 - ((count - 1) * gap) / 2;
          for (let i = 0; i < count; i++) out += starSVG(start + i * gap, 100, 18, svg.stars.color);
        }
        if (svg.centerCircle) out += `<circle cx="150" cy="100" r="${svg.centerCircle.r}" fill="${svg.centerCircle.color}"/>`;
        if (svg.centerCrescent) {
          out += crescentSVG(144, 100, 26, svg.centerCrescent, svg.colors[1]) + starSVG(168, 100, 11, svg.centerCrescent, 8);
        }
        if (svg.emblem) out += renderEmblem(svg.emblem);
        return out;
      }

      case 'v3': {
        const w = svg.weights || [1, 1, 1];
        const sum = w[0] + w[1] + w[2];
        const w0 = (300 * w[0]) / sum;
        const w1 = (300 * w[1]) / sum;
        const w2 = (300 * w[2]) / sum;
        let out = `
          <rect x="0" width="${w0 + 0.5}" height="200" fill="${svg.colors[0]}"/>
          <rect x="${w0}" width="${w1 + 0.5}" height="200" fill="${svg.colors[1]}"/>
          <rect x="${w0 + w1}" width="${w2 + 0.5}" height="200" fill="${svg.colors[2]}"/>
        `;
        if (svg.star) out += starSVG(150, 100, 28, svg.star.color);
        if (svg.emblem) out += renderEmblem(svg.emblem);
        return out;
      }

      case 'h2': {
        let out = `<rect y="0" width="300" height="100.5" fill="${svg.colors[0]}"/><rect y="100" width="300" height="100" fill="${svg.colors[1]}"/>`;
        if (svg.star) out += starSVG(150, 100, 30, svg.star.color);
        if (svg.emblem) out += renderEmblem(svg.emblem);
        return out;
      }

      case 'h4': {
        let out = '';
        svg.colors.forEach((c, i) => {
          out += `<rect y="${i * 50}" width="300" height="50.5" fill="${c}"/>`;
        });
        return out;
      }

      case 'v2': {
        const w = svg.weights || [1, 1];
        const sum = w[0] + w[1];
        const w0 = (300 * w[0]) / sum;
        let out = `<rect x="0" width="${w0 + 0.5}" height="200" fill="${svg.colors[0]}"/><rect x="${w0}" width="${300 - w0}" height="200" fill="${svg.colors[1]}"/>`;
        if (svg.emblem) out += renderEmblem(svg.emblem);
        return out;
      }

      case 'h5': {
        const w = svg.weights || [1, 1, 1, 1, 1];
        const sum = w.reduce((a, b) => a + b, 0);
        let y = 0, out = '';
        svg.colors.forEach((c, i) => {
          const h = (200 * w[i]) / sum;
          out += `<rect y="${y.toFixed(2)}" width="300" height="${(h + 0.5).toFixed(2)}" fill="${c}"/>`;
          y += h;
        });
        if (svg.star) out += starSVG(150, 100, 32, svg.star);
        return out;
      }

      case 'hoist-bar': {
        const bw = svg.barWidth || 82;
        const sh = 200 / svg.stripes.length;
        let out = '';
        svg.stripes.forEach((c, i) => {
          out += `<rect x="${bw - 1}" y="${(i * sh).toFixed(2)}" width="${301 - bw}" height="${(sh + 0.5).toFixed(2)}" fill="${c}"/>`;
        });
        out += `<rect x="0" y="0" width="${bw}" height="200" fill="${svg.bar}"/>`;
        if (svg.barStar) out += starSVG(bw / 2, 100, 26, svg.barStar);
        if (svg.emblem) out += renderEmblem(svg.emblem);
        return out;
      }

      case 'hoist-trap': {
        const sh = 200 / svg.stripes.length;
        let out = '';
        svg.stripes.forEach((c, i) => {
          out += `<rect y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.5).toFixed(2)}" fill="${c}"/>`;
        });
        out += `<polygon points="0,0 82,66.6 82,133.4 0,200" fill="${svg.trap}"/>`;
        return out;
      }

      case 'hoist-tri': {
        const sh = 200 / svg.stripes.length;
        let out = '';
        svg.stripes.forEach((c, i) => {
          out += `<rect y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.5).toFixed(2)}" fill="${c}"/>`;
        });
        if (svg.fimbriate) {
          out += `<rect y="${sh - 4}" width="300" height="8" fill="${svg.fimbriate}"/>
                  <rect y="${sh * 2 - 4}" width="300" height="8" fill="${svg.fimbriate}"/>`;
        }
        out += `<polygon points="0,0 132,100 0,200" fill="${svg.tri}"/>`;
        if (svg.star) out += starSVG(46, 100, 22, svg.star.color, svg.star.points || 5);
        if (svg.sun) {
          out += `<polygon points="${starPoints(46, 100, 26, 14, 8)}" fill="${svg.sun}"/>
                  ${starSVG(18, 28, 7, svg.sun)}${starSVG(18, 172, 7, svg.sun)}${starSVG(106, 100, 7, svg.sun)}`;
        }
        if (svg.midStars) {
          out += starSVG(168, 100, 18, svg.midStars.color) + starSVG(236, 100, 18, svg.midStars.color);
        }
        if (svg.centerTree) {
          out += `<g transform="translate(182,100)"><rect x="-4" y="2" width="8" height="16" fill="#8B5A2B"/><circle cx="0" cy="-6" r="14" fill="#3E9A00"/></g>`;
        }
        return out;
      }

      case 'nordic': {
        let out = `<rect width="300" height="200" fill="${svg.bg}"/>`;
        if (svg.border) {
          out += `<rect x="84" y="0" width="44" height="200" fill="${svg.border}"/>
                  <rect x="0" y="78" width="300" height="44" fill="${svg.border}"/>
                  <rect x="94" y="0" width="24" height="200" fill="${svg.cross}"/>
                  <rect x="0" y="88" width="300" height="24" fill="${svg.cross}"/>`;
        } else {
          out += `<rect x="88" y="0" width="34" height="200" fill="${svg.cross}"/>
                  <rect x="0" y="83" width="300" height="34" fill="${svg.cross}"/>`;
        }
        return out;
      }

      case 'cross': {
        let out = `<rect width="300" height="200" fill="${svg.bg}"/>`;
        if (svg.floating) {
          out += `<rect x="130" y="38" width="40" height="124" fill="${svg.cross}"/>
                  <rect x="88" y="80" width="124" height="40" fill="${svg.cross}"/>`;
        } else {
          out += `<rect x="130" y="0" width="40" height="200" fill="${svg.cross}"/>
                  <rect x="0" y="80" width="300" height="40" fill="${svg.cross}"/>`;
        }
        return out;
      }

      case 'circle':
        return `<rect width="300" height="200" fill="${svg.bg}"/>
                <circle cx="${svg.cx || 150}" cy="${svg.cy || 100}" r="${svg.r || 54}" fill="${svg.circle}"/>`;

      case 'zigzag': {
        const n = svg.teeth || 5;
        const step = 200 / n;
        let pts = '0,0 84,0 ';
        for (let i = 0; i < n; i++) {
          pts += `114,${(i * step + step / 2).toFixed(1)} 84,${((i + 1) * step).toFixed(1)} `;
        }
        pts += '0,200';
        return `<rect width="300" height="200" fill="${svg.right}"/>
                <polygon points="${pts}" fill="${svg.left}"/>`;
      }

      case 'canton': {
        const sh = 200 / svg.stripes.length;
        let out = '';
        svg.stripes.forEach((c, i) => {
          out += `<rect y="${(i * sh).toFixed(2)}" width="300" height="${(sh + 0.5).toFixed(2)}" fill="${c}"/>`;
        });
        const ch = svg.cantonRows ? sh * svg.cantonRows : sh * Math.ceil(svg.stripes.length / 2);
        const cw = ch * 1.15;
        out += `<rect width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="${svg.canton}"/>`;
        if (svg.star) out += starSVG(cw / 2, ch / 2, Math.min(cw, ch) * 0.32, svg.star);
        return out;
      }

      case 'quarters':
        return `<rect width="150" height="100" fill="${svg.tl}"/>
                <rect x="150" width="150" height="100" fill="${svg.tr}"/>
                <rect y="100" width="150" height="100" fill="${svg.bl}"/>
                <rect x="150" y="100" width="150" height="100" fill="${svg.br}"/>
                ${svg.tlStar ? starSVG(75, 50, 24, svg.tlStar) : ''}
                ${svg.brStar ? starSVG(225, 150, 24, svg.brStar) : ''}`;

      case 'crescent': {
        let out = `<rect width="300" height="200" fill="${svg.bg}"/>`;
        let cx = 138, bgCut = svg.bg;
        if (svg.leftBar) {
          out += `<rect width="78" height="200" fill="${svg.leftBar}"/>`;
          cx = 186;
        }
        if (svg.leftHalf) {
          out += `<rect width="150" height="200" fill="${svg.leftHalf}"/>`;
          cx = 150;
          // Special dual-background Algerian crescent using SVG path
          out += `<path d="M174,62 A46,46 0 1,0 174,138 A36,36 0 1,1 174,62 Z" fill="${svg.color}"/>
                  ${starSVG(172, 100, 17, svg.color)}`;
          return out;
        }
        if (svg.circle) {
          out += `<circle cx="150" cy="100" r="54" fill="${svg.circle}"/>`;
          cx = 148;
          bgCut = svg.circle;
        }
        const r = svg.circle ? 34 : 44;
        out += crescentSVG(cx, 100, r, svg.color, bgCut, svg.leftBar ? -28 : 0);
        out += starSVG(cx + r * 0.85, svg.leftBar ? 82 : 100, r * 0.42, svg.color);
        return out;
      }

      case 'diag': {
        let out = '';
        if (svg.bg) {
          out += `<rect width="300" height="200" fill="${svg.bg}"/>`;
        } else if (svg.dir === 'bl-tr') {
          out += `<polygon points="0,0 300,0 0,200" fill="${svg.topLeft}"/>
                  <polygon points="300,0 300,200 0,200" fill="${svg.botRight}"/>`;
        } else {
          out += `<polygon points="0,0 300,0 300,200" fill="${svg.topLeft}"/>
                  <polygon points="0,0 0,200 300,200" fill="${svg.botRight}"/>`;
        }
        if (svg.band) {
          const path = svg.dir === 'bl-tr' ? 'M-20,213 L320,-13' : 'M-20,-13 L320,213';
          if (svg.border) out += `<path d="${path}" stroke="${svg.border}" stroke-width="64"/>`;
          out += `<path d="${path}" stroke="${svg.band}" stroke-width="44"/>`;
        }
        if (svg.tlStar) out += starSVG(56, 52, 26, svg.tlStar);
        if (svg.tlSun) out += `<polygon points="${starPoints(54, 48, 26, 16, 12)}" fill="${svg.tlSun}"/><circle cx="54" cy="48" r="14" fill="${svg.tlSun}"/>`;
        if (svg.emblem) out += renderEmblem(svg.emblem);
        return out;
      }

      case 'saltire':
        return `<polygon points="0,0 300,0 150,100" fill="${svg.topBot}"/>
                <polygon points="0,200 300,200 150,100" fill="${svg.topBot}"/>
                <polygon points="0,0 0,200 150,100" fill="${svg.leftRight}"/>
                <polygon points="300,0 300,200 150,100" fill="${svg.leftRight}"/>
                <path d="M0,0 L300,200 M300,0 L0,200" stroke="${svg.cross}" stroke-width="34"/>`;

      case 'y-shape':
        return `<rect width="300" height="100" fill="${svg.top}"/>
                <rect y="100" width="300" height="100" fill="${svg.bot}"/>
                <path d="M0,0 L132,100 L0,200 M122,100 H300" fill="none" stroke="${svg.yBorder}" stroke-width="66"/>
                <path d="M0,0 L132,100 L0,200 M122,100 H300" fill="none" stroke="${svg.yColor}" stroke-width="44"/>
                <polygon points="0,24 102,100 0,176" fill="${svg.triBorder}"/>
                <polygon points="0,42 78,100 0,158" fill="${svg.tri}"/>`;

      case 'solid':
        return `<rect width="300" height="200" fill="${svg.bg}"/>
                ${svg.star ? starSVG(150, 100, svg.star.big ? 52 : 34, svg.star.color) : ''}`;

      case 'custom':
        return renderCustom(svg.name);

      default:
        return '<rect width="300" height="200" fill="#E6DDD0"/>';
    }
  }

  /**
   * Returns an HTML string for rendering a flag cleanly.
   * Always includes crisp offline procedural SVG; for `complex` flags,
   * optionally layers a high-resolution flagcdn.com SVG on top that hides itself if offline.
   */
  window.FlagCraft.renderFlagHTML = function (flagOrCode, opts) {
    opts = opts || {};
    const flag = typeof flagOrCode === 'string' ? window.FlagCraft.FLAG_MAP[flagOrCode] : flagOrCode;
    if (!flag) return '';

    const cls = opts.className || 'flag-svg-wrap';
    const isNepal = flag.code === 'np';
    const extraCls = isNepal ? ' flag-nepal' : (flag.svg && flag.svg.squareish ? ' flag-squareish' : '');

    const svgInner = renderRecipe(flag.svg);
    const svgMarkup = `<svg class="flag-svg" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${opts.hideLabel ? 'Country flag' : flag.name + ' flag'}">${svgInner}</svg>`;

    const onlineImg = flag.complex && !opts.proceduralOnly
      ? `<img class="flag-hi-res" src="https://flagcdn.com/${flag.code}.svg" alt="" loading="lazy" onload="this.classList.add('loaded')" onerror="this.remove()"/>`
      : '';

    return `<div class="${cls}${extraCls}">${svgMarkup}${onlineImg}</div>`;
  };

  /**
   * Renders a custom recipe directly (used by the Interactive Flag Builder / Loom!)
   */
  window.FlagCraft.renderRecipeSVG = function (recipe) {
    return `<svg class="flag-svg" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">${renderRecipe(recipe)}</svg>`;
  };
})();
