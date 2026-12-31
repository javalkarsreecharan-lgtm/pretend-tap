// The ready-made lessons: the same twenty-six jobs on both kinds of phone.
// The steps were checked on December 28 and 31, 2026. Sources are in README.md.
(function () {
  const d = PT.draw;
  const { box } = d;
  // extra can hold: move (how the screen comes in), type (spell a word),
  // slide (drag something), ring, shutter, sound,
  // light (the page goes dark).
  const step = (img, spot, say, hint, alt, extra) => ({ img, box: spot, say, hint, alt, ...extra });
  const ZOOM = { move: 'zoom' }; // An app opens from its icon.
  const STAY = { move: 'stay' }; // Same page, something changed.
  const HOME = 'A phone home screen with app icons';
  const LIST = 'A list of your chats';

  const openMessages = (phone) => step(d.home(phone), d.appBox(phone, 'Messages'), 'Tap Messages.', 'It is near the bottom. It is green with a white speech bubble.', HOME);
  const openMaya = (phone) => step(d.chatList(phone, ['lee', 'maya', 'tom', 'rosa']), d.rowBox(phone, 1), 'Tap Maya to open your chat.', 'Look for her name in the list.', LIST, ZOOM);
  const openScam = (phone) => step(d.chatList(phone, ['maya', 'scam', 'tom']), d.rowBox(phone, 1), 'A stranger texted you. Tap Unknown number to look.', 'It has a gray picture with no face.', LIST, ZOOM);
  const SKIP_LINK = 'Scams rush you and ask for money. ';

  const spellYes = (phone) => step(d.typed(phone, ''), d.keyBox('y'), 'Spell "Yes". Tap Y, then E, then S.', 'Y is in the top row. E is also in the top row. S is in the middle row.', 'A keyboard at the bottom of your chat', {
    move: 'stay', type: { word: 'Yes', keys: ['y', 'e', 's'].map(d.keyBox), draw: (n) => d.typed(phone, 'Yes'.slice(0, n)) },
  });
  // Maya writes back at the end.
  const sending = (phone) => [{ img: d.sent(phone, 0), wait: 1200 }, { img: d.sent(phone, 1), wait: 1800 }, { img: d.sent(phone, 2), sound: 'tap' }];

  const slideBig = (phone) => {
    const { from, to, y } = d.SLIDE[phone];
    const words = phone === 'apple'
      ? ['Slide the white knob to the big A.', 'Put your finger on the white knob. Keep it down and move it to the right.', 'A slider with a small A and a big A']
      : ['Under Font size, slide the small bar toward the plus sign.', 'Put your finger on the small upright bar. Keep it down and move it to the right.', 'A slider with a minus sign and a plus sign'];
    return step(d.slider(phone, 0), box(from - 30, y - 34, to - from + 84, 68), ...words, {
      slide: { from: d.at(from, y), to: d.at(to, y), size: 66 / 390, knob: phone === 'apple' ? d.KNOBS.dot : d.KNOBS.bar, draw: (t) => d.slider(phone, t) },
    });
  };

  const answerCall = (phone) => ({
    id: phone + '-answer', phone, title: 'Answer a call',
    steps: [
      step(d.ringing(phone), box(phone === 'apple' ? 42 : 24, 632, phone === 'apple' ? 306 : 342, 84), 'Maya is calling! Slide the phone picture to the right.', 'Put your finger on the round phone picture. Keep it down and move it to the right.', 'Maya is calling and the phone is locked', {
        ring: true,
        slide: { from: phone === 'apple' ? d.at(84, 674) : d.at(195, 673), to: d.at(phone === 'apple' ? 306 : 325, 674), size: 66 / 390, knob: d.KNOBS[phone], no: phone === 'android' ? 'That way says no to the call. Slide it to the right.' : '' },
      }),
      step(d.phoneCall(phone, false), d.callBox(phone, 'Speaker'), 'Now you can talk. Tap Speaker to hear Maya louder.', 'It is the picture of a speaker with sound waves.', 'You are talking to Maya', STAY),
      step(d.phoneCall(phone, true), d.callBox(phone, 'End'), 'Say bye! Tap the red button to hang up.', 'It is the only red one. It has a phone on it.', 'You are talking to Maya and the speaker is on', STAY),
    ],
    after: d.home(phone), result: 'You answered Maya, turned on the speaker, and hung up.',
  });
  const takePhoto = (phone) => ({
    id: phone + '-photo', phone, title: 'Take a photo',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Camera'), 'Tap Camera.', 'It is in the bottom row, on the right. It has a picture of a camera.', HOME),
      step(d.cameraApp(phone, false), d.shotBox(phone), 'This is Biscuit. Tap the big white circle to take a photo.', 'It is in the middle, under Biscuit.', 'The camera is pointed at a dog in a garden', { move: 'zoom', shutter: true }),
      step(d.cameraApp(phone, true), d.smallBox(phone), 'You got it! Tap the tiny photo to see it.', 'It is at the bottom, on the left.', 'The camera, with a tiny photo in the corner', STAY),
    ],
    after: d.photo(phone), result: 'You took a photo of Biscuit.',
  });

  // ---- The newer lessons. Each one makes a lesson for either phone. ----
  const NIGHT = { light: true }; // The whole web page goes dark and the flashlight shines on it.
  const light = (phone) => {
    const { from, to } = phone === 'apple' ? { from: d.at(330, 42), to: d.at(330, 330) } : { from: d.at(195, 42), to: d.at(195, 330) };
    const [say, hint] = phone === 'apple'
      ? ['Slide down from the top right corner.', 'Put your finger on the round arrow. Keep it down and pull it down.']
      : ['Slide down from the top of the phone.', 'Put your finger on the round arrow. Keep it down and pull it down.'];
    return {
      id: phone + '-light', phone, title: 'Turn on the flashlight',
      steps: [
        step(d.pull(phone, 0), phone === 'apple' ? box(284, 6, 92, 350) : box(149, 6, 92, 350), say, hint, HOME, { slide: { from, to, size: 66 / 390, knob: d.KNOBS.down, way: 'down', draw: (t) => d.pull(phone, t) } }),
        step(d.torch(phone, false), d.torchBox(phone), 'Tap the flashlight.', phone === 'apple' ? 'It is a round button near the middle, on the left.' : 'It says Flashlight. On a real phone, you may need to slide down two times.', 'A panel with quick buttons', STAY),
        step(d.torch(phone, true), d.torchBox(phone), 'Wow, light! Look around. Then tap it again to turn it off.', 'It is the same button you just tapped.', 'The flashlight button is lit', { move: 'stay', ...NIGHT }),
      ],
      after: d.home(phone), result: 'You turned the flashlight on, and off again to save the battery.',
    };
  };

  const alarm = (phone) => ({
    id: phone + '-alarm', phone, title: 'Set an alarm',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Clock'), 'Tap Clock.', 'It is black with a white clock face.', HOME),
      step(d.alarms(phone, false), d.plusBox(phone), 'Tap the plus sign to add an alarm.', phone === 'apple' ? 'It is in the top right corner.' : 'It is near the bottom, on the right.', 'A list of alarms', ZOOM),
      ...(phone === 'apple' ? [
        step(d.wheel(0), box(40, 160, 150, 220), 'Slide the hours down until you see 7.', 'Put your finger on the round arrow. Keep it down and pull it down.', 'A wheel of hours and minutes', { slide: { ...d.WHEEL, size: 62 / 390, knob: d.KNOBS.down, way: 'down', draw: d.wheel } }),
        step(d.wheel(1), d.saveBox, 'It says 7:00 AM. Tap the check mark to save.', 'It is orange, in the top right corner.', 'The alarm is ready for 7 in the morning', STAY),
      ] : [
        step(d.dial(9, false), d.hourBox(7), 'Tap 7 on the clock.', 'It is at the bottom of the clock, a little to the left.', 'A round clock with the hours 1 to 12', STAY),
        step(d.dial(7, true), d.okBox, 'It says 7:00, and AM means morning. Tap OK.', 'It is under the clock, on the right.', 'The alarm is ready for 7 in the morning', STAY),
      ]),
    ],
    after: d.alarms(phone, true), result: 'Your alarm is set for 7 in the morning.',
  });

  const loud = (phone) => {
    const { from, to, y } = d.LOUD[phone];
    const page = phone === 'apple' ? 'Sounds & Haptics' : 'Sound & vibration';
    return {
      id: phone + '-loud', phone, title: 'Make it ring louder',
      steps: [
        step(d.home(phone), d.appBox(phone, 'Settings'), 'Tap Settings.', phone === 'apple' ? 'It is a gray square with a gear.' : 'It is a gray circle with a gear.', HOME),
        step(d.settings(phone + '-settings'), d.settingsBox(phone + '-settings', page), `Tap ${page}.`, 'It has a picture of a speaker.', 'A list of settings', ZOOM),
        step(d.loud(phone, 0), box(from - 34, y - 34, to - from + 68, 68), phone === 'apple' ? 'Under Ringtone, slide the white knob to the right.' : 'Under Ring volume, slide the small bar to the right.', 'Put your finger on it. Keep it down and move it to the right.', 'Sliders for how loud things are', {
          slide: { from: d.at(from, y), to: d.at(to, y), size: 66 / 390, knob: phone === 'apple' ? d.KNOBS.dot : d.KNOBS.bar, draw: (t) => d.loud(phone, t) }, sound: 'ring',
        }),
      ],
      after: d.loud(phone, 1, true), result: 'Now you will hear the phone from the next room.',
    };
  };

  const wifi = (phone) => ({
    id: phone + '-wifi', phone, title: 'Get on the Wi-Fi',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Settings'), 'You are at Maya\'s house. Tap Settings.', phone === 'apple' ? 'It is a gray square with a gear.' : 'It is a gray circle with a gear.', HOME),
      ...(phone === 'apple' ? [
        step(d.settings('apple-settings', { 'Wi-Fi': 'Not Connected' }), d.settingsBox('apple-settings', 'Wi-Fi'), 'Tap Wi-Fi.', 'It is near the top. It is blue.', 'A list of settings', ZOOM),
      ] : [
        step(d.settings('android-settings'), d.settingsBox('android-settings', 'Network & internet'), 'Tap Network & internet.', 'It is the first one in the list.', 'A list of settings', ZOOM),
        step(d.settings('android-net'), d.settingsBox('android-net', 'Internet'), 'Tap Internet.', 'It is the first one again.', 'A list of ways to connect'),
      ]),
      step(d.wifiList(phone, false), d.wifiBox(phone), 'Tap Maya Home. That is her Wi-Fi.', 'It is the first name in the list.', 'A list of Wi-Fi names'),
      step(d.wifiPass(phone, ''), d.keyBox('d'), 'Maya says the password is "duck". Tap D, U, C, K.', 'D is in the middle row. U is in the top row. C is in the bottom row.', 'A box for the password and a keyboard', {
        type: { word: 'duck', keys: [...'duck'].map(d.keyBox), draw: (n) => d.wifiPass(phone, 'duck'.slice(0, n)) },
      }),
      step(d.wifiPass(phone, 'duck'), d.joinBox(phone), phone === 'apple' ? 'Tap the check mark to join.' : 'Tap Connect.', phone === 'apple' ? 'It is blue, in the top right corner.' : 'It is above the keyboard, on the right.', 'The password is typed', STAY),
    ],
    after: d.wifiList(phone, true), result: 'You are on Maya\'s Wi-Fi. The phone will remember it next time.',
  });

  const share = (phone) => ({
    id: phone + '-share', phone, title: 'Send a photo',
    steps: phone === 'apple' ? [
      step(d.home('apple'), d.appBox('apple', 'Photos'), 'Tap Photos.', 'It looks like a flower with many colors.', HOME),
      step(d.photos, d.dogBox(d.GRID_TOP), 'Tap the photo of Biscuit the dog.', 'It is in the second row, in the middle.', 'A page of small photos', ZOOM),
      step(d.photo('apple'), box(28, 706, 64, 64), 'Tap the box with an arrow. It means share.', 'It is in the bottom left corner.', 'A big photo of a dog', ZOOM),
      step(d.shareSheet, d.friendBox, 'Tap Maya.', 'Her face is on the left, under the photo.', 'A page that asks who to send the photo to', { move: 'up' }),
      step(d.newMessage, d.sendBox, 'Tap the blue arrow to send.', 'It is above the keyboard, on the right.', 'A message to Maya with the photo in it', STAY),
    ] : [
      openMessages('android'), openMaya('android'),
      step(d.chat('android'), d.pictureIcon, 'Tap the little picture.', 'It is at the bottom, beside the smiling face.', 'Your chat with Maya'),
      step(d.picker(false), d.dogBox(d.PICK_TOP), 'Tap the photo of Biscuit the dog.', 'It is in the second row, in the middle.', 'A page of small photos', { move: 'up' }),
      step(d.picker(true), d.sendPill, 'Tap Send.', 'It is in the bottom right corner.', 'The photo of the dog is picked', STAY),
    ],
    after: [{ img: d.photoSent(phone, 0), wait: 1800 }, { img: d.photoSent(phone, 1), sound: 'tap' }], result: 'You sent Maya a photo of Biscuit.',
  });

  const popup = (phone) => ({
    id: phone + '-popup', phone, title: 'Close a fake warning',
    steps: [
      ...(phone === 'apple' ? [
        step(d.web('apple', 'fake'), box(322, 720, 56, 56), 'This warning is fake. Don\'t call! Tap the three dots.', 'A real warning never asks you to call a number. The dots are in the bottom right corner.', 'A web page that says you have a virus and tells you to call'),
        step(d.webMenu, d.allTabsBox, 'Tap All Tabs.', 'It is at the top of the small menu, on the right.', 'A small menu', STAY),
      ] : [
        step(d.web('android', 'fake'), box(302, 62, 46, 50), 'This warning is fake. Don\'t call! Tap the square with a 2.', 'A real warning never asks you to call a number. The square is at the top, on the right.', 'A web page that says you have a virus and tells you to call'),
      ]),
      step(d.tabs(phone, true), d.crossBox(phone), 'Here are your open pages. Tap the X on the fake one.', 'The fake one is red. The X is in its top right corner.', 'Two small pages, a fake warning and a soup recipe', STAY),
      step(d.tabs(phone, false), d.soupBox(phone), 'It is gone! Tap the soup page to go back to it.', 'It is the only page left.', 'One small page with a soup recipe', STAY),
    ],
    after: d.web(phone, 'soup'), result: 'You closed the fake warning, and you never called.',
  });

  // ---- Daily jobs ----
  const openPhone = (phone, say) => step(d.home(phone), d.appBox(phone, 'Phone'), say, 'It is in the bottom row, on the left. It is green.', HOME);

  const contact = (phone) => ({
    id: phone + '-contact', phone, title: 'Save a phone number',
    steps: [
      openPhone(phone, 'Rosa called you from a new number. Tap Phone.'),
      step(d.calls(phone), d.newestBox(phone), `Tap ${d.NUMBER}. That is Rosa.`, 'It is the first one in the list. Tap the number, not the small phone picture.', 'A list of your calls', ZOOM),
      phone === 'apple'
        ? step(d.stranger, d.createBox, 'Tap Create New Contact.', 'It is blue, in the middle of the page.', 'A page about the new number')
        : step(d.calls('android', { open: true }), d.addBox, 'Tap Add contact.', 'It is right under the number, on the left.', 'Three small buttons under the number', STAY),
      step(d.newContact(phone, ''), d.keyBox('r'), 'Spell "Rosa". Tap R, O, S, A.', 'R and O are in the top row. S and A are in the middle row.', 'A page for the name, with a keyboard', {
        move: 'up', type: { word: 'Rosa', keys: [...'rosa'].map(d.keyBox), draw: (n) => d.newContact(phone, 'Rosa'.slice(0, n)) },
      }),
      step(d.newContact(phone, 'Rosa'), d.saveName(phone), phone === 'apple' ? 'Tap the check mark to save.' : 'Tap Save.', phone === 'apple' ? 'It is blue, in the top right corner.' : 'It is in the top right corner.', 'The name is typed', STAY),
    ],
    after: d.calls(phone, { saved: true }), result: 'Rosa is saved. Next time she calls, you will see her name.',
  });

  const voicemail = (phone) => ({
    id: phone + '-voicemail', phone, title: 'Hear a voicemail',
    steps: [
      openPhone(phone, 'You missed a call. Tap Phone.'),
      ...(phone === 'apple' ? [
        step(d.calls('apple'), d.filterBox, 'Tap the three lines.', 'They are in the top right corner. On some iPhones, Voicemail is at the bottom instead.', 'A list of your calls', ZOOM),
        step(d.calls('apple', { menu: true }), d.voicemailRow, 'Tap Voicemail.', 'It is in the middle of the small menu.', 'A small menu', STAY),
      ] : [
        step(d.calls('android'), d.voicemailTab, 'Tap Voicemail.', 'It is in the bottom right corner.', 'A list of your calls', ZOOM),
      ]),
      step(d.voicemails(phone, 0), d.messageBox(phone), 'Tap the message from Dr. Lee.', 'It is the first one.', 'A list of voicemails', STAY),
      step(d.voicemails(phone, 1), d.playBox(phone), 'Tap the blue play button.', 'It is a blue circle with a white triangle.', 'A voicemail with its words written below', phone === 'apple' ? {} : STAY),
    ],
    after: d.voicemails(phone, 2), result: 'You heard the message. You can read it on the screen, too.',
    speak: 'Hello, this is Doctor Lee\'s office. We will see you Tuesday at 9. Please bring your glasses.',
  });

  const maps = (phone) => ({
    id: phone + '-maps', phone, title: 'Get directions',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Maps'), 'Tap Maps.', 'It has a red pin on a small map.', HOME),
      ...(phone === 'apple' ? [
        step(d.maps('apple', 'home'), d.mapsBox.apple.home, 'You need to see Dr. Lee. Tap Dr. Lee.', 'It is under Places. It is red with a white cross.', 'A map with some saved places', ZOOM),
        step(d.maps('apple', 'place'), d.mapsBox.apple.place, 'Tap the blue button with a car.', 'It is wide, and it says 12 min.', 'A page about the doctor\'s office', STAY),
        step(d.maps('apple', 'route'), d.mapsBox.apple.route, 'There is your way, in blue. Tap GO.', 'It is green, in the bottom right corner.', 'A map with a blue line to the doctor', STAY),
      ] : [
        step(d.maps('android', 'home'), d.mapsBox.android.home, 'Tap the search box.', 'It is at the top. It says "Search here".', 'A map', ZOOM),
        step(d.maps('android', 'search'), d.mapsBox.android.search, 'You need to see Dr. Lee. Tap Dr. Lee office.', 'It is the first one under Recent.', 'A list of places', STAY),
        step(d.maps('android', 'place'), d.mapsBox.android.place, 'Tap Directions.', 'It is a dark blue button on the left.', 'A page about the doctor\'s office', STAY),
        step(d.maps('android', 'route'), d.mapsBox.android.route, 'There is your way, in blue. Tap Start.', 'It is dark blue, near the bottom.', 'A map with a blue line to the doctor', STAY),
      ]),
    ],
    after: d.maps(phone, 'going'), result: 'The phone will tell you every turn.',
  });

  const notes = (phone) => ({
    id: phone + '-notes', phone, title: 'Write a shopping list',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Notes'), 'Tap Notes.', 'It looks like a small yellow and white notepad.', HOME),
      ...(phone === 'apple' ? [
        step(d.notes('apple'), d.penBox('apple'), 'Tap the pencil to start a new note.', 'It is in the bottom right corner.', 'A list of your notes', ZOOM),
      ] : [
        step(d.notes('android'), d.penBox('android'), 'Tap the plus sign to start a new note.', 'It is in the bottom right corner.', 'Your notes', ZOOM),
        step(d.notes('android', { menu: true }), d.textBox, 'Tap Text.', 'It is right above the X.', 'A small menu', STAY),
      ]),
      step(d.writing(phone, ''), d.keyBox('m'), 'Spell "Milk". Tap M, I, L, K.', 'M is in the bottom row. I is in the top row. L and K are in the middle row.', 'An empty note and a keyboard', {
        type: { word: 'Milk', keys: [...'milk'].map(d.keyBox), draw: (n) => d.writing(phone, 'Milk'.slice(0, n)) },
      }),
      step(d.writing(phone, 'Milk'), d.doneBox(phone), phone === 'apple' ? 'Tap the check mark. You are done.' : 'Tap the arrow to go back. It saves by itself.', phone === 'apple' ? 'It is yellow, in the top right corner.' : 'It is in the top left corner.', 'Your note says Milk', STAY),
    ],
    after: d.notes(phone, { added: true }), result: 'Your list is saved. Take the phone to the store!',
  });

  const bright = (phone) => {
    const apple = phone === 'apple';
    return {
      id: phone + '-bright', phone, title: 'Make the screen brighter',
      steps: [
        step(d.dimPull(phone, 0), apple ? box(284, 6, 92, 350) : box(149, 6, 92, 350), apple ? 'The screen is too dark! Slide down from the top right corner.' : 'The screen is too dark! Slide down from the top.', apple ? 'Put your finger on the round arrow and pull it down.' : 'Pull the round arrow down. On a real phone, you may need to do it two times.', 'A phone screen that is too dark', {
          slide: { from: apple ? d.at(330, 42) : d.at(195, 42), to: apple ? d.at(330, 330) : d.at(195, 330), size: 66 / 390, knob: d.KNOBS.down, way: 'down', draw: (t) => d.dimPull(phone, t) },
        }),
        step(d.bright(phone, 0), d.sunBox(phone), apple ? 'Find the little sun. Slide it up.' : 'Find the little sun. Slide the bar to the right.', apple ? 'Put your finger on the round arrow and push it up.' : 'Put your finger on the small upright bar and move it to the right.', 'Quick buttons and a slider with a sun', {
          move: 'stay', slide: { ...d.sunSlide(phone), size: 66 / 390, knob: apple ? d.KNOBS.up : d.KNOBS.bar, way: apple ? 'up' : undefined, draw: (t) => d.bright(phone, t) },
        }),
      ],
      after: d.bright(phone, 1, true), result: 'Now the screen is easy to see.',
    };
  };

  const email = (phone) => ({
    id: phone + '-email', phone, title: 'Delete a scam email',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Mail'), 'Tap Mail.', 'It is blue with a white envelope.', HOME),
      step(d.inbox(phone, false), d.prizeBox(phone), 'A stranger says you won money. Tap that email.', 'It is the first one.', 'A list of emails', ZOOM),
      ...(phone === 'apple' ? [
        step(d.prize('apple', false), d.binBox, 'It wants your bank number. That is a scam! Tap the trash can.', 'It is in the bottom left corner. Don\'t tap the green button.', 'An email that asks for your bank number'),
      ] : [
        step(d.prize('android', false), d.mailDots, 'It wants your bank number. That is a scam! Tap the three dots.', 'They are in the top right corner. Don\'t tap the green button.', 'An email that asks for your bank number'),
        step(d.prize('android', true), d.spamBox, 'Tap Report spam.', 'It is red, at the end of the small menu.', 'A small menu', STAY),
      ]),
    ],
    after: d.inbox(phone, true), result: 'The scam email is gone. Real prizes never ask you to pay first.',
  });

  // ---- Talking, reading, headphones, timers and more ----
  const talk = (phone) => ({
    id: phone + '-talk', phone, title: 'Talk instead of typing',
    steps: [
      openMessages(phone), openMaya(phone),
      step(d.chat(phone), phone === 'apple' ? box(62, 716, 316, 58) : box(12, 714, 308, 60), 'Tap the box where you type.', `It is at the bottom. It says "${phone === 'apple' ? 'iMessage' : 'Text message'}".`, 'Your chat with Maya'),
      step(d.talk(phone, false), d.micBox(phone), 'Tap the microphone. It lets you talk and not type.', phone === 'apple' ? 'It is in the bottom right corner, under the keyboard.' : 'It is on the right, just above the keyboard.', 'A keyboard at the bottom of your chat', STAY),
      step(d.talk(phone, true), d.talkSend(phone), 'You say, "See you Sunday!" and the words show up. Tap the blue button to send.', 'It is a blue circle at the end of your words. We are only pretending, so nobody is listening.', 'Your words are in the box and the microphone is on', STAY),
    ],
    after: [{ img: d.spoken(phone, 0), wait: 1800 }, { img: d.spoken(phone, 1), sound: 'tap' }], result: 'You sent a text with your voice.',
  });

  const magnify = (phone) => {
    const swap = { Weather: 'Magnifier' };
    const find = phone === 'apple' ? 'On a real iPhone, slide down on the home screen and search for Magnifier.' : 'On a real Pixel, get it for free from the Play Store first.';
    const from = 116;
    const to = 292;
    return {
      id: phone + '-magnify', phone, title: 'Read tiny words',
      steps: [
        step(d.home(phone, swap), d.appBox(phone, 'Weather'), 'The words on the soup box are too small! Tap Magnifier.', 'It is black with a yellow magnifying glass. ' + find, HOME),
        ...(phone === 'apple' ? [
          step(d.magnifier('apple', 0), box(from - 30, 582, to - from + 60, 68), 'Slide the yellow dot to the right.', 'Put your finger on the yellow dot. Keep it down and move it to the right.', 'The camera is pointed at a soup box with tiny words', {
            move: 'zoom', slide: { from: d.ZOOM.from, to: d.ZOOM.to, size: 66 / 390, knob: d.KNOBS.yellow, draw: (t) => d.magnifier('apple', t) },
          }),
        ] : [
          step(d.magnifier('android', 0), d.plusZoom, 'Tap the plus sign to make the words bigger.', 'It is a square on the right, near the bottom.', 'The camera is pointed at a soup box with tiny words', ZOOM),
          step(d.magnifier('android', 0.5), d.plusZoom, 'Better! Tap the plus sign again.', 'It is the same button.', 'The words are bigger now', STAY),
        ]),
        step(d.magnifier(phone, 1), d.holdBox(phone), 'Now you can read it. Tap the big white circle to hold the picture still.', 'It is in the middle, near the bottom.', 'The words are big now', { move: 'stay', shutter: true }),
      ],
      after: d.magnifier(phone, 1, true), result: 'The picture stays still, so you can take your time. ' + find,
    };
  };

  const headphones = (phone) => ({
    id: phone + '-headphones', phone, title: 'Connect headphones',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Settings'), 'Your headphones are on. Now tap Settings.', phone === 'apple' ? 'It is a gray square with a gear.' : 'It is a gray circle with a gear.', HOME),
      ...(phone === 'apple' ? [
        step(d.settings('apple-settings'), d.settingsBox('apple-settings', 'Bluetooth'), 'Tap Bluetooth.', 'It is near the top, under Wi-Fi. It is blue.', 'A list of settings', ZOOM),
        step(d.appleBlue(false), d.appleBlueBox, `Tap ${d.HEADPHONES}.`, 'It is the first one under My Devices.', 'A list of things that can connect'),
      ] : [
        step(d.settings('android-settings'), d.settingsBox('android-settings', 'Connected devices'), 'Tap Connected devices.', 'It is the second one in the list.', 'A list of settings', ZOOM),
        step(d.devices(false), d.pairBox, 'Tap Pair new device. Pair means connect.', 'It is the first one, with a plus sign.', 'A list of things that can connect'),
        step(d.pairing(false), d.foundBox, `Tap ${d.HEADPHONES}.`, 'It is the first one under Available devices.', 'A list of things the phone found'),
        step(d.pairing(true), d.yesPair, 'Your phone asks if you are sure. Tap Pair.', 'It is dark blue, on the right.', 'A question asking if you want to pair', STAY),
      ]),
    ],
    after: phone === 'apple' ? d.appleBlue(true) : d.devices(true), result: 'Now the sound plays in your headphones. With new ones, you may need to hold down their button until a light blinks.',
  });

  const airplane = (phone) => {
    const apple = phone === 'apple';
    return {
      id: phone + '-airplane', phone, title: 'Turn off airplane mode',
      steps: [
        step(d.flyPull(phone, 0), apple ? box(284, 6, 92, 350) : box(149, 6, 92, 350), apple ? 'Calls don\'t work! See the little plane at the top? Slide down from the top right corner.' : 'Calls don\'t work! See the little plane at the top? Slide down from the top.', apple ? 'Put your finger on the round arrow and pull it down.' : 'Pull the round arrow down. On a real phone, you may need to do it two times.', 'A phone home screen with a little plane at the top', {
          slide: { from: apple ? d.at(330, 42) : d.at(195, 42), to: apple ? d.at(330, 330) : d.at(195, 330), size: 66 / 390, knob: d.KNOBS.down, way: 'down', draw: (t) => d.flyPull(phone, t) },
        }),
        step(d.fly(phone, true), d.flyBox(phone), apple ? 'Tap the orange plane to turn it off.' : 'Tap Airplane to turn it off.', apple ? 'It is near the top, on the left.' : 'It has a picture of a plane. It is on the left.', 'Quick buttons, and the plane is on', STAY),
      ],
      after: [{ img: d.fly(phone, false), wait: 1500 }, { img: d.home(phone) }], result: 'The plane is gone, so calls and texts work again.',
    };
  };

  const timer = (phone) => ({
    id: phone + '-timer', phone, title: 'Set a timer',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Clock'), 'The cookies need 10 minutes. Tap Clock.', 'It is black with a white clock face.', HOME),
      step(d.alarms(phone, false), d.timersTab(phone), 'Tap Timers.', phone === 'apple' ? 'It is in the bottom right corner.' : 'It is at the bottom, in the middle.', 'A list of alarms', ZOOM),
      ...(phone === 'apple' ? [
        step(d.timer('apple', 0), box(150, 130, 96, 212), 'Slide the minutes down until you see 10.', 'Put your finger on the round arrow. Keep it down and pull it down.', 'A wheel of hours, minutes and seconds', {
          move: 'stay', slide: { ...d.MINUTES, size: 62 / 390, knob: d.KNOBS.down, way: 'down', draw: (t) => d.timer('apple', t) },
        }),
        step(d.timer('apple', 1), d.goBox, 'It says 10 min. Tap the green button to start.', 'It is in the top right corner. It has a white triangle.', 'The timer is ready for 10 minutes', STAY),
      ] : [
        step(d.timer('android'), d.tenBox, 'Tap 10 min. It starts right away.', 'It is in the row above the green Start button.', 'Buttons for 1, 5, 10 and 15 minutes', STAY),
      ]),
    ],
    after: [{ img: d.running(phone, '10:00', 1), wait: 1000 }, { img: d.running(phone, '9:59', 0.995), wait: 1000 }, { img: d.running(phone, '9:58', 0.99) }], result: 'It is counting down. It will ring when the cookies are ready.',
  });

  const visit = (phone) => ({
    id: phone + '-visit', phone, title: 'Save a date',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Calendar'), 'You eat soup with Maya on Sunday. Tap Calendar.', 'It is white with a big number on it.', HOME),
      step(d.month(phone), d.sundayBox(phone), `Tap Sunday. It is the ${d.SUNDAY}.`, 'Sundays are on the left side.', 'A calendar page with all the days', ZOOM),
      ...(phone === 'apple' ? [
        step(d.month('apple', { picked: true }), d.addDay('apple'), 'Tap the plus sign to add something.', 'It is in the top right corner.', 'Sunday is picked', STAY),
      ] : [
        step(d.oneDay(), d.addDay('android'), 'Tap the plus sign to add something.', 'It is in the bottom right corner.', 'One day, hour by hour'),
        step(d.oneDay({ menu: true }), d.eventBox, 'Tap Event.', 'It is right above the X.', 'A small menu', STAY),
      ]),
      step(d.event(phone, ''), d.keyBox('s'), 'Spell "Soup". Tap S, O, U, P.', 'S is in the middle row. O, U and P are in the top row.', 'A page for the event, with a keyboard', {
        move: 'up', type: { word: 'Soup', keys: [...'soup'].map(d.keyBox), draw: (n) => d.event(phone, 'Soup'.slice(0, n)) },
      }),
      step(d.event(phone, 'Soup'), d.saveDay(phone), phone === 'apple' ? 'Tap the check mark to save.' : 'Tap Save.', phone === 'apple' ? 'It is red, in the top right corner.' : 'It is in the top right corner.', 'The event is named Soup', STAY),
    ],
    after: phone === 'apple' ? d.month('apple', { picked: true, added: true }) : d.oneDay({ added: true }), result: 'It is on your calendar, so you will not forget.',
  });

  const scamcall = (phone) => ({
    id: phone + '-scamcall', phone, title: 'Hang up on a scam call',
    steps: [
      step(d.phoneCall(phone, false, d.SCAMMER), d.callBox(phone, 'End'), 'He says, "This is your bank. Read me the code we sent you." That is a scam! Hang up.', 'Tap the red button with a phone on it. A real bank never asks for that code.', 'You are on a call with a number you don\'t know', {}),
      openPhone(phone, 'Good! Now block him. Tap Phone.'),
      step(d.calls(phone, { scam: true }), d.newestBox(phone), `Tap ${d.SCAMMER}. That was him.`, 'It is the first one in the list. Tap the number, not the small phone picture.', 'A list of your calls', ZOOM),
      ...(phone === 'apple' ? [
        step(d.badCaller, d.blockHim, 'Tap Block Caller.', 'It is red, near the bottom.', 'A page about that number'),
        step(d.sureApple, d.sureBox('apple'), 'Your phone asks if you are sure. Tap Block Caller again.', 'It is red, above Cancel.', 'A question asking if you want to block this caller', STAY),
      ] : [
        step(d.calls('android', { scam: true, open: true }), d.spamButton, 'Tap Block/report spam.', 'It is red, under the number.', 'Two buttons under the number', STAY),
        step(d.sureAndroid, d.sureBox('android'), 'Your phone asks if you are sure. Tap Block.', 'It is dark blue, on the right.', 'A question asking if you want to block this number', STAY),
      ]),
    ],
    after: d.blockedNow(phone), result: 'He can\'t call you again from that number. If you worry about your bank, call the number on your card.',
  });

  const update = (phone) => ({
    id: phone + '-update', phone, title: 'Update the phone',
    steps: [
      step(d.home(phone), d.appBox(phone, 'Settings'), 'Updates help keep you safe. Tap Settings.', phone === 'apple' ? 'It is a gray square with a gear.' : 'It is a gray circle with a gear.', HOME),
      ...(phone === 'apple' ? [
        step(d.settings('apple-settings'), d.settingsBox('apple-settings', 'General'), 'Tap General.', 'It is gray with a gear, in the middle of the list.', 'A list of settings', ZOOM),
        step(d.settings('apple-general', { 'Software Update': '1 new' }), d.settingsBox('apple-general', 'Software Update'), 'Tap Software Update.', 'It is under About.', 'A list of settings'),
        step(d.update('apple', 'ready'), d.updateBox('apple'), 'Tap Update Now.', 'It is a big blue button.', 'A page about the new update'),
      ] : [
        step(d.low(0), box(149, 380, 92, 300), 'Slide the list up to see more.', 'Put your finger on the round arrow. Keep it down and push it up.', 'A long list of settings', { move: 'zoom', slide: { ...d.scroll, size: 66 / 390, knob: d.KNOBS.up, way: 'up', draw: d.low } }),
        step(d.low(1), d.settingsBox('android-settings', 'System', d.FAR), 'Tap System.', 'It has a gray gear. It is near the bottom.', 'The end of the list of settings', STAY),
        step(d.settings('android-system'), d.settingsBox('android-system', 'Software updates'), 'Tap Software updates.', 'It is purple, near the bottom.', 'A list of settings'),
        step(d.updates, d.systemBox, 'Tap System update.', 'It is the first one, with an orange mark.', 'A page that says updates are available'),
        step(d.update('android', 'ready'), d.updateBox('android'), 'Tap Download and install.', 'It is dark blue, near the bottom.', 'A page about the new update'),
      ]),
    ],
    after: [{ img: d.update(phone, 'loading'), wait: 1800 }, { img: d.update(phone, 'restart'), wait: 1800 }, { img: d.update(phone, 'done') }], result: 'A real update can take a while. Plug the phone in first. It may ask for your passcode and turn off for a few minutes.',
  });

  // The order on the page, in four groups.
  PT.groups = [
    { id: 'people', name: 'Friends and family', kinds: ['text', 'call', 'answer', 'share', 'contact', 'voicemail'] },
    { id: 'jobs', name: 'Everyday phone jobs', kinds: ['light', 'photo', 'alarm', 'timer', 'maps', 'notes', 'visit', 'wifi', 'airplane'] },
    { id: 'easy', name: 'Easier to see and hear', kinds: ['size', 'bright', 'loud', 'talk', 'magnify', 'headphones'] },
    { id: 'safe', name: 'Stay safe', kinds: ['scam', 'scamcall', 'email', 'popup', 'update'] },
  ];
  const ORDER = PT.groups.flatMap((g) => g.kinds);

  PT.readyLessons = [
    {
      id: 'apple-text', phone: 'apple', title: 'Send a text',
      steps: [
        openMessages('apple'), openMaya('apple'),
        step(d.chat('apple'), box(62, 716, 316, 58), 'Tap the box where you type.', 'It is at the bottom. It says "iMessage".', 'Your chat with Maya'),
        spellYes('apple'),
        step(d.typed('apple', 'Yes'), box(326, 486, 50, 54), 'Good spelling! Tap the blue arrow to send.', 'It is a blue circle at the end of your words.', 'Your message is typed and a keyboard is below', STAY),
      ],
      after: sending('apple'), result: 'You wrote a text and sent it to Maya. (Not really!)',
    },
    {
      id: 'apple-call', phone: 'apple', title: 'Make a video call',
      steps: [
        openMessages('apple'), openMaya('apple'),
        step(d.chat('apple'), box(326, 62, 54, 54), 'Tap the little video camera.', 'It is in the top right corner.', 'Your chat with Maya'),
        step(d.callMenu, box(134, 180, 240, 58), 'Tap FaceTime Video.', 'Audio is only sound. Video lets you see each other.', 'A small menu with FaceTime Audio and FaceTime Video', STAY),
        step(d.inCall('apple'), d.endCallBox('apple'), 'You are on a call with Maya! To hang up, tap the red X.', 'It is on the right side, near the bottom.', 'A video call with Maya'),
      ],
      after: d.chat('apple'), result: 'You called Maya and hung up.',
    },
    {
      id: 'apple-size', phone: 'apple', title: 'Make words bigger',
      steps: [
        step(d.home('apple'), d.appBox('apple', 'Settings'), 'Tap Settings.', 'It is a gray square with a gear.', HOME),
        step(d.settings('apple-settings'), d.settingsBox('apple-settings', 'Appearance'), 'Tap Appearance.', 'On an older iPhone, it says Display & Brightness.', 'A list of settings', ZOOM),
        step(d.settings('apple-appearance'), d.settingsBox('apple-appearance', 'Text Size'), 'Tap Text Size.', 'It is near the bottom, above Bold Text.', 'A list of choices about how the phone looks'),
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
        step(d.contactPage('apple'), d.blockBox, 'Tap Block Caller.', 'It is red. On a real iPhone, you may need to scroll down.', 'A page about the unknown number'),
        step(d.appleSure, box(42, 644, 306, 50), 'Your phone asks if you are sure. Tap Block Caller again.', 'It is red, above Cancel.', 'A question asking if you want to block this caller', STAY),
      ],
      after: d.chatList('apple', ['maya', 'tom']), result: 'That number is blocked.',
    },
    {
      id: 'android-text', phone: 'android', title: 'Send a text',
      steps: [
        openMessages('android'), openMaya('android'),
        step(d.chat('android'), box(12, 714, 308, 60), 'Tap the box where you type.', 'It is at the bottom. It says "Text message".', 'Your chat with Maya'),
        spellYes('android'),
        step(d.typed('android', 'Yes'), box(322, 482, 58, 60), 'Good spelling! Tap the paper plane to send.', 'It is a blue circle beside your words.', 'Your message is typed and a keyboard is below', STAY),
      ],
      after: sending('android'), result: 'You wrote a text and sent it to Maya. (Not really!)',
    },
    {
      id: 'android-call', phone: 'android', title: 'Make a video call',
      steps: [
        openMessages('android'), openMaya('android'),
        step(d.chat('android'), box(294, 58, 48, 56), 'Tap the little video camera.', 'It is at the top, to the right of her name.', 'Your chat with Maya'),
        step(d.inCall('android'), d.endCallBox('android'), 'You are on a call with Maya! To hang up, tap the red button.', 'It is in the bottom right corner. It has a phone on it.', 'A video call with Maya'),
      ],
      after: d.chat('android'), result: 'You called Maya and hung up.',
    },
    {
      id: 'android-size', phone: 'android', title: 'Make words bigger',
      steps: [
        step(d.home('android'), d.appBox('android', 'Settings'), 'Tap Settings.', 'It is a gray circle with a gear. On a real phone, you may need to swipe up to find it.', HOME),
        step(d.settings('android-settings'), d.settingsBox('android-settings', 'Accessibility'), 'Tap Accessibility.', 'It has a purple circle.', 'A list of settings', ZOOM),
        step(d.settings('android-access'), d.settingsBox('android-access', 'Display size and text'), 'Tap Display size and text.', 'It is under TalkBack.', 'A list of ways to make the phone easier to use'),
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
        step(d.androidMenu, box(176, 68, 200, 48), 'Tap Details.', 'It is the first one in the small menu.', 'A small menu', STAY),
        step(d.contactPage('android'), d.blockBox, 'Tap Block & report spam.', 'It is red.', 'A page about the unknown number'),
        step(d.androidSure, box(272, 446, 74, 58), 'Your phone asks if you are sure. Tap OK.', 'It is on the right.', 'A question asking if you want to block and report this number', STAY),
      ],
      after: d.chatList('android', ['maya', 'tom']), result: 'That number is blocked.',
    },
    ...['apple', 'android'].flatMap((phone) => [light, alarm, loud, wifi, share, popup, contact, voicemail, maps, notes, bright, email, talk, magnify, headphones, airplane, timer, visit, scamcall, update].map((make) => make(phone))),
  ].map((lesson) => ({ ...lesson, kind: lesson.id.split('-')[1], ready: true }))
    .sort((a, b) => (a.phone === b.phone ? ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) : a.phone === 'apple' ? -1 : 1));

  PT.phones = {
    apple: { name: 'Apple', small: 'iPhone', home: d.home('apple'), note: 'These follow an iPhone with iOS 27. Older ones look a little different.' },
    android: { name: 'Android', small: 'Samsung, Google, Motorola and more', home: d.home('android'), note: 'These follow a Google Pixel. A Samsung or other phone may use slightly different words.' },
  };
})();
