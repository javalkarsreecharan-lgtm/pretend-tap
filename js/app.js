// Decides which page to show, using the part of the address after #.
(function () {
  const { el } = PT;
  const main = document.getElementById('main');

  function card(lesson, mine) {
    const ready = PT.lessonDone(lesson);
    const name = lesson.title.trim() || 'Lesson with no name';
    const badge = PT.doneList().includes(lesson.id);
    const picture = lesson.ready ? lesson.steps[lesson.steps.length - 1].img : lesson.steps.length && lesson.steps[0].img;
    return el('li', { className: 'card' },
      picture ? el('img', { src: picture, alt: '' }) : el('div', { className: 'blank' }),
      el('div', {},
        el('h2', {}, name),
        el('p', {}, `${lesson.steps.length} ${lesson.steps.length === 1 ? 'step' : 'steps'}${ready ? '' : ', not finished'}`),
        badge && el('p', { className: 'badge' }, 'You did this one'),
        el('div', { className: 'row' },
          ready && el('a', { className: 'button main', href: '#/play/' + lesson.id, 'aria-label': 'Start: ' + name }, badge ? 'Do it again' : 'Start'),
          mine && el('a', { className: 'button', href: '#/make/' + lesson.id, 'aria-label': 'Change: ' + name }, 'Change'),
          mine && PT.sureButton('Remove', async () => { await PT.store.remove(lesson.id); route(); }))));
  }

  // First page: two big square buttons.
  function showChooser() {
    const title = el('h1', { tabIndex: -1 }, 'Which phone do you have?');
    const square = (id) => {
      const phone = PT.phones[id];
      return el('a', { className: 'square ' + id, href: '#/' + id },
        el('span', { className: 'peek' }, el('img', { src: phone.home, alt: '' })),
        el('span', { className: 'name' }, phone.name),
        el('span', { className: 'kind' }, phone.small));
    };
    main.replaceChildren(el('div', { className: 'chooser' }, title,
      el('p', { className: 'lead' }, 'Practice on a pretend phone. A wrong tap can’t hurt.'),
      el('div', { className: 'squares' }, square('apple'), square('android')),
      el('a', { className: 'gamecard', href: '#/game' },
        el('span', { className: 'gamename' }, 'Scam or safe?'),
        el('span', {}, PT.doneList().includes('game') ? 'You played this one. Play again!' : 'Play a quick game. Can you spot the fake texts?')),
      el('details', {}, el('summary', {}, 'Not sure which one?'),
        el('p', {}, 'Look at the back of the phone. An apple with a bite in it means Apple. Any other name, like Samsung or Google, almost always means Android.'))));
    return title;
  }

  function showLessons(id) {
    const phone = PT.phones[id];
    const other = id === 'apple' ? 'android' : 'apple';
    const lessons = PT.readyLessons.filter((l) => l.phone === id);
    const count = lessons.filter((l) => PT.doneList().includes(l.id)).length;
    const title = el('h1', { tabIndex: -1 }, id === 'apple' ? 'Practice on an iPhone' : 'Practice on an Android');
    main.replaceChildren(el('div', { className: 'lessons' }, title,
      el('p', { className: 'lead' }, count === lessons.length ? 'You finished them all. Great work!' : count ? `You finished ${count} of ${lessons.length}. Keep going!` : 'Pick one. Finish them all to get a certificate.'),
      el('div', { className: 'race' }, PT.rope(lessons.length, count), PT.finishedAll(id) && el('a', { className: 'button main', href: '#/prize/' + id }, 'Get your certificate')),
      el('ul', { className: 'cards' }, lessons.map((l) => card(l, false))),
      el('p', { className: 'small' }, phone.note),
      el('div', { className: 'row' },
        el('a', { className: 'button', href: '#/' + other }, `Switch to ${PT.phones[other].name}`),
        el('a', { className: 'button', href: '#/game' }, 'Play Scam or safe?'))));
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
      mine.length > 0 && el('ul', { className: 'cards' }, mine.map((l) => card(l, true))),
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

  let first = true;
  async function route() {
    if (location.hash === '#main') return;
    PT.stopSpeaking();
    PT.stopRinging();
    if (PT.beforeLeaving) {
      const save = PT.beforeLeaving;
      PT.beforeLeaving = null;
      await save();
    }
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
      const title = page === 'prize' && PT.phones[id] ? (PT.finishedAll(id) ? PT.showPrize(main, id) : showLessons(id)) : PT.phones[page] ? showLessons(page) : page === 'mine' ? await showMine() : showChooser();
      if (!first) title.focus({ preventScroll: true });
    }
    document.body.className = main.querySelector('.player') ? 'playing' : main.querySelector('.chooser') ? 'home' : '';
    if (!first) window.scrollTo(0, 0);
    first = false;
  }

  window.addEventListener('hashchange', route);
  document.querySelector('.skip').addEventListener('click', (event) => { event.preventDefault(); main.focus(); });
  route();

  // Keep a copy of the site so it still opens with no internet.
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
