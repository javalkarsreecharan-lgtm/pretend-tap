// Decides which page to show, using the part of the address after #.
(function () {
  const { el } = PT;
  const main = document.getElementById('main');

  // A ready-made lesson: one big card, all of it can be tapped.
  const COVER = { call: -1, answer: 0, photo: 1, scam: 1, light: 2, popup: 0, contact: -1, maps: -1, notes: -1, email: 2, talk: -1, visit: -1, airplane: 1, scamcall: 0, update: -1 }; // Which step makes the best picture. The others use the last screen.
  function readyCard(lesson, i) {
    const done = PT.doneList().includes(lesson.id);
    const last = [].concat(lesson.after).at(-1);
    const cover = lesson.kind in COVER ? lesson.steps.at(COVER[lesson.kind]).img : last.img || last;
    return el('li', { className: 'pick tint' + (i % 6) },
      el('a', { href: '#/play/' + lesson.id },
        el('span', { className: 'window' }, PT.phoneCase(lesson.phone, el('span', { className: 'phone still ' + lesson.phone }, el('img', { src: cover, alt: '' })))),
        el('span', { className: 'about' },
          el('strong', {}, lesson.title),
          el('span', {}, done ? 'Done! Tap to do it again' : `${lesson.steps.length} easy steps`)),
        done && el('span', { className: 'tick', 'aria-hidden': 'true' }, '✓')));
  }

  // The game sits beside the scam lessons.
  function gameCard() {
    const done = PT.doneList().includes('game');
    return el('li', { className: 'pick game-pick' },
      el('a', { href: '#/game' },
        el('span', { className: 'window' }, el('img', { src: PT.draw.gameArt, alt: '' })),
        el('span', { className: 'about' }, el('strong', {}, 'Scam or safe?'), el('span', {}, done ? 'Played! Tap to play again' : 'A quick game')),
        done && el('span', { className: 'tick', 'aria-hidden': 'true' }, '✓')));
  }

  function card(lesson) {
    const ready = PT.lessonDone(lesson);
    const name = lesson.title.trim() || 'Lesson with no name';
    return el('li', { className: 'card' },
      lesson.steps.length ? el('img', { src: lesson.steps[0].img, alt: '' }) : el('div', { className: 'blank' }),
      el('div', {},
        el('h2', {}, name),
        el('p', {}, `${lesson.steps.length} ${lesson.steps.length === 1 ? 'step' : 'steps'}${ready ? '' : ', not finished'}`),
        el('div', { className: 'row' },
          ready && el('a', { className: 'button main', href: '#/play/' + lesson.id, 'aria-label': 'Start: ' + name }, 'Start'),
          el('a', { className: 'button', href: '#/make/' + lesson.id, 'aria-label': 'Change: ' + name }, 'Change'),
          PT.sureButton('Remove', async () => { await PT.store.remove(lesson.id); route(); }))));
  }

  // First page: two big square buttons.
  function showChooser() {
    const title = el('h1', { tabIndex: -1 }, 'Which phone do you have?');
    const square = (id) => {
      const phone = PT.phones[id];
      return el('a', { className: 'square ' + id, href: '#/' + id },
        el('span', { className: 'name' }, phone.name),
        el('span', { className: 'kind' }, phone.small),
        PT.solidPhone(id));
    };
    main.replaceChildren(el('div', { className: 'chooser' }, title,
      el('p', { className: 'lead' }, 'Practice on a pretend phone. A wrong tap can’t hurt.'),
      el('div', { className: 'squares' }, square('apple'), square('android')),
      el('a', { className: 'gamecard', href: '#/game' },
        el('img', { src: PT.draw.gameArt, alt: '' }),
        el('span', {}, el('span', { className: 'gamename' }, 'Scam or safe?'), PT.doneList().includes('game') ? 'You played this one. Play again!' : 'Play a quick game. Can you spot the fake texts?')),
      el('details', {}, el('summary', {}, 'Not sure which one?'),
        el('p', {}, 'Look at the back of the phone. An apple with a bite in it means Apple. Any other name, like Samsung or Google, almost always means Android.'))));
    PT.bringToLife(main.querySelector('.squares'));
    return title;
  }

  function showLessons(id) {
    const phone = PT.phones[id];
    const other = id === 'apple' ? 'android' : 'apple';
    const lessons = PT.readyLessons.filter((l) => l.phone === id);
    const count = lessons.filter((l) => PT.doneList().includes(l.id)).length;
    const next = lessons.find((l) => !PT.doneList().includes(l.id));
    const earned = PT.earnedPrize(id);
    const title = el('h1', { tabIndex: -1 }, id === 'apple' ? 'Practice on an iPhone' : 'Practice on an Android');
    main.replaceChildren(el('div', { className: 'lessons' },
      el('div', { className: 'banner ' + id }, title,
        el('p', { className: 'lead' }, count === lessons.length ? 'You finished them all. Great work!' : count ? `You finished ${count} of ${lessons.length}. ${earned ? 'You earned a certificate!' : `Finish ${PT.PRIZE_AT - count} more to get a certificate.`}` : `Pick any lesson. Finish ${PT.PRIZE_AT} to get a certificate.`),
        el('div', { className: 'race' }, PT.rope(lessons.length, count), el('div', { className: 'row' },
          next && el('a', { className: 'button main next', href: '#/play/' + next.id }, (count ? 'Next: ' : 'Start here: ') + next.title),
          earned && el('a', { className: 'button', href: '#/prize/' + id }, 'Get your certificate')))),
      el('nav', { className: 'jumps', 'aria-label': 'Groups of lessons' }, PT.groups.map((group) => el('button', { type: 'button', onclick: () => {
        const heading = document.getElementById('group-' + group.id);
        heading.scrollIntoView({ behavior: PT.calm() ? 'auto' : 'smooth', block: 'start' });
        heading.focus({ preventScroll: true });
      } }, group.name))),
      PT.groups.map((group) => el('section', { className: 'group' }, el('h2', { id: 'group-' + group.id, tabIndex: -1 }, group.name),
        el('ul', { className: 'picks' },
          lessons.filter((l) => group.kinds.includes(l.kind)).map((l) => readyCard(l, lessons.indexOf(l))),
          group.id === 'safe' && gameCard()))),
      el('p', { className: 'small' }, phone.note),
      el('div', { className: 'row' },
        el('a', { className: 'button', href: '#/' + other }, `Switch to ${PT.phones[other].name}`))));
    return title;
  }

  async function showMine() {
    let mine = [];
    let trouble = '';
    try {
      mine = await PT.store.all();
    } catch (error) {
      trouble = 'This browser is not letting us save lessons. The ready-made ones still work.';
    }
    const note = el('p', { className: 'note', role: 'status' }, trouble);
    const title = el('h1', { tabIndex: -1 }, 'My lessons');
    main.replaceChildren(el('div', { className: 'lessons' }, title,
      el('p', { className: 'lead' }, 'Helping someone? Use screenshots from their phone, so practice looks like the real thing.'),
      mine.length > 0 && el('ul', { className: 'cards' }, mine.map(card)),
      el('div', { className: 'row' },
        el('a', { className: 'button main', href: '#/make' }, 'Make a lesson'),
        el('label', { className: 'button file' }, 'Open a lesson file',
          el('input', { type: 'file', accept: '.json,application/json', onchange: async (event) => {
            const file = event.target.files[0];
            event.target.value = '';
            if (!file) return;
            try {
              const lesson = await PT.store.openFile(file);
              location.hash = (PT.lessonDone(lesson) ? '#/play/' : '#/make/') + lesson.id;
            } catch (error) {
              note.className = 'note bad';
              note.textContent = 'That file did not open. Pick a lesson file made with Pretend Tap.';
            }
          } }))),
      note));
    return title;
  }

  async function find(id) {
    const ready = PT.readyLessons.find((l) => l.id === id);
    if (ready) return ready;
    try { return await PT.store.get(id); } catch (error) { return null; }
  }

  function showMissing() {
    const title = el('h1', { tabIndex: -1 }, 'That lesson is not here');
    main.replaceChildren(el('div', { className: 'end' }, title,
      el('p', {}, 'Lessons are saved only in the browser that made them. Ask for the lesson file, then open it from My lessons.'),
      el('a', { className: 'button main', href: '#/' }, 'Go to the first page')));
    title.focus();
  }

  // The big moves between pages. The phone you tap flies to its new place,
  // and a square opens into the lesson page. Older browsers just switch.
  const FLY = 'viewTransitionName';
  let tapped = null;
  let trips = 0;
  let flying = false;
  document.addEventListener('click', (event) => { tapped = event.target.closest('.square, .pick a'); }, true);
  const landAll = () => main.querySelectorAll('.case, .banner, .square').forEach((n) => { n.style[FLY] = ''; });
  const nameOld = () => {
    landAll();
    const old = tapped && tapped.isConnected ? (tapped.matches('.square') ? tapped : tapped.querySelector('.case')) : main.querySelector('.player .case, .end .case');
    if (old) old.style[FLY] = 'flying';
    tapped = null;
    return Boolean(old);
  };
  let lastPlayed = '';
  function nameNew() {
    const [, page, id] = location.hash.split('/');
    const back = PT.phones[page] && lastPlayed && main.querySelector(`.pick a[href="#/play/${lastPlayed}"] .case`);
    const now = back || main.querySelector('.player .case, .banner');
    lastPlayed = page === 'play' && main.querySelector('.player') && /^[\w-]+$/.test(id) ? id : '';
    if (back) back.closest('.pick').scrollIntoView({ block: 'center' }); // Back to the same place in the list.
    if (now && flying) now.style[FLY] = 'flying';
  }

  // One page at a time, so a slow page can never cover a newer one.
  let line = Promise.resolve();
  const inLine = () => (line = line.then(showPage, showPage));

  let first = true;
  async function route() {
    if (location.hash === '#main') return;
    PT.stopSpeaking();
    PT.stopRinging();
    PT.night(false);
    if (PT.beforeLeaving) {
      const save = PT.beforeLeaving;
      PT.beforeLeaving = null;
      await save();
    }
    flying = false;
    if (first || PT.calm() || !document.startViewTransition || document.hidden) return inLine();
    if (!nameOld()) return inLine();
    flying = true;
    const trip = document.startViewTransition(inLine);
    trip.ready.catch(() => {}); // Skipped, for example when someone taps twice. The page still changes.
    // The flying phone can't be tapped until it lands, about half a second. The rest of the page can.
    const root = document.documentElement;
    root.classList.add('moving');
    trips += 1;
    const mine = trips;
    trip.finished.finally(() => {
      if (mine !== trips) return; // A newer move has started.
      root.classList.remove('moving');
      landAll();
    });
    return trip.updateCallbackDone;
  }

  async function showPage() {
    const [, page, id] = location.hash.split('/');
    if (page === 'play' || (page === 'make' && id)) {
      const lesson = await find(id);
      if (!lesson || (page === 'play' && !PT.lessonDone(lesson)) || (page === 'make' && lesson.ready)) showMissing();
      else if (page === 'play') PT.showPlayer(main, lesson);
      else PT.showMaker(main, lesson);
    } else if (page === 'game') {
      PT.showGame(main);
    } else if (page === 'make') {
      PT.showMaker(main, { id: PT.newId(), title: '', steps: [] });
    } else {
      const title = page === 'prize' && PT.phones[id] ? (PT.earnedPrize(id) ? PT.showPrize(main, id) : showLessons(id)) : PT.phones[page] ? showLessons(page) : page === 'mine' ? await showMine() : showChooser();
      if (!first) title.focus({ preventScroll: true });
    }
    document.body.className = main.querySelector('.player') ? 'playing' : main.querySelector('.chooser') ? 'home' : '';
    if (!first) window.scrollTo(0, 0);
    nameNew();
    first = false;
  }

  window.addEventListener('hashchange', route);
  document.querySelector('.skip').addEventListener('click', (event) => { event.preventDefault(); main.focus(); });
  route();

  // Keep a copy of the site so it still opens with no internet.
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
