// Pretend screens for daily jobs: saving a number, voicemail, maps, notes,
// brightness and email. Same tools and same rules as draw.js.
(function () {
  const { W, H, INK, GRAY, BLUE, RED, TIME, SHORT_DAY, SOFT, rect, circle, shape, line, text, move, inside, screen, homeBody, mark, more, glass, photoOf, letterFace, nobody, keyboard, control, tile, tick, BAR } = PT.kit;
  const { box, at } = PT.draw;
  const DEEP = '#0c57a8';
  const PALE = '#f3f5fc';
  const NUMBER = '555-0142'; // 555-01xx numbers are kept free for stories.
  const SCAMMER = '555-0119';

  // ---- More symbols ----
  const tape = (x, y, c, s = 1) => move(x, y, s, `<circle cx="-7" r="5.500" fill="none" stroke="${c}" stroke-width="2.600"/><circle cx="7" r="5.500" fill="none" stroke="${c}" stroke-width="2.600"/>` + line('M-7 5.500H7', c, 2.6));
  const face = (x, y, c, s = 1) => move(x, y, s, circle(0, -5, 5, c) + shape('M-10 10a10 9 0 0 1 20 0z', c));
  const car = (x, y, c, s = 1) => move(x, y, s, shape('M-11 0l3-8q1-2 3-2H5q2 0 3 2l3 8v9H7V6H-7v3h-4z', c) + circle(-6, 1.5, 1.8, '#fff') + circle(6, 1.5, 1.8, '#fff') + shape('M-7-2l2-5H5l2 5z', '#fff'));
  const pin = (x, y, s = 1) => move(x, y, s, shape('M0-34c14 0 22 10 22 21C22 3 0 22 0 22S-22 3-22-13c0-11 8-21 22-21z', RED, 'stroke="#fff" stroke-width="3"') + rect(-2.5, -22, 5, 17, '#fff', 1) + rect(-8.5, -16, 17, 5, '#fff', 1));
  const reply = (x, y, c) => move(x, y, 1, line('M-3-8l-8 7 8 7M-10-1H4q8 0 8 9', c, 2.6));
  const ringed = (x, y, m) => circle(x, y, 21, '#e8f0fb') + mark(m, x, y, BLUE, 0.75);

  // ---- Phone app: the list of calls ----
  const CALL_TOP = { apple: 306, android: 268 };
  const callRow = (saved, number) => [
    saved ? ['Rosa', 'mobile', 'R', '#4c5fb0'] : [number, 'mobile', '?'],
    ['Maya', 'mobile', 'M'], ['Dr. Lee office', 'work', 'L', '#33705f'], ['Tom next door', 'home', 'T', '#a8622a'], ['Sam', 'mobile', 'S', '#c04b5a'],
  ];
  const someone = (name, letter, color, x, y, r) => (name === 'Maya' ? photoOf('maya', x, y, r) : letter === '?' ? nobody(x, y, r) : letterFace(x, y, r, letter, color));
  const phoneTabs = (phone, on) => (phone === 'apple'
    ? rect(18, 712, 276, 62, '#fff', 31, SOFT) + rect(22 + on * 92, 717, 86, 52, '#e6e8ee', 26) + [['phone', 'Calls'], ['', 'Contacts'], ['keypad', 'Keypad']].map(([m, s], i) => { const c = i === on ? BLUE : INK; return (m ? mark(m, 65 + i * 92, 736, c, 0.8) : face(65 + i * 92, 735, c, 0.9)) + text(65 + i * 92, 763, s, 12, c, 'middle', 600); }).join('') + glass(342, 743, 28) + mark('search', 342, 743, INK)
    : rect(0, 700, W, 100, '#e7ecf7') + rect(33 + on * 130, 712, 64, 32, '#c6dafb', 16) + [['house', 'Home'], ['keypad', 'Keypad'], ['', 'Voicemail']].map(([m, s], i) => (m === 'house' ? more(m, 65, 728, INK, 0.9) : m ? mark(m, 195, 728, INK, 0.8) : tape(325, 728, INK)) + text(65 + i * 130, 765, s, 13.5, INK, 'middle', i === on ? 700 : 400)).join(''));
  // open: the first row on Android opens to show its buttons.
  // scam: the newest call is from a scammer, so its buttons can block it.
  const calls = (phone, { saved = false, open = false, menu = false, scam = false, blocked = false, extra = '' } = {}) => {
    const apple = phone === 'apple';
    const top = CALL_TOP[phone];
    const high = apple ? 74 : 78;
    const rows = callRow(saved, scam ? SCAMMER : NUMBER).map(([name, kind, letter, color], i) => {
      const y = top + i * high + (open && i ? 76 : 0);
      if (y > 660) return '';
      const mid = y + high / 2;
      return (apple ? (i ? rect(84, y, 306, 1, '#e4e6ec') : '') : rect(16, y + 1, 358, high - 3 + (open && !i ? 76 : 0), open && !i ? '#dfe8fa' : '#fff', 20)) +
        someone(name, letter, color, 50, mid, 24) + text(88, mid - 3, name, 18.5, INK, 'start', 600) + text(88, mid + 18, i ? kind : blocked ? 'Blocked, just now' : scam ? 'mobile, just now' : 'mobile, 2 minutes ago', 14.5, blocked && !i ? '#c02626' : GRAY) + (apple ? text(310, mid + 5, i ? 'Yesterday' : TIME, 14, GRAY, 'end') + ringed(346, mid, 'phone') : mark('phone', 344, mid, INK, 0.9)) +
        (open && !i && scam ? rect(32, y + 84, 112, 50, '#fff', 25) + text(88, y + 115, 'Message', 15.5, INK, 'middle', 600) + rect(154, y + 84, 204, 50, '#fbe3e3', 25) + mark('block', 180, y + 109, '#c02626', 0.8) + text(200, y + 115, 'Block/report spam', 16.5, '#a31d1d', 'start', 700) : open && !i ? [['Add contact', 84], ['Message', 195], ['History', 306]].map(([s, x]) => rect(x - 52, y + 84, 104, 50, s === 'Add contact' ? '#c6dafb' : '#fff', 25) + text(x, y + 115, s, 15.5, INK, 'middle', 600)).join('') : '');
    }).join('');
    const friends = [['Maya'], ['Tom', 'T', '#a8622a'], ['Sam', 'S', '#c04b5a'], ['Bea', 'B', '#8a4aa0']];
    return screen(phone, apple ? '#fff' : PALE, (apple
      ? rect(18, 66, 62, 42, '#fff', 21, SOFT) + text(49, 93, 'Edit', 17, INK, 'middle', 600) + text(195, 95, 'Calls', 19, INK, 'middle', 700) + glass(350, 87) + mark('filter', 350, 87, INK) +
        friends.map(([n, l, c], i) => { const x = 18 + i * 90; return inside('f' + i, `<rect x="${x}" y="128" width="84" height="104" rx="20"/>`, i ? rect(x, 128, 84, 104, c) + text(x + 42, 194, l, 38, '#fff', 'middle', 700) : rect(x, 128, 84, 104, '#f4d9b5') + photoOf('maya', x + 42, 180, 62)) + text(x + 42, 253, n, 14, INK, 'middle'); }).join('') + text(20, 292, 'Recents', 20, INK, 'start', 700)
      : rect(16, 64, 358, 52, '#e2e8f5', 26) + mark('search', 44, 90, GRAY) + text(68, 96, 'Search contacts', 17, GRAY) + photoOf('nana', 346, 90, 17) + friends.map(([n, l, c], i) => someone(n, l, c, 58 + i * 91, 164, 29) + text(58 + i * 91, 214, n, 14.5, INK, 'middle')).join('') + text(24, 254, 'Today', 15.5, DEEP, 'start', 700)) +
      rows + phoneTabs(phone, 0) + (menu ? rect(0, 0, W, H, 'rgba(12,16,24,.16)') + rect(150, 72, 224, 290, '#fff', 32, SOFT) + [['phone', 'Calls'], ['', 'Missed'], ['tape', 'Voicemail'], ['shield', 'Unknown Callers'], ['block', 'Spam']].map(([m, s], i) => (m === 'tape' ? tape(180, 110 + i * 54, INK) : mark(m || 'cross', 180, 110 + i * 54, INK, 0.85)) + text(206, 116 + i * 54, s, 18) + (i ? '' : more('tick', 350, 110, BLUE, 0.7))).join('') : '') + extra);
  };
  const newestBox = (phone) => (phone === 'apple' ? box(16, CALL_TOP.apple, 300, 74) : box(16, CALL_TOP.android, 300, 78));
  const filterBox = box(322, 59, 56, 56);
  const voicemailRow = box(150, 192, 224, 52);
  const voicemailTab = box(272, 704, 106, 76);
  const addBox = box(30, CALL_TOP.android + 82, 108, 54);

  // ---- Saving a number ----
  const CREATE = 398;
  const strangerPage = (number, extra = '', blocked = false) => screen('apple', '#f1f2f7', glass(38, 88) + mark('back', 37, 88, INK) + rect(312, 66, 62, 44, '#fff', 22, SOFT) + text(343, 94, 'Edit', 17, INK, 'middle', 600) + nobody(195, 140, 50) + text(195, 226, number, 27, INK, 'middle', 700) +
    ['talk', 'phone', 'video'].map((m, i) => circle(127 + i * 68, 268, 25, '#fff') + mark(m, 127 + i * 68, 268, BLUE, 0.85)).join('') + rect(16, 318, 358, 52, '#fff', 24) + text(36, 351, number === SCAMMER ? 'Incoming call, 1 minute' : 'Incoming call, 2 minutes', 17.5) +
    rect(16, CREATE, 358, 174, '#fff', 26) + ['Create New Contact', 'Add to Existing Contact', 'Share Contact'].map((s, i) => (i ? rect(36, CREATE + i * 58, 318, 1, '#e4e6ec') : '') + text(36, CREATE + 36 + i * 58, s, 18.5, BLUE)).join('') + rect(16, 594, 358, 56, '#fff', 26) + text(36, 629, blocked ? 'Unblock Caller' : 'Block Caller', 18.5, '#c02626') + extra);
  const stranger = strangerPage(NUMBER);
  const createBox = box(16, CREATE, 358, 58);
  const cursor = (x, y, c = BLUE) => rect(x, y, 2, 26, c);
  const newContact = (phone, word) => {
    const full = word.length === 4;
    const end = [0, 14, 25, 35, 46][word.length];
    if (phone === 'apple') {
      return screen('apple', '#f1f2f7', glass(38, 88) + mark('cross', 38, 88, INK, 0.8) + text(195, 95, 'New Contact', 19, INK, 'middle', 700) + circle(352, 88, 22, word ? '#2a7de1' : '#dfe1e7') + more('tick', 352, 88, word ? '#fff' : '#8b93a1', 0.9) + nobody(195, 178, 52) + text(195, 258, 'Add Photo', 16, BLUE, 'middle', 600) +
        rect(16, 278, 358, 162, '#fff', 26) + [word || 'First name', 'Last name', 'Company'].map((s, i) => (i ? rect(36, 278 + i * 54, 318, 1, '#e4e6ec') : '') + text(36, 312 + i * 54, s, 19, i || !word ? '#767c88' : INK)).join('') + cursor(37 + end, 292) + rect(16, 460, 358, 58, '#fff', 26) + text(36, 495, 'mobile', 16, BLUE) + text(116, 496, NUMBER, 19) + keyboard('apple', !word));
    }
    const field = (y, label, value, on) => `<rect x="24" y="${y}" width="342" height="62" rx="12" fill="#fff" stroke="${on ? DEEP : '#8b98ac'}" stroke-width="${on ? 3 : 1.5}"/>` + (value || on ? text(42, y + 22, label, 13, on ? DEEP : GRAY, 'start', 600) + text(42, y + 48, value, 19) : text(42, y + 38, label, 18, GRAY));
    return screen('android', PALE, mark('cross', 36, 88, INK, 0.75) + text(66, 95, 'Create contact', 21) + rect(290, 66, 82, 44, full || word ? DEEP : '#d9dfeb', 22) + text(331, 94, 'Save', 17, word ? '#fff' : '#6b7587', 'middle', 700) + circle(195, 184, 48, '#c6dafb') + face(195, 184, '#0c3a73', 3) + text(195, 258, 'Add picture', 15.5, DEEP, 'middle', 700) +
      field(282, 'First name', word, true) + cursor(43 + end, 312, DEEP) + field(362, 'Last name', '') + field(442, 'Phone', NUMBER) + keyboard('android', !word));
  };
  const saveName = (phone) => (phone === 'apple' ? box(324, 60, 56, 56) : box(286, 62, 90, 52));

  // ---- Voicemail ----
  const MAILS = [['Dr. Lee office', 'L', '#33705f', '0:09', TIME], ['Tom next door', 'T', '#a8622a', '0:21', 'Yesterday'], ['Sam', 'S', '#c04b5a', '0:14', 'Friday']];
  const HEARD = ['"Hello, this is Dr. Lee\'s office.', 'We will see you Tuesday at 9.', 'Please bring your glasses."'];
  const VM_TOP = { apple: 168, android: 170 };
  // stage 0: the list. 1: one message is open. 2: it is playing.
  const voicemails = (phone, stage) => {
    const apple = phone === 'apple';
    const top = VM_TOP[phone];
    const high = apple ? 76 : 80;
    const player = (y) => rect(40, y + 6, 310, 6, apple ? '#dfe1e7' : '#b9c9e6', 3) + (stage === 2 ? rect(40, y + 6, 130, 6, BLUE, 3) : '') + circle(stage === 2 ? 170 : 44, y + 9, 8, BLUE) + text(40, y + 36, stage === 2 ? '0:04' : '0:00', 13.5, GRAY) + text(350, y + 36, '0:09', 13.5, GRAY, 'end') +
      circle(195, y + 74, 31, BLUE) + (stage === 2 ? rect(185, y + 62, 7, 24, '#fff', 2) + rect(198, y + 62, 7, 24, '#fff', 2) : more('play', 197, y + 74, '#fff', 1.2)) + mark('speaker', 100, y + 74, INK) + mark('bin', 290, y + 74, INK);
    if (apple && stage) {
      return screen('apple', '#f1f2f7', glass(38, 88) + mark('back', 37, 88, INK) + circle(352, 88, 22, '#27a746') + mark('phone', 352, 88, '#fff', 0.85) + letterFace(195, 146, 42, 'L', '#33705f') + text(195, 222, 'Dr. Lee office', 25, INK, 'middle', 700) + text(195, 248, 'Voicemail, ' + TIME, 15.5, GRAY, 'middle') + rect(16, 278, 358, 138, '#fff', 26) + player(300) +
        rect(16, 436, 358, 148, '#fff', 26) + text(36, 468, 'Transcript', 15.5, GRAY, 'start', 700) + HEARD.map((s, i) => text(36, 500 + i * 28, s, 18)).join(''));
    }
    const open = !apple && stage;
    return screen(phone, apple ? '#fff' : PALE, (apple ? rect(18, 66, 62, 42, '#fff', 21, SOFT) + text(49, 93, 'Edit', 17, INK, 'middle', 600) + circle(350, 87, 22, '#2a7de1') + mark('filter', 350, 87, '#fff') + text(20, 150, 'Voicemail', 34, INK, 'start', 700)
      : text(24, 104, 'Voicemail', 29) + mark('dots', 362, 96, INK) + text(24, 154, 'New', 15.5, DEEP, 'start', 700)) +
      MAILS.map(([name, letter, color, long, when], i) => { const y = top + i * high + (open && i ? 236 : 0); const mid = y + high / 2; return (apple ? (i ? rect(84, y, 306, 1, '#e4e6ec') : '') + (i ? '' : circle(13, mid, 5, BLUE)) : rect(16, y + 1, 358, high - 4 + (open && !i ? 236 : 0), open && !i ? '#dfe8fa' : '#fff', 20)) +
        letterFace(50, mid, 24, letter, color) + text(88, mid - 3, name, 18.5, INK, 'start', i ? 500 : 700) + text(88, mid + 19, (i ? '' : 'New, ') + when, 14.5, GRAY) + text(354, mid + 6, long, 15, GRAY, 'end') + (open && !i ? HEARD.map((s, n) => text(40, y + 104 + n * 25, s, 16.5)).join('') + player(y + 178) : ''); }).join('') + phoneTabs(phone, apple ? 0 : 2));
  };
  const messageBox = (phone) => box(16, VM_TOP[phone], 358, 76);
  const playBox = (phone) => box(158, (phone === 'apple' ? 300 : VM_TOP.android + 178) + 38, 74, 74);

  // ---- Maps ----
  const LAND = rect(-200, -100, 900, 1100, '#eef1ea') + shape('M-200 560C-40 500 60 640 200 600S420 470 700 540v90C420 560 320 640 210 690S-20 600-200 660z', '#a9d6ee') + rect(206, 210, 150, 120, '#c4e3b2', 18) + rect(-60, 60, 130, 130, '#c4e3b2', 18) + rect(40, 720, 160, 130, '#c4e3b2', 18) +
    [[-200, 200, 700, 200, 13], [-200, 350, 700, 350, 20], [-200, 470, 700, 440, 13], [90, -100, 90, 1000, 20], [190, -100, 180, 1000, 11], [370, -100, 360, 1000, 13], [-20, -100, -20, 1000, 11], [-200, 760, 700, 720, 15], [270, 340, 270, 1000, 11]].map(([a, b, c, d, w]) => line(`M${a} ${b}L${c} ${d}`, '#d3d8e0', w + 3) + line(`M${a} ${b}L${c} ${d}`, '#fff', w)).join('') +
    [[112, 224, 40, 44], [140, 232, 28, 40], [214, 372, 36, 46], [292, 372, 44, 40], [20, 372, 44, 60], [116, 376, 46, 56], [290, 130, 50, 48], [112, 120, 50, 58], [216, 110, 34, 66]].map(([x, y, w, h]) => rect(x, y, w, h, '#dfe3ea', 5)).join('') + text(282, 276, 'Sunny Park', 14, '#3f7a3a', 'middle', 600) + text(20, 344, 'Main Street', 12.5, GRAY) + text(230, 194, 'Oak Street', 12.5, GRAY) + text(120, 628, 'Blue River', 14, '#2f6f95', 'middle', 600);
  const land = (x, y, s, route) => `<g transform="translate(${x} ${y}) scale(${s})">${LAND}${route ? line('M90 468V350H365V200H330V166', '#fff', 13) + line('M90 468V350H365V200H330V166', '#1f7ae0', 8) + circle(90, 468, 12, '#fff') + circle(90, 468, 8, '#1f7ae0') : ''}${pin(330, 150, 0.9)}</g>`;
  const sheet = (y, c = '#fff') => rect(0, y, W, H, c, 34, SOFT) + rect(171, y + 9, 48, 5, '#c3c8d2', 3);
  const bubbleMin = (x, y, s) => rect(x, y, 74, 34, '#1f7ae0', 12, SOFT) + text(x + 37, y + 23, s, 16, '#fff', 'middle', 700);
  // stage: home, search (Android), place, route, going
  const maps = (phone, stage) => {
    const apple = phone === 'apple';
    const pill = (x, y, w, s, on, m) => rect(x, y, w, 48, on ? DEEP : '#dbe6f8', 24) + (m ? m(x + 26, y + 24, on ? '#fff' : INK) : '') + text(x + (m ? 44 : w / 2), y + 30, s, 17, on ? '#fff' : INK, m ? 'start' : 'middle', 700);
    if (stage === 'going') {
      const top = apple ? 58 : 56;
      return screen(phone, '#eef1ea', `<g transform="translate(-20 120) scale(1.7)">${LAND}${line('M90 300V196H330', '#fff', 15) + line('M90 300V196H330', '#1f7ae0', 10)}</g>` + circle(133, 560, 27, '#fff', SOFT) + shape('M133 540l15 36-15-9-15 9z', '#1f7ae0') + rect(12, top, 366, 118, apple ? '#23262e' : '#0b6a57', 28, SOFT) + line(`M58 ${top + 84}V${top + 56}q0-12 12-12h18m-10-11l11 11-11 11`, '#fff', 7) + text(118, top + 52, '500 ft', 29, '#fff', 'start', 700) + text(118, top + 86, 'Turn right on Oak Street', 19, '#fff', 'start', 600) +
        sheet(676) + text(30, 730, '12 min', 28, apple ? INK : '#17663a', 'start', 700) + text(30, 758, '4 miles to Dr. Lee', 16, GRAY) + rect(268, 700, 96, 54, RED, 27) + text(316, 733, apple ? 'End' : 'Exit', 18, '#fff', 'middle', 700), INK);
    }
    if (stage === 'search') {
      return screen('android', PALE, rect(16, 62, 358, 54, '#fff', 27, SOFT) + mark('arrow', 44, 89, INK, 0.85) + text(72, 95, 'Search here', 18, GRAY) + mark('mic', 344, 89, INK, 0.85) + [['house', 'Home'], ['heart', 'Saved']].map(([m, s], i) => rect(16 + i * 118, 132, 108, 46, '#dbe6f8', 23) + (m === 'house' ? more(m, 42, 155, INK, 0.8) : mark(m, 160, 155, INK, 0.75)) + text(60 + i * 118, 161, s, 16, INK, 'start', 600)).join('') + text(24, 218, 'Recent', 16, GRAY, 'start', 700) +
        [['Dr. Lee office', '12 Oak Street'], ['Corner Cafe', 'Main Street'], ['Sunny Park', 'Main Street']].map(([a, b], i) => rect(16, 234 + i * 80, 358, 76, '#fff', 20) + more('watch', 50, 270 + i * 80, GRAY) + text(84, 268 + i * 80, a, 18.5, INK, 'start', 600) + text(84, 291 + i * 80, b, 14.5, GRAY)).join('') + keyboard('android', true));
    }
    if (stage === 'home') {
      return screen(phone, '#eef1ea', land(0, 0, 1, false) + circle(90, 468, 16, '#fff', SOFT) + circle(90, 468, 10, '#1f7ae0') + (apple
        ? sheet(560) + rect(18, 586, 302, 48, '#eceef3', 24) + mark('search', 44, 610, GRAY) + text(66, 616, 'Search Maps', 18, GRAY) + photoOf('nana', 350, 610, 21) + text(22, 664, 'Places', 17, INK, 'start', 700) + [['Home', '#2a9fd6'], ['Dr. Lee', RED], ['Cafe', '#e08a1e'], ['Add', '#eceef3']].map(([s, c], i) => { const x = 60 + i * 90; return circle(x, 710, 29, c) + (i === 0 ? more('house', x, 710, '#fff', 1.2) : i === 1 ? rect(x - 4, 695, 8, 30, '#fff', 2) + rect(x - 15, 706, 30, 8, '#fff', 2) : i === 2 ? move(x, 710, 1.1, shape('M-10-7H6v9q0 6-6 6h-4q-6 0-6-6z', '#fff') + line('M7-4q6 0 6 4t-6 4', '#fff', 2.6)) : mark('plus', x, 710, BLUE, 1.1)) + text(x, 761, s, 15, INK, 'middle', i === 1 ? 700 : 400); }).join('')
        : rect(16, 62, 358, 56, '#fff', 28, SOFT) + pin(46, 94, 0.42) + text(72, 96, 'Search here', 18.5, GRAY) + mark('mic', 300, 90, INK, 0.85) + photoOf('nana', 344, 90, 17) + [['Food', 16, 78], ['Gas', 102, 70], ['Shopping', 180, 108]].map(([s, x, w]) => rect(x, 130, w, 40, '#fff', 20, SOFT) + text(x + w / 2, 156, s, 15.5, INK, 'middle', 600)).join('') + sheet(690) + text(24, 740, 'Near you', 20, INK, 'start', 700)));
    }
    const doctor = 'Dr. Lee office';
    if (stage === 'place') {
      return screen(phone, '#eef1ea', land(-190, 30, 1.2, false) + sheet(apple ? 470 : 480) + (apple
        ? circle(40, 516, 20, '#eceef3') + mark('share', 40, 516, INK, 0.8) + text(195, 520, doctor, 21, INK, 'middle', 700) + text(195, 544, 'Doctor, 12 Oak Street', 15, GRAY, 'middle') + circle(350, 516, 20, '#eceef3') + mark('cross', 350, 516, INK, 0.7) + rect(18, 566, 354, 60, '#2a7de1', 26) + move(152, 596, 1, shape('M-11 0l3-8q1-2 3-2H5q2 0 3 2l3 8v9H7V6H-7v3h-4z', '#fff')) + text(176, 603, '12 min', 19, '#fff', 'start', 700) +
          [['phone', 'Call', 74], ['heart', 'Save', 195], ['more', 'More', 316]].map(([m, s, x]) => rect(x - 56, 640, 112, 64, '#eceef3', 20) + mark(m, x, 663, BLUE, 0.8) + text(x, 694, s, 13.5, INK, 'middle', 600)).join('') + text(24, 742, 'Open until 5:00 PM', 17)
        : text(24, 540, doctor, 25, INK, 'start', 600) + text(24, 568, 'Doctor, 12 Oak Street', 15.5, GRAY) + text(24, 594, 'Open until 5:00 PM', 15.5, '#17663a', 'start', 600) + circle(344, 532, 20, '#e2e8f5') + mark('cross', 344, 532, INK, 0.65) + pill(20, 620, 142, 'Directions', true, (x, y, c) => move(x, y, 0.9, line('M-7 9V1q0-5 5-5h9m-6-6l6 6-6 6', c, 3))) + pill(172, 620, 94, 'Start', false, (x, y, c) => shape(`M${x - 6} ${y + 8}l7-18 7 18-7-4z`, c)) + pill(276, 620, 94, 'Call', false, (x, y, c) => mark('phone', x, y, c, 0.7)) + rect(20, 688, 170, 100, '#c4e3b2', 18) + rect(200, 688, 170, 100, '#dfe3ea', 18)));
    }
    return screen(phone, '#eef1ea', land(-10, apple ? 10 : 60, 0.95, true) + bubbleMin(120, apple ? 290 : 340, '12 min') + (apple
      ? sheet(486) + text(195, 530, 'Directions', 20, INK, 'middle', 700) + circle(350, 524, 20, '#eceef3') + mark('cross', 350, 524, INK, 0.7) + rect(18, 554, 354, 46, '#eceef3', 23) + rect(20, 556, 88, 42, '#fff', 21, SOFT) + car(64, 577, INK) + mark('person', 152, 577, INK, 0.9) + more('watch', 240, 577, INK, 0.9) + mark('dots', 326, 577, INK, 0.8) + rect(18, 612, 354, 60, '#eceef3', 20) + circle(40, 642, 7, '#1f7ae0') + text(58, 648, 'My Location to Dr. Lee', 17) + rect(18, 684, 354, 88, '#eceef3', 22) + text(38, 722, '12 min', 25, INK, 'start', 700) + text(38, 748, '4 miles, fastest', 15.5, GRAY) + rect(286, 698, 70, 60, '#1f9a45', 16) + text(321, 736, 'GO', 22, '#fff', 'middle', 700)
      : rect(16, 58, 358, 98, '#fff', 24, SOFT) + circle(42, 88, 7, '#1f7ae0') + text(62, 94, 'Your location', 17) + rect(62, 107, 290, 1, '#dfe3ea') + pin(42, 130, 0.34) + text(62, 135, doctor, 17) + sheet(560) + text(24, 610, 'Drive', 24, INK, 'start', 600) + circle(344, 602, 20, '#e2e8f5') + mark('cross', 344, 602, INK, 0.65) + text(24, 654, '12 min', 25, '#17663a', 'start', 700) + text(112, 653, '(4 miles)', 18, GRAY) + text(24, 680, 'Fastest route now', 15.5, GRAY) + pill(20, 706, 120, 'Start', true, (x, y, c) => shape(`M${x - 6} ${y + 8}l7-18 7 18-7-4z`, c)) + pill(150, 706, 112, 'Add stop', false) + pill(272, 706, 98, 'Share', false)));
  };
  const mapsBox = {
    apple: { home: box(108, 676, 84, 94), place: box(18, 562, 354, 68), route: box(280, 692, 82, 72) },
    android: { home: box(16, 60, 262, 60), search: box(16, 234, 358, 76), place: box(18, 616, 146, 56), route: box(18, 702, 124, 56) },
  };

  // ---- Notes ----
  const HONEY = '#f0b41c';
  const OLD = [['Garden', 'Water the tomatoes', '#fff0c2'], ['Movies to see', 'Ask Maya for the list', '#d5e9fb'], ['Soup', '6 tomatoes, 1 onion, salt', '#ffd9cf'], ['Birthdays', 'Tom, May 4. Rosa, June 9', '#d9f0d6']];
  const notes = (phone, { added = false, menu = false } = {}) => {
    const all = added ? [['Milk', 'Just now', '#e6dcfb'], ...OLD] : OLD;
    if (phone === 'apple') {
      return screen('apple', '#f1f2f7', glass(38, 88) + mark('back', 37, 88, INK) + glass(352, 88) + mark('more', 352, 88, INK) + text(20, 158, 'Notes', 34, INK, 'start', 700) + text(20, 184, all.length + ' notes', 15.5, GRAY) + rect(16, 202, 358, all.length * 80, '#fff', 26) + all.map(([a, b], i) => (i ? rect(36, 202 + i * 80, 338, 1, '#e4e6ec') : '') + text(36, 236 + i * 80, a, 19, INK, 'start', 700) + text(36, 262 + i * 80, b, 16, GRAY)).join('') +
        rect(18, 722, 290, 48, '#fff', 24, SOFT) + mark('search', 46, 746, GRAY) + text(68, 752, 'Search', 18, GRAY) + mark('mic', 282, 746, GRAY, 0.9) + glass(346, 746, 24) + mark('pencil', 346, 746, INK, 1.1));
    }
    return screen('android', PALE, rect(16, 64, 358, 54, '#e2e8f5', 27) + line('M36 84h18M36 91h18M36 98h18', INK, 2.4) + text(72, 97, 'Search your notes', 17, GRAY) + photoOf('nana', 344, 91, 17) + all.map(([a, b, c], i) => { const x = 16 + (i % 2) * 184; const y = 136 + Math.floor(i / 2) * 142; return rect(x, y, 174, 130, c, 20) + text(x + 16, y + 36, a, 18.5, INK, 'start', 700) + (b.match(/.{1,17}(\s|$)/g) || []).map((s, n) => text(x + 16, y + 66 + n * 23, s.trim(), 15.5)).join(''); }).join('') +
      (menu ? rect(0, 0, W, H, 'rgba(12,16,24,.35)') + [['picture', 'Image'], ['pencil', 'Drawing'], ['tick', 'List'], ['letters', 'Text']].map(([m, s], i) => rect(232, 452 + i * 60, 142, 52, '#c6dafb', 26, SOFT) + (m === 'tick' ? more(m, 264, 478 + i * 60, '#0c3a73', 0.9) : mark(m, 264, 478 + i * 60, '#0c3a73', 0.85)) + text(288, 484 + i * 60, s, 17, '#0c3a73', 'start', 700)).join('') : '') +
      rect(302, 696, 72, 72, menu ? DEEP : '#c6dafb', 24, SOFT) + mark(menu ? 'cross' : 'plus', 338, 732, menu ? '#fff' : '#0c3a73', menu ? 1 : 1.3));
  };
  const penBox = (phone) => (phone === 'apple' ? box(316, 716, 60, 60) : box(298, 692, 80, 80));
  const textBox = box(228, 628, 150, 60);
  const writing = (phone, word) => {
    const end = [0, 24, 31, 38, 53][word.length];
    return (phone === 'apple'
      ? screen('apple', '#fff', glass(38, 88) + mark('back', 37, 88, INK) + rect(222, 66, 96, 44, '#fff', 22, SOFT) + mark('share', 246, 88, INK, 0.85) + mark('more', 294, 88, INK) + circle(352, 88, 22, HONEY) + more('tick', 352, 88, '#fff', 0.9) + text(195, 150, 'Today at ' + TIME, 14, GRAY, 'middle') + text(24, 200, word, 28, INK, 'start', 700) + rect(25 + end * 1.05, 176, 2.5, 30, HONEY) + rect(16, 484, 358, 50, '#fff', 25, SOFT) + text(48, 516, 'Aa', 19, INK, 'middle', 600) + more('tick', 121, 509, INK, 0.8) + mark('grid', 195, 509, INK) + mark('picture', 269, 509, INK) + mark('pencil', 342, 509, INK) + keyboard('apple', !word))
      : screen('android', PALE, mark('arrow', 36, 88, INK) + mark('bell', 300, 88, INK, 0.9) + mark('picture', 350, 88, INK, 0.9) + text(24, 160, 'Title', 25, GRAY) + (word ? '' : text(28, 206, 'Note', 19, GRAY)) + text(24, 206, word, 20) + rect(25 + end * 0.75, 186, 2, 26, DEEP) + rect(0, 494, W, 52, '#e7ecf7') + mark('plus', 34, 520, INK, 0.9) + mark('letters', 90, 520, INK, 0.9) + text(195, 526, 'Edited ' + TIME, 14, GRAY, 'middle') + mark('dots', 360, 520, INK, 0.9) + keyboard('android', !word)));
  };
  const doneBox = (phone) => (phone === 'apple' ? box(324, 60, 56, 56) : box(10, 62, 52, 52));

  // ---- Brightness ----
  const SUN = { apple: { from: [238, 446], to: [238, 336] }, android: { from: [90, 156], to: [292, 156] } };
  const dim = (t) => rect(0, 0, W, H, '#000', 0, `opacity="${(0.5 * (1 - t)).toFixed(2)}"`);
  // The same quick panel as the flashlight lesson, with the light turned low.
  const panel = (phone, t, fly = false) => (phone === 'apple' ? control(false, 0.06 + 0.9 * t, fly) : rect(0, 0, W, H, '#0d1f22') + text(20, 100, SHORT_DAY, 20, '#e9f3f2') + rect(20, 128, 350, 56, '#24393d', 20) + rect(20, 128, 70 + 202 * t, 56, '#c5e8df', 20) + rect(90 + 202 * t - 3, 122, 6, 68, '#c5e8df', 3) + mark('sun', 340, 156, '#e9f3f2') +
    tile(20, 206, tick('wifi'), 'Internet', fly ? 'Off' : 'Home', !fly) + tile(200, 206, tick('bluetooth'), 'Bluetooth', 'Off', false) + tile(20, 284, (x, y, c) => more('torch', x, y, c), 'Flashlight', 'Off', false) + tile(200, 284, (x, y, c) => more('moon', x, y, c), 'Modes', 'Off', false) + tile(20, 362, tick('plane'), 'Airplane', fly ? 'On' : 'Off', fly) + tile(200, 362, (x, y, c) => more('alarm', x, y, c), 'Alarm', '7:00 AM', false));
  const bright = (phone, t, withKnob) => screen(phone, '#1b2140', homeBody(phone) + panel(phone, t) + dim(t) + (withKnob && phone === 'android' ? `<g transform="translate(${SUN.android.to[0] - 33} 123)">${BAR}</g>` : ''), '#fff');
  const dimPull = (phone, t) => screen(phone, '#1c1737', homeBody(phone) + (t ? (phone === 'apple' ? `<g opacity="${t}">${panel(phone, 0)}</g>` : `<g transform="translate(0 ${-H * (1 - t)})">${panel(phone, 0)}</g>`) : '') + dim(0), '#fff');
  const sunSlide = (phone) => ({ from: at(...SUN[phone].from), to: at(...SUN[phone].to) });
  const sunBox = (phone) => (phone === 'apple' ? box(200, 274, 76, 206) : box(20, 120, 350, 72));

  // ---- Email ----
  const LETTERS = [['Prize Office', 'YOU WON $5,000!!!', 'Send your bank number today', 'P', '#c81e1e'], ['Maya', 'Sunday soup', 'Can you bring the bread?', 'M'], ['Library', 'Your book is here', 'Pick it up this week', 'L', '#33705f'], ['Garden club', 'Tomato day', 'Meet at the park at 10', 'G', '#4b8a3a'], ['Sam', 'New photos', 'Look at the baby!', 'S', '#c04b5a']];
  const MAIL_TOP = { apple: 206, android: 160 };
  const inbox = (phone, clean) => {
    const apple = phone === 'apple';
    const list = clean ? LETTERS.slice(1) : LETTERS;
    return screen(phone, apple ? '#fff' : PALE, (apple ? glass(38, 88) + mark('back', 37, 88, INK) + rect(250, 66, 124, 44, '#fff', 22, SOFT) + text(292, 94, 'Select', 17, INK, 'middle', 600) + mark('more', 348, 88, INK) + text(20, 158, 'Inbox', 34, INK, 'start', 700) + text(20, 184, 'Updated just now', 15, GRAY)
      : rect(16, 64, 358, 54, '#e2e8f5', 27) + line('M36 84h18M36 91h18M36 98h18', INK, 2.4) + text(72, 97, 'Search in mail', 17, GRAY) + photoOf('nana', 344, 91, 17) + text(24, 146, 'Inbox', 15.5, GRAY, 'start', 600)) +
      list.map(([who, a, b, l, c], i) => { const y = MAIL_TOP[phone] + i * 98; const fresh = i === 0; return (apple ? (i ? rect(84, y, 306, 1, '#e4e6ec') : '') : rect(16, y + 1, 358, 94, fresh ? '#fff' : '#f9faff', 20)) + someone(who, l, c, 50, y + 46, 23) + text(86, y + 32, who, 18, INK, 'start', fresh ? 700 : 500) + text(86, y + 56, a, 16.5, INK, 'start', fresh ? 700 : 400) + text(86, y + 79, b, 15.5, GRAY) + text(apple ? 372 : 358, y + 32, i || clean ? 'Yesterday' : TIME, 13.5, GRAY, 'end'); }).join('') +
      (apple ? rect(70, 722, 238, 48, '#fff', 24, SOFT) + glass(38, 746, 24) + mark('filter', 38, 746, INK) + mark('search', 98, 746, GRAY) + text(120, 752, 'Search', 18, GRAY) + glass(346, 746, 24) + mark('pencil', 346, 746, INK, 1.1) : rect(230, 700, 142, 58, '#c6dafb', 20, SOFT) + mark('pencil', 262, 729, '#0c3a73') + text(284, 735, 'Compose', 17, '#0c3a73', 'start', 700)));
  };
  const prizeBox = (phone) => box(16, MAIL_TOP[phone], 358, 96);
  const prize = (phone, menu) => {
    const apple = phone === 'apple';
    const y = apple ? 140 : 144;
    return screen(phone, '#fff', (apple ? glass(38, 88) + mark('back', 37, 88, INK) : mark('arrow', 36, 88, INK) + mark('bin', 268, 88, INK, 0.95) + mark('talk', 316, 88, INK, 0.9) + mark('dots', 362, 88, INK)) + text(22, y + 22, 'YOU WON $5,000!!!', 27, INK, 'start', 700) + letterFace(46, y + 72, 23, 'P', '#c81e1e') + text(82, y + 68, 'Prize Office', 18, INK, 'start', 700) + text(82, y + 90, 'win@big-prize.example', 15, GRAY) + rect(22, y + 114, 346, 1, '#dfe2e8') +
      ['Dear Lucky Winner,', '', 'You won $5,000! To get your', 'money, send us your bank', 'number and $50 today.', '', 'Hurry! This ends at midnight.'].map((s, i) => text(22, y + 152 + i * 28, s, 18.5)).join('') + rect(22, y + 360, 346, 62, '#1f9a45', 14) + text(195, y + 399, 'GET MY MONEY', 22, '#fff', 'middle', 700) +
      (apple ? rect(16, 716, 358, 58, '#fff', 29, SOFT) + [['bin', 64], ['picture', 150], ['', 236], ['pencil', 324]].map(([m, x]) => (m ? mark(m, x, 745, INK, 1.1) : reply(x, 745, INK))).join('')
        : [['Reply', 22], ['Forward', 200]].map(([s, x]) => `<rect x="${x}" y="694" width="168" height="54" rx="27" fill="none" stroke="#8b98ac" stroke-width="1.500"/>` + text(x + 84, 727, s, 17, INK, 'middle', 600)).join('')) +
      (menu ? rect(0, 0, W, H, 'rgba(12,16,24,.12)') + rect(172, 62, 206, 306, '#f3f5fc', 20, SOFT) + ['Move to', 'Snooze', 'Mark important', 'Mute', 'Print', 'Report spam'].map((s, i) => text(194, 99 + i * 48, s, 18, i === 5 ? '#c02626' : INK, 'start', i === 5 ? 700 : 400)).join('') : ''));
  };
  const binBox = box(34, 716, 60, 58);
  const mailDots = box(336, 60, 50, 56);
  const spamBox = box(172, 312, 206, 54);

  Object.assign(PT.kit, { strangerPage, panel }); // For draw-extra.js.
  Object.assign(PT.draw, { NUMBER, SCAMMER, calls, newestBox, filterBox, voicemailRow, voicemailTab, addBox, stranger, createBox, newContact, saveName, voicemails, messageBox, playBox, maps, mapsBox, notes, penBox, textBox, writing, doneBox, bright, dimPull, sunSlide, sunBox, inbox, prizeBox, prize, binBox, mailDots, spamBox });
})();
