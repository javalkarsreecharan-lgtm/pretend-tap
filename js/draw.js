// Drawing tools for the pretend phone screens. Everything is our own
// drawing, made after looking at real screenshots. No company logos or
// real app pictures are used.
(function () {
  const W = 390;
  const H = 800;
  const INK = '#15181e';
  const GRAY = '#5b6270';
  const BLUE = '#1f66c7';
  const RED = '#d92d2d';
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // ---- Small shapes ----
  const rect = (x, y, w, h, fill, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
  const circle = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
  const shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
  const line = (d, color, width = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const text = (x, y, s, size = 20, fill = INK, anchor = 'start', weight = 400) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
  const move = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const inside = (id, clip, body) => `<clipPath id="${id}">${clip}</clipPath><g clip-path="url(#${id})">${body}</g>`;
  const SOFT = 'filter="url(#soft)"';
  const fade = (id, from, to, angle = 'x2="0" y2="1"') => `<linearGradient id="${id}" ${angle}><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;

  // Turn a box in drawing units into parts of the picture (0 to 1).
  const box = (x, y, w, h) => ({ x: x / W, y: y / H, w: w / W, h: h / H });
  const at = (x, y) => ({ x: x / W, y: y / H });

  // The pretend phones show the real time and date.
  const now = new Date();
  const TIME = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`;
  const SHORT_DAY = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const DAY = now.toLocaleDateString('en-US', { weekday: 'long' });
  const NUMBER = String(now.getDate());

  // ---- The frame of every screen: status bar on top, home bar below ----
  const signal = (x, y, c) => [5, 8, 11, 14].map((h, i) => rect(x + i * 5, y - h, 3.4, h, c, 1)).join('');
  const wifi = (x, y, c) => line(`M${x - 9} ${y - 8}q9-8 18 0M${x - 5.5} ${y - 4.2}q5.500-4.600 11 0`, c, 2.4) + circle(x, y - 0.6, 1.9, c);
  // fly: the phone is in airplane mode, so a plane sits where the bars were.
  const TRIM = {
    apple: (c, fly) => text(66, 40, TIME, 18, c, 'middle', 700) + rect(134, 12, 122, 35, '#000', 17.5) + circle(236, 29.5, 6, '#11182a') + circle(236, 29.5, 2.5, '#26365c') +
      (fly ? mark('plane', 316, 32, c, 0.75) : signal(293, 39, c) + wifi(326, 38.5, c)) + `<rect x="342" y="25.500" width="26" height="13" rx="4" fill="none" stroke="${c}" stroke-opacity=".5" stroke-width="1.300"/>` + rect(344, 27.5, 18, 9, c, 2.4) + rect(369.5, 29.5, 1.8, 5, c, 1) + rect(128, 787, 134, 5, c, 3),
    android: (c, fly) => text(24, 37, TIME, 16, c, 'start', 700) + circle(195, 30, 10, '#000') + circle(195, 30, 3.5, '#182238') + (fly ? mark('plane', 326, 31, c, 0.7) : wifi(312, 37, c) + shape('M326 37h13V24z', c)) + rect(346, 24, 22, 13, c, 4) + rect(145, 788, 100, 4, c, 2),
  };
  const DEFS = '<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0a1226" flood-opacity=".28"/></filter>' +
    '<filter id="blur"><feGaussianBlur stdDeviation="5"/></filter><filter id="haze"><feGaussianBlur stdDeviation="22"/></filter>' +
    fade('sky', '#26375f', '#f0a17f') + fade('hill1', '#c76f73', '#7d3f63') + fade('hill2', '#8b4668', '#43285a') + fade('hill3', '#4d2c5e', '#1c1737') +
    fade('leafA', '#0f5a52', '#083336') + fade('leafB', '#f2b84b', '#d9653b', 'x2="1" y2="1"') + fade('leafC', '#8fd1b5', '#2d8a7a', 'x2="1" y2="1"') +
    fade('mine', '#3a94ff', '#1565dd') + fade('skin', '#d89a70', '#b97850') + fade('hair', '#4a2f22', '#1d110c') + fade('shirt', '#c04b9a', '#83276b') +
    fade('nskin', '#f3c7a6', '#dd9f7b') + fade('fur', '#dc9850', '#a9672c') + fade('grass', '#93cf6c', '#4b9145') + fade('day', '#7cc4f0', '#dff2fb');
  const screen = (phone, bg, body, trim = INK, fly = false) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${phone === 'apple' ? '-apple-system, Helvetica Neue' : 'Google Sans, Roboto'}, Helvetica, Arial, sans-serif">` +
    `<defs>${DEFS}</defs>` + rect(0, 0, W, H, bg) + body + TRIM[phone](trim, fly) + '</svg>');

  // ---- Wallpapers ----
  const WALL = {
    apple: rect(0, 0, W, H, 'url(#sky)') + circle(105, 452, 46, '#ffe3b8') + circle(105, 452, 84, '#ffd9a0', 'opacity=".28"') +
      shape('M0 480q90-70 190-20t200-70v410H0z', 'url(#hill1)') + shape('M0 560q110-70 210-10t180-40v290H0z', 'url(#hill2)') + shape('M0 640q120-60 230-10t160-30v200H0z', 'url(#hill3)'),
    android: rect(0, 0, W, H, 'url(#leafA)') + shape('M-60 400C30 170 240 150 310 270S190 560-20 520z', 'url(#leafC)', SOFT) + shape('M450 170C320 220 230 380 310 530s200 40 180-120z', 'url(#leafB)', SOFT) +
      shape('M-40 520C120 420 300 520 430 660v200H-40z', '#0c4644', SOFT) + shape('M-40 640c140-70 280-20 470 90v100H-40z', '#0a3639', SOFT),
  };

  // ---- App icons ----
  const cog = (x, y, r, c, hole) => Array.from({ length: 8 }, (_, i) => `<rect x="${x - r * 0.2}" y="${y - r}" width="${r * 0.4}" height="${r * 0.6}" rx="${r * 0.1}" fill="${c}" transform="rotate(${i * 45} ${x} ${y})"/>`).join('') + circle(x, y, r * 0.72, c) + circle(x, y, r * 0.32, hole);
  const APPS = {
    Messages: ['#5fe07a', '#1fa63f', `<ellipse cx="0" cy="-2" rx="19" ry="15.500" fill="#fff"/>` + shape('M-13 6l-3 12 13-6z', '#fff')],
    Phone: ['#6be384', '#1c9a45', shape('M-10-16c-4 1-7 5-6 10 3 11 11 19 22 22 5 1 9-2 10-6 1-3-6-8-9-8-2 0-3 3-5 3-3 0-10-7-10-10 0-2 3-3 3-5 0-3-3-7-5-6z', '#fff')],
    Mail: ['#59b4ff', '#1767d8', rect(-19, -13, 38, 27, '#fff', 5) + line('M-17-10L0 4l17-14', '#2f83e6', 3)],
    Music: ['#ff6b81', '#d31f45', line('M-6 11v-23l18-4v22', '#fff', 4) + circle(-11, 12, 6.5, '#fff') + circle(7, 7, 6.5, '#fff')],
    Web: ['#ffffff', '#dfe6f2', circle(0, 0, 21, '#1f7ae0') + shape('M12-12L4 4-4-4z', '#ff5b4d') + shape('M-12 12L4 4-4-4z', '#fff')],
    Photos: ['#ffffff', '#eef0f4', ['#f6b73c', '#ef7d32', '#e2483d', '#b14fc5', '#4b7be8', '#38b6c9', '#4fb35a', '#a6c93a'].map((c, i) => `<ellipse cx="0" cy="-11" rx="6.500" ry="10.500" fill="${c}" fill-opacity=".82" transform="rotate(${i * 45})"/>`).join('')],
    Camera: ['#e9ebf0', '#b9bec9', rect(-20, -12, 40, 27, '#23262e', 7) + rect(-8, -17, 16, 9, '#23262e', 3) + circle(0, 2, 9.5, '#dfe5ef') + circle(0, 2, 7, '#27364f') + circle(-2.5, -0.5, 2, '#9fc2f5') + circle(14, -6, 2, '#ffd34d')],
    Clock: ['#2c2f38', '#0c0e13', circle(0, 0, 22, '#fff') + [0, 90, 180, 270].map((a) => `<rect x="-1" y="-20" width="2" height="5" fill="#15181e" transform="rotate(${a})"/>`).join('') + line('M0-12V0l9 6', INK, 3) + line('M0 0l-6 13', '#ef7d32', 1.6)],
    Calendar: ['#ffffff', '#f1f2f6', text(0, -12, DAY.slice(0, 3).toUpperCase(), 11, RED, 'middle', 700) + text(0, 18, NUMBER, 31, INK, 'middle')],
    Weather: ['#4aa3f0', '#1a5fc0', circle(8, -7, 11, '#ffd34d') + rect(-21, 0, 38, 16, '#fff', 8) + circle(-6, 0, 10.5, '#fff')],
    Maps: ['#eaf6dc', '#bfe3a8', shape('M-31 14L31-16v14L-31 30z', '#fff') + line('M-24-31L10 31', '#8bbcf2', 7) + shape('M0-19c9 0 15 6 15 14C15 5 0 18 0 18S-15 5-15-5c0-8 6-14 15-14z', '#e2483d') + circle(0, -5, 5.5, '#fff')],
    Notes: ['#ffffff', '#f3f1ea', rect(-31, -31, 62, 17, '#ffcf3f') + [-4, 6, 16].map((y) => rect(-20, y, 40, 2, '#c9ccd4', 1)).join('')],
    Magnifier: ['#3a3d47', '#0c0e13', line('M7 7l11 11', '#ffd34d', 6) + '<circle cx="-4" cy="-4" r="13" fill="none" stroke="#ffd34d" stroke-width="4.500"/>'],
    Settings: ['#c3c8d2', '#7d8492', cog(0, 0, 22, '#3a3f4a', '#c3c8d2')],
  };
  function icon(phone, name, cx, cy, labelled) {
    const [from, to, symbol] = APPS[name];
    const id = 'i' + name;
    const plate = phone === 'apple' ? '<rect x="-31" y="-31" width="62" height="62" rx="15.500"' : '<circle r="31"';
    return fade(id, from, to) + `<g transform="translate(${cx} ${cy})">${plate} fill="url(#${id})" ${SOFT}/>` + inside('c' + name, plate + '/>', symbol) + '</g>' +
      (labelled ? text(cx, cy + 49, name, 13.5, '#fff', 'middle', 600) : '');
  }

  // ---- Home screens ----
  const COLUMNS = [60, 150, 240, 330];
  const GRID = {
    apple: ['Calendar', 'Photos', 'Clock', 'Weather', 'Maps', 'Notes', 'Music', 'Settings'],
    android: ['Calendar', 'Photos', 'Clock', 'Weather', 'Maps', 'Notes', 'Mail', 'Settings'],
  };
  const BOTTOM = { apple: ['Phone', 'Mail', 'Messages', 'Camera'], android: ['Phone', 'Messages', 'Web', 'Camera'] };
  function spotOf(phone, name) {
    const low = BOTTOM[phone].indexOf(name);
    if (low >= 0) return { cx: COLUMNS[low], cy: phone === 'apple' ? 726 : 654 };
    const i = GRID[phone].indexOf(name);
    return { cx: COLUMNS[i % 4], cy: (phone === 'apple' ? 300 : 436) + Math.floor(i / 4) * 102 };
  }
  const widgets = rect(26, 68, 160, 156, 'url(#day)', 26, SOFT) + circle(142, 108, 21, '#ffd34d') + text(44, 104, 'Today', 16, '#123a63', 'start', 700) + text(42, 152, '64°', 44, '#123a63') + text(44, 184, 'Sunny', 15, '#123a63', 'start', 600) + text(44, 205, 'A nice day to call Maya', 10.5, '#123a63') +
    rect(204, 68, 160, 156, '#fff', 26, SOFT) + text(222, 102, DAY.toUpperCase(), 13, RED, 'start', 700) + text(220, 142, NUMBER, 40, INK) + rect(222, 164, 4, 36, '#33705f', 2) + text(234, 179, 'Dr. Lee', 14.5, INK, 'start', 700) + text(234, 197, 'Tuesday, 9:00', 13, GRAY) +
    text(106, 244, 'Weather', 13.5, '#fff', 'middle', 600) + text(284, 244, 'Calendar', 13.5, '#fff', 'middle', 600);
  // swap puts another app in a place, such as { Weather: 'Magnifier' }.
  const homeBody = (phone, swap = {}) => WALL[phone] + (phone === 'apple'
    ? widgets + rect(148, 634, 94, 30, 'rgba(255,255,255,.28)', 15) + line('M168 653l4 4M170 647a5 5 0 1 1-10 0 5 5 0 0 1 10 0', '#fff', 2) + text(204, 654, 'Search', 14, '#fff', 'middle', 600) +
      rect(12, 678, 366, 98, 'rgba(255,255,255,.3)', 38, 'stroke="#fff" stroke-opacity=".35"')
    : text(28, 96, SHORT_DAY, 25, '#fff') + circle(37, 125, 8, '#ffd34d') + text(54, 131, '64°F', 17, '#fff') + rect(20, 712, 350, 58, '#eef3ea', 29, SOFT) + line('M52 745l7 7M54 737a9 9 0 1 1-18 0 9 9 0 0 1 18 0', GRAY, 3) + text(76, 747, 'Search', 18, GRAY) + move(336, 741, 0.8, MARK('mic', GRAY))) +
    [...GRID[phone], ...BOTTOM[phone]].map((n) => { const p = spotOf(phone, n); return icon(phone, swap[n] || n, p.cx, p.cy, GRID[phone].includes(n)); }).join('');
  const home = (phone, swap) => screen(phone, '#1c1737', homeBody(phone, swap), '#fff');
  const appBox = (phone, name) => {
    const { cx, cy } = spotOf(phone, name);
    return box(cx - 38, cy - 38, 76, GRID[phone].includes(name) ? 94 : 76);
  };

  // ---- Line symbols, drawn around 0,0 ----
  function MARK(name, c, w = 3) {
    const dot = (x, y) => circle(x, y, 2.8, c);
    return ({
      back: line('M5-10L-5 0 5 10', c, 3.4),
      arrow: line('M11 0H-10m8-8l-8 8 8 8', c, w),
      video: rect(-15, -9, 20, 18, c, 5) + shape('M7-3l9-6v18l-9-6z', c),
      phone: `<g transform="scale(.8)">${APPS.Phone[2].replaceAll('#fff', c)}</g>`,
      dots: dot(0, -8) + dot(0, 0) + dot(0, 8),
      more: dot(-8, 0) + dot(0, 0) + dot(8, 0),
      plus: line('M0-9V9M-9 0H9', c, w),
      minus: line('M-9 0H9', c, w),
      cross: line('M-8-8L8 8M8-8L-8 8', c, 4),
      mic: rect(-5, -14, 10, 18, c, 5) + line('M-10-2a10 10 0 0 0 20 0M0 8v6', c, 2.6),
      muted: rect(-5, -14, 10, 18, c, 5) + line('M-10-2a10 10 0 0 0 20 0M0 8v6M-12-14L12 12', c, 2.6),
      speaker: shape('M-14-5h7l9-8v26l-9-8h-7z', c) + line('M7-6q5 6 0 12M12-11q10 11 0 22', c, 2.6),
      keypad: [-9, 0, 9].map((x) => [-9, 0, 9].map((y) => dot(x, y)).join('')).join(''),
      hangup: shape('M-17 3c0-8 8-11 17-11S17-5 17 3c0 4-2 5-5 4l-5-2c-2-1-2-3-2-5-3-1-7-1-10 0 0 2 0 4-2 5l-5 2c-3 1-5 0-5-4z', c),
      search: line('M5 5l7 7M7-2a8 8 0 1 1-16 0 8 8 0 0 1 16 0', c, w),
      pencil: line('M-9 9l2-7L6-11l5 5L-2 7z', c, 2.4),
      chevron: line('M-3-6l6 6-6 6', c, 2.6),
      smile: `<circle r="10" fill="none" stroke="${c}" stroke-width="2.200"/>` + circle(-3.5, -3, 1.5, c) + circle(3.5, -3, 1.5, c) + line('M-5 3q5 5 10 0', c, 2),
      picture: `<rect x="-10" y="-9" width="20" height="18" rx="4" fill="none" stroke="${c}" stroke-width="2.200"/>` + shape('M-7 6l5-7 4 4 3-3 3 6z', c),
      up: line('M0 8V-8m-7 7l7-7 7 7', c, 3.2),
      down: line('M0-9V6m-6-6l6 6 6-6M-9 11H9', c, 2.6),
      pin: shape('M0-12c6 0 10 4 10 9C10 4 0 13 0 13S-10 4-10-3c0-5 4-9 10-9z', c) + circle(0, -3, 3.4, '#fff'),
      send: shape('M-10-11L14 0-10 11l3-11z', c),
      flip: line('M-10-3a11 11 0 0 1 19-4m1-6v7h-7M10 3a11 11 0 0 1-19 4m-1 6V6h7', c, 2.6),
      filter: line('M-9-6H9M-6 0H6M-3 6H3', c, 2.6),
      plane: shape('M14 0L2-3-4-14h-3l3 11-6 1-3-4h-2l2 6-2 6h2l3-4 6 1-3 11h3L2 3z', c),
      wifi: wifi(0, 6, c),
      bluetooth: line('M-6-6L6 6 0 12V-12L6-6-6 6', c, 2.4),
      cell: signal(-9, 7, c),
      battery: rect(-12, -7, 21, 14, c, 4) + rect(11, -3, 3, 6, c, 1),
      cog: cog(0, 0, 12, c, 'rgba(0,0,0,.25)'),
      person: circle(0, -9, 3.6, c) + line('M-9-3H9M0-3V4M0 4l-5 9M0 4l5 9', c, 2.8),
      sun: circle(0, 0, 5, c) + Array.from({ length: 8 }, (_, i) => `<rect x="-1.200" y="-12" width="2.400" height="4.500" rx="1" fill="${c}" transform="rotate(${i * 45})"/>`).join(''),
      bell: shape('M-9 6c3-3 2-6 3-10a6 6 0 0 1 12 0c1 4 0 7 3 10z', c) + circle(0, 9.5, 2.6, c),
      grid: [-5, 5].map((x) => [-5, 5].map((y) => rect(x - 3.5, y - 3.5, 7, 7, c, 2)).join('')).join(''),
      shield: shape('M0-12l10 4c0 10-3 16-10 20-7-4-10-10-10-20z', c),
      letters: text(-1, 6, 'A', 19, c, 'middle', 700),
      wand: circle(-3, 0, 7, c) + circle(6, 4, 4, c),
      glass: line('M5 5l6 6M6-2a7 7 0 1 1-14 0 7 7 0 0 1 14 0M-1-5v6M-4-2h6', c, 2.2),
      talk: shape('M-11-9h22v15H-2l-6 6v-6h-3z', c),
      block: `<circle r="10" fill="none" stroke="${c}" stroke-width="2.600"/>` + line('M-7-7L7 7', c, 2.6),
      heart: shape('M0 10C-16-1-10-11-4-10q3 1 4 4 1-3 4-4c6-1 12 9-4 20z', c),
      share: line('M0 3v-15m-5 5l5-5 5 5M-9-2v13H9V-2', c, 2.4),
      bin: line('M-9-7H9M-3-7v-3h6v3M-7-7l1 18H6l1-18', c, 2.4),
    })[name];
  }
  const mark = (name, x, y, c, s = 1) => move(x, y, s, MARK(name, c));
  const glass = (x, y, r = 22) => circle(x, y, r, '#fff', SOFT);

  // ---- People ----
  const maya = (x, y, s) => move(x, y, s, shape('M-64 12C-74-74-32-98 0-98S74-74 64 12c2 44-8 66-22 72h-84c-14-6-24-28-22-72z', 'url(#hair)') +
    shape('M-19 40h38v52q-19 16-38 0z', '#a5683f') + shape('M-126 420V176c0-52 40-80 104-92q22 18 44 0c64 12 104 40 104 92v244z', 'url(#shirt)') + line('M-24 84q24 26 48 0', '#6d1d59', 4) +
    shape('M-46-14c0-52 92-52 92 0 0 42-22 74-46 74s-46-32-46-74z', 'url(#skin)') + shape('M-49-2C-52-62-14-78 18-70 4-46-24-38-49-2z', 'url(#hair)') + shape('M18-70C46-64 54-34 49 2 44-28 34-48 18-70z', 'url(#hair)') +
    circle(-27, 21, 10, '#d8685a', 'opacity=".3"') + circle(27, 21, 10, '#d8685a', 'opacity=".3"') + line('M-31-17q11-8 21-2M10-19q11-6 21 2', '#2b1810', 3.6) +
    [-20, 20].map((e) => `<ellipse cx="${e}" cy="0" rx="8.500" ry="7" fill="#fff"/>` + circle(e, 0, 5.4, '#3a2115') + circle(e, 0, 2.6, '#0d0706') + circle(e + 2, -2, 1.7, '#fff') + line(`M${e - 9}-3q9-8 18 0`, '#1d110c', 2.4)).join('') +
    line('M-1 6q-6 13 3 15', '#9a5f3a', 2.6) + shape('M-18 30q18 7 36 0-5 18-18 18t-18-18z', '#8a2f36') + shape('M-15 31.500q15 5 30 0-1 6-15 6t-15-6z', '#fff') + circle(-47, 26, 4, '#ffd34d') + circle(47, 26, 4, '#ffd34d'));
  const nana = (x, y, s) => move(x, y, s, shape('M-19 40h38v52q-19 16-38 0z', '#cf8f6c') + shape('M-126 420V176c0-52 40-80 104-92q22 18 44 0c64 12 104 40 104 92v244z', '#1f5fae') +
    [[-46, -28, 26], [46, -28, 26], [-28, -58, 28], [28, -58, 28], [0, -70, 28], [-54, 4, 20], [54, 4, 20]].map(([a, b, r]) => circle(a, b, r, '#eceff5') + circle(a - r * 0.25, b - r * 0.3, r * 0.5, '#fff', 'opacity=".7"')).join('') +
    shape('M-46-14c0-52 92-52 92 0 0 42-22 74-46 74s-46-32-46-74z', 'url(#nskin)') + shape('M-46-16C-36-54 36-54 46-16 20-38-20-38-46-16z', '#eceff5') + circle(-28, 22, 10, '#e0705f', 'opacity=".28"') + circle(28, 22, 10, '#e0705f', 'opacity=".28"') +
    [-20, 20].map((e) => circle(e, 2, 4.6, '#26384f') + circle(e + 1.6, 0.4, 1.5, '#fff') + `<circle cx="${e}" cy="2" r="15" fill="#fff" fill-opacity=".18" stroke="#23324f" stroke-width="3.400"/>`).join('') + line('M-5 1q5-4 10 0', '#23324f', 3.4) +
    line('M-1 14q-5 9 3 11', '#c17f5c', 2.6) + shape('M-17 33q17 6 34 0-5 15-17 15T-17 33z', '#94343a') + shape('M-14 34.500q14 4 28 0-1 5-14 5t-14-5z', '#fff'));
  const kitchen = '<g filter="url(#blur)">' + rect(-20, -20, 430, 840, '#e9d9bf') + rect(30, 90, 150, 210, '#fdfdf6', 6) + rect(42, 102, 58, 186, '#a9d9ee') + rect(110, 102, 58, 186, '#bfe3ef') + circle(70, 250, 40, '#7fb56f') + circle(150, 262, 34, '#8cc07b') +
    rect(236, 170, 180, 12, '#a8784a') + [[250, '#d9653b', 44], [288, '#f2b84b', 54], [326, '#4f9a86', 40], [362, '#c04b5a', 50]].map(([x, c, h]) => rect(x, 170 - h, 28, h, c, 6)).join('') + rect(-20, 470, 430, 360, '#c9a77c') + rect(236, 290, 180, 12, '#a8784a') + circle(300, 262, 34, '#5d9b58') + rect(280, 268, 40, 24, '#e8e2d6', 5) + '</g>';
  // A round photo of someone.
  const FACES = { maya: ['#f4d9b5', maya, 0.36, 6], nana: ['#cfe6f7', nana, 0.36, 8] };
  const photoOf = (who, x, y, r) => { const [bg, draw, s, down] = FACES[who]; return inside(`p${who}${x}${y}`, `<circle cx="${x}" cy="${y}" r="${r}"/>`, rect(x - r, y - r, 2 * r, 2 * r, bg) + draw(x, y + down * r / 50, s * r / 32)); };
  const letterFace = (x, y, r, letter, color) => circle(x, y, r, color) + text(x, y + r * 0.36, letter, r, '#fff', 'middle', 700);
  const nobody = (x, y, r) => inside(`n${x}${y}`, `<circle cx="${x}" cy="${y}" r="${r}"/>`, rect(x - r, y - r, 2 * r, 2 * r, '#9aa1b0') + circle(x, y - r * 0.18, r * 0.38, '#fff') + `<ellipse cx="${x}" cy="${y + r * 0.88}" rx="${r * 0.7}" ry="${r * 0.55}" fill="#fff"/>`);

  // ---- Messages: the list ----
  const PEOPLE = {
    scam: ['?', 'Unknown number', 'Your package is stuck! Pay...', '', TIME],
    maya: ['M', 'Maya', 'Are you coming Sunday?', '', TIME],
    lee: ['L', 'Dr. Lee office', 'See you Tuesday at 9', '#33705f', '8:15'],
    tom: ['T', 'Tom next door', 'Thanks for the tomatoes', '#a8622a', 'Sunday'],
    rosa: ['R', 'Rosa', 'Call me later!', '#4c5fb0', 'Sunday'],
    club: ['B', 'Book club', 'I loved the ending!', '#8a4aa0', 'Friday'],
    sam: ['S', 'Sam', 'Good night, love you', '#c04b5a', 'Friday'],
  };
  const whoFace = (id, x, y, r) => (id === 'maya' ? photoOf('maya', x, y, r) : id === 'scam' ? nobody(x, y, r) : letterFace(x, y, r, PEOPLE[id][0], PEOPLE[id][3]));
  const ROW = 88;
  const LIST = { apple: 166, android: 130 };
  const rowBox = (phone, i) => box(0, LIST[phone] + i * ROW, W, ROW);
  const chatList = (phone, who) => {
    const all = [...who, ...['lee', 'tom', 'rosa', 'club', 'sam'].filter((id) => !who.includes(id))].slice(0, 6);
    return screen(phone, phone === 'apple' ? '#fff' : '#f7f8fd', (phone === 'apple'
      ? rect(18, 66, 62, 40, '#fff', 20, SOFT) + text(49, 92, 'Edit', 17, INK, 'middle', 600) + glass(350, 86) + mark('filter', 350, 86, INK) + text(20, 150, 'Messages', 34, INK, 'start', 700)
      : text(24, 100, 'Messages', 27, INK) + mark('search', 300, 92, INK) + photoOf('nana', 350, 90, 19)) +
      all.map((id, i) => {
        const [, name, last, , when] = PEOPLE[id];
        const y = LIST[phone] + 44 + i * ROW;
        const fresh = i < who.length && (id === 'maya' || id === 'scam');
        return whoFace(id, 52, y, 27) + (fresh ? circle(phone === 'apple' ? 13 : 366, phone === 'apple' ? y : y + 14, 5, BLUE) : '') + text(94, y - 6, name, 19, INK, 'start', 700) + text(94, y + 19, last, 16.5, fresh ? INK : GRAY, 'start', fresh ? 600 : 400) +
          text(phone === 'apple' ? 356 : 372, y - 7, when, 14, GRAY, 'end') + (phone === 'apple' ? mark('chevron', 368, y - 12, '#a2a8b4') + (i ? rect(94, y - 44, 296, 1, '#e1e4ea') : '') : '');
      }).join('') + (phone === 'apple'
      ? rect(18, 722, 290, 48, '#fff', 24, SOFT) + mark('search', 46, 746, GRAY) + text(68, 752, 'Search', 18, GRAY) + mark('mic', 282, 746, GRAY, 0.9) + glass(346, 746, 24) + mark('pencil', 346, 746, INK, 1.1)
      : rect(214, 700, 156, 60, '#c6dafb', 20, SOFT) + mark('talk', 246, 730, '#0c3a73') + text(268, 736, 'Start chat', 17.5, '#0c3a73', 'start', 700)));
  };

  // ---- Messages: one chat ----
  function chatTop(phone, id) {
    const name = PEOPLE[id][1];
    const known = id !== 'scam';
    if (phone === 'apple') {
      const wide = known ? 84 : 176;
      return glass(38, 88) + mark('back', 37, 88, INK) + whoFace(id, 195, 86, 27) + rect(195 - wide / 2, 111, wide, 27, '#fff', 13.5, SOFT) + text(189, 130, name, 15.5, INK, 'middle', 700) + mark('chevron', 195 + wide / 2 - 12, 125, GRAY, 0.8) + glass(352, 88) + mark('video', 351, 88, INK);
    }
    return mark('arrow', 30, 86, INK) + whoFace(id, 76, 86, 20) + text(106, 93, name, 20, INK) + (known ? mark('phone', 272, 86, INK) + mark('video', 318, 86, INK) : '') + mark('dots', 362, 86, INK);
  }
  const TOP = { apple: 190, android: 164 };
  const under = (phone) => text(195, TOP[phone] - 16, 'Today ' + TIME, 13, GRAY, 'middle', 600);
  const bubble = (phone, y, w, s, mine) => {
    const fill = mine ? (phone === 'apple' ? 'url(#mine)' : '#0c57a8') : (phone === 'apple' ? '#e9e9ee' : '#e0e8f7');
    const x = mine ? W - 18 - w : 18;
    const tail = phone !== 'apple' ? '' : mine ? shape(`M${W - 32} ${y + 28}c1 9 6 13 14 16-11 3-20 0-25-7z`, '#1565dd') : shape(`M32 ${y + 28}c-1 9-6 13-14 16 11 3 20 0 25-7z`, fill);
    return tail + rect(x, y, w, 44, fill, 22) + text(x + 17, y + 29, s, 18, mine ? '#fff' : INK);
  };
  const greeting = (phone) => under(phone) + bubble(phone, TOP[phone], 172, 'Hi! How are you?') + bubble(phone, TOP[phone] + 54, 232, 'Are you coming Sunday?');

  // The place where you type, with its bottom edge at y.
  const typing = (phone, y, words) => (phone === 'apple'
    ? circle(34, y - 25, 22, '#fff', SOFT) + mark('plus', 34, y - 25, GRAY) + rect(66, y - 48, 308, 46, '#fff', 23, SOFT) + text(86, y - 18, words || 'iMessage', 18, words ? INK : '#767c88') +
      (words ? rect(332, y - 42, 38, 34, 'url(#mine)', 17) + mark('up', 351, y - 25, '#fff', 0.85) : mark('mic', 350, y - 25, GRAY, 0.9))
    : rect(12, y - 52, 306, 52, '#e6ebf6', 26) + mark('plus', 38, y - 26, GRAY, 0.9) + text(60, y - 20, words || 'Text message', 18, words ? INK : GRAY) + mark('smile', 256, y - 26, GRAY) + mark('picture', 290, y - 26, GRAY) +
      circle(351, y - 26, 26, words ? '#0c57a8' : '#e6ebf6') + (words ? mark('send', 350, y - 26, '#fff') : line(`M341 ${y - 30}v8M347 ${y - 36}v20M353 ${y - 33}v14M359 ${y - 29}v6`, GRAY, 2.6)));

  // ---- The keyboard ----
  const KEYS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  const KEY_Y = 558;
  const KEY_ROW = 52;
  const keyAt = (r, i) => ({ x: (W - KEYS[r].length * 38) / 2 + i * 38 + 2.5, y: KEY_Y + r * KEY_ROW });
  const keyBox = (k) => {
    const r = KEYS.findIndex((row) => row.includes(k));
    const p = keyAt(r, KEYS[r].indexOf(k));
    return box(p.x, p.y, 33, 44);
  };
  function keyboard(phone, big) {
    const apple = phone === 'apple';
    const key = (x, y, w, fill, body) => rect(x, y + 1.5, w, 43, apple ? '#a9aeb9' : 'none', apple ? 9 : 12) + rect(x, y, w, 43, fill, apple ? 9 : 12) + body;
    const plain = apple ? '#fff' : '#fbfcff';
    const other = apple ? '#fff' : '#d3dcee';
    return rect(0, 546, W, 290, apple ? '#dfe1e8' : '#e7ecf7', apple ? 26 : 0) +
      KEYS.map((row, r) => [...row].map((k, i) => { const p = keyAt(r, i); return key(p.x, p.y, 33, plain, text(p.x + 16.5, p.y + 30, big ? k.toUpperCase() : k, 22, INK, 'middle')); }).join('')).join('') +
      key(6, KEY_Y + 2 * KEY_ROW, 46, other, move(29, KEY_Y + 2 * KEY_ROW + 21, 1, shape('M0-10L11 2H5v8H-5V2h-6z', big ? INK : 'none', `stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"`))) +
      key(338, KEY_Y + 2 * KEY_ROW, 46, other, move(361, KEY_Y + 2 * KEY_ROW + 21, 1, line('M-4-8h13V8H-4l-8-8zM-1-3l6 6M5-3l-6 6', INK, 2.2))) +
      key(6, KEY_Y + 3 * KEY_ROW, 84, other, text(48, KEY_Y + 3 * KEY_ROW + 28, apple ? '123' : '?123', 16, INK, 'middle')) + key(96, KEY_Y + 3 * KEY_ROW, 198, plain, apple ? '' : text(195, KEY_Y + 3 * KEY_ROW + 28, 'English', 14, GRAY, 'middle')) +
      key(300, KEY_Y + 3 * KEY_ROW, 84, apple ? other : '#0c57a8', move(342, KEY_Y + 3 * KEY_ROW + 21, 1, line('M9-7v7H-9m6-6l-6 6 6 6', apple ? INK : '#fff', 2.4))) +
      mark('smile', 40, 775, GRAY, 0.9) + mark('mic', 350, 775, GRAY, 0.8);
  }

  const chat = (phone, extra = '') => screen(phone, phone === 'apple' ? '#fff' : '#f7f8fd', chatTop(phone, 'maya') + greeting(phone) + (extra || typing(phone, 770)));
  const typed = (phone, words) => chat(phone, typing(phone, 538, words) + keyboard(phone, !words));
  // After sending: 0 is just sent, 1 is Maya writing back, 2 is her answer.
  const sent = (phone, stage) => {
    const y = TOP[phone] + 114;
    return chat(phone, bubble(phone, y, 66, 'Yes', true) + (stage < 2 ? text(368, y + 64, phone === 'apple' ? 'Delivered' : 'Sent', 13, GRAY, 'end', 600) : '') +
      (stage === 1 ? rect(18, y + 76, 80, 44, '#e9e9ee', 22) + [40, 58, 76].map((x, i) => circle(x, y + 98, 5, ['#8b93a1', '#6c7482', '#8b93a1'][i])).join('') : '') +
      (stage === 2 ? bubble(phone, y + 62, 224, 'Yay! I will make soup.') : '') + typing(phone, 770));
  };

  // ---- Video call ----
  const small = (x, y, w, h) => inside('self', `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22"/>`, rect(x, y, w, h, '#bcd3e6') + rect(x, y, w / 2, h, '#d3e3ef') + nana(x + w / 2, y + h * 0.52, w / 175)) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>`;
  const DARK = 'rgba(16,20,30,.62)';
  const inCall = (phone) => screen(phone, '#7d9a8c', kitchen + maya(190, 360, 1.55) + (phone === 'apple'
    ? rect(18, 62, 118, 46, DARK, 23) + photoOf('maya', 42, 85, 16) + text(66, 91, 'Maya', 17, '#fff', 'start', 700) + small(18, 590, 118, 168) +
      rect(312, 496, 64, 266, DARK, 32) + [['video', 528], ['mic', 590], ['more', 652]].map(([m, y]) => circle(344, y, 24, m === 'more' ? 'rgba(255,255,255,.2)' : '#fff') + mark(m, 344, y, m === 'more' ? '#fff' : INK, 0.85)).join('') + circle(344, 726, 26, RED) + mark('cross', 344, 726, '#fff')
    : circle(38, 86, 22, DARK) + mark('arrow', 38, 86, '#fff', 0.85) + rect(68, 64, 98, 44, DARK, 22) + photoOf('maya', 90, 86, 14) + text(112, 92, 'Maya', 16, '#fff', 'start', 700) + circle(300, 86, 22, DARK) + mark('speaker', 300, 86, '#fff', 0.85) + circle(350, 86, 22, DARK) + mark('flip', 350, 86, '#fff', 0.85) +
      small(248, 506, 122, 164) + rect(14, 690, 362, 76, 'rgba(16,20,30,.78)', 38) + [['video', 54], ['mic', 114], ['smile', 174], ['dots', 234]].map(([m, x]) => circle(x, 728, 25, 'rgba(255,255,255,.16)') + mark(m, x, 728, '#fff', 0.9)).join('') + rect(278, 702, 84, 52, RED, 26) + mark('hangup', 320, 728, '#fff')), '#fff');
  const endCallBox = (phone) => (phone === 'apple' ? box(314, 696, 60, 60) : box(274, 698, 92, 60));
  const callMenu = screen('apple', '#fff', chatTop('apple', 'maya') + greeting('apple') + typing('apple', 770) + rect(0, 0, W, H, 'rgba(12,16,24,.14)') +
    rect(134, 118, 240, 122, '#fff', 28, SOFT) + mark('phone', 166, 150, INK, 0.9) + text(194, 156, 'FaceTime Audio', 18) + rect(158, 179, 192, 1, '#dfe2e8') + mark('video', 166, 210, INK) + text(194, 216, 'FaceTime Video', 18));

  // ---- Settings ----
  const toggle = (x, y, on, phone) => (phone === 'apple' ? rect(x, y - 14, 58, 28, on ? '#34b34f' : '#dfe1e7', 14) + rect(on ? x + 22 : x + 2, y - 12, 34, 24, '#fff', 12)
    : rect(x, y - 15, 50, 30, on ? '#0c57a8' : '#d3dcee', 15) + circle(on ? x + 35 : x + 15, y, on ? 11 : 8, on ? '#fff' : GRAY));
  // Every row: name, color, symbol, small words, and what sits on the right.
  const PAGES = {
    'apple-settings': { title: 'Settings', top: 226, high: 54, rows: [['Airplane Mode', '#f08a24', 'plane', '', 'off'], ['Wi-Fi', '#2a7de1', 'wifi', 'Home'], ['Bluetooth', '#2a7de1', 'bluetooth', 'On'], null, ['General', '#8a909c', 'cog'], ['Accessibility', '#2a7de1', 'person'], ['Appearance', '#4657d6', 'sun'], ['Notifications', '#e0453a', 'bell'], ['Sounds & Haptics', '#e2466f', 'speaker']] },
    'apple-appearance': { title: 'Appearance', back: true, top: 440, high: 58, rows: [['Automatic', '', '', '', 'off'], null, ['Text Size'], ['Bold Text', '', '', '', 'off']] },
    'apple-general': { title: 'General', back: true, top: 300, high: 54, rows: [['About'], ['Software Update'], ['iPhone Storage'], null, ['AirDrop'], ['AirPlay & Continuity'], null, ['Keyboard'], ['Date & Time']] },
    'android-settings': { title: 'Settings', top: 190, high: 68, rows: [['Network & internet', '#c9defa', 'wifi', 'Mobile, Wi-Fi, hotspot'], ['Connected devices', '#cbe8ea', 'bluetooth', 'Bluetooth, pairing'], ['Apps', '#d9e7c4', 'grid', 'Recent apps, default apps'], ['Notifications', '#fbd5cb', 'bell', 'Notification history, chats'], ['Sound & vibration', '#cdebd3', 'speaker', 'Volume, ringtone, vibration'], null, ['Accessibility', '#e0d3f7', 'person', 'Display, interaction, audio'], ['Security & privacy', '#cbe8ea', 'shield', 'App security, device lock'], null, ['Location', '#fbd5cb', 'pin', 'On'], ['System', '#dde1ea', 'cog', 'Languages, time, updates'], ['About phone', '#d9e7c4', 'phone', 'Your Pixel']] },
    'android-system': { title: 'System', back: true, top: 190, high: 74, rows: [['Languages', '#c9defa', 'letters', 'English'], ['Keyboard', '#d9e7c4', 'keypad', 'On-screen keyboard'], ['Date & time', '#fbd5cb', 'sun', 'Eastern time'], null, ['Software updates', '#e0d3f7', 'down', 'Update ready'], ['Backup', '#cbe8ea', 'up', 'On']] },
    'android-net': { title: 'Network & internet', back: true, top: 190, high: 74, rows: [['Internet', '#c9defa', 'wifi', 'Networks available'], ['Calls & SMS', '#d9e7c4', 'phone', 'Sunny Mobile'], ['SIMs', '#cbe8ea', 'cell', 'Sunny Mobile'], null, ['Airplane mode', '#fbd5cb', 'plane', '', 'off'], ['Hotspot & tethering', '#e0d3f7', 'share', 'Off']] },
    'android-access': { title: 'Accessibility', back: true, top: 190, high: 74, rows: [['TalkBack', '#e0d3f7', 'talk', 'Off / Speak items on screen'], null, ['Display size and text', '#dde1ea', 'letters'], ['Color and motion', '#dde1ea', 'wand'], ['Magnification', '#fbd0dc', 'glass', 'Off / Zoom in on the screen']] },
  };
  function layout(id) {
    const page = PAGES[id];
    let y = page.top;
    const groups = [[]];
    for (const row of page.rows) {
      if (!row) { y += 20; groups.push([]); } else { groups.at(-1).push({ row, y }); y += page.high; }
    }
    return groups;
  }
  const settingsBox = (id, name, lower = 0) => { const spot = layout(id).flat().find((s) => s.row[0] === name); return box(16, spot.y - lower, 358, PAGES[id].high); };
  // change can give a row other small words, such as { 'Wi-Fi': 'Off' }.
  // lower moves a long list up, the way a finger does.
  function settings(id, change = {}, lower = 0) {
    const phone = id.split('-')[0];
    const page = PAGES[id];
    const apple = phone === 'apple';
    const mid = page.high / 2;
    const lookCard = (x, bg, ink, name, on) => rect(x, 150, 84, 158, bg, 16, SOFT) + text(x + 42, 186, TIME, 19, ink, 'middle', 600) + text(x + 42, 336, name, 15, INK, 'middle') + (on ? circle(x + 42, 360, 11, '#2a7de1') + line(`M${x + 37} 360l4 4 7-8`, '#fff', 2.4) : `<circle cx="${x + 42}" cy="360" r="10" fill="none" stroke="#a2a8b4" stroke-width="2"/>`);
    return screen(phone, apple ? '#f1f2f7' : '#f3f5fc', `<g transform="translate(0 ${-lower})">` + (page.back
      ? (apple ? glass(38, 88) + mark('back', 37, 88, INK) + text(195, 95, page.title, 19, INK, 'middle', 700) : circle(38, 88, 21, '#e2e8f5') + mark('arrow', 38, 88, INK, 0.85) + text(24, 164, page.title, 31))
      : apple ? text(20, 120, page.title, 34, INK, 'start', 700) + rect(16, 136, 358, 74, '#fff', 26) + photoOf('nana', 54, 173, 25) + text(92, 169, 'Nana', 19, INK, 'start', 700) + text(92, 191, 'Your name and photo', 14, GRAY) + mark('chevron', 352, 173, '#a2a8b4')
        : text(24, 100, page.title, 31) + photoOf('nana', 350, 90, 19) + rect(16, 122, 358, 52, '#e2e8f5', 26) + mark('search', 44, 148, GRAY) + text(68, 154, 'Search Settings', 17, GRAY)) +
      (id === 'apple-appearance' ? rect(16, 124, 358, 262, '#fff', 26) + lookCard(82, 'url(#day)', '#123a63', 'Light', true) + lookCard(224, 'url(#hill3)', '#fff', 'Dark', false) : '') +
      (id === 'apple-general' ? rect(16, 128, 358, 152, '#fff', 26) + rect(173, 144, 44, 44, '#8a909c', 12) + mark('cog', 195, 166, '#fff', 1.3) + text(195, 218, 'General', 21, INK, 'middle', 700) + text(195, 243, 'The main choices for your', 15.5, GRAY, 'middle') + text(195, 263, 'phone, such as updates.', 15.5, GRAY, 'middle') : '') +
      layout(id).map((group) => (apple ? rect(16, group[0].y, 358, group.length * page.high, '#fff', 26) : '') + group.map(({ row: [name, color, symbol, usual, right], y }, i) => {
        const more = change[name] || usual;
        const words = color ? 78 : 36;
        return (apple ? (i ? rect(words, y, 296 + 78 - words, 1, '#e4e6ec') : '') : rect(16, y + 1, 358, page.high - 3, '#fff', i === 0 || i === group.length - 1 ? 22 : 8)) +
          (color ? (apple ? rect(32, y + mid - 15, 30, 30, color, 8) + mark(symbol, 47, y + mid, '#fff', 0.78) : circle(48, y + mid, 20, color) + mark(symbol, 48, y + mid, '#2a3550', 0.85)) : '') +
          (more && !apple ? text(84, y + mid - 3, name, 18.5) + text(84, y + mid + 18, more, 14, GRAY) : text(apple ? words : 84, y + mid + 6, name, 18.5)) +
          (right ? toggle(306, y + mid, false, phone) : apple ? (more ? text(338, y + mid + 6, more, 16.5, GRAY, 'end') : '') + mark('chevron', 354, y + mid, '#a2a8b4') : '');
      }).join('')).join('') + '</g>' + (lower ? rect(0, 0, W, 52, apple ? '#f1f2f7' : '#f3f5fc') : ''));
  }

  // level goes from 0 (small words) to 1 (big words). The dot is added by the player.
  const SLIDE = { apple: { from: 108, to: 288, y: 700 }, android: { from: 138, to: 292, y: 552 } };
  const slider = (phone, level, withDot) => {
    const apple = phone === 'apple';
    const { from, to, y } = SLIDE[phone];
    const x = from + (to - from) * level;
    const size = 18 + 15 * level;
    const sample = (top) => ['Words on your', 'phone will be', 'this big.'].map((s, i) => text(40, top + i * size * 1.5, s, size)).join('');
    const track = (fy, fx, left, right) => rect(left, fy - 8, right - left, 16, '#cddaf0', 8) + rect(left, fy - 8, fx - left, 16, '#0c57a8', 8) + [0, 1, 2, 3, 4, 5].map((i) => circle(left + 12 + i * (right - left - 24) / 5, fy, 2, left + 12 + i * (right - left - 24) / 5 < fx ? '#fff' : '#0c57a8')).join('') + mark('minus', 48, fy, INK) + mark('plus', 342, fy, INK);
    return screen(phone, apple ? '#f1f2f7' : '#f3f5fc', apple
      ? glass(38, 88) + mark('back', 37, 88, INK) + text(195, 95, 'Text Size', 19, INK, 'middle', 700) + rect(16, 136, 358, 300, '#fff', 26) + sample(196) +
        rect(16, 632, 358, 128, '#fff', 26) + text(46, y + 7, 'A', 17, INK, 'middle') + text(344, y + 15, 'A', 40, INK, 'middle', 600) + rect(70, y - 3, 244, 6, '#dfe1e7', 3) + rect(70, y - 3, x - 70, 6, '#2a7de1', 3) + (withDot ? `<g transform="translate(${x - 33} ${y - 33})">${DOT}</g>` : '')
      : circle(38, 88, 21, '#e2e8f5') + mark('arrow', 38, 88, INK, 0.85) + text(24, 160, 'Display size and text', 29) + rect(16, 182, 358, 230, '#fff', 26) + text(195, 212, 'Preview', 14, GRAY, 'middle') + sample(258) +
        text(28, 446, 'Size options', 15, '#0c57a8', 'start', 600) + rect(16, 460, 358, 130, '#fff', 22) + text(34, 492, 'Font size', 18.5) + text(34, 514, 'Make text bigger or smaller', 14.5, GRAY) + track(y, x, 72, 318) + (withDot ? `<g transform="translate(${x - 33} ${y - 33})">${BAR}</g>` : '') +
        rect(16, 594, 358, 130, '#fff', 22) + text(34, 626, 'Display size', 18.5) + text(34, 648, 'Make everything bigger or smaller', 14.5, GRAY) + track(686, 170, 72, 318) + rect(166, 668, 6, 36, '#0c57a8', 3, 'stroke="#fff" stroke-width="3"'));
  };

  // ---- Small round pictures the player can drag ----
  const DOT = '<rect x="11" y="19" width="44" height="29" rx="14.500" fill="#fff" stroke="#c3c8d2" stroke-width="1.500"/><rect x="25" y="28" width="16" height="11" rx="5.500" fill="#2a7de1" fill-opacity=".35"/>';
  const BAR = '<rect x="28" y="9" width="10" height="48" rx="5" fill="#fff"/><rect x="30" y="11" width="6" height="44" rx="3" fill="#0c57a8"/>';
  const knob = (body) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 66 66"><defs>${DEFS}</defs>${body}</svg>`);
  const KNOBS = {
    dot: knob(DOT), bar: knob(BAR), yellow: knob(circle(33, 33, 15, '#ffd34d', 'stroke="#0c0e13" stroke-width="3"')),
    up: knob(circle(33, 33, 27, '#fff', 'fill-opacity=".94" stroke="#0f4c9c" stroke-width="5"') + line('M33 47V21m-11 11l11-11 11 11', '#0f4c9c', 6)),
    down: knob(circle(33, 33, 27, '#fff', 'fill-opacity=".94" stroke="#0f4c9c" stroke-width="5"') + line('M33 19v26m-11-11l11 11 11-11', '#0f4c9c', 6)),
    apple: knob(circle(33, 33, 33, '#fff') + mark('phone', 33, 33, '#27a746', 1.4)),
    android: knob(rect(0, 5, 66, 56, '#fff', 28) + mark('phone', 33, 33, '#1c7c3c', 1.2)),
  };

  // ---- Phone calls ----
  const dusk = (phone) => (phone === 'apple' ? `<g filter="url(#haze)">${rect(-60, -60, 510, 920, '#2c4a78')}${circle(40, 180, 210, '#4a5694')}${circle(370, 420, 220, '#2a6488')}${circle(120, 780, 220, '#232f5c')}</g>` : rect(0, 0, W, H, '#0e2b33'));
  const ringing = (phone) => screen(phone, '#22304a', dusk(phone) + (phone === 'apple'
    ? text(195, 116, 'mobile', 18, '#e6ebf5', 'middle', 600) + text(195, 164, 'Maya', 44, '#fff', 'middle', 700) + photoOf('maya', 195, 350, 104) +
      [['talk', 'Message', 82], ['bell', 'Remind Me', 308]].map(([m, s, x]) => circle(x, 556, 25, 'rgba(255,255,255,.18)') + mark(m, x, 556, '#fff', 0.9) + text(x, 602, s, 14, '#fff', 'middle')).join('') +
      rect(42, 632, 306, 84, 'rgba(255,255,255,.2)', 42, 'stroke="#fff" stroke-opacity=".3"') + text(222, 681, 'slide to answer', 21, '#fff', 'middle', 600)
    : text(195, 116, 'Call from', 17, '#cfe3e4', 'middle') + text(195, 164, 'Maya', 42, '#fff', 'middle') + text(195, 194, 'Mobile', 16, '#cfe3e4', 'middle') + photoOf('maya', 195, 350, 98) +
      rect(136, 560, 118, 42, '#1f434b', 21) + mark('talk', 162, 581, '#fff', 0.75) + text(180, 587, 'Message', 15.5, '#fff') + rect(24, 632, 342, 82, '#1f434b', 41) + text(92, 680, 'Decline', 18, '#ffc3bb', 'middle', 600) + text(298, 680, 'Answer', 18, '#b8f0c6', 'middle', 600)), '#fff');
  const CALL = {
    apple: [['speaker', 'Speaker', 78, 556], ['video', 'FaceTime', 195, 556], ['muted', 'Mute', 312, 556], ['more', 'More', 78, 676], ['hangup', 'End', 195, 676], ['keypad', 'Keypad', 312, 676]],
    android: [['keypad', 'Keypad', 62, 574], ['muted', 'Mute', 151, 574], ['speaker', 'Speaker', 239, 574], ['dots', 'More', 328, 574], ['hangup', 'End', 195, 706]],
  };
  const phoneCall = (phone, loud, stranger) => screen(phone, '#22304a', dusk(phone) + text(195, 110, '00:12', 18, '#dfe6f2', 'middle', 600) + text(195, 156, stranger || 'Maya', 40, '#fff', 'middle', phone === 'apple' ? 700 : 400) + (stranger ? nobody(195, 320, 92) : photoOf('maya', 195, 320, 92)) +
    (phone === 'android' ? rect(0, 512, W, 300, '#16393f', 34) : '') + CALL[phone].map(([m, name, x, y]) => {
      const on = name === 'Speaker' && loud;
      const end = name === 'End';
      if (phone === 'android') return end ? rect(x - 78, y - 34, 156, 68, '#e5645b', 34) + mark(m, x, y, '#2b0a08', 1.2) : rect(x - 36, y - 29, 72, 58, on ? '#c6e9ee' : '#0a2229', on ? 18 : 29) + mark(m, x, y, on ? '#0a2229' : '#fff') + text(x, y + 52, name, 14.5, '#e4eff0', 'middle');
      return circle(x, y, 37, end ? RED : on ? '#fff' : 'rgba(255,255,255,.18)', 'stroke="#fff" stroke-opacity=".25"') + mark(m, x, y, on ? INK : '#fff', 1.2) + text(x, y + 60, name, 15.5, '#fff', 'middle');
    }).join(''), '#fff');
  const callBox = (phone, name) => {
    const [, , x, y] = CALL[phone].find((b) => b[1] === name);
    return name === 'End' && phone === 'android' ? box(x - 82, y - 38, 164, 76) : box(x - 42, y - 40, 84, 104);
  };

  // ---- Camera. Biscuit the dog sits in a garden. ----
  const dog = '<g><rect width="390" height="560" fill="url(#day)"/><g filter="url(#blur)"><circle cx="60" cy="230" r="70" fill="#5f9f5a"/><circle cx="150" cy="210" r="60" fill="#74b169"/><circle cx="330" cy="220" r="80" fill="#5a9a58"/><path d="M0 262h390v30H0z" fill="#fff" opacity=".85"/><path d="M20 236h14v70H20zM76 236h14v70H76zM132 236h14v70h-14zM272 236h14v70h-14zM328 236h14v70h-14z" fill="#fff"/></g>' +
    '<path d="M0 290q180-26 390 0v270H0z" fill="url(#grass)"/><ellipse cx="200" cy="486" rx="130" ry="20" fill="#2f6b33" opacity=".45"/>' +
    [[40, 400, '#ffd34d'], [348, 440, '#ff8fa0'], [336, 340, '#ffd34d'], [66, 500, '#ff8fa0'], [22, 330, '#fff'], [300, 520, '#fff']].map(([x, y, c]) => [0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x}" cy="${y - 8}" rx="5" ry="8" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('') + circle(x, y, 4, '#d98a1f')).join('') +
    '<path d="M282 420q54-30 40-78" fill="none" stroke="#a9672c" stroke-width="22" stroke-linecap="round"/><path d="M108 484q-8-168 92-168t96 168z" fill="url(#fur)"/><path d="M160 484q-4-112 40-112t40 112z" fill="#fdf1df"/>' +
    '<ellipse cx="160" cy="484" rx="36" ry="17" fill="#fdf1df"/><ellipse cx="240" cy="484" rx="36" ry="17" fill="#fdf1df"/><path d="M148 484v9m12-9v10m12-10v9m56-9v9m12-9v10m12-10v9" stroke="#c9a57a" stroke-width="3" stroke-linecap="round"/><path d="M138 324q62 22 124 0l-8 24q-54 18-108 0z" fill="#d92d2d"/><circle cx="200" cy="356" r="13" fill="#ffd34d" stroke="#c98a1c" stroke-width="2"/>' +
    '<path d="M118 238c0-104 164-104 164 0 0 60-40 92-82 92s-82-32-82-92z" fill="url(#fur)"/><path d="M200 162q26 36 22 86h-44q-4-50 22-86z" fill="#fdf1df"/><ellipse cx="200" cy="278" rx="50" ry="40" fill="#fdf1df"/><path d="M134 184q-60 6-54 98 8 44 36 22 24-42 34-86zM266 184q60 6 54 98-8 44-36 22-24-42-34-86z" fill="#7f4a20"/>' +
    [168, 232].map((x) => circle(x, 236, 13, '#3a2115') + circle(x, 236, 8, '#0f0806') + circle(x + 4, 231, 4, '#fff') + circle(x - 4, 241, 2, '#fff', 'opacity=".6"')).join('') +
    '<ellipse cx="200" cy="260" rx="17" ry="12" fill="#17110f"/><ellipse cx="195" cy="256" rx="6" ry="3" fill="#fff" opacity=".4"/><path d="M184 296q2 40 16 40t16-40z" fill="#ec7f8c"/><path d="M200 298v24" stroke="#c9566a" stroke-width="3" stroke-linecap="round"/><path d="M200 272v18m-28 2q14 16 28-2 14 18 28 2" fill="none" stroke="#17110f" stroke-width="5" stroke-linecap="round"/></g>';
  const crop = (x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 390 560" preserveAspectRatio="xMidYMid slice">${dog}</svg>`;
  const CAMERA = { apple: { small: [52, 736], shot: [195, 652] }, android: { small: [78, 640], shot: [195, 640] } };
  const cameraApp = (phone, taken) => {
    const apple = phone === 'apple';
    const [sx, sy] = CAMERA[phone].small;
    const [cx, cy] = CAMERA[phone].shot;
    const r = 25;
    const plate = apple ? `<circle cx="${sx}" cy="${sy}" r="${r}"/>` : `<rect x="${sx - r}" y="${sy - r}" width="50" height="50" rx="14"/>`;
    const zoom = (y, c) => ['.5', '1×', '2'].map((s, i) => { const x = 153 + i * 42; return circle(x, y, i === 1 ? 17 : 14, i === 1 ? c : 'rgba(10,12,18,.5)') + text(x, y + 5, s, 13.5, i === 1 && !apple ? '#0c3a73' : i === 1 ? '#ffd34d' : '#fff', 'middle', 700); }).join('');
    return screen(phone, '#07090d', crop(0, 58, 390, apple ? 540 : 508) + zoom(apple ? 566 : 534, apple ? 'rgba(10,12,18,.72)' : '#c9defa') +
      circle(cx, cy, 37, 'none', 'stroke="#fff" stroke-width="4"') + circle(cx, cy, 30, '#fff') +
      `<g fill="#2b2f39">${plate}</g>` + (taken ? inside('tiny', plate, crop(sx - 26, sy - 28, 52, 62)) : '') + `<g fill="none" stroke="#fff" stroke-width="2.500">${plate}</g>` +
      (apple ? rect(102, 712, 186, 48, '#23262e', 24) + rect(194, 716, 90, 40, '#3c404b', 20) + text(148, 741, 'VIDEO', 14.5, '#fff', 'middle', 700) + text(239, 741, 'PHOTO', 14.5, '#ffd34d', 'middle', 700) + circle(338, 736, 25, '#23262e') + mark('flip', 338, 736, '#fff')
        : rect(287, 615, 50, 50, '#23262e', 14) + mark('flip', 312, 640, '#fff') + text(74, 711, 'Portrait', 15, '#fff', 'middle') + rect(157, 692, 76, 30, '#c9defa', 15) + text(195, 712, 'Photo', 15, '#0c3a73', 'middle', 700) + text(318, 711, 'Night Sight', 15, '#fff', 'middle') +
          rect(144, 734, 102, 44, '#23262e', 22) + circle(170, 756, 18, '#7db4f8') + move(170, 755, 0.55, APPS.Camera[2].replaceAll('#23262e', '#0c3a73')) + mark('video', 222, 756, '#fff', 0.7)), '#fff');
  };
  const smallBox = (phone) => { const [x, y] = CAMERA[phone].small; return box(x - 32, y - 32, 64, 64); };
  const shotBox = (phone) => { const [x, y] = CAMERA[phone].shot; return box(x - 43, y - 43, 86, 86); };
  const photo = (phone) => screen(phone, '#fff', crop(0, 130, 390, 560) + glass(38, 88) + mark('back', 37, 88, INK) + rect(130, 66, 130, 44, '#fff', 22, SOFT) + text(195, 85, 'Today', 14.5, INK, 'middle', 700) + text(195, 102, TIME, 12.5, GRAY, 'middle') + glass(352, 88) + mark('more', 352, 88, INK) +
    [['share', 60], ['heart', 195], ['bin', 330]].map(([m, x]) => glass(x, 738, 27) + mark(m, x, 738, m === 'heart' ? RED : INK, 1.05)).join(''));

  // ---- The made-up scam text ----
  const scamText = (phone) => {
    const y = TOP[phone];
    const fill = phone === 'apple' ? '#e9e9ee' : '#e0e8f7';
    return under(phone) + rect(18, y, 306, 166, fill, 24) + ['Your package is stuck!', 'Pay $1.99 in the next hour', 'or we will throw it away.'].map((s, i) => text(36, y + 36 + i * 28, s, 18)).join('') + text(36, y + 138, 'Tap here to pay now', 18, BLUE, 'start', 700) + rect(36, y + 143, 172, 2, BLUE);
  };
  const scamChat = (phone, extra = '') => screen(phone, phone === 'apple' ? '#fff' : '#f7f8fd', chatTop(phone, 'scam') + scamText(phone) + typing(phone, 770) + extra);
  const contactPage = (phone, extra = '') => {
    const apple = phone === 'apple';
    const rows = apple ? [['Hide Alerts', INK, 1], ['Send Read Receipts', INK, 1], ['Share My Location', BLUE], ['Block Caller', '#c02626']] : [['Notifications', INK, 0, 'bell'], ['Add contact', INK, 0, 'plus'], ['Search conversation', INK, 0, 'search'], ['Block & report spam', '#c02626', 0, 'block']];
    return screen(phone, apple ? '#f1f2f7' : '#f3f5fc', (apple ? glass(38, 88) + mark('back', 37, 88, INK) : mark('arrow', 32, 88, INK)) + nobody(195, 122, 46) + text(195, 200, 'Unknown number', 24, INK, 'middle', 700) +
      ['phone', 'video', apple ? 'person' : 'search'].map((m, i) => circle(127 + i * 68, 242, 24, apple ? '#fff' : '#dbe6f8') + mark(m, 127 + i * 68, 242, apple ? BLUE : INK, 0.85)).join('') +
      rows.map(([s, c, t, m], i) => rect(16, 290 + i * 76, 358, 66, '#fff', 24) + (m ? mark(m, 46, 323 + i * 76, c) : '') + text(m ? 74 : 36, 330 + i * 76, s, 19, c, 'start', c === INK ? 400 : 700) + (t ? toggle(300, 323 + i * 76, false, phone) : '')).join('') + extra);
  };
  const blockBox = box(16, 518, 358, 66);
  const shade = rect(0, 0, W, H, 'rgba(12,16,24,.42)');
  const appleSure = contactPage('apple', shade + rect(24, 556, 342, 212, '#fff', 38, SOFT) + text(195, 596, 'You will not get calls or', 17, GRAY, 'middle') + text(195, 620, 'texts from this number.', 17, GRAY, 'middle') +
    rect(42, 644, 306, 50, '#fbe3e3', 25) + text(195, 676, 'Block Caller', 19, '#c02626', 'middle', 700) + rect(42, 702, 306, 50, '#eceef3', 25) + text(195, 734, 'Cancel', 19, INK, 'middle', 600));
  const androidMenu = scamChat('android', rect(176, 66, 200, 200, '#fff', 18, SOFT) + ['Details', 'Search', 'Archive', 'Delete'].map((s, i) => text(200, 101 + i * 46, s, 19)).join(''));
  const androidSure = contactPage('android', shade + rect(30, 284, 330, 234, '#eef2fc', 32, SOFT) + text(58, 336, 'Block & report spam?', 24, INK) + text(58, 378, 'You will not get calls or', 17, GRAY) + text(58, 402, 'texts from this number.', 17, GRAY) +
    text(228, 480, 'Cancel', 18, '#0c57a8', 'middle', 700) + rect(276, 452, 66, 46, '#0c57a8', 23) + text(309, 481, 'OK', 18, '#fff', 'middle', 700));

  // The little picture on the game button: a text with a warning sign.
  const gameArt = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 110"><defs>${DEFS}</defs>` + rect(8, 12, 96, 46, '#fff', 20, SOFT) + shape('M22 50l-6 18 22-10z', '#fff') + rect(24, 26, 62, 6, '#b9c3d6', 3) + rect(24, 39, 40, 6, '#5c9bee', 3) +
    circle(100, 62, 30, 'rgba(220,238,255,.75)', 'stroke="#10233f" stroke-width="8"') + line('M122 84l18 18', '#10233f', 12) + rect(96, 44, 8, 22, RED, 4) + circle(100, 76, 5, RED) + '</svg>');

  // One app icon by itself, for the first page.
  const chip = (name) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-36 -36 72 72"><defs>${DEFS}</defs>${icon('apple', name, 0, 0)}</svg>`);

  // draw-more.js uses the same tools for the newer lessons.
  PT.kit = { W, H, INK, GRAY, BLUE, RED, TIME, SHORT_DAY, SOFT, TOP, APPS, rect, circle, shape, line, text, move, inside, screen, homeBody, icon, mark, glass, toggle, photoOf, letterFace, nobody, chat, chatTop, bubble, typing, keyboard, crop, DOT, BAR };
  PT.draw = { chip, box, at, appBox, rowBox, settingsBox, home, chatList, chat, typed, sent, inCall, endCallBox, callMenu, settings, slider, SLIDE, KNOBS, keyBox, ringing, phoneCall, callBox, cameraApp, smallBox, shotBox, photo, scamChat, contactPage, blockBox, appleSure, androidMenu, androidSure, gameArt };
})();
