// The ready-made lessons: the same four jobs on both kinds of phone.
// The steps were checked on December 28, 2026. Sources are in README.md.
(function () {
  const d = PT.draw;
  const { box } = d;
  const step = (img, spot, say, hint, alt) => ({ img, box: spot, say, hint, alt });
  const HOME = 'A phone home screen with app icons';
  const LIST = 'A list of your chats';

  const openMessages = (phone) => step(d.home(phone), d.appBox(phone, 'Messages'), 'Tap Messages.', 'It is near the bottom. It is green with a white speech bubble.', HOME);
  const openMaya = (phone) => step(d.chatList(phone, ['lee', 'maya', 'tom', 'rosa']), d.rowBox(1), 'Tap Maya to open your chat.', 'Look for her name in the list.', LIST);
  const openScam = (phone) => step(d.chatList(phone, ['maya', 'scam', 'tom']), d.rowBox(1), 'A stranger texted you. Tap Unknown number to look.', 'It has a gray circle with a question mark.', LIST);
  const SKIP_LINK = 'Scams rush you and ask for money. ';

  PT.readyLessons = [
    {
      id: 'apple-text', phone: 'apple', title: 'Send a text',
      steps: [
        openMessages('apple'), openMaya('apple'),
        step(d.chat('apple'), box(60, 712, 316, 60), 'Tap the box where you type.', 'It is at the bottom. It says "iMessage".', 'Your chat with Maya'),
        step(d.typed('apple'), box(324, 490, 58, 54), 'Your words are ready. Tap the blue arrow to send.', 'It is a blue circle at the end of your words.', 'Your message is typed and a keyboard is below'),
      ],
      after: d.sent('apple'), result: 'Your text was sent to Maya. (Not really!)',
    },
    {
      id: 'apple-call', phone: 'apple', title: 'Make a video call',
      steps: [
        openMessages('apple'), openMaya('apple'),
        step(d.chat('apple'), box(326, 62, 54, 54), 'Tap the little video camera.', 'It is in the top right corner.', 'Your chat with Maya'),
        step(d.callMenu, box(142, 176, 232, 56), 'Tap FaceTime Video.', 'Audio is only sound. Video lets you see each other.', 'A small menu with FaceTime Audio and FaceTime Video'),
        step(d.inCall('apple'), box(276, 666, 80, 104), 'You are on a call with Maya! When you are done, tap End.', 'It is the red button.', 'A video call with Maya'),
      ],
      after: d.chat('apple'), result: 'You called Maya and hung up.',
    },
    {
      id: 'apple-size', phone: 'apple', title: 'Make words bigger',
      steps: [
        step(d.home('apple'), d.appBox('apple', 'Settings'), 'Tap Settings.', 'It is a gray square with a gear.', HOME),
        step(d.settings('apple', 'Settings', [['Wi-Fi', '#1f66c7'], ['Notifications', '#c02626'], ['Appearance', '#5a48b8'], ['Accessibility', '#1f66c7'], ['Battery', '#25a244']]), d.settingsBox(2), 'Tap Appearance.', 'On an older iPhone, it says Display & Brightness.', 'A list of settings'),
        step(d.settings('apple', 'Appearance', [['Light or Dark'], ['Text Size'], ['Bold Text']]), d.settingsBox(1), 'Tap Text Size.', 'It is in the middle.', 'A list of choices about how the phone looks'),
        step(d.slider('apple', false), box(304, 512, 72, 100), 'Tap the big A.', 'On a real iPhone, you slide the blue dot to the big A.', 'A slider with a small A and a big A'),
      ],
      after: d.slider('apple', true), result: 'The words are bigger now.',
    },
    {
      id: 'apple-scam', phone: 'apple', title: 'Block a scam text',
      steps: [
        openScam('apple'),
        step(d.scamChat('apple'), box(100, 58, 190, 92), 'This is a scam, so skip the link. Tap Unknown number at the top.', SKIP_LINK + 'The name is at the top, in the middle.', 'A text that asks for money and has a link'),
        step(d.contactPage('apple'), box(14, 510, 362, 68), 'Tap Block Caller.', 'It is red. On a real iPhone, you may need to scroll down.', 'A page about the unknown number'),
        step(d.appleSure, box(48, 644, 294, 50), 'Your phone asks if you are sure. Tap Block Caller again.', 'It is red, above Cancel.', 'A question asking if you want to block this caller'),
      ],
      after: d.chatList('apple', ['maya', 'tom']), result: 'That number is blocked.',
    },
    {
      id: 'android-text', phone: 'android', title: 'Send a text',
      steps: [
        openMessages('android'), openMaya('android'),
        step(d.chat('android'), box(14, 712, 306, 60), 'Tap the box where you type.', 'It is at the bottom. It says "Text message".', 'Your chat with Maya'),
        step(d.typed('android'), box(326, 488, 58, 56), 'Your words are ready. Tap the paper plane to send.', 'It is a blue circle beside your words.', 'Your message is typed and a keyboard is below'),
      ],
      after: d.sent('android'), result: 'Your text was sent to Maya. (Not really!)',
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
        step(d.settings('android', 'Settings', [['Network & internet', '#1f66c7'], ['Notifications', '#c02626'], ['Battery', '#25803c'], ['Accessibility', '#5a48b8'], ['Security & privacy', '#33705f']]), d.settingsBox(3), 'Tap Accessibility.', 'It has a purple circle.', 'A list of settings'),
        step(d.settings('android', 'Accessibility', [['TalkBack'], ['Display size & text'], ['Color and motion'], ['Magnification']]), d.settingsBox(1), 'Tap Display size & text.', 'It is the second one.', 'A list of ways to make the phone easier to use'),
        step(d.slider('android', false), box(304, 512, 72, 100), 'Tap the big A.', 'On a real phone, you slide the blue dot to the right.', 'A slider with a small A and a big A'),
      ],
      after: d.slider('android', true), result: 'The words are bigger now.',
    },
    {
      id: 'android-scam', phone: 'android', title: 'Block a scam text',
      steps: [
        openScam('android'),
        step(d.scamChat('android'), box(338, 58, 48, 54), 'This is a scam, so skip the link. Tap the three dots.', SKIP_LINK + 'The dots are in the top right corner.', 'A text that asks for money and has a link'),
        step(d.androidMenu, box(176, 64, 200, 48), 'Tap Details.', 'It is the first one in the small menu.', 'A small menu'),
        step(d.contactPage('android'), box(14, 510, 362, 68), 'Tap Block & report spam.', 'It is red.', 'A page about the unknown number'),
        step(d.androidSure, box(276, 446, 74, 52), 'Your phone asks if you are sure. Tap OK.', 'It is on the right.', 'A question asking if you want to block and report this number'),
      ],
      after: d.chatList('android', ['maya', 'tom']), result: 'That number is blocked.',
    },
  ].map((lesson) => ({ ...lesson, ready: true }));

  PT.phones = {
    apple: { name: 'Apple', small: 'iPhone', home: d.home('apple'), note: 'These follow an iPhone with iOS 27. Older ones look a little different.' },
    android: { name: 'Android', small: 'Samsung, Google, Motorola and more', home: d.home('android'), note: 'These follow a Google Pixel. A Samsung or other phone may use slightly different words.' },
  };
})();
