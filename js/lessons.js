// The ready-made lessons: the same four jobs on both kinds of phone.
// The steps were checked on December 28, 2026. Sources are in README.md.
(function () {
  const d = PT.draw;
  const { box } = d;
  // extra can hold: move (how the screen comes in), type (spell a word),
  // slide (drag something), ring, shutter.
  const step = (img, spot, say, hint, alt, extra) => ({ img, box: spot, say, hint, alt, ...extra });
  const ZOOM = { move: 'zoom' }; // An app opens from its icon.
  const STAY = { move: 'stay' }; // Same page, something changed.
  const HOME = 'A phone home screen with app icons';
  const LIST = 'A list of your chats';

  const openMessages = (phone) => step(d.home(phone), d.appBox(phone, 'Messages'), 'Tap Messages.', 'It is near the bottom. It is green with a white speech bubble.', HOME);
  const openMaya = (phone) => step(d.chatList(phone, ['lee', 'maya', 'tom', 'rosa']), d.rowBox(1), 'Tap Maya to open your chat.', 'Look for her name in the list.', LIST, ZOOM);
  const openScam = (phone) => step(d.chatList(phone, ['maya', 'scam', 'tom']), d.rowBox(1), 'A stranger texted you. Tap Unknown number to look.', 'It has a gray circle with a question mark.', LIST, ZOOM);
  const SKIP_LINK = 'Scams rush you and ask for money. ';

  const spellYes = (phone) => step(d.typed(phone, ''), d.keyBox('y'), 'Spell "Yes". Tap Y, then E, then S.', 'Y is in the top row. E is also in the top row. S is in the middle row.', 'A keyboard at the bottom of your chat', {
    move: 'stay', type: { word: 'Yes', keys: ['y', 'e', 's'].map(d.keyBox), draw: (n) => d.typed(phone, 'Yes'.slice(0, n)) },
  });
  // Maya writes back at the end.
  const sending = (phone) => [{ img: d.sent(phone, 0), wait: 1200 }, { img: d.sent(phone, 1), wait: 1800 }, { img: d.sent(phone, 2), sound: 'tap' }];

  const slideBig = (phone) => step(d.slider(phone, 0), box(112, 520, 258, 84), 'Slide the blue dot to the big A.', 'Put your finger on the blue dot. Keep it down and move it to the right.', 'A slider with a small A and a big A', {
    slide: { from: d.at(148, 562), to: d.at(296, 562), size: 66 / 390, knob: d.KNOBS.dot, draw: (t) => d.slider(phone, t) },
  });

  const answerCall = (phone) => ({
    id: phone + '-answer', phone, title: 'Answer a call',
    steps: [
      step(d.ringing(phone), box(44, 632, 302, 82), 'Maya is calling! Slide the phone picture to the right.', 'Put your finger on the round phone picture. Keep it down and move it to the right.', 'Maya is calling and the phone is locked', {
        ring: true,
        slide: { from: phone === 'apple' ? d.at(85, 673) : d.at(195, 673), to: d.at(305, 673), size: 66 / 390, knob: d.KNOBS[phone], no: phone === 'android' ? 'That way says no to the call. Slide it to the right.' : '' },
      }),
      step(d.phoneCall(phone, false), d.callBox(phone, 'Speaker'), 'Now you can talk. Tap Speaker to hear Maya louder.', 'It is the picture of a speaker with sound waves.', 'You are talking to Maya', STAY),
      step(d.phoneCall(phone, true), d.callBox(phone, 'End'), 'Say bye! Tap the red End button.', 'It is the only red button.', 'You are talking to Maya and the speaker is on', STAY),
    ],
    after: d.home(phone), result: 'You answered Maya, turned on the speaker, and hung up.',
  });
  const takePhoto = (phone) => ({
    id: phone + '-photo', phone, title: 'Take a photo',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Camera'), 'Tap Camera.', 'It is dark gray, in the bottom row, on the right.', HOME),
      step(d.cameraApp(phone, false), box(150, 639, 90, 90), 'This is Biscuit. Tap the big white circle to take a photo.', 'It is at the bottom, in the middle.', 'The camera is pointed at a dog in a garden', { move: 'zoom', shutter: true }),
      step(d.cameraApp(phone, true), box(26, 650, 68, 68), 'You got it! Tap the tiny photo to see it.', 'It is in the bottom left corner.', 'The camera, with a tiny photo in the corner', STAY),
    ],
    after: d.photo(phone), result: 'You took a photo of Biscuit.',
  });

  PT.readyLessons = [
    {
      id: 'apple-text', phone: 'apple', title: 'Send a text',
      steps: [
        openMessages('apple'), openMaya('apple'),
        step(d.chat('apple'), box(60, 712, 316, 60), 'Tap the box where you type.', 'It is at the bottom. It says "iMessage".', 'Your chat with Maya'),
        spellYes('apple'),
        step(d.typed('apple', 'Yes'), box(324, 490, 58, 54), 'Good spelling! Tap the blue arrow to send.', 'It is a blue circle at the end of your words.', 'Your message is typed and a keyboard is below', STAY),
      ],
      after: sending('apple'), result: 'You wrote a text and sent it to Maya. (Not really!)',
    },
    {
      id: 'apple-call', phone: 'apple', title: 'Make a video call',
      steps: [
        openMessages('apple'), openMaya('apple'),
        step(d.chat('apple'), box(326, 62, 54, 54), 'Tap the little video camera.', 'It is in the top right corner.', 'Your chat with Maya'),
        step(d.callMenu, box(142, 176, 232, 56), 'Tap FaceTime Video.', 'Audio is only sound. Video lets you see each other.', 'A small menu with FaceTime Audio and FaceTime Video', STAY),
        step(d.inCall('apple'), box(276, 666, 80, 104), 'You are on a call with Maya! When you are done, tap End.', 'It is the red button.', 'A video call with Maya'),
      ],
      after: d.chat('apple'), result: 'You called Maya and hung up.',
    },
    {
      id: 'apple-size', phone: 'apple', title: 'Make words bigger',
      steps: [
        step(d.home('apple'), d.appBox('apple', 'Settings'), 'Tap Settings.', 'It is a gray square with a gear.', HOME),
        step(d.settings('apple', 'Settings', [['Wi-Fi', '#1f66c7'], ['Notifications', '#c02626'], ['Appearance', '#5a48b8'], ['Accessibility', '#1f66c7'], ['Battery', '#25a244']]), d.settingsBox(2), 'Tap Appearance.', 'On an older iPhone, it says Display & Brightness.', 'A list of settings', ZOOM),
        step(d.settings('apple', 'Appearance', [['Light or Dark'], ['Text Size'], ['Bold Text']]), d.settingsBox(1), 'Tap Text Size.', 'It is in the middle.', 'A list of choices about how the phone looks'),
        slideBig('apple'),
      ],
      after: d.slider('apple', 1, true), result: 'The words are bigger now.',
    },
    answerCall('apple'),
    takePhoto('apple'),
    {
      id: 'apple-scam', phone: 'apple', title: 'Block a scam text',
      steps: [
        openScam('apple'),
        step(d.scamChat('apple'), box(100, 58, 190, 92), 'This is a scam, so skip the link. Tap Unknown number at the top.', SKIP_LINK + 'The name is at the top, in the middle.', 'A text that asks for money and has a link'),
        step(d.contactPage('apple'), box(14, 510, 362, 68), 'Tap Block Caller.', 'It is red. On a real iPhone, you may need to scroll down.', 'A page about the unknown number'),
        step(d.appleSure, box(48, 644, 294, 50), 'Your phone asks if you are sure. Tap Block Caller again.', 'It is red, above Cancel.', 'A question asking if you want to block this caller', STAY),
      ],
      after: d.chatList('apple', ['maya', 'tom']), result: 'That number is blocked.',
    },
    {
      id: 'android-text', phone: 'android', title: 'Send a text',
      steps: [
        openMessages('android'), openMaya('android'),
        step(d.chat('android'), box(14, 712, 306, 60), 'Tap the box where you type.', 'It is at the bottom. It says "Text message".', 'Your chat with Maya'),
        spellYes('android'),
        step(d.typed('android', 'Yes'), box(326, 488, 58, 56), 'Good spelling! Tap the paper plane to send.', 'It is a blue circle beside your words.', 'Your message is typed and a keyboard is below', STAY),
      ],
      after: sending('android'), result: 'You wrote a text and sent it to Maya. (Not really!)',
    },
    {
      id: 'android-call', phone: 'android', title: 'Make a video call',
      steps: [
        openMessages('android'), openMaya('android'),
        step(d.chat('android'), box(284, 58, 56, 54), 'Tap the little video camera.', 'It is at the top, to the right of her name.', 'Your chat with Maya'),
        step(d.inCall('android'), box(276, 666, 80, 104), 'You are on a call with Maya! When you are done, tap End.', 'It is the red button.', 'A video call with Maya'),
      ],
      after: d.chat('android'), result: 'You called Maya and hung up.',
    },
    {
      id: 'android-size', phone: 'android', title: 'Make words bigger',
      steps: [
        step(d.home('android'), d.appBox('android', 'Settings'), 'Tap Settings.', 'It is a gray circle with a gear. On a real phone, you may need to swipe up to find it.', HOME),
        step(d.settings('android', 'Settings', [['Network & internet', '#1f66c7'], ['Notifications', '#c02626'], ['Battery', '#25803c'], ['Accessibility', '#5a48b8'], ['Security & privacy', '#33705f']]), d.settingsBox(3), 'Tap Accessibility.', 'It has a purple circle.', 'A list of settings', ZOOM),
        step(d.settings('android', 'Accessibility', [['TalkBack'], ['Display size & text'], ['Color and motion'], ['Magnification']]), d.settingsBox(1), 'Tap Display size & text.', 'It is the second one.', 'A list of ways to make the phone easier to use'),
        slideBig('android'),
      ],
      after: d.slider('android', 1, true), result: 'The words are bigger now.',
    },
    answerCall('android'),
    takePhoto('android'),
    {
      id: 'android-scam', phone: 'android', title: 'Block a scam text',
      steps: [
        openScam('android'),
        step(d.scamChat('android'), box(338, 58, 48, 54), 'This is a scam, so skip the link. Tap the three dots.', SKIP_LINK + 'The dots are in the top right corner.', 'A text that asks for money and has a link'),
        step(d.androidMenu, box(176, 64, 200, 48), 'Tap Details.', 'It is the first one in the small menu.', 'A small menu', STAY),
        step(d.contactPage('android'), box(14, 510, 362, 68), 'Tap Block & report spam.', 'It is red.', 'A page about the unknown number'),
        step(d.androidSure, box(276, 446, 74, 52), 'Your phone asks if you are sure. Tap OK.', 'It is on the right.', 'A question asking if you want to block and report this number', STAY),
      ],
      after: d.chatList('android', ['maya', 'tom']), result: 'That number is blocked.',
    },
  ].map((lesson) => ({ ...lesson, ready: true }));

  PT.phones = {
    apple: { name: 'Apple', small: 'iPhone', home: d.home('apple'), note: 'These follow an iPhone with iOS 27. Older ones look a little different.' },
    android: { name: 'Android', small: 'Samsung, Google, Motorola and more', home: d.home('android'), note: 'These follow a Google Pixel. A Samsung or other phone may use slightly different words.' },
  };
})();
