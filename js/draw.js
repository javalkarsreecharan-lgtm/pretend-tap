// Drawing tools for the pretend phone screens. Everything is our own
// drawing. No real app pictures or company logos are used.
(function () {
  const W = 390;
  const H = 800;
  const INK = '#15181e';
  const GRAY = '#5b6270';
  const BLUE = '#1f66c7';
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rect = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const line = (d, color, width = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const text = (x, y, s, size = 20, fill = INK, anchor = 'start', weight = 400) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;

  // The pretend phones show the real time and date.
  const now = new Date();
  const TIME = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`;
  const TODAY = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  // The bits at the very top and bottom that make each phone look right.
  const TRIM = {
    apple: (c) => text(66, 38, TIME, 18, c, 'middle', 700) + rect(134, 14, 122, 34, '#000', 17) + rect(326, 24, 30, 15, c, 5) + rect(130, 787, 130, 5, c, 3),
    android: (c) => text(24, 36, TIME, 16, c, 'start', 700) + circle(195, 30, 11, '#000') + rect(350, 21, 11, 19, c, 3) + rect(145, 788, 100, 4, c, 2),
  };
  const screen = (phone, bg, body, trim = INK) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${phone === 'apple' ? '-apple-system, Helvetica Neue' : 'Roboto'}, Helvetica, Arial, sans-serif">` +
    '<defs><linearGradient id="a" x2=".6" y2="1"><stop stop-color="#7fb6f2"/><stop offset=".55" stop-color="#b9a5ec"/><stop offset="1" stop-color="#f3b7a6"/></linearGradient>' +
    '<linearGradient id="g" x2=".4" y2="1"><stop stop-color="#123c4a"/><stop offset=".6" stop-color="#2b7f78"/><stop offset="1" stop-color="#d7dc9b"/></linearGradient></defs>' +
    rect(0, 0, W, H, bg) + body + TRIM[phone](trim) + '</svg>');

  // Turn a box in drawing units into parts of the picture (0 to 1).
  const box = (x, y, w, h) => ({ x: x / W, y: y / H, w: w / W, h: h / H });

  // App symbols, drawn around a middle point.
  const SYMBOLS = {
    Messages: ['#25a244', (x, y) => `<ellipse cx="${x}" cy="${y - 2}" rx="19" ry="15" fill="#fff"/>` + shape(`M${x - 12} ${y + 5}l-3 13 13-6z`, '#fff')],
    Phone: ['#1d8f4e', (x, y) => line(`M${x - 11} ${y - 13}c-3 14 10 27 24 24`, '#fff', 8)],
    Mail: ['#2a7de1', (x, y) => rect(x - 18, y - 12, 36, 25, '#fff', 4) + line(`M${x - 15} ${y - 8}l15 12 15-12`, '#2a7de1', 3)],
    Music: ['#c93657', (x, y) => line(`M${x - 7} ${y + 11}v-22l17-4v21`, '#fff', 4) + circle(x - 11, y + 12, 6, '#fff') + circle(x + 6, y + 7, 6, '#fff')],
    Web: ['#c4622d', (x, y) => circle(x, y, 17, '#fff') + line(`M${x - 17} ${y}h34M${x} ${y - 17}c-10 11-10 23 0 34 10-11 10-23 0-34`, '#c4622d', 2.5)],
    Photos: ['#a63d86', (x, y) => rect(x - 18, y - 14, 36, 28, '#fff', 4) + shape(`M${x - 14} ${y + 10}l10-13 8 8 5-5 6 10z`, '#a63d86') + circle(x + 9, y - 6, 3.5, '#a63d86')],
    Camera: ['#454c59', (x, y) => rect(x - 19, y - 11, 38, 26, '#fff', 6) + rect(x - 7, y - 16, 14, 8, '#fff', 3) + circle(x, y + 2, 8, '#454c59')],
    Clock: ['#15181e', (x, y) => circle(x, y, 18, '#fff') + line(`M${x} ${y - 10}V${y}l8 5`, '#15181e', 3)],
    Calendar: ['#bf3f2a', (x, y) => rect(x - 17, y - 16, 34, 33, '#fff', 5) + rect(x - 17, y - 16, 34, 9, '#f6cfc6', 4) + text(x, y + 12, String(now.getDate()), 17, '#bf3f2a', 'middle', 700)],
    Weather: ['#2679bd', (x, y) => circle(x + 7, y - 6, 10, '#ffdc7a') + rect(x - 19, y, 36, 15, '#fff', 8) + circle(x - 5, y, 9, '#fff')],
    Maps: ['#4f8537', (x, y) => circle(x, y - 5, 11, '#fff') + shape(`M${x - 9} ${y + 1}h18l-9 17z`, '#fff') + circle(x, y - 5, 4, '#4f8537')],
    Notes: ['#a8780c', (x, y) => rect(x - 14, y - 17, 28, 34, '#fff', 4) + line(`M${x - 7} ${y - 7}h14M${x - 7} ${y}h14M${x - 7} ${y + 7}h8`, '#a8780c', 2.5)],
    Settings: ['#646b78', (x, y) => Array.from({ length: 8 }, (_, i) => `<rect x="${x - 4}" y="${y - 19}" width="8" height="12" rx="2" fill="#fff" transform="rotate(${i * 45} ${x} ${y})"/>`).join('') + circle(x, y, 13, '#fff') + circle(x, y, 6, '#646b78')],
  };

  // Home screens. Apple icons are rounded squares, Android icons are round.
  const COLUMNS = [62, 151, 239, 328];
  const GRID = ['Calendar', 'Photos', 'Clock', 'Weather', 'Maps', 'Notes', 'Music', 'Settings'];
  const BOTTOM = { apple: ['Phone', 'Mail', 'Messages', 'Camera'], android: ['Phone', 'Messages', 'Web', 'Camera'] };
  function spotOf(phone, name) {
    const low = BOTTOM[phone].indexOf(name);
    if (low >= 0) return { cx: COLUMNS[low], cy: phone === 'apple' ? 722 : 652 };
    const i = GRID.indexOf(name);
    return { cx: COLUMNS[i % 4], cy: (phone === 'apple' ? 128 : 330) + Math.floor(i / 4) * 112 };
  }
  function icon(phone, name, labelled) {
    const { cx, cy } = spotOf(phone, name);
    const [color, symbol] = SYMBOLS[name];
    return (phone === 'apple' ? rect(cx - 32, cy - 32, 64, 64, color, 16) : circle(cx, cy, 32, color)) + symbol(cx, cy) +
      (labelled ? text(cx, cy + 53, name, 14, '#fff', 'middle', 700) : '');
  }
  const home = (phone) => screen(phone, phone === 'apple' ? 'url(#a)' : 'url(#g)',
    (phone === 'apple' ? rect(14, 674, 362, 98, 'rgba(255,255,255,.38)', 34)
      : text(28, 150, TIME, 64, '#fff') + text(30, 184, TODAY, 18, '#fff') + rect(24, 712, 342, 52, '#eef3ea', 26) + circle(52, 737, 7, 'none') + line('M58 744l6 6M61 737a8 8 0 1 1-16 0 8 8 0 0 1 16 0', GRAY, 3) + text(80, 744, 'Search', 18, GRAY)) +
    GRID.map((n) => icon(phone, n, true)).join('') + BOTTOM[phone].map((n) => icon(phone, n, false)).join(''), '#fff');
  const appBox = (phone, name) => {
    const { cx, cy } = spotOf(phone, name);
    return box(cx - 38, cy - 38, 76, GRID.includes(name) ? 98 : 76);
  };

  const face = (x, y, r, letter, color) => circle(x, y, r, color) + text(x, y + r * 0.36, letter, r, '#fff', 'middle', 700);
  const camera = (x, y, c) => rect(x - 14, y - 9, 20, 18, c, 5) + shape(`M${x + 8} ${y - 2}l8-6v16l-8-6z`, c);
  const dots = (x, y, c) => [-8, 0, 8].map((d) => circle(x, y + d, 3, c)).join('');
  const back = (x, y, c) => line(`M${x + 4} ${y - 9}l-9 9 9 9`, c, 3.5);

  const PEOPLE = {
    scam: ['?', 'Unknown number', 'Your package is stuck! Pay...', '#646b78'],
    maya: ['M', 'Maya', 'Are you coming Sunday?', '#a63d86'],
    lee: ['D', 'Dr. Lee office', 'See you Tuesday at 9', '#33705f'],
    tom: ['T', 'Tom next door', 'Thanks for the tomatoes', '#8a5a24'],
    rosa: ['R', 'Rosa', 'Call me later!', '#4c5fb0'],
  };
  // The list of chats. Row number i sits at rowBox(i).
  const ROW = 88;
  const rowBox = (i) => box(0, 142 + i * ROW, W, ROW);
  const chatList = (phone, who) => screen(phone, '#fff',
    (phone === 'apple' ? text(20, 120, 'Messages', 33, INK, 'start', 700) : text(24, 112, 'Messages', 27)) +
    who.map((id, i) => {
      const [letter, name, last, color] = PEOPLE[id];
      const y = 186 + i * ROW;
      return face(48, y, 26, letter, color) + text(90, y - 5, name, 20, INK, 'start', 700) + text(90, y + 20, last, 16.5, GRAY) +
        (phone === 'apple' ? rect(90, y + 43, 300, 1, '#d5d8de') + line(`M366 ${y - 12}l6 6-6 6`, '#9aa1ad', 2.5) : '');
    }).join('') + (phone === 'android' ? rect(218, 704, 150, 56, '#c9defa', 18) + text(293, 739, 'Start chat', 18, '#0c3a73', 'middle', 700) : ''));

  // The top of an open chat.
  function chatTop(phone, id) {
    const [letter, name, , color] = PEOPLE[id];
    const known = id !== 'scam';
    if (phone === 'apple') {
      return rect(0, 0, W, 158, '#f5f6f8') + circle(36, 88, 21, '#fff') + back(37, 88, INK) + face(195, 88, 26, letter, color) +
        rect(195 - (known ? 48 : 98), 118, known ? 96 : 196, 28, '#fff', 14) + text(188, 138, name, 17, INK, 'middle', 700) + line(`M${known ? 222 : 275} 127l5 5-5 5`, GRAY, 2.5) +
        circle(352, 88, 21, '#fff') + camera(352, 88, INK);
    }
    return rect(0, 0, W, 118, '#eef2fa') + line('M40 84H22m8-8-8 8 8 8', INK, 3) + face(76, 84, 20, letter, color) + text(106, 91, name, 20) + (known ? camera(312, 84, INK) : '') + dots(362, 84, INK);
  }
  const TOP = { apple: 176, android: 140 };
  const bubble = (phone, y, w, s, mine) => {
    const fill = mine ? (phone === 'apple' ? '#1f6fe0' : '#0c57a8') : (phone === 'apple' ? '#e6e7ec' : '#dfe7f5');
    const x = mine ? W - 16 - w : 16;
    return rect(x, y, w, 44, fill, 22) + text(x + 17, y + 29, s, 18, mine ? '#fff' : INK);
  };
  const greeting = (phone) => bubble(phone, TOP[phone], 176, 'Hi! How are you?') + bubble(phone, TOP[phone] + 52, 230, 'Are you coming Sunday?');

  // The place where you type, with its bottom edge at y.
  function typing(phone, y, words) {
    const send = words ? (phone === 'apple'
      ? circle(352, y - 24, 18, '#1f6fe0') + line(`M352 ${y - 16}v-16m-7 7 7-7 7 7`, '#fff', 3)
      : circle(354, y - 25, 24, '#0c57a8') + shape(`M344 ${y - 36}l24 11-24 11 3-11z`, '#fff')) : '';
    const empty = phone === 'apple' ? 'iMessage' : 'Text message';
    return (phone === 'apple' ? circle(32, y - 24, 19, '#e6e7ec') + line(`M32 ${y - 32}v16m-8-8h16`, GRAY, 3) : '') +
      `<rect x="${phone === 'apple' ? 60 : 14}" y="${y - 48}" width="${phone === 'apple' ? 314 : 306}" height="48" rx="24" fill="${phone === 'apple' ? '#fff' : '#eef2fa'}" stroke="${phone === 'apple' ? '#b9bec8' : '#eef2fa'}" stroke-width="2"/>` +
      text(phone === 'apple' ? 80 : 36, y - 17, words || empty, 18, words ? INK : GRAY) + send;
  }
  const keyboard = (phone, big) => rect(0, 548, W, 252, phone === 'apple' ? '#d3d6dd' : '#e4e8f0') + ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((row, r) => {
    const start = (W - row.length * 38) / 2;
    return [...row].map((k, i) => rect(start + i * 38 + 2, 560 + r * 54, 34, 45, '#fff', phone === 'apple' ? 6 : 10) + text(start + i * 38 + 19, 589 + r * 54, big ? k.toUpperCase() : k, 20, INK, 'middle')).join('');
  }).join('') + rect(98, 724, 194, 45, '#fff', phone === 'apple' ? 6 : 22) + text(195, 752, 'space', 16, INK, 'middle');

  // Where is one key of the keyboard?
  const keyBox = (k) => {
    const r = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].findIndex((row) => row.includes(k));
    const row = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'][r];
    return box((W - row.length * 38) / 2 + row.indexOf(k) * 38 + 2, 560 + r * 54, 34, 45);
  };

  const chat = (phone, extra = '') => screen(phone, '#fff', chatTop(phone, 'maya') + greeting(phone) + (extra || typing(phone, 766)));
  const typed = (phone, words) => chat(phone, typing(phone, 540, words) + keyboard(phone, !words));
  // After sending: 0 is just sent, 1 is Maya writing back, 2 is her answer.
  const sent = (phone, stage) => {
    const y = TOP[phone] + 112;
    return chat(phone, bubble(phone, y, 66, 'Yes', true) + (stage < 2 ? text(370, y + 64, phone === 'apple' ? 'Delivered' : 'Sent', 14, GRAY, 'end') : '') +
      (stage === 1 ? rect(16, y + 76, 78, 44, '#e6e7ec', 22) + [38, 55, 72].map((x, i) => circle(x, y + 98, 5, ['#8b93a1', '#6c7482', '#8b93a1'][i])).join('') : '') +
      (stage === 2 ? bubble(phone, y + 60, 222, 'Yay! I will make soup.') : '') + typing(phone, 766));
  };

  // A person, for video calls.
  const person = (x, y, s, skin, hair, shirt) => circle(x, y - 6 * s, 56 * s, hair) + shape(`M${x - 100 * s} ${y + 190 * s}c0-${150 * s} ${200 * s}-${150 * s} ${200 * s} 0z`, shirt) + rect(x - 16 * s, y + 30 * s, 32 * s, 46 * s, skin, 14 * s) +
    `<ellipse cx="${x}" cy="${y + 6 * s}" rx="${44 * s}" ry="${52 * s}" fill="${skin}"/>` + circle(x - 16 * s, y, 5 * s, INK) + circle(x + 16 * s, y, 5 * s, INK) + line(`M${x - 17 * s} ${y + 22 * s}q${17 * s} ${18 * s} ${34 * s} 0`, INK, 4 * s);
  const callButton = (x, color, mark) => circle(x, 706, 32, color) + mark;
  const hangUp = (x, y, c = '#fff') => line(`M${x - 13} ${y + 5}c4-11 22-11 26 0`, c, 8);
  const inCall = (phone) => screen(phone, '#7d9a8c', person(195, 330, 1.55, '#c68a62', '#2c1c14', '#a63d86') + rect(0, 634, W, 166, 'rgba(12,16,24,.82)') +
    rect(262, 66, 106, 150, '#d9c9a8', 18) + person(315, 128, 0.42, '#e0b08f', '#d8d8d8', '#1f66c7') +
    callButton(74, '#4b5260', camera(74, 706, '#fff')) + callButton(195, '#4b5260', rect(189, 688, 12, 22, '#fff', 6) + line('M183 704a12 12 0 0 0 24 0M195 716v7', '#fff', 3)) +
    callButton(316, '#cf2e2e', phone === 'apple' ? line('M307 697l18 18m0-18-18 18', '#fff', 5) : hangUp(316, 704)) +
    ['Camera', 'Mute', 'End'].map((s, i) => text(74 + i * 121, 760, s, 15, '#fff', 'middle')).join(''), '#fff');
  const callMenu = screen('apple', '#fff', chatTop('apple', 'maya') + greeting('apple') + typing('apple', 766) + rect(0, 0, W, H, 'rgba(12,16,24,.18)') +
    rect(142, 116, 232, 116, '#fff', 24) + text(196, 152, 'FaceTime Audio', 18) + line('M162 140c-2 9 7 18 16 16', INK, 5) + rect(160, 174, 196, 1, '#d5d8de') + camera(170, 204, INK) + text(196, 210, 'FaceTime Video', 18));

  // Settings pages.
  function settings(phone, title, rows) {
    return screen(phone, phone === 'apple' ? '#f0f1f5' : '#f4f6fc', text(20, 118, title, phone === 'apple' ? 31 : 28, INK, 'start', phone === 'apple' ? 700 : 400) + rows.map(([name, color], i) => {
      const y = 150 + i * 76;
      return rect(14, y, 362, 68, '#fff', phone === 'apple' ? 20 : 16) + (color ? (phone === 'apple' ? rect(30, y + 17, 34, 34, color, 9) : circle(47, y + 34, 18, color)) : '') +
        text(color ? 80 : 32, y + 41, name, 19) + (phone === 'apple' ? line(`M350 ${y + 27}l7 7-7 7`, '#9aa1ad', 3) : '');
    }).join(''));
  }
  const settingsBox = (i) => box(14, 150 + i * 76, 362, 68);
  // level goes from 0 (small words) to 1 (big words). The dot is added by the player.
  const slider = (phone, level, withDot) => {
    const size = 18 + 15 * level;
    const x = 148 + 148 * level;
    return screen(phone, phone === 'apple' ? '#f0f1f5' : '#f4f6fc', text(20, 118, phone === 'apple' ? 'Text Size' : 'Display size & text', 26, INK, 'start', 700) +
      rect(14, 146, 362, 260, '#fff', 20) + ['Words on your', 'phone will be', 'this big.'].map((s, i) => text(36, 200 + i * size * 1.6, s, size)).join('') +
      (phone === 'android' ? text(28, 476, 'Font size', 19, INK, 'start', 700) : '') + rect(14, 500, 362, 124, '#fff', 20) +
      text(44, 570, 'A', 18, INK, 'middle') + rect(74, 560, 222, 5, '#a7adb9', 3) + rect(74, 560, x - 74, 5, BLUE, 3) + (withDot ? circle(x, 562, 17, BLUE) : '') + text(338, 578, 'A', 44, INK, 'middle', 700));
  };

  // Small round pictures the player can drag.
  const knob = (body) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 66 66">${body}</svg>`);
  const handset = (x, y, c) => line(`M${x - 11} ${y - 13}c-3 14 10 27 24 24`, c, 8);
  const KNOBS = { dot: knob(circle(33, 33, 17, BLUE)), apple: knob(circle(33, 33, 33, '#fff') + handset(32, 35, '#1d8f4e')), android: knob(circle(33, 33, 33, '#1d8f4e') + handset(32, 35, '#fff')) };
  const at = (x, y) => ({ x: x / W, y: y / H });

  // Someone is calling, and the phone is locked.
  const ringing = (phone) => screen(phone, phone === 'apple' ? 'url(#a)' : 'url(#g)', rect(0, 0, W, H, 'rgba(12,16,24,.45)') +
    text(195, 122, phone === 'apple' ? 'mobile' : 'Call from', 19, '#fff', 'middle') + text(195, 172, 'Maya', 46, '#fff', 'middle', 700) +
    circle(195, 355, 104, '#f6e7d2') + `<clipPath id="m"><circle cx="195" cy="355" r="100"/></clipPath><g clip-path="url(#m)">` + person(195, 326, 0.98, '#c68a62', '#2c1c14', '#a63d86') + '</g>' +
    rect(44, 632, 302, 82, 'rgba(255,255,255,.28)', 41) + (phone === 'apple'
      ? text(218, 679, 'slide to answer', 21, '#fff', 'middle')
      : text(62, 679, 'Decline', 17, '#fff') + text(328, 679, 'Answer', 17, '#fff', 'end')), '#fff');

  // Talking on the phone. The Speaker button turns white when it is on.
  const CALL = {
    apple: [['Speaker', 78, 540], ['FaceTime', 195, 540], ['Mute', 312, 540], ['Add', 78, 660], ['End', 195, 660], ['Keypad', 312, 660]],
    android: [['Keypad', 60, 560], ['Mute', 150, 560], ['Speaker', 240, 560], ['More', 330, 560], ['End', 195, 690]],
  };
  const MARKS = {
    Speaker: (x, y, c) => shape(`M${x - 14} ${y - 5}h7l9-8v26l-9-8h-7z`, c) + line(`M${x + 8} ${y - 7}q6 7 0 14M${x + 14} ${y - 12}q10 12 0 24`, c, 3),
    FaceTime: (x, y, c) => camera(x, y, c),
    Mute: (x, y, c) => rect(x - 6, y - 16, 12, 20, c, 6) + line(`M${x - 11} ${y - 1}a11 11 0 0 0 22 0M${x} ${y + 10}v6`, c),
    Add: (x, y, c) => line(`M${x} ${y - 12}v24M${x - 12} ${y}h24`, c, 4),
    Keypad: (x, y, c) => [-10, 0, 10].map((dx) => [-10, 0, 10].map((dy) => circle(x + dx, y + dy, 3, c)).join('')).join(''),
    More: (x, y, c) => dots(x, y, c),
    End: (x, y, c) => hangUp(x, y, c),
  };
  const phoneCall = (phone, loud) => screen(phone, phone === 'apple' ? '#38506b' : '#173f42', text(195, 118, '0:12', 19, '#fff', 'middle') + text(195, 162, 'Maya', 38, '#fff', 'middle', 700) +
    circle(195, 320, 94, '#f6e7d2') + `<clipPath id="m"><circle cx="195" cy="320" r="90"/></clipPath><g clip-path="url(#m)">` + person(195, 294, 0.88, '#c68a62', '#2c1c14', '#a63d86') + '</g>' +
    CALL[phone].map(([name, x, y]) => {
      const on = name === 'Speaker' && loud;
      const wide = name === 'End' && phone === 'android';
      return (wide ? rect(x - 80, y - 34, 160, 68, '#cf2e2e', 34) : circle(x, y, 34, name === 'End' ? '#cf2e2e' : on ? '#fff' : 'rgba(255,255,255,.2)')) +
        MARKS[name](x, y, on ? INK : '#fff') + text(x, y + 56, name, 16, '#fff', 'middle');
    }).join(''), '#fff');
  const callBox = (phone, name) => {
    const [, x, y] = CALL[phone].find((b) => b[0] === name);
    return name === 'End' && phone === 'android' ? box(x - 84, y - 38, 168, 100) : box(x - 40, y - 38, 80, 100);
  };

  // Biscuit the dog, in a garden.
  const dog = '<g><rect width="390" height="500" fill="#a9d7f2"/><circle cx="318" cy="74" r="36" fill="#ffe08a"/><path d="M0 250q100-46 200-14t190-12v276H0z" fill="#8cc26b"/><path d="M0 330q120-34 390 6v164H0z" fill="#6fae55"/>' +
    '<g fill="#fff"><circle cx="48" cy="380" r="9"/><circle cx="350" cy="410" r="9"/><circle cx="330" cy="318" r="7"/></g><g fill="#e8b400"><circle cx="48" cy="380" r="4"/><circle cx="350" cy="410" r="4"/><circle cx="330" cy="318" r="3"/></g>' +
    '<path d="M282 400q52-30 40-74" fill="none" stroke="#b9763a" stroke-width="20" stroke-linecap="round"/><path d="M112 470q-8-160 84-160t96 160z" fill="#c98645"/><path d="M160 470q-4-110 38-110t40 110z" fill="#fbeedb"/>' +
    '<ellipse cx="160" cy="470" rx="34" ry="17" fill="#fbeedb"/><ellipse cx="238" cy="470" rx="34" ry="17" fill="#fbeedb"/><path d="M140 312h118l-10 26h-98z" fill="#cf2e2e"/><circle cx="199" cy="344" r="12" fill="#ffd34d"/>' +
    '<circle cx="199" cy="232" r="82" fill="#c98645"/><path d="M132 176q-58 10-50 96 6 40 34 20 22-40 34-84zM266 176q58 10 50 96-6 40-34 20-22-40-34-84z" fill="#8b5425"/><path d="M199 152q22 40 18 72h-36q-4-32 18-72z" fill="#fbeedb"/><ellipse cx="199" cy="262" rx="46" ry="36" fill="#fbeedb"/>' +
    '<circle cx="168" cy="220" r="10" fill="#15181e"/><circle cx="230" cy="220" r="10" fill="#15181e"/><circle cx="171" cy="217" r="3" fill="#fff"/><circle cx="233" cy="217" r="3" fill="#fff"/><ellipse cx="199" cy="244" rx="15" ry="11" fill="#15181e"/><path d="M185 280q14 40 28 0z" fill="#e2747f"/><path d="M199 254v16m-26 2q14 18 26 0 12 18 26 0" fill="none" stroke="#15181e" stroke-width="5" stroke-linecap="round"/></g>';
  const cameraApp = (phone, taken) => screen(phone, '#0b0d12', `<svg x="0" y="76" width="390" height="500" viewBox="0 0 390 500">${dog}</svg>` +
    (phone === 'apple' ? rect(98, 596, 194, 34, '#22262f', 17) + text(148, 619, 'VIDEO', 15, '#fff', 'middle', 700) + text(240, 619, 'PHOTO', 15, '#ffd34d', 'middle', 700)
      : rect(108, 742, 86, 34, '#c9defa', 17) + text(151, 765, 'Photo', 16, '#0c3a73', 'middle', 700) + text(238, 765, 'Video', 16, '#fff', 'middle')) +
    circle(195, 684, 41, '#fff') + circle(195, 684, 35, '#0b0d12') + circle(195, 684, 31, '#fff') +
    rect(32, 656, 56, 56, '#3b414d', phone === 'apple' ? 12 : 28) + (taken ? `<clipPath id="t"><rect x="32" y="656" width="56" height="56" rx="${phone === 'apple' ? 12 : 28}"/></clipPath><g clip-path="url(#t)"><svg x="25" y="646" width="70" height="90" viewBox="0 0 390 500">${dog}</svg></g>` : '') +
    `<rect x="32" y="656" width="56" height="56" rx="${phone === 'apple' ? 12 : 28}" fill="none" stroke="#fff" stroke-width="3"/>` +
    circle(330, 684, 28, '#3b414d') + line('M318 680a13 13 0 0 1 23-4m1-8v9h-9M342 688a13 13 0 0 1-23 4m-1 8v-9h9', '#fff'), '#fff');
  const photo = (phone) => screen(phone, '#fff', `<svg x="0" y="130" width="390" height="500" viewBox="0 0 390 500">${dog}</svg>` + circle(36, 88, 21, '#eef0f4') + back(37, 88, INK) + text(195, 95, 'Today, ' + TIME, 19, INK, 'middle', 700) +
    ['Share', 'Favorite', 'Delete'].map((s, i) => rect(24 + i * 118, 690, 106, 50, '#eef0f4', 25) + text(77 + i * 118, 721, s, 17, INK, 'middle')).join(''));

  // The made-up scam text.
  const scamText = (phone) => {
    const y = TOP[phone];
    return rect(16, y, 304, 166, phone === 'apple' ? '#e6e7ec' : '#dfe7f5', 22) + ['Your package is stuck!', 'Pay $1.99 in the next hour', 'or we will throw it away.'].map((s, i) => text(34, y + 36 + i * 28, s, 18)).join('') + text(34, y + 138, 'Tap here to pay now', 18, BLUE, 'start', 700) + rect(34, y + 143, 172, 2, BLUE);
  };
  const scamChat = (phone, extra = '') => screen(phone, '#fff', chatTop(phone, 'scam') + scamText(phone) + typing(phone, 766) + extra);
  const contactPage = (phone, extra = '') => screen(phone, phone === 'apple' ? '#f0f1f5' : '#fff', face(195, 146, 44, '?', '#646b78') + text(195, 226, 'Unknown number', 24, INK, 'middle', 700) +
    (phone === 'apple' ? [['Hide Alerts', INK], ['Send Read Receipts', INK], ['Share My Location', BLUE], ['Block Caller', '#c02626']] : [['Notifications', INK], ['Add contact', INK], ['Search conversation', INK], ['Block & report spam', '#c02626']])
      .map(([s, c], i) => rect(14, 270 + i * 80, 362, 68, phone === 'apple' ? '#fff' : '#f4f6fc', phone === 'apple' ? 20 : 16) + text(34, 311 + i * 80, s, 19, c, 'start', c === INK ? 400 : 700)).join('') + extra);
  const shade = rect(0, 0, W, H, 'rgba(12,16,24,.45)');
  const appleSure = contactPage('apple', shade + rect(30, 560, 330, 200, '#fff', 34) + text(195, 600, 'You will not get calls or', 17, GRAY, 'middle') + text(195, 624, 'texts from this number.', 17, GRAY, 'middle') +
    rect(48, 646, 294, 46, '#fbe3e3', 23) + text(195, 675, 'Block Caller', 19, '#c02626', 'middle', 700) + rect(48, 700, 294, 46, '#e6e7ec', 23) + text(195, 729, 'Cancel', 19, INK, 'middle'));
  const androidMenu = scamChat('android', rect(176, 62, 200, 196, '#fff', 14) + `<rect x="176" y="62" width="200" height="196" rx="14" fill="none" stroke="#9aa1ad" stroke-width="2"/>` + ['Details', 'Search', 'Archive', 'Delete'].map((s, i) => text(200, 96 + i * 46, s, 19)).join(''));
  const androidSure = contactPage('android', shade + rect(34, 288, 322, 226, '#eef2fa', 28) + text(60, 338, 'Block & report spam?', 23, INK) + text(60, 378, 'You will not get calls or', 17, GRAY) + text(60, 402, 'texts from this number.', 17, GRAY) +
    text(228, 476, 'Cancel', 19, '#0c57a8', 'middle', 700) + text(312, 476, 'OK', 19, '#0c57a8', 'middle', 700));

  PT.draw = { box, appBox, rowBox, settingsBox, home, chatList, chat, typed, sent, inCall, callMenu, settings, slider, KNOBS, at, keyBox, ringing, phoneCall, callBox, cameraApp, photo, scamChat, contactPage, appleSure, androidMenu, androidSure };
})();
