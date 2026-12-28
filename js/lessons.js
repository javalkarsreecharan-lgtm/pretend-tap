// The ready-made lessons. Every phone screen here is our own drawing,
// so no real app's pictures or logos are used.
(function () {
  const W = 390;
  const H = 760;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rect = (x, y, w, h, fill, r = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const text = (x, y, s, size = 20, fill = '#1b1f27', anchor = 'start', weight = 400) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
  const line = (d, color, width = 4) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

  const screen = (bg, body, clock = '#1b1f27') =>
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Helvetica, Arial, sans-serif">` +
      rect(0, 0, W, H, bg) + text(28, 34, '10:24', 17, clock, 'start', 700) +
      rect(330, 20, 32, 15, clock, 4) + body + '</svg>');

  // Turn a box in drawing units into parts of the picture (0 to 1).
  const box = (x, y, w, h) => ({ x: x / W, y: y / H, w: w / W, h: h / H });

  const SYMBOLS = {
    Messages: ['#2c9c4b', (x, y) => rect(x - 18, y - 16, 36, 25, '#fff', 11) + `<path d="M${x - 9} ${y + 6}v11l11-10z" fill="#fff"/>`],
    Photos: ['#b0438f', (x, y) => rect(x - 18, y - 15, 36, 30, '#fff', 4) + `<path d="M${x - 14} ${y + 11}l10-14 8 9 5-5 6 10z" fill="#b0438f"/>`],
    Camera: ['#4a5160', (x, y) => rect(x - 19, y - 11, 38, 26, '#fff', 5) + circle(x, y + 2, 8, '#4a5160')],
    Clock: ['#1b1f27', (x, y) => circle(x, y, 18, '#fff') + line(`M${x} ${y - 10}V${y}l8 5`, '#1b1f27', 3)],
    Calendar: ['#c4472b', (x, y) => rect(x - 17, y - 15, 34, 32, '#fff', 4) + rect(x - 17, y - 15, 34, 9, '#ffd9cf', 4) + text(x, y + 13, '14', 17, '#c4472b', 'middle', 700)],
    Weather: ['#2f7fc4', (x, y) => circle(x + 6, y - 5, 10, '#ffe08a') + rect(x - 19, y, 36, 15, '#fff', 8)],
    Maps: ['#5a8f3c', (x, y) => circle(x, y - 5, 11, '#fff') + `<path d="M${x - 9} ${y + 1}h18l-9 17z" fill="#fff"/>` + circle(x, y - 5, 4, '#5a8f3c')],
    Settings: ['#6c7380', (x, y) => line(`M${x - 16} ${y - 9}h32M${x - 16} ${y + 9}h32`, '#fff', 4) + circle(x - 5, y - 9, 6, '#fff') + circle(x + 7, y + 9, 6, '#fff')],
    Phone: ['#1f8a5b', (x, y) => rect(x - 10, y - 18, 20, 36, '#fff', 4) + rect(x - 6, y - 13, 12, 22, '#1f8a5b')],
  };
  const APPS = Object.keys(SYMBOLS);
  const appSpot = (name) => {
    const i = APPS.indexOf(name);
    return { cx: 80 + (i % 3) * 115, cy: 150 + Math.floor(i / 3) * 135 };
  };
  const homeScreen = () => screen('#cddcf0', APPS.map((name) => {
    const { cx, cy } = appSpot(name);
    const [color, symbol] = SYMBOLS[name];
    return rect(cx - 34, cy - 34, 68, 68, color, 16) + symbol(cx, cy) + text(cx, cy + 56, name, 16, '#1b1f27', 'middle');
  }).join(''));
  const appBox = (name) => {
    const { cx, cy } = appSpot(name);
    return box(cx - 42, cy - 40, 84, 104);
  };

  const heading = (s) => text(24, 88, s, 28, '#1b1f27', 'start', 700);
  const face = (x, y, letter, color) => circle(x, y, 25, color) + text(x, y + 8, letter, 22, '#fff', 'middle', 700);

  const chatTop = rect(0, 48, W, 70, '#f1f2f5') + text(22, 92, '‹', 38, '#2468b5') + face(76, 83, 'M', '#a34a83') + text(116, 90, 'Maya', 22, '#1b1f27', 'start', 700);
  const bubble = (y, w, s) => rect(20, y, w, 48, '#e7e9ee', 22) + text(38, y + 31, s, 19);

  const chatList = screen('#fff', heading('Messages') + [
    ['D', 'Dr. Lee office', 'See you Tuesday at 9', '#3c7a68'],
    ['M', 'Maya', 'Are you coming Sunday?', '#a34a83'],
    ['T', 'Tom next door', 'Thanks for the tomatoes', '#8a5a24'],
    ['R', 'Rosa', 'Call me later!', '#4c5fb0'],
  ].map(([l, name, last, color], i) => {
    const y = 160 + i * 92;
    return face(52, y, l, color) + text(94, y - 5, name, 21, '#1b1f27', 'start', 700) + text(94, y + 21, last, 17, '#565d6a') + rect(94, y + 44, 296, 1, '#d9dce2');
  }).join(''));

  const chatEmpty = screen('#fff', chatTop + bubble(146, 196, 'Hi! How are you?') + bubble(204, 262, 'Are you coming Sunday?') +
    rect(18, 676, 296, 52, '#fff', 26) + `<rect x="18" y="676" width="296" height="52" rx="26" fill="none" stroke="#7b8290" stroke-width="2"/>` +
    text(40, 709, 'Type a message', 19, '#5d6472') + circle(348, 702, 25, '#c9cdd5') + line('M348 713v-21m-9 9 9-9 9 9', '#fff'));

  const keys = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((row, r) => {
    const start = (W - row.length * 38) / 2;
    return [...row].map((k, i) => rect(start + i * 38 + 2, 528 + r * 54, 34, 46, '#fff', 6) + text(start + i * 38 + 19, 558 + r * 54, k, 20, '#1b1f27', 'middle')).join('');
  }).join('') + rect(98, 692, 194, 46, '#fff', 6) + text(195, 721, 'space', 17, '#1b1f27', 'middle');
  const chatTyped = screen('#fff', chatTop + bubble(146, 196, 'Hi! How are you?') + bubble(204, 262, 'Are you coming Sunday?') +
    `<rect x="18" y="446" width="296" height="52" rx="26" fill="#fff" stroke="#2468b5" stroke-width="3"/>` + text(40, 479, 'Yes, see you Sunday!', 19) +
    circle(348, 472, 25, '#2468b5') + line('M348 483v-21m-9 9 9-9 9 9', '#fff') + rect(0, 514, W, 246, '#d5d8de') + keys);

  const invite = screen('#fff', chatTop + bubble(146, 214, 'Want to video call?') +
    rect(20, 206, 290, 176, '#e7e9ee', 22) + text(42, 246, 'Family video call', 21, '#1b1f27', 'start', 700) + text(42, 276, 'Today, 10:30', 18, '#565d6a') +
    rect(42, 304, 246, 54, '#2468b5', 27) + text(165, 338, 'Join call', 20, '#fff', 'middle', 700));

  const mic = (x, y, color) => rect(x - 6, y - 16, 12, 21, color, 6) + line(`M${x - 11} ${y - 2}a11 11 0 0 0 22 0M${x} ${y + 9}v7`, color, 3);
  const cam = (x, y, color) => rect(x - 15, y - 9, 21, 18, color, 4) + `<path d="M${x + 8} ${y - 2}l9-6v16l-9-6z" fill="${color}"/>`;
  const preview = (micOn) => rect(24, 124, 342, 370, '#3a4151', 20) + circle(195, 270, 52, '#e2b79a') + `<path d="M103 494c0-150 184-150 184 0z" fill="#6d8fc2"/>` +
    circle(140, 550, 32, micOn ? '#e4e7ee' : '#c62f2f') + mic(140, 550, micOn ? '#1b1f27' : '#fff') + (micOn ? '' : line('M124 534l32 32', '#fff', 4)) +
    circle(250, 550, 32, '#e4e7ee') + cam(250, 550, '#1b1f27') +
    text(140, 606, micOn ? 'Sound on' : 'Sound off', 17, '#fff', 'middle') + text(250, 606, 'Camera on', 17, '#fff', 'middle') +
    rect(24, 646, 342, 62, '#2c9c4b', 31) + text(195, 684, 'Join now', 23, '#fff', 'middle', 700);
  const callPage = (micOn) => screen('#1d222d', text(195, 92, 'Ready to join?', 26, '#fff', 'middle', 700) + preview(micOn), '#fff');
  const allow = screen('#1d222d', rect(24, 124, 342, 370, '#3a4151', 20) + rect(42, 268, 306, 222, '#fff', 20) +
    text(195, 314, 'Let this call use your', 21, '#1b1f27', 'middle', 700) + text(195, 341, 'camera and sound?', 21, '#1b1f27', 'middle', 700) +
    text(195, 374, 'So your family can see you.', 17, '#565d6a', 'middle') + rect(42, 402, 306, 1, '#c9cdd5') + rect(195, 402, 1, 88, '#c9cdd5') +
    text(118, 453, "Don't allow", 19, '#2468b5', 'middle') + text(272, 453, 'Allow', 21, '#2468b5', 'middle', 700), '#fff');

  // Lesson 4: a made-up scam text, and how to block the sender.
  const scamList = screen('#fff', heading('Messages') + [
    ['M', 'Maya', 'See you Sunday!', '#a34a83'],
    ['?', 'Unknown number', 'Your package is stuck! Pay...', '#6c7380'],
    ['T', 'Tom next door', 'Thanks for the tomatoes', '#8a5a24'],
  ].map(([l, name, last, color], i) => {
    const y = 160 + i * 92;
    return face(52, y, l, color) + text(94, y - 5, name, 21, '#1b1f27', 'start', 700) + text(94, y + 21, last, 17, '#565d6a') + rect(94, y + 44, 296, 1, '#d9dce2');
  }).join(''));
  const scamTop = rect(0, 48, W, 70, '#f1f2f5') + text(22, 92, '‹', 38, '#2468b5') + face(76, 83, '?', '#6c7380') + text(116, 90, 'Unknown number', 20, '#1b1f27', 'start', 700) +
    [71, 83, 95].map((y) => circle(360, y, 3.5, '#1b1f27')).join('');
  const scamText = rect(20, 146, 312, 172, '#e7e9ee', 22) + text(40, 182, 'Your package is stuck!', 19) + text(40, 212, 'Pay $1.99 in the next hour', 19) + text(40, 242, 'or we will throw it away.', 19) +
    text(40, 286, 'Tap here to pay now', 19, '#2468b5', 'start', 700) + rect(40, 292, 178, 2, '#2468b5');
  const scamOpen = screen('#fff', scamTop + scamText);
  const scamMenu = screen('#fff', scamTop + scamText + rect(130, 122, 244, 172, '#fff', 14) + `<rect x="130" y="122" width="244" height="172" rx="14" fill="none" stroke="#7b8290" stroke-width="2"/>` +
    text(152, 160, 'Search', 20) + rect(130, 179, 244, 1, '#c9cdd5') + text(152, 217, 'Quiet', 20) + rect(130, 236, 244, 1, '#c9cdd5') + text(152, 274, 'Block number', 20, '#b32222', 'start', 700));
  const scamSure = screen('#8d929c', rect(42, 268, 306, 222, '#fff', 20) + text(195, 314, 'Block this number?', 21, '#1b1f27', 'middle', 700) +
    text(195, 346, 'They will not be able', 17, '#565d6a', 'middle') + text(195, 369, 'to text you again.', 17, '#565d6a', 'middle') + rect(42, 402, 306, 1, '#c9cdd5') + rect(195, 402, 1, 88, '#c9cdd5') +
    text(118, 453, 'Cancel', 19, '#2468b5', 'middle') + text(272, 453, 'Block', 21, '#b32222', 'middle', 700));

  const settingsRows = (title, rows) => screen('#eef0f4', heading(title) + rows.map(([name, color], i) => {
    const y = 126 + i * 76;
    return rect(16, y, 358, 66, '#fff', 12) + rect(32, y + 17, 32, 32, color, 8) + text(80, y + 40, name, 20) + text(346, y + 42, '›', 28, '#7b8290');
  }).join(''));
  const settingsBox = (i) => box(16, 126 + i * 76, 358, 66);
  const slider = screen('#eef0f4', heading('Text size') + rect(16, 126, 358, 190, '#fff', 12) +
    text(36, 172, 'Words on your phone', 20) + text(36, 204, 'will be this big.', 20) +
    rect(16, 520, 358, 130, '#fff', 12) + text(44, 595, 'A', 18, '#1b1f27', 'middle') + rect(74, 586, 226, 4, '#a7adb9', 2) + circle(130, 588, 15, '#2468b5') +
    text(338, 604, 'A', 44, '#1b1f27', 'middle', 700));

  PT.readyLessons = [
    {
      id: 'ready-text', title: 'Send a text message', ready: true,
      steps: [
        { img: homeScreen(), alt: 'A phone home screen with nine apps', say: 'Tap Messages.', hint: 'It is the green square with a speech bubble.', box: appBox('Messages') },
        { img: chatList, alt: 'A list of people you text with', say: 'Tap Maya, to open your chat with her.', hint: 'Look for her name in the list.', box: box(0, 206, 390, 90) },
        { img: chatEmpty, alt: 'A chat with Maya and an empty box to type in', say: 'Tap the box where you type.', hint: 'It says "Type a message".', box: box(18, 672, 296, 60) },
        { img: chatTyped, alt: 'The chat with your message typed and a keyboard below', say: 'Your message is typed. Tap the blue arrow to send it.', hint: 'The arrow is next to your words, not on the keyboard.', box: box(318, 442, 60, 60) },
      ],
    },
    {
      id: 'ready-call', title: 'Join a video call', ready: true,
      steps: [
        { img: invite, alt: 'A chat with an invitation to a family video call', say: 'Tap Join call.', hint: 'It is a long blue button.', box: box(42, 300, 246, 62) },
        { img: allow, alt: 'A question asking to use your camera and sound', say: 'Your family needs to see and hear you. Tap Allow.', hint: 'There are two choices. Pick the one on the right.', box: box(196, 402, 152, 88) },
        { img: callPage(false), alt: 'A page to get ready, with the sound turned off', say: 'Your sound is off, so nobody can hear you. Tap the red microphone.', hint: 'It is a red circle under your picture.', box: box(98, 508, 84, 106) },
        { img: callPage(true), alt: 'The same page, now with the sound turned on', say: 'Now your sound is on. Tap Join now.', hint: 'It is the big green button.', box: box(24, 642, 342, 70) },
      ],
    },
    {
      id: 'ready-size', title: 'Make the words bigger', ready: true,
      steps: [
        { img: homeScreen(), alt: 'A phone home screen with nine apps', say: 'Tap Settings.', hint: 'It is a gray square.', box: appBox('Settings') },
        { img: settingsRows('Settings', [['Wi-Fi', '#2468b5'], ['Sounds', '#c62f2f'], ['Screen and text', '#6a4fb3'], ['Battery', '#2c9c4b'], ['Privacy', '#4a5160']]), alt: 'A list of settings', say: 'Tap Screen and text.', hint: 'It has a purple square beside it.', box: settingsBox(2) },
        { img: settingsRows('Screen and text', [['Brightness', '#b87a14'], ['Dark mode', '#1b1f27'], ['Text size', '#6a4fb3'], ['Bold text', '#4a5160']]), alt: 'A list of choices for the screen', say: 'Tap Text size.', hint: 'It is below Dark mode.', box: settingsBox(2) },
        { img: slider, alt: 'A slider with a small letter A on the left and a big letter A on the right', say: 'Tap the big letter A to make words bigger.', hint: 'There are two letter As. Pick the bigger one.', box: box(304, 540, 70, 90) },
      ],
    },
    {
      id: 'ready-scam', title: 'Block a scam text', ready: true,
      steps: [
        { img: scamList, alt: 'A list of texts, with one from an unknown number', say: 'A stranger texted you. Tap Unknown number to look.', hint: 'It has a gray circle with a question mark.', box: box(0, 206, 390, 90) },
        { img: scamOpen, alt: 'A text from an unknown number that asks for money and has a link', say: 'This is a scam, so skip the link. Tap the three dots.', hint: 'The dots are in the top right corner. Scams rush you and ask for money.', box: box(334, 54, 52, 58) },
        { img: scamMenu, alt: 'A small menu with the choices Search, Quiet and Block number', say: 'Tap Block number.', hint: 'It is the red one, at the bottom of the menu.', box: box(130, 238, 244, 56) },
        { img: scamSure, alt: 'A question asking if you want to block this number', say: 'Your phone asks if you are sure. Tap Block.', hint: 'Pick the red word on the right.', box: box(196, 402, 152, 88) },
      ],
    },
  ];
})();
