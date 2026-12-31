// Pretend screens for talking to type, the magnifier, headphones, airplane
// mode, timers, the calendar, scam calls and updates.
// Same tools and same rules as draw.js.
(function () {
  const { W, H, INK, GRAY, BLUE, RED, SOFT, TOP, rect, circle, shape, line, text, move, inside, screen, homeBody, mark, more, glass, toggle, photoOf, chat, bubble, typing, keyboard, strangerPage, panel } = PT.kit;
  const { box, at } = PT.draw;
  const DEEP = '#0c57a8';
  const PALE = '#f3f5fc';
  const SHADE = rect(0, 0, W, H, 'rgba(12,16,24,.42)');
  const pageTop = (phone, title) => (phone === 'apple' ? glass(38, 88) + mark('back', 37, 88, INK) + text(195, 95, title, 19, INK, 'middle', 700) : circle(38, 88, 21, '#e2e8f5') + mark('arrow', 38, 88, INK, 0.85) + text(24, 156, title, 30));

  // ---- Talk instead of typing ----
  const SPOKEN = 'See you Sunday!';
  const talk = (phone, listening) => chat(phone, phone === 'apple'
    ? typing('apple', 538, listening ? SPOKEN : '') + keyboard('apple', !listening) + (listening ? circle(350, 776, 16, '#2a7de1') + mark('mic', 350, 777, '#fff', 0.75) : mark('mic', 350, 775, INK, 0.95))
    : typing('android', 490, listening ? SPOKEN : '') + rect(0, 498, W, 60, '#e7ecf7') + (listening ? text(195, 529, 'Speak now', 17, INK, 'middle', 600) + mark('arrow', 34, 523, INK, 0.8) : ['grid', 'smile', 'picture', 'cog'].map((m, i) => mark(m, 40 + i * 70, 523, GRAY, 0.9)).join('')) +
      circle(354, 523, 19, listening ? DEEP : '#e7ecf7') + mark('mic', 354, 523, listening ? '#fff' : INK, 0.9) + keyboard('android', !listening));
  const micBox = (phone) => (phone === 'apple' ? box(320, 746, 62, 52) : box(326, 498, 58, 50));
  const talkSend = (phone) => (phone === 'apple' ? box(326, 486, 50, 54) : box(322, 434, 58, 60));
  const spoken = (phone, stage) => {
    const y = TOP[phone] + 114;
    return chat(phone, bubble(phone, y, 172, SPOKEN, true) + (stage ? bubble(phone, y + 62, 224, 'Yay! I will make soup.') : text(368, y + 64, phone === 'apple' ? 'Delivered' : 'Sent', 13, GRAY, 'end', 600)) + typing(phone, 770));
  };

  // ---- Magnifier: a soup box with tiny words on it ----
  const TINY = ['1. Pour the soup in a pot.', '2. Add one cup of milk.', '3. Heat it for 5 minutes.', '4. Stir it. Enjoy it hot!'];
  const soupPack = rect(-100, -100, 600, 1000, '#c79a68') + [60, 180, 300, 420, 540, 660].map((y) => line(`M-100 ${y}H500`, '#b4844f', 3)).join('') + `<ellipse cx="205" cy="528" rx="150" ry="22" fill="#5d3c1c" opacity=".35"/>` +
    rect(84, 74, 222, 456, '#c8372d', 12) + rect(84, 74, 26, 456, '#a92a22', 12) + text(206, 132, 'Tomato', 38, '#fff', 'middle', 700) + text(206, 168, 'Soup', 34, '#ffe08a', 'middle', 700) + `<ellipse cx="205" cy="452" rx="66" ry="42" fill="#fff"/><ellipse cx="205" cy="448" rx="52" ry="30" fill="#e8623d"/>` + line('M178 446q12-12 26-3t24-6', '#fff3df', 5) +
    rect(146, 262, 98, 76, '#fffdf4', 3) + text(153, 277, 'How to cook', 8.5, INK, 'start', 700) + TINY.map((s, i) => text(153, 290 + i * 11.5, s, 6.6)).join('');
  const zoomed = (t) => { const s = 1 + 2.4 * t; return `<g transform="translate(195 300) scale(${s}) translate(-195 -300)">${soupPack}</g>`; };
  const ZOOM = { from: at(116, 616), to: at(292, 616) };
  const gear = (x, y) => circle(x, y, 27, 'rgba(255,255,255,.16)') + mark('cog', x, y, '#fff', 1.1);
  // frozen: the picture is held still, so the hand can rest.
  const magnifier = (phone, t, frozen) => {
    if (phone === 'apple') {
      const x = 116 + 176 * t;
      return screen('apple', '#c79a68', zoomed(t) + (frozen
        ? circle(38, 88, 22, 'rgba(12,14,19,.75)') + mark('cross', 38, 88, '#fff', 0.8) + circle(352, 88, 22, 'rgba(12,14,19,.75)') + mark('share', 352, 88, '#fff', 0.85)
        : rect(8, 562, 374, 218, 'rgba(18,20,26,.94)', 40) + rect(175, 572, 40, 5, '#6d7280', 3) + circle(42, 616, 19, 'rgba(255,255,255,.12)') + mark('glass', 42, 616, '#ffd34d', 0.9) + mark('minus', 84, 616, '#fff', 0.8) + rect(108, 613, 194, 6, '#565b68', 3) + rect(108, 613, x - 108, 6, '#ffd34d', 3) + (t === 1 ? circle(292, 616, 14, '#ffd34d') : '') + mark('plus', 330, 616, '#fff', 0.8) +
          circle(76, 692, 27, 'rgba(255,255,255,.16)') + mark('grid', 76, 692, '#fff', 1.1) + circle(195, 692, 34, 'none', 'stroke="#fff" stroke-width="4"') + circle(195, 692, 27, '#fff') + gear(314, 692) + [['Activities', 76], ['Capture', 195], ['Settings', 314]].map(([s, cx]) => text(cx, 750, s, 14, '#fff', 'middle')).join('')), frozen ? '#15181e' : '#15181e');
    }
    const square = (x, m) => `<rect x="${x - 30}" y="646" width="60" height="60" rx="18" fill="none" stroke="#c6dafb" stroke-width="2.500"/>` + mark(m, x, 676, '#fff', 1.1);
    return screen('android', '#11141b', inside('view', '<rect x="8" y="54" width="374" height="528" rx="28"/>', zoomed(t)) + (frozen
      ? circle(195, 676, 34, '#c6dafb') + mark('cross', 195, 676, '#0c3a73', 1.1) + [['down', 'Save', 76], ['share', 'Share', 314]].map(([m, s, x]) => circle(x, 676, 27, '#2b3140') + mark(m, x, 676, '#fff', 0.9) + text(x, 728, s, 14.5, '#fff', 'middle')).join('')
      : rect(140, 592, 110, 36, '#2b3140', 18) + text(195, 616, `Zoom ${(1 + 2.4 * t).toFixed(1)}x`, 15.5, '#fff', 'middle', 600) + square(96, 'minus') + square(294, 'plus') + circle(195, 676, 40, 'none', 'stroke="#fff" stroke-width="4"') + circle(195, 676, 32, '#fff') + rect(130, 734, 130, 38, '#c6dafb', 19) + text(195, 759, 'Reset zoom', 15.5, '#0c3a73', 'middle', 700)), '#fff');
  };
  const plusZoom = box(260, 642, 68, 68);
  const holdBox = (phone) => (phone === 'apple' ? box(153, 652, 84, 108) : box(150, 632, 90, 90));

  // ---- Headphones ----
  const MINE = 'Blue Headphones';
  const phones = (x, y, c, s = 1) => move(x, y, s, line('M-11 4V0a11 11 0 0 1 22 0v4', c, 2.8) + rect(-13, 1, 7, 12, c, 3) + rect(6, 1, 7, 12, c, 3));
  const appleBlue = (on) => {
    const row = (y, name, words, first) => (first ? '' : rect(36, y, 318, 1, '#e4e6ec')) + text(36, y + 36, name, 18.5) + text(318, y + 36, words, 15.5, GRAY, 'end') + `<circle cx="342" cy="${y + 30}" r="10" fill="none" stroke="${BLUE}" stroke-width="1.800"/>` + text(342, y + 35, 'i', 14, BLUE, 'middle', 700);
    return screen('apple', '#f1f2f7', glass(38, 88) + mark('back', 37, 88, INK) + rect(16, 128, 358, 208, '#fff', 26) + rect(36, 146, 44, 44, '#2a7de1', 12) + mark('bluetooth', 58, 168, '#fff', 1.15) + text(36, 220, 'Bluetooth', 21, INK, 'start', 700) + text(36, 244, 'Connect headphones, speakers', 15.5, GRAY) + text(36, 264, 'and more, with no wire.', 15.5, GRAY) + rect(36, 280, 318, 1, '#e4e6ec') + text(36, 314, 'Bluetooth', 18.5) + toggle(298, 308, true, 'apple') +
      text(36, 374, 'My Devices', 16, GRAY, 'start', 700) + rect(16, 388, 358, 180, '#fff', 26) + row(388, MINE, on ? 'Connected' : 'Not Connected', true) + row(448, 'Kitchen speaker', 'Not Connected') + row(508, 'My car', 'Not Connected') + text(36, 606, 'Other Devices', 16, GRAY, 'start', 700) + more('reload', 158, 600, GRAY, 0.6));
  };
  const appleBlueBox = box(16, 388, 358, 60);
  const line2 = (y, m, a, b, tint = '#fff') => rect(16, y, 358, 70, tint, 20) + m(48, y + 35, INK) + text(82, b ? y + 32 : y + 42, a, 18.5) + (b ? text(82, y + 54, b, 14.5, GRAY) : '');
  const m1 = (name) => (x, y, c) => mark(name, x, y, c);
  const devices = (on) => screen('android', PALE, pageTop('android', 'Connected devices') + (on ? text(28, 200, 'Media devices', 15, DEEP, 'start', 700) + line2(212, phones, MINE, 'Active', '#cfe0fb') : '') +
    move(0, on ? 104 : 0, 1, line2(184, m1('plus'), 'Pair new device') + text(28, 288, 'Saved devices', 15, DEEP, 'start', 700) + line2(300, m1('speaker'), 'Kitchen speaker', 'Not connected') + line2(374, m1('chevron'), 'See all') + line2(464, m1('cog'), 'Connection preferences', 'Bluetooth, NFC')));
  const pairBox = box(16, 184, 358, 70);
  const pairing = (ask) => screen('android', PALE, pageTop('android', 'Pair new device') + line2(184, m1('phone'), 'Device name', 'Your Pixel') + text(28, 288, 'Available devices', 15, DEEP, 'start', 700) + line2(300, phones, MINE) + line2(374, m1('video'), 'Tom\'s TV') + line2(448, m1('bluetooth'), 'Bathroom scale') +
    (ask ? SHADE + rect(30, 300, 330, 196, '#eef2fc', 32, SOFT) + text(56, 348, 'Pair with', 23) + text(56, 378, MINE + '?', 23) + text(190, 460, 'Cancel', 18, DEEP, 'middle', 700) + rect(244, 430, 92, 48, DEEP, 24) + text(290, 460, 'Pair', 18, '#fff', 'middle', 700) : ''));
  const foundBox = box(16, 300, 358, 70);
  const yesPair = box(240, 426, 100, 56);

  // ---- Airplane mode ----
  const flyPull = (phone, t) => screen(phone, '#1c1737', homeBody(phone) + (t ? (phone === 'apple' ? `<g opacity="${t}">${panel(phone, 0.6, true)}</g>` : `<g transform="translate(0 ${-H * (1 - t)})">${panel(phone, 0.6, true)}</g>`) : ''), '#fff', true);
  const fly = (phone, on) => screen(phone, '#1b2140', homeBody(phone) + panel(phone, 0.6, on), '#fff', on);
  const flyBox = (phone) => (phone === 'apple' ? box(38, 112, 64, 64) : box(20, 362, 170, 68));

  // ---- Timer ----
  const NIGHT = '#0c0d11';
  const DUSK = '#1d1f26';
  const ORANGE = '#ff9f1c';
  const clockTabs = (phone) => (phone === 'apple'
    ? rect(22, 706, 346, 68, DUSK, 34) + rect(280, 711, 84, 58, '#373a45', 29) + [['globe', 'World Clock', 68], ['alarm', 'Alarms', 154], ['watch', 'Stopwatch', 240], ['timer', 'Timers', 322]].map(([m, s, x]) => more(m, x, 731, s === 'Timers' ? ORANGE : '#fff', 0.9) + text(x, 761, s, 11.5, s === 'Timers' ? ORANGE : '#fff', 'middle', 600)).join('')
    : rect(0, 700, W, 100, '#e7ecf7') + rect(165, 712, 60, 32, '#c6dafb', 16) + [['alarm', 'Alarm'], ['globe', 'World'], ['timer', 'Timers'], ['watch', 'Stopwatch'], ['bed', 'Bedtime']].map(([m, s], i) => more(m, 44 + i * 75.5, 728, INK, 0.85) + text(44 + i * 75.5, 764, s, 12.5, INK, 'middle', i === 2 ? 700 : 400)).join(''));
  const timersTab = (phone) => (phone === 'apple' ? box(284, 708, 78, 64) : box(158, 706, 74, 70));
  // The wheel of minutes. t goes from 0 (12 minutes) to 1 (10 minutes).
  const MINUTES = { from: at(196, 212), to: at(196, 300) };
  const timer = (phone, t = 0) => {
    if (phone === 'apple') {
      const now = 12 - 2 * t;
      const rolling = (x, list) => list.map(([s, away]) => { const far = Math.abs(away); return far > 1.7 ? '' : `<g opacity="${(1 - far * 0.45).toFixed(2)}">${text(x, 221 + away * 44, s, 25, '#fff', 'end')}</g>`; }).join('');
      return screen('apple', NIGHT, circle(38, 88, 22, DUSK) + mark('cross', 38, 88, '#fff', 0.8) + text(195, 95, 'Timer', 19, '#fff', 'middle', 700) + circle(352, 88, 22, '#2fae4e') + more('play', 353, 88, '#fff', 0.85) +
        rect(16, 126, 358, 172, DUSK, 28) + rect(28, 191, 334, 42, '#373a45', 14) + rolling(58, [['0', 0], ['1', 1]]) + text(64, 219, 'hours', 15.5, '#fff', 'start', 600) + rolling(178, [8, 9, 10, 11, 12, 13, 14].map((m) => [String(m), m - now])) + text(184, 219, 'min', 15.5, '#fff', 'start', 600) + rolling(298, [['0', 0], ['1', 1]]) + text(304, 219, 'sec', 15.5, '#fff', 'start', 600) +
        rect(16, 316, 358, 112, DUSK, 28) + text(36, 350, 'Label', 18, '#fff') + text(354, 350, 'Timer', 17, '#a9b0bf', 'end') + rect(36, 372, 318, 1, '#363944') + text(36, 406, 'When Timer Ends', 18, '#fff') + text(354, 406, 'Radar', 17, '#a9b0bf', 'end') +
        text(20, 470, 'Presets', 20, '#fff', 'start', 700) + ['1', '2', '3', '5', '15', '20', '30', '45'].map((n, i) => { const x = 62 + (i % 4) * 89; const y = 528 + Math.floor(i / 4) * 88; return circle(x, y, 36, '#3b2a10') + text(x, y + 4, n, 23, ORANGE, 'middle', 700) + text(x, y + 20, 'MIN', 11, ORANGE, 'middle', 700); }).join('') + clockTabs('apple'), '#fff');
    }
    return screen('android', PALE, text(24, 104, 'Timers', 29) + mark('dots', 362, 96, INK) + ['Hours', 'Minutes', 'Seconds'].map((s, i) => rect(24 + i * 118, 126, 106, 78, '#dfe8fa', 20) + text(77 + i * 118, 182, '00', 44, '#0c3a73', 'middle') + text(77 + i * 118, 226, s, 14.5, GRAY, 'middle')).join('') +
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', ''].map((n, i) => { const x = 77 + (i % 3) * 118; const y = 282 + Math.floor(i / 3) * 62; return n ? text(x, y, n, 30, INK, 'middle') : move(x, y - 10, 1.1, line('M-4-8h13V8H-4l-8-8zM-1-3l6 6M5-3l-6 6', INK, 2.2)); }).join('') +
      ['1', '5', '10', '15'].map((n, i) => rect(20 + i * 89, 500, 82, 62, '#c6dafb', 31) + text(61 + i * 89, 530, n, 22, '#0c3a73', 'middle', 700) + text(61 + i * 89, 549, 'min', 13, '#0c3a73', 'middle', 600)).join('') + rect(20, 578, 350, 72, '#bfe3c5', 36) + text(195, 621, 'Start', 21, '#17462a', 'middle', 700) + clockTabs('android'));
  };
  const goBox = box(324, 60, 56, 56);
  const tenBox = box(198, 498, 82, 66);
  // left is the time that is left. done: the timer rings.
  const running = (phone, left, part) => {
    const apple = phone === 'apple';
    const [x, y, r] = apple ? [195, 340, 140] : [195, 330, 118];
    const round = 2 * Math.PI * r;
    const ring = (c, much) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${round * much} ${round}" transform="rotate(-90 ${x} ${y})"/>`;
    return apple
      ? screen('apple', NIGHT, circle(38, 88, 22, DUSK) + mark('back', 37, 88, '#fff') + text(195, 95, '10 min', 19, '#fff', 'middle', 700) + ring('#33363f', 1) + ring(ORANGE, part) + text(195, 362, left, 62, '#fff', 'middle', 300) + circle(96, 560, 42, '#33363f') + text(96, 566, 'Cancel', 17, '#fff', 'middle', 600) + circle(294, 560, 42, '#3b2a10') + text(294, 566, 'Pause', 17, ORANGE, 'middle', 600) + clockTabs('apple'), '#fff')
      : screen('android', PALE, text(24, 104, 'Timers', 29) + mark('dots', 362, 96, INK) + rect(16, 126, 358, 470, '#dfe8fa', 32) + text(40, 164, '10 min timer', 17, '#0c3a73', 'start', 600) + mark('cross', 342, 158, INK, 0.75) + ring('#b9c9e6', 1) + ring(DEEP, part) + text(195, 348, left, 54, '#0c3a73', 'middle') +
        rect(60, 492, 124, 68, '#c6dafb', 34) + text(122, 532, '+1:00', 19, '#0c3a73', 'middle', 700) + rect(206, 492, 124, 68, DEEP, 34) + rect(258, 513, 7, 26, '#fff', 2) + rect(271, 513, 7, 26, '#fff', 2) + clockTabs('android'));
  };

  // ---- Calendar. The day is the next Sunday, so it always makes sense. ----
  const today = new Date();
  const sunday = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7 - today.getDay());
  const [year, month, day] = [sunday.getFullYear(), sunday.getMonth(), sunday.getDate()];
  const MONTH = sunday.toLocaleDateString('en-US', { month: 'long' });
  const SHORT = sunday.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const lead = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const rows = Math.ceil((lead + days) / 7);
  const GRID = { apple: { top: 206, high: 46 }, android: { top: 172, high: 86 } };
  const cell = (phone, n) => { const at0 = lead + n - 1; return [33 + (at0 % 7) * 54, GRID[phone].top + Math.floor(at0 / 7) * GRID[phone].high]; };
  const isToday = (n) => month === today.getMonth() && n === today.getDate();
  const grid = (phone, picked, added) => ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((s, i) => text(33 + i * 54, GRID[phone].top - (phone === 'apple' ? 34 : 44), s, 13.5, GRAY, 'middle', 600)).join('') +
    Array.from({ length: days }, (_, i) => { const n = i + 1; const [x, y] = cell(phone, n); const mine = picked && n === day; return (isToday(n) ? circle(x, y - 7, 18, phone === 'apple' && !mine ? RED : phone === 'apple' ? INK : DEEP) : mine ? circle(x, y - 7, 18, INK) : '') + text(x, y, String(n), phone === 'apple' ? 20 : 16.5, isToday(n) || mine ? '#fff' : INK, 'middle', isToday(n) || mine ? 700 : 400) + (added && n === day ? circle(x, y + 17, 3.5, BLUE) : ''); }).join('');
  const sundayBox = (phone) => { const [x, y] = cell(phone, day); return phone === 'apple' ? box(x - 25, y - 30, 50, 44) : box(x - 27, y - 32, 54, 80); };
  const plate = (y) => rect(20, y, 350, 62, '#dcebfb', 16) + rect(20, y, 6, 62, BLUE, 3) + text(40, y + 27, 'Soup', 18.5, INK, 'start', 700) + text(40, y + 49, '12:00 to 1:00 PM', 15, GRAY);
  const month1 = (phone, { picked = false, added = false } = {}) => {
    if (phone === 'apple') {
      const low = GRID.apple.top + rows * GRID.apple.high + 24 - (rows > 5 ? 14 : 0);
      return screen('apple', '#fff', rect(18, 66, 92, 44, '#fff', 22, SOFT) + mark('back', 38, 88, INK, 0.8) + text(52, 95, String(year), 18, INK, 'start', 600) + rect(270, 66, 104, 44, '#fff', 22, SOFT) + mark('search', 298, 88, INK, 0.9) + mark('plus', 348, 88, INK) + text(20, 148, MONTH, 32, INK, 'start', 700) + grid('apple', picked, added) + rect(0, low + 6, W, 1, '#e1e4ea') +
        text(20, low + 40, picked ? 'Sunday, ' + SHORT : 'Today', 18, INK, 'start', 700) + (added ? plate(low + 58) : text(195, low + 110, 'No Events', 20, GRAY, 'middle', 600)) + rect(20, 724, 82, 44, '#fff', 22, SOFT) + text(61, 752, 'Today', 16.5, INK, 'middle', 600) + glass(346, 746, 24) + mark('talk', 346, 746, INK, 0.8));
    }
    return screen('android', PALE, line('M22 82h18M22 89h18M22 96h18', INK, 2.4) + text(56, 97, MONTH, 22, INK, 'start', 600) + move(66 + MONTH.length * 12.5, 90, 0.8, line('M-6-3l6 6 6-6', INK, 3)) + mark('search', 300, 89, INK) + photoOf('nana', 350, 89, 17) + Array.from({ length: rows }, (_, i) => rect(4, 139 + i * 86, 382, 82, '#fff', 14)).join('') + grid('android', false, false) + plusButton);
  };
  const plusButton = rect(302, 700, 70, 70, '#c6dafb', 24, SOFT) + mark('plus', 337, 735, '#0c3a73', 1.3);
  const addDay = (phone) => (phone === 'apple' ? box(322, 60, 54, 56) : box(298, 696, 78, 78));
  // One day on Android, hour by hour.
  const oneDay = ({ menu = false, added = false } = {}) => screen('android', PALE, line('M22 82h18M22 89h18M22 96h18', INK, 2.4) + text(56, 97, MONTH, 22, INK, 'start', 600) + mark('search', 300, 89, INK) + photoOf('nana', 350, 89, 17) + rect(0, 124, W, 700, '#fff', 28) + text(38, 156, 'Sun', 14.5, GRAY, 'middle', 600) + text(38, 188, String(day), 28, INK, 'middle') +
    [10, 11, 12, 1, 2, 3, 4, 5].map((h, i) => text(52, 235 + i * 72, `${h} ${h > 9 && h < 12 ? 'AM' : 'PM'}`, 13.5, GRAY, 'end') + rect(64, 230 + i * 72, 326, 1, '#dfe3ea')).join('') + (added ? rect(68, 376, 306, 68, '#1f7ae0', 14) + text(84, 406, 'Soup', 18.5, '#fff', 'start', 700) + text(84, 429, '12 to 1 PM', 15, '#fff') : '') +
    (menu ? rect(0, 0, W, H, 'rgba(255,255,255,.7)') + [['sun', 'Birthday'], ['tick', 'Task'], ['grid', 'Event']].map(([m, s], i) => rect(212, 508 + i * 62, 160, 54, '#c6dafb', 27, SOFT) + (m === 'tick' ? more(m, 244, 535 + i * 62, '#0c3a73', 0.9) : mark(m, 244, 535 + i * 62, '#0c3a73', 0.9)) + text(268, 541 + i * 62, s, 17.5, '#0c3a73', 'start', 700)).join('') + rect(302, 700, 70, 70, DEEP, 35, SOFT) + mark('cross', 337, 735, '#fff') : plusButton));
  const eventBox = box(208, 628, 168, 62);
  const event = (phone, word) => {
    const end = [0, 15, 27, 40, 52][word.length];
    if (phone === 'apple') {
      const pill = (x, y, w, s) => rect(x, y, w, 34, '#eceef3', 17) + text(x + w / 2, y + 23, s, 16, INK, 'middle');
      return screen('apple', '#f1f2f7', glass(38, 88) + mark('cross', 38, 88, INK, 0.8) + rect(96, 66, 198, 44, '#e3e5eb', 22) + rect(99, 69, 98, 38, '#fff', 19, SOFT) + text(148, 94, 'Event', 16.5, INK, 'middle', 700) + text(244, 94, 'Reminder', 16.5, INK, 'middle') + circle(352, 88, 22, word ? RED : '#dfe1e7') + more('tick', 352, 88, word ? '#fff' : '#8b93a1', 0.9) +
        rect(16, 132, 358, 112, '#fff', 26) + text(36, 168, word || 'Title', 20, word ? INK : '#767c88') + rect(37 + end * 0.95, 149, 2, 26, RED) + rect(36, 188, 318, 1, '#e4e6ec') + text(36, 223, 'Location or Video Call', 19, '#767c88') +
        rect(16, 262, 358, 168, '#fff', 26) + text(36, 296, 'All-day', 18.5) + toggle(298, 290, false, 'apple') + rect(36, 318, 318, 1, '#e4e6ec') + text(36, 352, 'Starts', 18.5) + pill(160, 329, 92, SHORT) + pill(258, 329, 100, '12:00 PM') + rect(36, 374, 318, 1, '#e4e6ec') + text(36, 408, 'Ends', 18.5) + pill(160, 385, 92, SHORT) + pill(258, 385, 100, '1:00 PM') + rect(16, 448, 358, 56, '#fff', 26) + text(36, 482, 'Repeat', 18.5) + text(352, 482, 'Never', 17, GRAY, 'end') + keyboard('apple', !word));
    }
    return screen('android', '#fff', mark('cross', 36, 88, INK, 0.75) + rect(290, 66, 82, 44, DEEP, 22) + text(331, 94, 'Save', 17, '#fff', 'middle', 700) + text(66, 162, word || 'Add title', 28, word ? INK : '#767c88') + rect(68 + end * 1.32, 136, 2.5, 34, DEEP) + rect(0, 186, W, 1, '#dfe3ea') +
      more('watch', 34, 224, INK, 0.9) + text(66, 230, 'All-day', 18.5) + toggle(316, 224, false, 'android') + text(66, 276, 'Sunday, ' + SHORT, 18) + text(364, 276, '12:00 PM', 18, INK, 'end') + text(66, 318, 'Sunday, ' + SHORT, 18) + text(364, 318, '1:00 PM', 18, INK, 'end') + text(66, 360, 'Does not repeat', 18) + rect(0, 384, W, 1, '#dfe3ea') + mark('person', 34, 418, INK, 0.9) + text(66, 424, 'Add people', 18, GRAY) + rect(0, 446, W, 1, '#dfe3ea') + mark('pin', 34, 480, INK, 0.9) + text(66, 486, 'Add location', 18, GRAY) + keyboard('android', !word));
  };
  const saveDay = (phone) => (phone === 'apple' ? goBox : box(286, 62, 90, 52));

  // ---- A scam call ----
  const { SCAMMER, calls, newestBox } = PT.draw;
  const badCaller = strangerPage(SCAMMER);
  const blockHim = box(16, 594, 358, 56);
  const sureApple = strangerPage(SCAMMER, SHADE + rect(24, 556, 342, 212, '#fff', 38, SOFT) + text(195, 596, 'You will not get calls or', 17, GRAY, 'middle') + text(195, 620, 'texts from this number.', 17, GRAY, 'middle') + rect(42, 644, 306, 50, '#fbe3e3', 25) + text(195, 676, 'Block Caller', 19, '#c02626', 'middle', 700) + rect(42, 702, 306, 50, '#eceef3', 25) + text(195, 734, 'Cancel', 19, INK, 'middle', 600));
  const sureBox = (phone) => (phone === 'apple' ? box(42, 644, 306, 50) : box(238, 462, 104, 56));
  const spamButton = box(150, 348, 212, 58);
  const sureAndroid = calls('android', { scam: true, open: true, extra: SHADE + rect(30, 276, 330, 258, '#eef2fc', 32, SOFT) + text(56, 324, `Block ${SCAMMER}?`, 23) + text(56, 362, 'You will not get calls or', 17, GRAY) + text(56, 386, 'texts from this number.', 17, GRAY) + rect(56, 412, 24, 24, DEEP, 6) + more('tick', 68, 424, '#fff', 0.7) + text(92, 430, 'Report call as spam', 17) + text(186, 497, 'Cancel', 18, DEEP, 'middle', 700) + rect(242, 466, 96, 48, DEEP, 24) + text(290, 497, 'Block', 18, '#fff', 'middle', 700) });
  const blockedNow = (phone) => (phone === 'apple' ? strangerPage(SCAMMER, '', true) : calls('android', { scam: true, blocked: true }));

  // ---- Updating the phone ----
  const box3 = (x, y, s) => rect(x, y, 56, 56, 'url(#mine)', 14) + text(x + 28, y + 39, s, 28, '#fff', 'middle', 700);
  const update = (phone, stage) => {
    // stage: ready, loading, restart, done
    if (stage === 'restart') return screen(phone, '#000', circle(195, 330, 40, '#fff') + mark('cog', 195, 330, '#111', 2) + rect(95, 440, 200, 6, '#3a3d47', 3) + rect(95, 440, 120, 6, '#fff', 3), '#000');
    if (phone === 'apple') {
      return screen('apple', '#f1f2f7', pageTop('apple', 'Software Update') + rect(16, 132, 358, 54, '#fff', 26) + text(36, 166, 'Automatic Updates', 18.5) + text(334, 166, 'On', 16.5, GRAY, 'end') + mark('chevron', 352, 159, '#a2a8b4') + (stage === 'done'
        ? circle(195, 390, 34, '#8b93a1') + more('tick', 195, 390, '#fff', 1.6) + text(195, 466, 'iPhone is up to date', 22, INK, 'middle', 700)
        : rect(16, 206, 358, 330, '#fff', 26) + box3(36, 226, '27') + text(106, 250, 'New iPhone update', 19, INK, 'start', 700) + text(106, 274, stage === 'loading' ? 'Getting ready...' : 'Ready to download', 15.5, GRAY) + ['This update fixes problems and', 'helps keep your iPhone safe.'].map((s, i) => text(36, 326 + i * 26, s, 18)).join('') +
          (stage === 'loading' ? rect(36, 420, 318, 8, '#dfe1e7', 4) + rect(36, 420, 190, 8, '#2a7de1', 4) + text(195, 464, '4 minutes left', 17, GRAY, 'middle') : rect(36, 396, 318, 56, '#2a7de1', 28) + text(195, 431, 'Update Now', 19, '#fff', 'middle', 700) + text(195, 498, 'Update Tonight', 18, BLUE, 'middle', 600))));
    }
    if (stage === 'done') return screen('android', PALE, more('tick', 48, 116, '#17663a', 1.8) + text(30, 184, 'Your system is', 31) + text(30, 222, 'up to date', 31) + text(30, 264, 'Last checked just now', 17, GRAY));
    return screen('android', PALE, mark('down', 46, 104, DEEP, 1.6) + (stage === 'loading' ? text(30, 172, 'Installing system', 30) + text(30, 208, 'update...', 30) + rect(30, 232, 330, 8, '#cddaf0', 4) + rect(30, 232, 190, 8, DEEP, 4) : text(30, 172, 'System update', 30) + text(30, 208, 'available', 30)) + text(30, 284, 'Your Pixel is getting even better', 18, INK, 'start', 700) + ['This update fixes problems and', 'helps keep your phone safe.', '', 'It is best to use Wi-Fi and to', 'plug the phone in first.'].map((s, i) => text(30, 320 + i * 27, s, 18)).join('') +
      (stage === 'loading' ? '' : rect(156, 702, 214, 56, DEEP, 28) + text(263, 737, 'Download and install', 17.5, '#fff', 'middle', 700)));
  };
  const updateBox = (phone) => (phone === 'apple' ? box(36, 396, 318, 56) : box(152, 698, 222, 64));
  const updates = screen('android', PALE, pageTop('android', 'Software updates') + rect(16, 184, 358, 84, '#dfe8fa', 26) + circle(58, 226, 24, '#ffd77a') + mark('down', 58, 226, '#5c3d00') + text(98, 233, 'Updates available', 20, INK, 'start', 600) + line2(288, (x, y) => circle(x, y, 12, '#f0a020') + text(x, y + 6, '!', 17, '#fff', 'middle', 700), 'System update', 'Ready to install') + line2(362, (x, y, c) => more('play', x, y, c, 0.9), 'Google Play system update', 'Up to date') + line2(436, m1('grid'), 'App updates', 'Check for updates'));
  const systemBox = box(16, 288, 358, 70);
  const FAR = 220; // How far the settings list moves up.
  const low = (t) => PT.draw.settings('android-settings', {}, FAR * t);
  const scroll = { from: at(195, 640), to: at(195, 420) };

  Object.assign(PT.draw, { SUNDAY: day + (day > 3 && day < 21 ? 'th' : { 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] || 'th'), talk, micBox, talkSend, spoken, ZOOM, magnifier, plusZoom, holdBox, HEADPHONES: MINE, appleBlue, appleBlueBox, devices, pairBox, pairing, foundBox, yesPair, flyPull, fly, flyBox, timersTab, MINUTES, timer, goBox, tenBox, running, month: month1, sundayBox, addDay, oneDay, eventBox, event, saveDay, badCaller, blockHim, sureApple, sureAndroid, sureBox, spamButton, blockedNow, newestBox, update, updateBox, updates, systemBox, FAR, low, scroll });
})();
