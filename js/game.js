// The game "Scam or safe?". The warning signs come from the FTC,
// the U.S. office that protects shoppers. Links are in README.md.
(function () {
  const { el } = PT;
  const STRANGER = ['?', 'Unknown number', '#646b78'];
  // The part between * * is the clue. It lights up after the answer.
  const TEXTS = [
    { from: STRANGER, scam: true, words: 'Your package is stuck. *Pay $1.99 now* at package-help.example', why: 'It is a surprise, it wants money, and it has a link. Don\'t tap the link.' },
    { from: STRANGER, scam: true, words: 'Bank alert! Did you spend $840? *Reply with your PIN* to stop it.', why: 'Never text a PIN or password. Worried? Call the number on the back of your bank card.' },
    { from: STRANGER, scam: true, words: 'Hi Grandma, this is my new number. I\'m in trouble. *Please buy gift cards* and send me the codes.', why: 'Asking for gift cards is a scam. Call your family on the number you already have.' },
    { from: STRANGER, scam: true, words: 'You owe a road toll of $6.99. *Pay today or get a big fine:* toll-pay.example', why: 'It rushes you and scares you. Check with the toll company yourself, not with this link.' },
    { from: STRANGER, scam: true, words: '*Hi Linda!* Are we still having dinner at 7?', why: 'Some scams start with a fake wrong number, just to get you talking. You never have to answer a stranger.' },
    { from: ['M', 'Maya', '#a63d86'], scam: false, words: 'I made too much soup. Want me to bring you some?', why: 'You know Maya, and she isn\'t asking for money, codes or a tap on a link.' },
    { from: ['D', 'Dr. Lee office', '#33705f'], scam: false, words: 'See you Tuesday at 9. Please bring your glasses.', why: 'You saved this number, you have a visit, and it asks for nothing private.' },
    { from: ['T', 'Tom next door', '#8a5a24'], scam: false, words: 'Your mail came to my house. I left it on your porch.', why: 'You know Tom, and he isn\'t asking you for anything.' },
  ];
  PT.gameTexts = TEXTS;

  function shuffle(list) {
    const mixed = [...list];
    for (let i = mixed.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
    }
    return mixed;
  }

  PT.showGame = function (main) {
    let round = shuffle(TEXTS);
    let index = 0;
    let score = 0;

    function show() {
      const item = round[index];
      const [letter, name, color] = item.from;
      const title = el('h1', { className: 'say', tabIndex: -1 }, 'Is this text safe?');
      const helper = PT.bob('');
      const note = el('p', { className: 'bubble', role: 'status' }, index ? 'Take your time. Nobody is rushing you.' : 'Read the text. Who sent it, and what do they want?');
      const face = el('span', { className: 'face', 'aria-hidden': 'true' }, letter);
      face.style.background = color;
      const message = el('p', { className: 'message' }, item.words.split('*').map((part, i) => (i % 2 ? el('span', { className: 'clue' }, part) : part)));
      const choices = el('div', { className: 'choices' });

      function answer(saidScam) {
        const correct = saidScam === item.scam;
        if (correct) score += 1;
        PT.sound(correct ? 'yes' : 'hint');
        helper.className = 'bob ' + (correct ? 'happy' : 'think');
        title.textContent = item.scam ? (correct ? 'Yes, it is a scam!' : 'Careful, this is a scam.') : (correct ? 'Yes, it looks safe!' : 'This one looks safe.');
        note.textContent = item.why;
        message.classList.add('open');
        const next = el('button', { type: 'button', className: 'main', onclick: () => { index += 1; if (index < round.length) show(); else end(); } }, index + 1 < round.length ? 'Next text' : 'See how I did');
        choices.replaceChildren(next);
        next.focus({ preventScroll: true });
      }
      choices.append(
        el('button', { type: 'button', className: 'big safe', onclick: () => answer(false) }, 'Looks safe'),
        el('button', { type: 'button', className: 'big scam', onclick: () => answer(true) }, 'It’s a scam'));

      main.replaceChildren(el('div', { className: 'player game' },
        el('div', { className: 'coach' },
          el('div', { className: 'lane' }, el('a', { className: 'leave', href: '#/' }, 'Stop'), PT.rope(round.length, index), el('span', { className: 'count' }, `${index + 1} of ${round.length}`)),
          title, el('div', { className: 'helper' }, helper, note)),
        el('div', { className: 'textphone' },
          el('div', { className: 'sender' }, face, el('span', {}, name)),
          message),
        choices));
      window.scrollTo(0, 0);
      if (index) title.focus({ preventScroll: true });
    }

    function end() {
      PT.markDone('game');
      PT.sound('win');
      const title = el('h1', { tabIndex: -1 }, `You got ${score} of ${round.length}!`);
      const party = el('div', { className: 'party' }, PT.bob('jump'));
      main.replaceChildren(el('div', { className: 'end' },
        el('div', { className: 'endwords' }, party, title,
          el('p', {}, score === round.length ? 'Perfect. Scammers won’t like you.' : 'Every one you miss here is one you can catch for real.'),
          el('div', { className: 'row' },
            el('a', { className: 'button main', href: '#/' }, 'Done'),
            el('button', { type: 'button', onclick: () => { round = shuffle(TEXTS); index = 0; score = 0; show(); } }, 'Play again'))),
        el('div', { className: 'rules' }, el('h2', {}, 'Three rules to keep'),
          el('ol', {}, el('li', {}, 'Don’t tap links in surprise texts.'), el('li', {}, 'Never text a PIN, a password or gift card codes.'), el('li', {}, 'Not sure? Call a number you already know. Not the one in the text.')),
          el('p', { className: 'small' }, 'In the U.S., you can forward a scam text to 7726 to report it.'))));
      window.scrollTo(0, 0);
      PT.splash(party, 70, 90, 26, 190);
      title.focus({ preventScroll: true });
    }
    show();
  };
})();
