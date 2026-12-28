// Decides which page to show, using the part of the address after #.
(function () {
  const { el } = PT;
  const main = document.getElementById('main');

  function card(lesson, mine) {
    const done = PT.lessonDone(lesson);
    const name = lesson.title.trim() || 'Lesson with no name';
    return el('li', { className: 'card' },
      lesson.steps.length ? el('img', { src: lesson.steps[lesson.steps.length - 1].img, alt: '' }) : el('div', { className: 'blank' }),
      el('div', {},
        el('h3', {}, name),
        el('p', {}, `${lesson.steps.length} ${lesson.steps.length === 1 ? 'step' : 'steps'}${done ? '' : ', not finished'}`),
        el('div', { className: 'row' },
          done && el('a', { className: 'button main', href: '#/play/' + lesson.id, 'aria-label': 'Start: ' + name }, 'Start'),
          mine && el('a', { className: 'button', href: '#/make/' + lesson.id, 'aria-label': 'Change: ' + name }, 'Change'),
          mine && PT.sureButton('Remove', async () => { await PT.store.remove(lesson.id); route(); }))));
  }

  async function showHome() {
    let mine = [];
    let trouble = '';
    try {
      mine = await PT.store.all();
    } catch (error) {
      trouble = 'This browser is not letting us save lessons. The ready-made ones still work.';
    }
    const note = el('p', { className: 'note', role: 'status' }, trouble);
    const title = el('h1', { tabIndex: -1 }, 'Practice phone apps where a wrong tap can’t hurt.');
    main.replaceChildren(
      el('section', { className: 'hero' }, title,
        el('p', {}, 'These are only pictures of a phone. Tap the wrong thing and you get a hint. Nothing is sent, bought or changed.')),
      el('h2', {}, 'Start with one of these'),
      el('ul', { className: 'cards' }, PT.readyLessons.map((l) => card(l, false))),
      el('section', { className: 'own' },
        el('h2', {}, 'Lessons for your own apps'),
        el('p', {}, 'Helping someone? Use screenshots from their phone, so practice looks like the real thing.'),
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
      el('p', {}, 'Lessons are saved only in the browser that made them. Ask for the lesson file, then open it from the first page.'),
      el('a', { className: 'button main', href: '#/' }, 'See all lessons')));
    title.focus();
  }

  let first = true;
  async function route() {
    if (location.hash === '#main') return;
    PT.stopSpeaking();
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
    } else if (page === 'make') {
      PT.showMaker(main, { id: PT.newId(), title: '', steps: [] });
    } else {
      const title = await showHome();
      if (!first) title.focus({ preventScroll: true });
    }
    if (!first) window.scrollTo(0, 0);
    first = false;
  }

  window.addEventListener('hashchange', route);
  document.querySelector('.skip').addEventListener('click', (event) => { event.preventDefault(); main.focus(); });
  route();

  // Keep a copy of the site so it still opens with no internet.
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
