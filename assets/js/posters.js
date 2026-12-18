/* ============================================================
   EPISODE COVERS AND CERTIFICATION EMBLEMS
   One hand-built SVG per episode (viewBox 200 x 300), drawn from a
   shared cover system: same ground, same line work, one accented
   focal point per project. Covers are still. Focal points stay in
   the 70 to 180 band so the same art works as a portrait card, a
   thumbnail and a wide banner crop.
   Certification emblems use the same system and are still too.
   ============================================================ */

window.POSTERS = (function () {
  'use strict';

  // Small seeded random generator so each poster is stable between renders
  function rng(seed) {
    let h = 2166136261;
    for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => {
      h += 0x6D2B79F5;
      let t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const f = n => Math.round(n * 10) / 10;
  const MONO = "font-family=\"'JetBrains Mono', monospace\"";

  function gear(cx, cy, r, teeth) {
    const pts = [], ri = r * 0.78, da = Math.PI / teeth;
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      [[a - da * 0.55, ri], [a - da * 0.32, r], [a + da * 0.32, r], [a + da * 0.55, ri]]
        .forEach(([ang, rad]) => pts.push(`${f(cx + Math.cos(ang) * rad)},${f(cy + Math.sin(ang) * rad)}`));
    }
    return `M${pts.join('L')}Z`;
  }

  /* ======================== EPISODE COVERS ========================
     One shared system: a flat dark ground with a faint wash of the
     cover's accent, neutral line work, and a single accented focal
     point that says what the project is. Covers are still; the card
     itself gives the hover feedback. Focal points sit in the 70 to
     180 band so they survive the portrait, thumbnail and wide crops. */

  const ACC = {
    violet: '#a78bfa', pink: '#f472b6', cyan: '#67e8f9',
    gold: '#e3b552', green: '#86efac', rose: '#fb7185'
  };
  // Hue of each accent, so the card's hover glow matches its cover
  const ACC_HUE = { violet: 255, pink: 330, cyan: 187, gold: 41, green: 142, rose: 351 };
  // Accent per cover (keep in step with the ground() call in each cover below)
  const TONE = {
    arcelia: 'gold', gaminghub: 'pink', dandelions: 'green', senseai: 'violet', banking: 'cyan',
    skinsations: 'pink', finnovation: 'green', ta: 'gold', texteditor: 'green', afterlight: 'gold',
    grantify: 'cyan', wet: 'pink', osso: 'cyan', apac: 'rose', enmawae: 'gold', imagedetect: 'rose',
    suid: 'green', umeed: 'rose', cipherchain: 'violet', neuralnova: 'violet', ctf: 'gold',
    innovatrium: 'cyan', axionox: 'violet', thesis: 'rose'
  };
  const INK = '#c7cbe0';      // neutral line colour
  const SURF = '#11121d';     // shape fill, a step above the ground

  // Shared ground: the same for every cover, only the wash colour changes
  const ground = (u, c) => `<defs><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c}" stop-opacity=".11"/><stop offset=".75" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>
    <rect x="-400" width="1000" height="300" fill="#07070d"/><rect x="-400" width="1000" height="300" fill="url(#${u}w)"/>`;

  // Long lines that run off the cover fade out to the left, so in the wide banner they stay clear of the title
  const fade = u => `<defs><linearGradient id="${u}fd" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="40" y2="0">
      <stop offset="0" stop-color="${INK}" stop-opacity="0"/><stop offset="1" stop-color="${INK}" stop-opacity=".35"/></linearGradient></defs>`;

  // Line styles: neutral structure and the one accented element
  const line = (o = 0.5, w = 1.6) => `fill="none" stroke="${INK}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const acc = (c, w = 2.2) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const box = (x, y, w, h, r = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${SURF}" ${line()}/>`;
  const check = (x, y, s, c) => `<path d="M${x - s} ${y} l${f(s * 0.7)} ${f(s * 0.7)} l${f(s * 1.3)} ${f(-s * 1.4)}" ${acc(c, 2)}/>`;

  const S = {};

  /* S1 · Arcelia (hotel website): a facade with one grand arched entrance */
  S.arcelia = u => ground(u, ACC.gold) +
    `<path d="M62 172 V96 L100 76 L138 96 V172" ${line()}/>
    <path d="M56 172 H144" ${line(0.35)}/>
    ${[74, 118].map(x => `<path d="M${x} 136 V122 a4 4 0 0 1 8 0 V136" ${line(0.35)}/><path d="M${x} 112 V102 a4 4 0 0 1 8 0 V112" ${line(0.35)}/>`).join('')}
    <path d="M88 172 V134 a12 12 0 0 1 24 0 V172" fill="${ACC.gold}" fill-opacity=".14" stroke="${ACC.gold}" stroke-width="2.2"/>`;

  /* S2 · Gaming Hub: a hub of game tiles, one ready to play */
  S.gaminghub = u => {
    const tiles = [[61, 81], [105, 81], [61, 125], [105, 125]];
    return ground(u, ACC.pink) + tiles.map(([x, y], i) => i === 1
      ? `<rect x="${x}" y="${y}" width="34" height="34" rx="7" fill="${ACC.pink}" fill-opacity=".14" stroke="${ACC.pink}" stroke-width="2.2"/>
         <path d="M${x + 13} ${y + 10} V${y + 24} L${x + 24} ${y + 17} Z" fill="${ACC.pink}"/>`
      : box(x, y, 34, 34, 7)).join('');
  };

  /* S2 · Dandelions (botanical garden website): one seed head on a stem */
  S.dandelions = u => {
    let seeds = '';
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      seeds += `<path d="M${f(100 + c * 7)} ${f(108 + s * 7)} L${f(100 + c * 25)} ${f(108 + s * 25)}" ${line(0.55, 1.2)}/>
        <circle cx="${f(100 + c * 27)}" cy="${f(108 + s * 27)}" r="1.6" fill="${INK}" fill-opacity=".7"/>`;
    }
    return ground(u, ACC.green) + seeds +
      `<path d="M100 114 C98 136 103 154 100 178" ${acc(ACC.green)}/>
      <path d="M101 160 C110 150 120 150 126 146 C120 158 110 160 101 160 Z" fill="${ACC.green}" fill-opacity=".2" stroke="${ACC.green}" stroke-width="1.6"/>
      <circle cx="100" cy="108" r="5" fill="${ACC.green}"/>`;
  };

  /* S2 · sense.ai (company website): a page, and the cursor on its launch button */
  S.senseai = u => ground(u, ACC.violet) +
    `${box(50, 74, 100, 86, 8)}<path d="M50 88 H150" ${line(0.35)}/>
    ${[58, 64, 70].map(x => `<circle cx="${x}" cy="81" r="1.6" fill="${INK}" fill-opacity=".5"/>`).join('')}
    <path d="M62 104 H118 M62 114 H100" ${line(0.4, 3)}/>
    <rect x="62" y="128" width="40" height="14" rx="7" fill="${ACC.violet}" fill-opacity=".18" stroke="${ACC.violet}" stroke-width="2"/>
    <path d="M96 134 V150 L100 146 L103 153 L106 152 L103 145 L109 145 Z" fill="#e8e9f3" stroke="#07070d" stroke-width="1" stroke-linejoin="round"/>`;

  /* S3 · Banking System (OOP): an inheritance diagram, one subclass picked out */
  S.banking = u => ground(u, ACC.cyan) +
    `${box(72, 74, 56, 30, 4)}<path d="M72 85 H128" ${line(0.35)}/>
    <path d="M100 104 L106 114 H94 Z" fill="#07070d" ${line()}/>
    <path d="M100 114 V124 M66 124 H134 M66 124 V138 M134 124 V138" ${line()}/>
    ${box(40, 138, 52, 30, 4)}<path d="M40 149 H92" ${line(0.35)}/>
    <rect x="108" y="138" width="52" height="30" rx="4" fill="${ACC.cyan}" fill-opacity=".1" stroke="${ACC.cyan}" stroke-width="2.2"/>
    <path d="M108 149 H160" stroke="${ACC.cyan}" stroke-opacity=".6" stroke-width="1.4"/>`;

  /* S3 · Skinsations (clinic database): related tables, one relationship highlighted */
  S.skinsations = u => {
    const table = (x, y, rows) => `${box(x, y, 50, 12 + rows * 10, 4)}
      <rect x="${x}" y="${y}" width="50" height="12" rx="4" fill="${INK}" fill-opacity=".14"/>
      ${Array.from({ length: rows }, (_, i) => `<path d="M${x + 7} ${y + 19 + i * 10} H${x + (i % 2 ? 30 : 38)}" ${line(0.35, 2)}/>`).join('')}`;
    return ground(u, ACC.pink) + table(38, 74, 4) + table(112, 96, 3) + table(66, 140, 3) +
      `<path d="M88 112 C76 124 74 132 80 140" ${line(0.45)}/>
      <path d="M88 103 C100 103 100 102 112 102" ${acc(ACC.pink)}/>
      <circle cx="88" cy="103" r="2.6" fill="${ACC.pink}"/><circle cx="112" cy="102" r="2.6" fill="${ACC.pink}"/>`;
  };

  /* S3 · Finnovation (finance RAG chatbot): an answer grounded in one line of a document */
  S.finnovation = u => ground(u, ACC.green) +
    `<path d="M44 82 H78 L90 94 V152 H44 Z" fill="${SURF}" ${line()}/><path d="M78 82 V94 H90" ${line(0.4)}/>
    <path d="M52 106 H82 M52 126 H80 M52 136 H74" ${line(0.35, 2)}/>
    <path d="M52 116 H82" ${acc(ACC.green, 3)}/>
    <path d="M90 116 C98 116 100 113 108 113" ${acc(ACC.green, 1.4)} stroke-dasharray="2 3"/>
    <path d="M118 96 H150 a8 8 0 0 1 8 8 V124 a8 8 0 0 1 -8 8 H128 L118 140 V132 a8 8 0 0 1 -8 -8 V104 a8 8 0 0 1 8 -8 Z" fill="${SURF}" ${line()}/>
    <path d="M118 113 H148" ${acc(ACC.green, 3)}/><path d="M118 122 H138" ${line(0.35, 2)}/>`;

  /* S3 · Teaching Assistant: a lab board, with today's lesson underlined */
  S.ta = u => ground(u, ACC.gold) +
    `<rect x="50" y="76" width="100" height="66" rx="5" fill="${SURF}" ${line()}/>
    <path d="M58 146 H142" ${line(0.45)}/><path d="M70 146 L60 180 M130 146 L140 180" ${line(0.4)}/>
    <path d="M88 92 C82 92 82 96 82 102 C82 106 80 109 76 109 C80 109 82 112 82 116 C82 122 82 126 88 126" ${line(0.6, 2)}/>
    <path d="M112 92 C118 92 118 96 118 102 C118 106 120 109 124 109 C120 109 118 112 118 116 C118 122 118 126 112 126" ${line(0.6, 2)}/>
    <path d="M92 114 H108" ${acc(ACC.gold, 2.6)}/>`;

  /* S4 · Text Editor (8086 Assembly): a terminal buffer and its block cursor */
  S.texteditor = u => ground(u, ACC.green) +
    `${box(46, 78, 108, 82, 6)}<path d="M46 90 H154" ${line(0.35)}/>
    <path d="M58 104 H112 M58 116 H96 M58 128 H124" ${line(0.35, 2.4)}/>
    <path d="M58 140 H82" ${line(0.35, 2.4)}/>
    <rect x="86" y="134" width="7" height="12" fill="${ACC.green}"/>`;

  /* S4 · AfterLight (narrative game): a branching choice, one path taken to the end */
  S.afterlight = u => {
    const n = (x, y, on) => `<circle cx="${x}" cy="${y}" r="${on ? 4 : 3.2}" fill="${on ? ACC.gold : SURF}" ${on ? '' : line(0.6, 1.4)}/>`;
    return ground(u, ACC.gold) +
      `<path d="M100 138 L72 112 M72 112 L58 84 M72 112 L86 84 M128 112 L116 84" ${line()}/>
      <path d="M100 172 V138 L128 112 L142 84" ${acc(ACC.gold)}/>
      ${n(100, 172, true)}${n(100, 138, true)}${n(72, 112)}${n(128, 112, true)}${n(58, 84)}${n(86, 84)}${n(116, 84)}
      <circle cx="142" cy="84" r="6" fill="${ACC.gold}"/>`;
  };

  /* S4 · Grantify (grant tracker): a short list of funding calls, one selected */
  S.grantify = u => {
    const card = (y, on) => on
      ? `<rect x="50" y="${y}" width="100" height="24" rx="6" fill="${ACC.cyan}" fill-opacity=".1" stroke="${ACC.cyan}" stroke-width="2.2"/>
         <circle cx="63" cy="${y + 12}" r="6" fill="${ACC.cyan}"/>${check(63, y + 12, 3, '#07070d')}
         <path d="M76 ${y + 9} H124 M76 ${y + 16} H106" stroke="${ACC.cyan}" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>`
      : `${box(56, y, 88, 24, 6)}<circle cx="69" cy="${y + 12}" r="5.5" ${line(0.45)}/>
         <path d="M82 ${y + 9} H126 M82 ${y + 16} H108" ${line(0.35, 2)}/>`;
    return ground(u, ACC.cyan) + card(78) + card(110, true) + card(142);
  };

  /* S4 · Women Empowerment Training (impact research): the measured result, last bar */
  S.wet = u => ground(u, ACC.pink) +
    `<path d="M54 166 H146" ${line(0.45)}/>
    ${[[62, 24], [82, 36], [102, 50]].map(([x, h]) => `<rect x="${x}" y="${166 - h}" width="14" height="${h}" rx="3" fill="${SURF}" ${line(0.5)}/>`).join('')}
    <rect x="122" y="98" width="14" height="68" rx="3" fill="${ACC.pink}" fill-opacity=".2" stroke="${ACC.pink}" stroke-width="2.2"/>`;

  /* S5 · Osso.ai (MERN, REST APIs): client, API and database, with the API layer lit */
  S.osso = u => ground(u, ACC.cyan) +
    `${box(70, 70, 60, 28, 5)}<path d="M70 79 H130" ${line(0.35)}/>
    <path d="M100 98 V108 M100 132 V142" ${line()}/>
    <rect x="70" y="108" width="60" height="24" rx="5" fill="${ACC.cyan}" fill-opacity=".1" stroke="${ACC.cyan}" stroke-width="2.2"/>
    <path d="M92 114 L86 120 L92 126 M108 114 L114 120 L108 126" ${acc(ACC.cyan, 2)}/>
    <path d="M78 147 V170 A22 6 0 0 0 122 170 V147" fill="${SURF}" ${line()}/>
    <ellipse cx="100" cy="147" rx="22" ry="6" fill="${SURF}" ${line()}/>`;

  /* S5 · APAC Cybersecurity Clinic: trained once, then training three small businesses */
  S.apac = u => {
    const shield = (cx, cy, s) => `M${cx} ${cy - 30 * s} L${cx + 22 * s} ${cy - 22 * s} V${cy - 4 * s} C${cx + 22 * s} ${cy + 12 * s} ${cx + 12 * s} ${cy + 22 * s} ${cx} ${cy + 28 * s} C${cx - 12 * s} ${cy + 22 * s} ${cx - 22 * s} ${cy + 12 * s} ${cx - 22 * s} ${cy - 4 * s} V${cy - 22 * s} Z`;
    return ground(u, ACC.rose) +
      `<path d="M100 132 V142 M62 142 H138 M62 142 V150 M100 142 V150 M138 142 V150" ${line(0.4)}/>
      ${[62, 100, 138].map(x => `<path d="${shield(x, 164, 0.45)}" fill="${SURF}" ${line(0.55, 1.4)}/>`).join('')}
      <path d="${shield(100, 104, 1)}" fill="${ACC.rose}" fill-opacity=".1" stroke="${ACC.rose}" stroke-width="2.2" stroke-linejoin="round"/>
      ${check(98, 104, 6, ACC.rose)}`;
  };

  /* S5 · Enmawae Studio (formalwear e-commerce): a hanger with its price tag */
  S.enmawae = u => ground(u, ACC.gold) +
    `<path d="M93 90 a7 7 0 1 1 7 7 V104" ${line(0.6, 2)}/>
    <path d="M100 104 L52 138 H148 Z" fill="none" ${line(0.6, 2)}/>
    <path d="M136 138 L140 150" ${line(0.5, 1.2)}/>
    <path d="M132 150 H148 V170 L140 176 L132 170 Z" fill="${ACC.gold}" fill-opacity=".16" stroke="${ACC.gold}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="140" cy="156" r="2" fill="${ACC.gold}"/>`;

  /* S5 · AI-Generated Image Detection: a portrait with the region the model looked at */
  S.imagedetect = u => ground(u, ACC.rose) +
    `${box(54, 70, 92, 108, 6)}
    <circle cx="100" cy="112" r="15" fill="${INK}" fill-opacity=".1" ${line(0.5)}/>
    <path d="M70 178 C72 150 86 138 100 138 C114 138 128 150 130 178" fill="${INK}" fill-opacity=".1" ${line(0.5)}/>
    <rect x="80" y="92" width="40" height="40" rx="3" ${acc(ACC.rose, 2)} stroke-dasharray="5 4"/>`;

  /* S5 · SUID misconfigurations: the permission string, with the SUID bit highlighted */
  S.suid = u => {
    const perm = '-rwsr-xr-x';
    const chars = [...perm].map((c, i) => `<text x="${f(55 + i * 9 + 4.5)}" y="128" text-anchor="middle" ${MONO} font-size="15" fill="${i === 3 ? ACC.green : INK}" fill-opacity="${i === 3 ? 1 : 0.7}">${c}</text>`).join('');
    return ground(u, ACC.green) +
      `${box(38, 92, 124, 56, 6)}<path d="M38 104 H162" ${line(0.35)}/>
      ${chars}<path d="M82 135 H91" ${acc(ACC.green, 2)}/>`;
  };

  /* S6 · Umeed-e-Zann: the 3-second SOS button and its voice guidance */
  S.umeed = u => {
    const bars = [4, 8, 14, 10, 18, 10, 14, 8, 4];
    return ground(u, ACC.rose) +
      `<circle cx="100" cy="106" r="32" ${line(0.3)}/>
      <circle cx="100" cy="106" r="24" fill="${ACC.rose}"/>
      <text x="100" y="110.5" text-anchor="middle" font-family="'Space Grotesk', sans-serif" font-weight="700" font-size="12" letter-spacing=".5" fill="#fff">SOS</text>
      ${bars.map((h, i) => `<path d="M${72 + i * 7} ${164 - h / 2} V${164 + h / 2}" ${line(0.55, 3)}/>`).join('')}`;
  };

  /* S6 · CipherChain: blocks on a chain, one link highlighted */
  S.cipherchain = u => {
    const xs = [28, 68, 108, 148];
    return ground(u, ACC.violet) +
      `${fade(u)}<path d="M-400 120 H28 M172 120 H600" fill="none" stroke="url(#${u}fd)" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="3 5"/>
      ${xs.map(x => `${box(x, 108, 24, 24, 5)}<rect x="${x + 8}" y="116" width="8" height="8" rx="2" fill="${INK}" fill-opacity=".25"/>`).join('')}
      ${[52, 132].map(x => `<rect x="${x + 2}" y="116" width="12" height="8" rx="4" ${line(0.5, 1.4)}/>`).join('')}
      <rect x="90" y="115" width="20" height="10" rx="5" fill="${ACC.violet}" fill-opacity=".2" stroke="${ACC.violet}" stroke-width="2.2"/>`;
  };

  /* S6 · Head of Neural Nova (AI/ML category): a small network, one path through it */
  S.neuralnova = u => {
    const L = [[62, [94, 120, 146]], [100, [82, 108, 134, 160]], [138, [108, 134]]];
    const path = [[62, 120], [100, 108], [138, 108]];
    let edges = '', nodes = '';
    for (let l = 0; l < 2; l++) L[l][1].forEach(y1 => L[l + 1][1].forEach(y2 => { edges += `<path d="M${L[l][0]} ${y1} L${L[l + 1][0]} ${y2}" ${line(0.2, 1)}/>`; }));
    L.forEach(([x, ys]) => ys.forEach(y => {
      const on = path.some(([px, py]) => px === x && py === y);
      nodes += `<circle cx="${x}" cy="${y}" r="5.5" fill="${on ? ACC.violet : SURF}" ${on ? '' : line(0.55, 1.4)}/>`;
    }));
    return ground(u, ACC.violet) + edges + `<path d="M62 120 L100 108 L138 108" ${acc(ACC.violet)}/>` + nodes;
  };

  /* S6 · Cyber Fest CTF: the flag on the first-place step */
  S.ctf = u => ground(u, ACC.gold) +
    `<rect x="56" y="148" width="28" height="24" rx="2" fill="${SURF}" ${line()}/>
    <rect x="116" y="156" width="28" height="16" rx="2" fill="${SURF}" ${line()}/>
    <rect x="86" y="132" width="28" height="40" rx="2" fill="${ACC.gold}" fill-opacity=".12" stroke="${ACC.gold}" stroke-width="2"/>
    <path d="M100 132 V82" ${line(0.7, 2)}/>
    <path d="M100 84 L130 93 L100 103 Z" fill="${ACC.gold}"/>`;

  /* S6 · InnovAtrium (Scholarship Management System): applications moving to awarded */
  S.innovatrium = u => {
    const col = x => `<rect x="${x}" y="76" width="34" height="96" rx="5" fill="none" ${line(0.2)}/>`;
    const card = (x, y) => `<rect x="${x + 4}" y="${y}" width="26" height="15" rx="3" fill="${SURF}" ${line(0.5, 1.3)}/>`;
    return ground(u, ACC.cyan) + col(46) + col(83) + col(120) +
      card(46, 84) + card(46, 104) + card(46, 124) + card(83, 84) + card(83, 104) +
      `<rect x="124" y="84" width="26" height="15" rx="3" fill="${ACC.cyan}" fill-opacity=".16" stroke="${ACC.cyan}" stroke-width="2"/>
      ${check(137, 91.5, 3, ACC.cyan)}`;
  };

  /* S7 · Axionox (QA): test, issue, verified */
  S.axionox = u => ground(u, ACC.violet) +
    `<path d="M72 120 H84 M116 120 H128" ${line(0.45)}/>
    <circle cx="56" cy="120" r="16" fill="${SURF}" ${line()}/>
    <path d="M52 112 V128 L64 120 Z" fill="${INK}" fill-opacity=".7"/>
    <circle cx="100" cy="120" r="16" fill="${ACC.rose}" fill-opacity=".1" stroke="${ACC.rose}" stroke-width="2"/>
    <path d="M100 111 V122" ${acc(ACC.rose, 2.6)}/><circle cx="100" cy="128" r="1.7" fill="${ACC.rose}"/>
    <circle cx="144" cy="120" r="16" fill="${ACC.green}" fill-opacity=".12" stroke="${ACC.green}" stroke-width="2.2"/>
    ${check(143, 120, 5.5, ACC.green)}`;

  /* S7 · Thesis (Event-Driven Selective Scanning): an ECG line with one scan window */
  S.thesis = u => {
    let d = '';
    for (let x = 63 - 74 * 6; x < 600; x += 74) {
      d += `${d ? 'H' : `M${x} 124 H`}${x + 26} l3 -3 3 3 H${x + 40} l3 5 4 -30 4 34 3 -9 H${x + 74}`;
    }
    return ground(u, ACC.rose) +
      `<defs><clipPath id="${u}win"><rect x="86" y="86" width="48" height="66" rx="8"/></clipPath></defs>
      ${fade(u)}<path d="${d}" fill="none" stroke="url(#${u}fd)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="86" y="86" width="48" height="66" rx="8" fill="${ACC.rose}" fill-opacity=".08" stroke="${ACC.rose}" stroke-width="2"/>
      <g clip-path="url(#${u}win)"><path d="${d}" ${acc(ACC.rose, 2)}/></g>`;
  };

  /* Fallback for an episode without its own cover: initials on the shared ground */
  function initialsCover(u, title) {
    const ini = String(title || '').replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return ground(u, ACC.violet) +
      `<text x="100" y="132" text-anchor="middle" font-family="'Space Grotesk', sans-serif" font-weight="500" font-size="44" letter-spacing="-1" fill="${INK}" fill-opacity=".85">${ini}</text>
      <path d="M88 146 H112" ${acc(ACC.violet, 2.2)}/>`;
  }

  /* ======================== CERTIFICATION EMBLEMS ========================
     Same system as the episode covers (ground, neutral line work, one
     accent), drawn for the landscape 'emblem' framing (focus on y 50 to 190).
     Still, like the covers. */

  /* UNITAR · Women's Leadership in Disaster Risk Reduction: a dome shields the globe */
  S['cert-unitar'] = u => ground(u, ACC.cyan) +
    `<path d="M34 166 H166" ${line(0.3)}/>
    <circle cx="100" cy="146" r="20" fill="${SURF}" ${line(0.55)}/>
    <ellipse cx="100" cy="146" rx="20" ry="6" ${line(0.3, 1.2)}/>
    <ellipse cx="100" cy="146" rx="8" ry="20" ${line(0.3, 1.2)}/>
    <path d="M50 166 A50 50 0 0 1 150 166" fill="${ACC.cyan}" fill-opacity=".06" stroke="${ACC.cyan}" stroke-width="2.2" stroke-linecap="round"/>`;

  /* Google Machine Learning Crash Course: gradient descent steps down to the minimum */
  S['cert-mlcc'] = u => ground(u, ACC.violet) +
    `<path d="M28 84 C62 84 74 162 100 162 C126 162 138 92 172 80" ${line(0.45)}/>
    <circle cx="53.6" cy="100.8" r="2.6" fill="${INK}" fill-opacity=".35"/>
    <circle cx="70.1" cy="128.8" r="2.6" fill="${INK}" fill-opacity=".5"/>
    <circle cx="82.6" cy="149.8" r="2.6" fill="${INK}" fill-opacity=".65"/>
    <circle cx="100" cy="162" r="6" fill="${ACC.violet}"/>
    <circle cx="100" cy="162" r="11" fill="none" stroke="${ACC.violet}" stroke-opacity=".35" stroke-width="1.4"/>`;

  /* Google IT Automation with Python: a gear with a check at its centre */
  S['cert-itauto'] = u => ground(u, ACC.green) +
    `<path d="${gear(100, 122, 32, 12)}" fill="${SURF}" ${line(0.5)}/>
    <circle cx="100" cy="122" r="13" fill="${ACC.green}" fill-opacity=".1" stroke="${ACC.green}" stroke-width="2"/>
    ${check(99, 122, 5, ACC.green)}`;

  let uid = 0;
  return {
    has: id => Boolean(S[id]),
    // Hue of a cover's accent (undefined for ids without a cover)
    hue: id => (TONE[id] ? ACC_HUE[TONE[id]] : undefined),
    /**
     * Returns the scene SVG.
     * mode: 'tall' (portrait card), 'thumb' (small landscape crop),
     *       'wide' (banner framing: art on the right, room for text on the left)
     * title: optional; an episode without its own cover gets an initials cover
     */
    render(id, mode = 'tall', title) {
      if (!S[id] && !title) return '';
      const u = `p${id.slice(0, 3)}${uid++}`;
      const view = { tall: '0 0 200 300', thumb: '0 50 200 140', emblem: '-25 48 250 141', wide: '-230 0 460 300' }[mode] || '0 0 200 300';
      const art = S[id] ? S[id](u, rng(id)) : initialsCover(u, title);
      return `<svg class="scene scene--${mode}" viewBox="${view}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${art}</svg>`;
    }
  };
})();
