// Practice mode: show one picture at a time and wait for the right tap.
(function () {
  const { el } = PT;
  const FINGER = 22; // Taps this many pixels outside the spot still count.

  // Compare the tap with the spot and say which way to look.
  PT.directionTo = function (point, box) {
    const words = [];
    if (point.y < box.y) words.push('lower down');
    else if (point.y > box.y + box.h) words.push('higher up');
    if (point.x < box.x) words.push('more to the right');
    else if (point.x > box.x + box.w) words.push('more to the left');
    return words.join(' and ');
  };

  PT.isHit = function (point, box, size) {
    const extraX = FINGER / size.width;
    const extraY = FINGER / size.height;
    return point.x >= box.x - extraX && point.x <= box.x + box.w + extraX &&
      point.y >= box.y - extraY && point.y <= box.y + box.h + extraY;
  };

  function speak(words) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const talk = new SpeechSynthesisUtterance(words);
    talk.rate = 0.9;
    speechSynthesis.speak(talk);
  }
  PT.stopSpeaking = () => 'speechSynthesis' in window && speechSynthesis.cancel();

  // The lane rope: one float for each step, filled when it is done.
  function rope(total, done) {
    return el('div', { className: 'rope', 'aria-hidden': 'true' },
      Array.from({ length: total }, (_, i) => el('span', { className: i < done ? 'float done' : i === done ? 'float now' : 'float' })));
  }

  // Make the picture as big as the space left on the screen, so nobody
  // has to scroll to find the spot.
  function fitPicture() {
    const phone = document.querySelector('.player .phone');
    if (!phone) return;
    const top = phone.getBoundingClientRect().top + window.scrollY;
    phone.firstChild.style.maxHeight = Math.max(320, window.innerHeight - top - 28) + 'px';
  }
  window.addEventListener('resize', fitPicture);
  document.fonts.ready.then(fitPicture);

  PT.showPlayer = function (main, lesson) {
    let index = 0;
    let misses = 0;
    let locked = false;

    function showStep() {
      const step = lesson.steps[index];
      misses = 0;
      locked = false;
      const total = lesson.steps.length;
      const say = el('h1', { className: 'say', tabIndex: -1 }, step.say);
      const note = el('p', { className: 'note', role: 'status' });
      const picture = el('img', { src: step.img, alt: step.alt || 'Picture of the phone screen', draggable: false });
      const spot = el('button', { type: 'button', className: 'spot', 'aria-label': 'The right spot' });
      const phone = el('div', { className: 'phone' }, picture, spot);
      PT.placeBox(spot, step.box);

      function right() {
        locked = true;
        PT.stopSpeaking();
        phone.classList.remove('show');
        phone.classList.add('yes');
        note.className = 'note good';
        note.textContent = 'Yes, that is it!';
        setTimeout(() => {
          if (!phone.isConnected) return; // They left the lesson.
          index += 1;
          if (index < total) showStep();
          else showEnd();
        }, 900);
      }

      function showSpot() {
        phone.classList.add('show');
        note.className = 'note';
        note.textContent = 'Tap the part with the red ring.';
      }

      phone.addEventListener('click', (event) => {
        if (locked) return;
        const fromKeyboard = event.target === spot && event.detail === 0;
        const point = PT.pointOn(picture, event);
        if (fromKeyboard || PT.isHit(point, step.box, picture.getBoundingClientRect())) return right();
        misses += 1;
        if (misses >= 3) return showSpot();
        note.className = 'note';
        note.textContent = misses === 2 && step.hint
          ? 'Still fine. ' + step.hint
          : 'That is okay, nothing happened. Look ' + PT.directionTo(point, step.box) + '.';
      });

      main.replaceChildren(el('div', { className: 'player' },
        el('div', { className: 'coach' },
          rope(total, index),
          el('p', { className: 'count' }, `${lesson.title}: step ${index + 1} of ${total}`),
          say, note,
          el('div', { className: 'row tools' },
            'speechSynthesis' in window && el('button', { type: 'button', onclick: () => speak(step.say) }, 'Read aloud'),
            el('button', { type: 'button', onclick: () => { if (!locked) showSpot(); } }, 'Show me'),
            index > 0 && el('button', { type: 'button', onclick: () => { if (!locked) { index -= 1; showStep(); } } }, 'Back'))),
        phone));
      window.scrollTo(0, 0);
      fitPicture();
      say.focus({ preventScroll: true });
    }

    function showEnd() {
      const title = el('h1', { tabIndex: -1 }, 'You did it!');
      main.replaceChildren(el('div', { className: 'end' },
        rope(lesson.steps.length, lesson.steps.length), title,
        el('p', {}, `You finished "${lesson.title}". Practice as many times as you like.`),
        lesson.ready && el('p', {}, 'Your real phone may look a little different.'),
        el('div', { className: 'row' },
          el('button', { type: 'button', className: 'main', onclick: () => { index = 0; showStep(); } }, 'Practice again'),
          el('a', { className: 'button', href: '#/' }, 'Pick another lesson'))));
      window.scrollTo(0, 0);
      title.focus({ preventScroll: true });
    }

    showStep();
  };
})();
