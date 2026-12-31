// More pretend screens: flashlight, alarm, ring sound, Wi-Fi, sending a
// photo, and a fake virus warning. Same tools and same rules as draw.js.
(function () {
  const { W, H, INK, GRAY, BLUE, RED, TIME, SHORT_DAY, SOFT, TOP, APPS, rect, circle, shape, line, text, move, inside, screen, homeBody, icon, mark, glass, toggle, photoOf, letterFace, chat, bubble, typing, keyboard, crop, DOT, BAR } = PT.kit;
  const { box, at } = PT.draw;
  const DEEP = '#0c57a8';
  const ORANGE = '#ff9f1c';

  // ---- A few more symbols, drawn around 0,0 ----
  const more = (name, x, y, c, s = 1) => move(x, y, s, ({
    torch: shape('M-7-16H7v6l-3 6v18a4 4 0 0 1-8 0V-4l-3-6z', c) + rect(-1.5, 0, 3, 7, 'rgba(0,0,0,.35)', 1.5),
    tabs: `<rect x="-10" y="-4" width="14" height="14" rx="3.500" fill="none" stroke="${c}" stroke-width="2.400"/>` + line('M-4-9.500H6a3.500 3.500 0 0 1 3.500 3.500V5', c, 2.4),
    book: line('M0-7C-4-10-10-10-12-8V9c3-2 8-2 12 1 4-3 9-3 12-1V-8C10-10 4-10 0-7zV10', c, 2.4),
    moon: shape('M4-12A12 12 0 1 0 12 6 10 10 0 0 1 4-12z', c),
    lock: rect(-8, -2, 16, 13, c, 3) + line('M-5-2v-4a5 5 0 0 1 10 0v4', c, 2.6),
    globe: `<circle r="11" fill="none" stroke="${c}" stroke-width="2.200"/><ellipse rx="5" ry="11" fill="none" stroke="${c}" stroke-width="2.200"/>` + line('M-11 0H11', c, 2.2),
    alarm: `<circle cy="1" r="9.500" fill="none" stroke="${c}" stroke-width="2.600"/>` + line('M0-4v5l4 2M-12-7l5-5M12-7l-5-5', c, 2.4),
    watch: `<circle cy="2" r="9.500" fill="none" stroke="${c}" stroke-width="2.600"/>` + line('M0 2l3-5M-3-12h6', c, 2.4),
    timer: line('M0-10A10 10 0 1 1-8-6M0 0l-5-5', c, 2.6),
    bed: line('M-12-8V8M-12 4H12V-1a4 4 0 0 0-4-4H-3v9', c, 2.6),
    house: shape('M0-11L12 0H8v10H3V3h-6v7h-5V0h-4z', c),
    tick: line('M-8 0l6 6L9-7', c, 3.4),
    reload: line('M8-4a9 9 0 1 0 1 7M9-10v6H3', c, 2.4),
    play: shape('M-7-10L10 0-7 10z', c),
    low: shape('M-9-4h6l7-7v22l-7-7h-6z', c),
  })[name]);

  // ---- Flashlight ----
  // Everything is on a grid of 4 columns and 5 rows.
  const col = (i) => 66 + i * 86;
  const row = (i) => 140 + i * 86;
  const DIM = 'rgba(255,255,255,.2)';
  const control = (on, light = 0.6, fly = false) => rect(0, 0, W, H, '#1f2546') + `<g filter="url(#haze)">${circle(60, 200, 150, '#33508c') + circle(350, 640, 170, '#7a4a5c') + circle(80, 720, 120, '#3a2f5c')}</g>` +
    mark('plus', 40, 78, '#fff', 0.9) + `<circle cx="350" cy="78" r="8" fill="none" stroke="#fff" stroke-width="2.400"/>` + rect(348.5, 67, 3, 11, '#fff', 1.5) +
    rect(28, 102, 162, 162, DIM, 40) + rect(200, 102, 162, 162, DIM, 40) +
    [['plane', 0, 0, fly ? '#f08a24' : '#ffffff33'], ['share', 1, 0, fly ? '#ffffff33' : '#2a7de1'], ['wifi', 0, 1, '#2a7de1'], ['bluetooth', 1, 1, '#2a7de1']].map(([m, x, y, c]) => circle(70 + x * 78, 144 + y * 78, 30, c) + mark(m, 70 + x * 78, 144 + y * 78, '#fff')).join('') +
    text(281, 166, 'Not Playing', 16, '#fff', 'middle', 600) + more('play', 283, 216, '#fff') + move(238, 216, -0.55, shape('M-7-10L10 0-7 10zM10-10L27 0 10 10z', '#c9cfdf')) + move(324, 216, 0.55, shape('M-7-10L10 0-7 10zM10-10L27 0 10 10z', '#c9cfdf')) +
    circle(col(0), row(2), 36, DIM) + more('lock', col(0), row(2), '#fff') + circle(col(1), row(2), 36, DIM) + mark('bell', col(1), row(2), '#fff') +
    rect(30, row(3) - 36, 158, 72, DIM, 36) + more('moon', 66, row(3), '#fff') + text(94, row(3) + 6, 'Focus', 17, '#fff', 'start', 600) +
    [[2, light, 'sun', '#f0a020'], [3, 0.5, 'speaker', '#2a7de1']].map(([i, much, m, c]) => inside('s' + i, `<rect x="${col(i) - 36}" y="${row(2) - 36}" width="72" height="158" rx="36"/>`, rect(col(i) - 36, row(2) - 36, 72, 158, DIM) + rect(col(i) - 36, row(2) - 36 + 158 * (1 - much), 72, 158, '#fff')) + mark(m, col(i), row(3) + 6, c)).join('') +
    [['torch', on ? '#fff' : DIM, on ? '#5a3fd6' : '#fff'], ['timer', DIM, '#fff'], ['tabs', DIM, '#fff']].map(([m, c, ink], i) => circle(col(i), row(4), 36, c) + more(m, col(i), row(4), ink, 1.15)).join('') + circle(col(3), row(4), 36, DIM) + move(col(3), row(4) - 1, 0.68, APPS.Camera[2].replaceAll('#23262e', '#ffffff'));
  const tile = (x, y, m, name, small, on) => rect(x, y, 170, 68, on ? '#c5e8df' : '#24393d', on ? 22 : 34) + m(x + 32, y + 34, on ? '#0c2b2c' : '#e9f3f2') + text(x + 58, y + (small ? 30 : 40), name, 16.5, on ? '#0c2b2c' : '#e9f3f2', 'start', 600) + (small ? text(x + 58, y + 50, small, 13, on ? '#23484a' : '#b8cbcb') : '');
  const m1 = (name) => (x, y, c) => mark(name, x, y, c);
  const m2 = (name) => (x, y, c) => more(name, x, y, c);
  const shadeDown = (on) => rect(0, 0, W, H, '#0d1f22') + text(20, 100, SHORT_DAY, 20, '#e9f3f2') +
    tile(20, 126, m1('wifi'), 'Internet', 'Home', true) + tile(200, 126, m1('bluetooth'), 'Bluetooth', 'Off', false) + tile(20, 204, m2('torch'), 'Flashlight', on ? 'On' : 'Off', on) + tile(200, 204, m2('moon'), 'Modes', 'Off', false) +
    rect(20, 300, 350, 92, '#24393d', 26) + photoOf('maya', 58, 346, 22) + text(94, 338, 'Maya', 16.5, '#fff', 'start', 700) + text(94, 362, 'Are you coming Sunday?', 15.5, '#d6e4e3') + text(350, 338, TIME, 13, '#b8cbcb', 'end') +
    rect(136, 410, 118, 42, '#24393d', 21) + text(195, 437, 'Clear all', 15.5, '#e9f3f2', 'middle', 600) + rect(20, 744, 350, 1, '#24393d');
  // t is how far the panel is pulled down, 0 to 1.
  const pull = (phone, t) => screen(phone, '#1c1737', homeBody(phone) + (t ? (phone === 'apple' ? `<g opacity="${t}">${control(false)}</g>` : `<g transform="translate(0 ${-H * (1 - t)})">${shadeDown(false)}</g>`) : ''), '#fff');
  const torch = (phone, on) => screen(phone, '#1b2140', homeBody(phone) + (phone === 'apple' ? control(on) : shadeDown(on)), '#fff');
  const torchBox = (phone) => (phone === 'apple' ? box(col(0) - 40, row(4) - 40, 80, 80) : box(20, 204, 170, 68));

  // ---- Alarm ----
  const NIGHT = '#0c0d11';
  const DUSK = '#1d1f26';
  const alarms = (phone, set) => {
    if (phone === 'apple') {
      const one = (y, time, half, name, on) => text(20, y, time, 50, on ? '#fff' : '#9aa1ae', 'start', 300) + text(20 + time.length * 25.5, y, half, 24, on ? '#fff' : '#9aa1ae') + text(21, y + 26, name, 15, on ? '#dfe3ec' : '#9aa1ae') + rect(20, y + 44, 350, 1, '#2b2e37') + toggle(312, y - 16, on, 'apple').replace('#dfe1e7', '#3b3e48');
      return screen('apple', NIGHT, rect(18, 66, 62, 42, DUSK, 21) + text(49, 93, 'Edit', 17, '#fff', 'middle', 600) + circle(350, 87, 22, DUSK) + mark('plus', 350, 87, '#fff') + text(20, 152, 'Alarms', 34, '#fff', 'start', 700) +
        more('bed', 32, 192, '#fff', 0.8) + text(52, 198, 'Sleep | Wake Up', 17, '#fff', 'start', 700) + text(20, 246, 'No Alarm', 34, '#9aa1ae', 'start', 300) + rect(296, 218, 74, 34, DUSK, 17) + text(333, 240, 'CHANGE', 12.5, ORANGE, 'middle', 700) + rect(20, 272, 350, 1, '#2b2e37') +
        text(20, 312, 'Other', 17, '#fff', 'start', 700) + (set ? one(374, '7:00', 'AM', 'Alarm', true) + one(478, '5:00', 'PM', 'Feed Biscuit', false) : one(374, '5:00', 'PM', 'Feed Biscuit', false)) +
        rect(22, 706, 346, 68, DUSK, 34) + rect(110, 711, 88, 58, '#373a45', 29) + [['globe', 'World Clock', 68], ['alarm', 'Alarms', 154], ['watch', 'Stopwatch', 240], ['timer', 'Timers', 322]].map(([m, s, x]) => more(m, x, 731, s === 'Alarms' ? ORANGE : '#fff', 0.9) + text(x, 761, s, 11.5, s === 'Alarms' ? ORANGE : '#fff', 'middle', 600)).join(''), '#fff');
    }
    const one = (y, days, time, half, on) => rect(16, y, 358, 104, on ? '#cfe0fb' : '#fff', 26) + text(38, y + 32, days, 15, on ? '#0c3a73' : GRAY) + text(38, y + 80, time, 42, on ? '#0c3a73' : INK) + text(40 + time.length * 22, y + 80, half, 19, on ? '#0c3a73' : INK) + toggle(302, y + 56, on, 'android');
    return screen('android', '#f3f5fc', text(24, 104, 'Alarms', 29) + mark('dots', 362, 96, INK) + (set ? one(134, 'Tomorrow', '7:00', 'AM', true) + one(244, 'Not scheduled', '5:00', 'PM', false) : one(134, 'Not scheduled', '5:00', 'PM', false)) +
      rect(298, 606, 72, 72, '#c6dafb', 24, SOFT) + mark('plus', 334, 642, '#0c3a73', 1.3) + rect(0, 700, W, 100, '#e7ecf7') + rect(14, 712, 60, 32, '#c6dafb', 16) + [['alarm', 'Alarm'], ['globe', 'World'], ['timer', 'Timers'], ['watch', 'Stopwatch'], ['bed', 'Bedtime']].map(([m, s], i) => more(m, 44 + i * 75.5, 728, INK, 0.85) + text(44 + i * 75.5, 764, s, 12.5, INK, 'middle', i ? 400 : 700)).join(''));
  };
  const plusBox = (phone) => (phone === 'apple' ? box(322, 59, 56, 56) : box(296, 604, 76, 76));
  // The turning wheel of hours. t goes from 0 (9 o'clock) to 1 (7 o'clock).
  const WHEEL = { from: at(76, 268), to: at(76, 356) };
  const wheel = (t) => {
    const now = 9 - 2 * t;
    const rolling = (x, list) => list.map(([s, away]) => { const far = Math.abs(away); return far > 2.7 ? '' : `<g opacity="${(1 - far * 0.33).toFixed(2)}" transform="translate(${x} ${268 + away * 44 * (1 - far * 0.05)}) scale(1 ${(1 - far * 0.13).toFixed(2)})">${text(0, 9, s, 26, '#fff', 'middle')}</g>`; }).join('');
    return screen('apple', '#15161c', circle(38, 88, 22, '#2a2c35') + mark('cross', 38, 88, '#fff', 0.8) + text(195, 95, 'Add Alarm', 19, '#fff', 'middle', 700) + circle(352, 88, 22, ORANGE) + more('tick', 352, 88, '#1b1204', 0.9) +
      rect(20, 245, 350, 46, '#2f323d', 14) + rolling(150, [4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => [String(h), h - now])) + rolling(218, [[58, -2], [59, -1], ['00', 0], ['01', 1], ['02', 2]].map(([s, a]) => [String(s), a])) + rolling(290, [['AM', 0], ['PM', 1]]) +
      rect(16, 430, 358, 236, '#23252e', 26) + [['Repeat', 'Never'], ['Label', 'Alarm'], ['Sound', 'Radial'], ['Snooze', '']].map(([a, b], i) => (i ? rect(36, 430 + i * 59, 318, 1, '#363944') : '') + text(36, 466 + i * 59, a, 18.5, '#fff') + (b ? text(332, 466 + i * 59, b, 17, '#a9b0bf', 'end') + mark('chevron', 348, 460 + i * 59, '#7d8492', 0.8) : toggle(296, 459 + i * 59, true, 'apple'))).join(''), '#fff');
  };
  const saveBox = box(324, 60, 56, 56);
  // The round clock face. First you pick the hour, then the minutes.
  const DIAL = { x: 195, y: 440, r: 88 };
  const onDial = (n) => { const a = (n / 12) * 2 * Math.PI; return [DIAL.x + Math.sin(a) * DIAL.r, DIAL.y - Math.cos(a) * DIAL.r]; };
  const dial = (hour, minutes) => {
    const [hx, hy] = onDial(minutes ? 12 : hour);
    const two = String(hour).padStart(2, '0');
    return alarmBack(rect(30, 170, 330, 482, '#e6ecf8', 32, SOFT) + text(56, 212, 'Select time', 15, GRAY, 'start', 600) + rect(56, 230, 100, 84, minutes ? '#f7f9fe' : '#c6dafb', 14) + text(106, 291, two, 52, '#0c3a73', 'middle') + text(172, 287, ':', 48, INK, 'middle') + rect(188, 230, 100, 84, minutes ? '#c6dafb' : '#f7f9fe', 14) + text(238, 291, '00', 52, '#0c3a73', 'middle') +
      `<rect x="298" y="230" width="44" height="84" rx="12" fill="none" stroke="#8b98ac" stroke-width="1.500"/>` + rect(299, 231, 42, 41, '#f6cfe0', 11) + text(320, 257, 'AM', 14.5, '#5b1539', 'middle', 700) + text(320, 299, 'PM', 14.5, INK, 'middle', 600) +
      circle(DIAL.x, DIAL.y, 114, '#f7f9fe') + line(`M${DIAL.x} ${DIAL.y}L${hx} ${hy}`, DEEP, 3) + circle(DIAL.x, DIAL.y, 5, DEEP) + circle(hx, hy, 22, DEEP) +
      Array.from({ length: 12 }, (_, i) => { const n = i + 1; const [x, y] = onDial(n); const mine = n === (minutes ? 12 : hour); return text(x, y + 6.5, minutes ? String((n * 5) % 60).padStart(2, '0') : String(n), 18.5, mine ? '#fff' : INK, 'middle', mine ? 700 : 400); }).join('') +
      mark('keypad', 66, 608, GRAY, 0.85) + text(238, 614, 'Cancel', 17, DEEP, 'middle', 700) + rect(288, 586, 56, 44, DEEP, 22) + text(316, 614, 'OK', 17, '#fff', 'middle', 700));
  };
  const alarmBack = (dialog) => screen('android', '#f3f5fc', text(24, 104, 'Alarms', 29) + rect(16, 134, 358, 104, '#fff', 26) + rect(0, 0, W, H, 'rgba(12,16,24,.45)') + dialog);
  const hourBox = (n) => { const [x, y] = onDial(n); return box(x - 23, y - 23, 46, 46); };
  const okBox = box(284, 582, 64, 52);

  // ---- Ring sound ----
  const LOUD = { apple: { from: 104, to: 296, y: 300 }, android: { from: 76, to: 284, y: 334 } };
  const loud = (phone, t, withKnob) => {
    const { from, to, y } = LOUD[phone];
    const x = from + (to - from) * t;
    if (phone === 'apple') {
      const lines = (top, list) => rect(16, top, 358, list.length * 54, '#fff', 26) + list.map(([a, b], i) => (i ? rect(36, top + i * 54, 318, 1, '#e4e6ec') : '') + text(36, top + 33 + i * 54, a, 18.5) + (b === 'off' ? toggle(298, top + 27 + i * 54, false, 'apple') : text(334, top + 33 + i * 54, b, 16.5, GRAY, 'end') + mark('chevron', 352, top + 27 + i * 54, '#a2a8b4'))).join('');
      return screen('apple', '#f1f2f7', glass(38, 88) + mark('back', 37, 88, INK) + text(195, 95, 'Sounds & Haptics', 19, INK, 'middle', 700) + lines(136, [['Silent Mode', 'off']]) + text(32, 242, 'Ringtone', 17, GRAY, 'start', 700) + rect(16, 256, 358, 88, '#fff', 26) +
        more('low', 50, y, GRAY, 0.9) + mark('speaker', 344, y, GRAY, 0.8) + rect(74, y - 3, 244, 6, '#dfe1e7', 3) + rect(74, y - 3, x - 74, 6, '#2a7de1', 3) + (withKnob ? `<g transform="translate(${x - 33} ${y - 33})">${DOT}</g>` : '') +
        lines(360, [['Ringtone', 'Reflection'], ['Change with Buttons', 'off'], ['Haptics', 'Always Play']]) + text(32, 564, 'Alarms and Timers', 17, GRAY, 'start', 700) + lines(578, [['Match Ringtone Volume', 'off']]) + text(32, 674, 'Alerts and System Sounds', 17, GRAY, 'start', 700) + lines(688, [['Text Tone', 'Note']]));
    }
    const bar = (top, name, m, fx, mine) => rect(16, top, 358, 96, '#fff', 20) + text(36, top + 32, name, 18.5) + rect(36, top + 58, 268, 16, '#cddaf0', 8) + rect(36, top + 58, fx - 36, 16, DEEP, 8) + (mine ? '' : rect(fx - 3, top + 46, 6, 40, DEEP, 3, 'stroke="#fff" stroke-width="3"')) + m(340, top + 66, INK);
    return screen('android', '#f3f5fc', circle(38, 88, 21, '#e2e8f5') + mark('arrow', 38, 88, INK, 0.85) + text(24, 146, 'Sound & vibration', 29) + bar(168, 'Media volume', m1('speaker'), 170) + bar(268, 'Ring volume', m1('phone'), x, true) + bar(368, 'Notification volume', m1('bell'), 150) + bar(468, 'Alarm volume', m2('alarm'), 230) + rect(16, 568, 358, 70, '#fff', 20) + text(36, 598, 'Phone ringtone', 18.5) + text(36, 620, 'Morning birds', 14.5, GRAY) + (withKnob ? `<g transform="translate(${x - 33} ${y - 33})">${BAR}</g>` : ''));
  };

  // ---- Wi-Fi ----
  const PLACES = ['Maya Home', 'Sunny 5G', 'Corner Cafe', 'Blue Door'];
  const NET = { apple: 408, android: 384 };
  const wifiList = (phone, joined) => {
    const others = joined ? PLACES.slice(1) : PLACES;
    if (phone === 'apple') {
      const bars = (y) => more('lock', 286, y, INK, 0.65) + mark('wifi', 314, y, INK, 0.8) + `<circle cx="346" cy="${y}" r="10" fill="none" stroke="${BLUE}" stroke-width="1.800"/>` + text(346, y + 5, 'i', 14, BLUE, 'middle', 700);
      return screen('apple', '#f1f2f7', glass(38, 88) + mark('back', 37, 88, INK) + rect(318, 66, 58, 44, '#fff', 22, SOFT) + text(347, 94, 'Edit', 17, INK, 'middle', 600) + rect(16, 128, 358, joined ? 240 : 186, '#fff', 26) + rect(36, 146, 44, 44, '#2a7de1', 12) + mark('wifi', 58, 168, '#fff', 1.15) + text(36, 220, 'Wi-Fi', 21, INK, 'start', 700) + text(36, 243, 'Pick a network to get online.', 15.5, GRAY) +
        rect(36, 260, 318, 1, '#e4e6ec') + text(36, 294, 'Wi-Fi', 18.5) + toggle(298, 288, true, 'apple') + (joined ? rect(36, 314, 318, 1, '#e4e6ec') + more('tick', 44, 341, BLUE, 0.7) + text(62, 347, 'Maya Home', 18.5) + bars(341) : '') +
        text(36, NET.apple - 14 + (joined ? 26 : -18), 'Other Networks', 16, GRAY, 'start', 700) + move(0, joined ? 26 : -18, 1, rect(16, NET.apple, 358, others.length * 58, '#fff', 26) + others.map((n, i) => (i ? rect(36, NET.apple + i * 58, 318, 1, '#e4e6ec') : '') + text(36, NET.apple + 35 + i * 58, n, 18.5) + bars(NET.apple + 29 + i * 58)).join('')));
    }
    return screen('android', '#f3f5fc', circle(38, 88, 21, '#e2e8f5') + mark('arrow', 38, 88, INK, 0.85) + text(24, 156, 'Internet', 31) + text(28, 196, 'Mobile data', 15, DEEP, 'start', 600) + rect(16, 208, 358, 70, '#fff', 20) + mark('cell', 48, 243, INK) + text(80, 240, 'Sunny Mobile', 18.5) + text(80, 260, joined ? 'Not in use' : 'Connected', 14.5, GRAY) +
      rect(16, 298, 358, 66, '#fff', 20) + text(36, 338, 'Wi-Fi', 18.5) + toggle(306, 331, true, 'android') + PLACES.map((n, i) => { const y = NET.android - 14 + i * 74; const on = joined && !i; return rect(16, y, 358, 70, on ? '#cfe0fb' : '#fff', 20) + mark('wifi', 48, y + 35, INK) + text(80, y + (on ? 32 : 42), n, 18.5) + (on ? text(80, y + 53, 'Connected', 14.5, '#0c3a73') + mark('cog', 344, y + 35, INK) : more('lock', 344, y + 35, GRAY, 0.9)); }).join(''));
  };
  const wifiBox = (phone) => (phone === 'apple' ? box(16, NET.apple - 18, 358, 58) : box(16, NET.android - 14, 358, 70));
  // Like a real phone, only the newest letter can be seen.
  const secret = (word, done) => (done ? '•'.repeat(word.length) : word.length ? '•'.repeat(word.length - 1) + word.at(-1) : '');
  const wifiPass = (phone, word) => {
    const full = word.length === 4;
    if (phone === 'apple') {
      return screen('apple', '#f1f2f7', glass(38, 88) + mark('cross', 38, 88, INK, 0.8) + circle(352, 88, 22, full ? '#2a7de1' : '#dfe1e7') + more('tick', 352, 88, full ? '#fff' : '#8b93a1', 0.9) + mark('wifi', 195, 146, '#2a7de1', 3) + text(36, 228, 'Join "Maya Home"', 25, INK, 'start', 700) + text(36, 262, 'Enter the password to join', 18, GRAY) + text(36, 286, 'this Wi-Fi network.', 18, GRAY) +
        rect(16, 312, 358, 58, '#fff', 29) + text(38, 348, 'Password', 18.5) + text(140, 348, secret(word), 22, INK, 'start', 600) + rect(144 + word.length * 12, 328, 2, 26, BLUE) + keyboard('apple', false));
    }
    return screen('android', '#f3f5fc', circle(38, 88, 21, '#e2e8f5') + mark('arrow', 38, 88, INK, 0.85) + text(24, 156, 'Maya Home', 31) + rect(16, 190, 358, 74, '#fff', 18) + rect(16, 261, 358, 3, DEEP) + text(34, 214, 'Password', 13.5, DEEP, 'start', 600) + text(34, 246, secret(word), 23, INK, 'start', 600) + rect(38 + word.length * 13, 224, 2, 26, DEEP) +
      rect(16, 286, 358, 62, '#fff', 18) + text(34, 323, 'Advanced options', 18) + move(344, 317, 1, line('M-6-3l6 6 6-6', INK, 2.6)) + `<rect x="150" y="380" width="96" height="52" rx="26" fill="none" stroke="#8b98ac" stroke-width="1.500"/>` + text(198, 412, 'Cancel', 17, DEEP, 'middle', 700) + rect(258, 380, 116, 52, full ? DEEP : '#d9dfeb', 26) + text(316, 412, 'Connect', 17, full ? '#fff' : '#6b7587', 'middle', 700) + keyboard('android', false));
  };
  const joinBox = (phone) => (phone === 'apple' ? saveBox : box(256, 376, 120, 60));

  // ---- Photos ----
  const frame = (x, y, s, body) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
  const soup = rect(0, 0, 100, 100, '#e9c98f') + rect(0, 0, 50, 50, '#f3dcae') + rect(50, 50, 50, 50, '#f3dcae') + `<ellipse cx="50" cy="57" rx="42" ry="36" fill="#0a1226" opacity=".2"/>` + circle(50, 52, 39, '#fff') + circle(50, 52, 31, '#d9482b') + circle(46, 48, 22, '#e8623d') + line('M34 50q10-14 22-4t16-6', '#fff3df', 4) + [[42, 62], [60, 58], [52, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.500" fill="#3f8f3f" transform="rotate(30 ${x} ${y})"/>`).join('');
  const SCENES = {
    soup,
    sea: rect(0, 0, 100, 60, '#ffbf86') + circle(50, 50, 16, '#fff0c2') + rect(0, 52, 100, 48, '#2f7fb0') + line('M20 64h26M50 74h34M10 86h30', '#bfe3f2', 3) + shape('M60 52h26l-6 10H66zM72 22v28H58z', '#fff'),
    tulips: rect(0, 0, 100, 100, '#cdeaf5') + rect(0, 66, 100, 34, '#6fb35f') + [[20, '#e2483d'], [42, '#f6b73c'], [64, '#d6567f'], [86, '#e2483d']].map(([x, c], i) => line(`M${x} 90V${48 + (i % 2) * 8}`, '#2f7a3a', 4) + shape(`M${x - 10} ${28 + (i % 2) * 8}l5 6 5-8 5 8 5-6v14a10 10 0 0 1-20 0z`, c)).join(''),
    cake: rect(0, 0, 100, 100, '#c9b6ef') + rect(18, 50, 64, 34, '#fff', 5) + rect(18, 50, 64, 12, '#ec7f8c', 5) + rect(10, 82, 80, 6, '#7a62cf', 3) + [34, 50, 66].map((x) => rect(x - 2, 32, 4, 18, '#3d8be0') + `<ellipse cx="${x}" cy="26" rx="3.500" ry="6" fill="#ffb52e"/>`).join(''),
    hills: rect(0, 0, 100, 100, '#a8d8ff') + circle(76, 24, 10, '#fff3b0') + shape('M0 70L30 30l22 30 16-20 32 34v26H0z', '#5b7fa8') + shape('M30 30l10 14-10 4-9-6z', '#fff') + shape('M0 78q50-20 100 0v22H0z', '#5fa55a'),
    tomato: rect(0, 0, 100, 100, '#e8e2d6') + [[34, 58, 22], [66, 62, 20], [50, 36, 18]].map(([x, y, r]) => circle(x, y, r, '#d93a2b') + circle(x - r * 0.35, y - r * 0.35, r * 0.25, '#ff8f7d') + line(`M${x - 7} ${y - r + 3}l7-4 7 4M${x} ${y - r - 1}v-5`, '#2f7a3a', 3)).join(''),
  };
  const ALBUM = ['sea', 'tulips', 'soup', 'cake', 'dog', 'hills', 'tomato', 'soup', 'sea', 'hills', 'cake', 'tulips'];
  const CELL = 130;
  const album = (top, count) => ALBUM.slice(0, count).map((n, i) => { const x = (i % 3) * CELL; const y = top + Math.floor(i / 3) * CELL; return n === 'dog' ? crop(x + 1, y + 1, 128, 128) : frame(x + 1, y + 1, 128, SCENES[n]); }).join('');
  const GRID_TOP = 176;
  const photos = screen('apple', '#fff', album(GRID_TOP, 12) + text(20, 128, 'Library', 34, INK, 'start', 700) + text(20, 156, 'Today', 16, GRAY, 'start', 600) + rect(232, 84, 74, 42, '#fff', 21, SOFT) + text(269, 111, 'Select', 16.5, INK, 'middle', 600) + photoOf('nana', 346, 105, 21) +
    rect(24, 712, 270, 60, '#fff', 30, SOFT) + rect(30, 718, 130, 48, '#e6e8ee', 24) + text(95, 748, 'Library', 16.5, BLUE, 'middle', 700) + text(226, 748, 'Collections', 16.5, INK, 'middle', 600) + glass(336, 742, 29) + mark('search', 336, 742, INK));
  const dogBox = (top) => box(CELL, top + CELL, CELL, CELL);
  const sheetTop = () => rect(0, 0, W, H, '#55606f') + rect(8, 58, 374, 760, '#f4f5f9', 38);
  const FRIENDS = [['Maya'], ['Tom', 'T', '#a8622a'], ['Rosa', 'R', '#4c5fb0'], ['Sam', 'S', '#c04b5a']];
  const shareSheet = screen('apple', '#55606f', sheetTop() + inside('thumb', '<rect x="28" y="80" width="54" height="54" rx="12"/>', crop(26, 78, 58, 58)) + text(96, 104, '1 Photo Selected', 17.5, INK, 'start', 700) + text(96, 126, 'Options', 15, BLUE, 'start', 600) + circle(346, 104, 20, '#e2e4eb') + mark('cross', 346, 104, INK, 0.7) +
    inside('big', '<rect x="76" y="154" width="238" height="270" rx="20"/>', crop(76, 154, 238, 270)) + circle(290, 400, 13, '#2a7de1', 'stroke="#fff" stroke-width="2.500"') + more('tick', 290, 400, '#fff', 0.6) + rect(28, 442, 334, 1, '#dcdfe7') +
    FRIENDS.map(([name, letter, color], i) => { const x = 62 + i * 89; return (i ? letterFace(x, 490, 33, letter, color) : photoOf('maya', x, 490, 33)) + circle(x + 24, 514, 11, '#27a746', 'stroke="#fff" stroke-width="2.500"') + move(x + 24, 514, 0.3, APPS.Messages[2]) + text(x, 546, name, 15, INK, 'middle', i ? 400 : 700); }).join('') +
    rect(28, 564, 334, 1, '#dcdfe7') + ['Messages', 'Mail', 'Notes', 'Photos'].map((n, i) => icon('apple', n, 62 + i * 89, 612) + text(62 + i * 89, 662, n, 14, INK, 'middle')).join('') + [['Copy Photo', 62], ['Add to Album', 195], ['Print', 328]].map(([s, x]) => circle(x, 712, 26, '#e2e4eb') + mark(s === 'Print' ? 'grid' : s === 'Copy Photo' ? 'picture' : 'plus', x, 712, INK, 0.9) + text(x, 758, s, 13, INK, 'middle')).join(''), '#fff');
  const friendBox = box(20, 448, 84, 108);
  const newMessage = screen('apple', '#55606f', sheetTop() + text(195, 98, 'New Message', 19, INK, 'middle', 700) + circle(346, 92, 20, '#e2e4eb') + mark('cross', 346, 92, INK, 0.7) + rect(8, 124, 374, 1, '#dcdfe7') + text(28, 156, 'To:', 18, GRAY) + rect(60, 135, 92, 32, '#dcebfb', 16) + photoOf('maya', 78, 151, 12) + text(118, 157, 'Maya', 17, BLUE, 'middle', 600) + rect(8, 178, 374, 1, '#dcdfe7') +
    rect(24, 278, 342, 254, '#fff', 26, SOFT) + inside('att', '<rect x="38" y="292" width="156" height="184" rx="16"/>', crop(38, 292, 156, 184)) + text(42, 511, 'Add comment or Send', 17, '#767c88') + rect(322, 486, 38, 34, 'url(#mine)', 17) + mark('up', 341, 503, '#fff', 0.85) + keyboard('apple', true), '#fff');
  const sendBox = box(314, 476, 54, 54);
  const PICK_TOP = 266;
  const picker = (chosen) => screen('android', '#f3f5fc', mark('cross', 34, 88, INK, 0.75) + text(64, 95, 'To Maya', 20) + rect(16, 122, 358, 50, '#e2e8f5', 25) + mark('search', 44, 147, GRAY) + text(68, 153, 'Search your photos', 17, GRAY) + rect(16, 186, 174, 42, '#c6dafb', 21) + text(103, 213, 'Photos', 16, '#0c3a73', 'middle', 700) + rect(200, 186, 174, 42, '#e2e8f5', 21) + text(287, 213, 'Collections', 16, INK, 'middle', 600) + text(18, 255, 'Recent', 15.5, GRAY, 'start', 600) +
    album(PICK_TOP, 12) + (chosen ? rect(CELL + 3, PICK_TOP + CELL + 3, CELL - 6, CELL - 6, 'none', 14, `stroke="${DEEP}" stroke-width="7"`) + circle(CELL + 24, PICK_TOP + CELL + 24, 14, DEEP, 'stroke="#fff" stroke-width="2.500"') + more('tick', CELL + 24, PICK_TOP + CELL + 24, '#fff', 0.6) + rect(0, 704, W, 96, '#e7ecf7') + rect(16, 716, 212, 54, '#fff', 27) + text(38, 749, 'Add text', 17, GRAY) + rect(244, 716, 130, 54, DEEP, 27) + text(294, 749, 'Send', 18, '#fff', 'middle', 700) + mark('send', 342, 743, '#fff', 0.9) : ''));
  const sendPill = box(242, 712, 134, 62);
  const pictureIcon = box(268, 716, 44, 56);
  // After sending: the photo is in the chat, then Maya writes back.
  const photoSent = (phone, stage) => {
    const y = TOP[phone] + 114;
    return chat(phone, inside('sent', `<rect x="196" y="${y}" width="176" height="200" rx="22"/>`, crop(196, y, 176, 200)) + (stage ? bubble(phone, y + 214, 238, 'Aww! Good dog, Biscuit!') : text(368, y + 222, phone === 'apple' ? 'Delivered' : 'Sent', 13, GRAY, 'end', 600)) + typing(phone, 770));
  };

  // ---- A web page with a fake warning ----
  const fake = rect(0, 0, W, H, '#fff4f3') + rect(0, 0, W, 330, '#c81e1e') + shape('M195 122l62 108H133z', '#ffd34d', 'stroke="#ffd34d" stroke-width="14" stroke-linejoin="round"') + rect(189, 158, 12, 42, '#7d1010', 6) + circle(195, 216, 7.5, '#7d1010') + text(195, 292, 'VIRUS FOUND!', 38, '#fff', 'middle', 700) +
    text(195, 376, 'Your phone has 13 viruses!', 23, INK, 'middle', 700) + text(195, 410, 'Your photos will be erased', 19, INK, 'middle') + text(195, 436, 'in 2 minutes. Call us now:', 19, INK, 'middle') + text(195, 490, '800-555-0199', 38, '#c81e1e', 'middle', 700) + rect(50, 524, 290, 66, '#c81e1e', 14) + text(195, 566, 'CALL NOW', 25, '#fff', 'middle', 700) + rect(110, 610, 170, 46, '#e3d5d4', 10) + text(195, 639, 'Close this', 18, INK, 'middle');
  const recipe = rect(0, 0, W, H, '#fffaf1') + text(24, 158, 'Easy tomato soup', 33, INK, 'start', 700) + text(24, 188, 'Ready in 30 minutes', 17, GRAY) + inside('dish', '<rect x="24" y="210" width="342" height="230" rx="22"/>', `<svg x="24" y="210" width="342" height="230" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">${soup}</svg>`) + ['1. Cut six tomatoes.', '2. Cook them with one onion.', '3. Add water and a little salt.', '4. Blend it. Enjoy!'].map((s, i) => text(24, 488 + i * 40, s, 20)).join('');
  const webBar = (phone, site) => (phone === 'apple'
    ? glass(40, 748, 25) + mark('back', 39, 748, INK) + rect(76, 723, 238, 50, '#fff', 25, SOFT) + text(195, 754, site, 16.5, INK, 'middle') + more('reload', 292, 748, INK, 0.75) + glass(350, 748, 25) + mark('more', 350, 748, INK)
    : rect(0, 0, W, 116, '#eef2fb') + more('house', 28, 86, INK, 0.9) + rect(52, 62, 214, 48, '#fff', 24) + text(72, 92, site, 15.5) + mark('plus', 288, 86, INK, 0.85) + `<rect x="312" y="74" width="25" height="25" rx="6" fill="none" stroke="${INK}" stroke-width="2.600"/>` + text(324.5, 92, site.startsWith('virus') ? '2' : '1', 15, INK, 'middle', 700) + mark('dots', 366, 86, INK));
  const PAGE = { apple: 'translate(0 -36)', android: 'translate(0 34)' };
  const web = (phone, page) => {
    const bad = page === 'fake';
    return screen(phone, bad ? '#fff4f3' : '#fffaf1', `<g transform="${bad ? PAGE[phone] : 'translate(0 ' + (phone === 'apple' ? -36 : 6) + ')'}">${bad ? fake : recipe}</g>` + (bad && phone === 'apple' ? rect(0, 0, W, 60, '#c81e1e') : '') + webBar(phone, bad ? 'virus-help.example' : 'soup.example'), bad && phone === 'apple' ? '#fff' : INK);
  };
  const webMenu = screen('apple', '#fff4f3', `<g transform="${PAGE.apple}">${fake}</g>` + rect(0, 0, W, 60, '#c81e1e') + webBar('apple', 'virus-help.example') + rect(0, 0, W, H, 'rgba(12,16,24,.16)') + rect(132, 470, 244, 304, '#fff', 32, SOFT) +
    [['share', 'Share', 172], ['', 'Bookmarks', 252], ['', 'All Tabs', 334]].map(([m, s, x]) => (m ? mark(m, x, 510, INK) : more(s === 'All Tabs' ? 'tabs' : 'book', x, 510, INK, 1.1)) + text(x, 544, s, 14, INK, 'middle', 600)).join('') + rect(154, 564, 200, 1, '#dfe2e8') + [['plus', 'New Tab'], ['plus', 'New Private Tab'], ['heart', 'Add Bookmark'], ['search', 'Find on Page']].map(([m, s], i) => mark(m, 166, 592 + i * 46, INK, 0.8) + text(192, 598 + i * 46, s, 17.5)).join(''), '#fff');
  const allTabsBox = box(296, 484, 76, 72);
  const TABS = { apple: 100, android: 184 };
  const tabs = (phone, both) => {
    const top = TABS[phone];
    const apple = phone === 'apple';
    const one = (i, name, body, bg) => { const x = 16 + i * 184; return rect(x, top, 174, 284, apple ? '#fff' : '#d6e2f6', 22, SOFT) + inside('t' + i + name[0], `<rect x="${x + 5}" y="${top + 42}" width="164" height="237" rx="17"/>`, rect(x, top, 174, 290, bg) + `<g transform="translate(${x + 5} ${top + 24}) scale(.42)">${body}</g>`) + text(x + 14, top + 28, name, 14.5, INK, 'start', 700) + mark('cross', x + 150, top + 23, INK, 0.75); };
    const cards = both ? one(0, 'VIRUS FOUND!', fake, '#fff4f3') + one(1, 'Tomato soup', recipe, '#fffaf1') : one(0, 'Tomato soup', recipe, '#fffaf1');
    return screen(phone, apple ? '#c9d4e6' : '#f3f5fc', cards + (apple
      ? glass(40, 746, 25) + mark('plus', 40, 746, INK) + rect(110, 721, 170, 50, '#fff', 25, SOFT) + text(195, 752, both ? '2 Tabs' : '1 Tab', 17.5, INK, 'middle', 700) + circle(350, 746, 25, '#2a7de1', SOFT) + more('tick', 350, 746, '#fff')
      : rect(18, 64, 46, 46, '#c6dafb', 15) + mark('plus', 41, 87, '#0c3a73') + rect(150, 64, 90, 46, '#e2e8f5', 23) + `<rect x="182" y="74" width="26" height="26" rx="6" fill="none" stroke="${INK}" stroke-width="2.600"/>` + text(195, 93, both ? '2' : '1', 15, INK, 'middle', 700) + mark('dots', 362, 87, INK) + rect(16, 122, 358, 46, '#e2e8f5', 23) + text(40, 151, 'Search your tabs', 16.5, GRAY)));
  };
  const crossBox = (phone) => box(16 + 124, TABS[phone], 50, 46);
  const soupBox = (phone) => box(16, TABS[phone], 174, 284);

  Object.assign(PT.kit, { more, control, tile, tick: m1 }); // For draw-daily.js.
  Object.assign(PT.draw, { pull, torch, torchBox, alarms, plusBox, WHEEL, wheel, saveBox, dial, hourBox, okBox, LOUD, loud, wifiList, wifiBox, wifiPass, joinBox, photos, dogBox, GRID_TOP, PICK_TOP, shareSheet, friendBox, newMessage, sendBox, picker, sendPill, pictureIcon, photoSent, web, webMenu, allTabsBox, tabs, crossBox, soupBox });
})();
