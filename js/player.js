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
    // On a wide screen the picture sits beside the words. On a phone it is below.
    const beside = matchMedia('(min-width: 760px)').matches;
    const top = beside ? document.querySelector('.player').getBoundingClientRect().top + window.scrollY + 12
      : phone.getBoundingClientRect().top + window.scrollY;
    phone.firstChild.style.maxHeight = Math.max(320, window.innerHeight - top - 28) + 'px';
  }
  window.addEventListener('resize', fitPicture);
  document.fonts.ready.then(fitPicture);

  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Water drops that fly out from one point. Only for fun.
  function splash(place, x, y, count, reach) {
    if (calm() || !place.animate) return;
    for (let i = 0; i < count; i += 1) {
      const drop = el('span', { className: 'drop' + (i % 3 ? '' : ' red'), 'aria-hidden': 'true' });
      drop.style.left = x + 'px';
      drop.style.top = y + 'px';
      place.append(drop);
      const angle = Math.PI * (1.1 + 0.8 * (i / (count - 1)));
      const far = reach * (0.6 + Math.random() * 0.6);
      const dx = Math.cos(angle) * far;
      const dy = Math.sin(angle) * far;
      drop.animate([
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(1)`, opacity: 1, offset: 0.5, easing: 'ease-in' },
        { transform: `translate(${dx * 1.3}px, ${reach * 0.7}px) scale(0.5)`, opacity: 0 },
      ], { duration: 1000 + Math.random() * 400, easing: 'ease-out' }).onfinish = () => drop.remove();
    }
  }

  const bob = (mood) => el('img', { className: 'bob ' + mood, src: 'bob.svg', alt: '' });

  PT.showPlayer = function (main, lesson) {
    const total = lesson.steps.length;
    const homePage = lesson.phone ? '#/' + lesson.phone : '#/mine';
    let index = 0;
    let misses = 0;
    let locked = false;

    function showStep() {
      const step = lesson.steps[index];
      misses = 0;
      locked = false;
      const say = el('h1', { className: 'say', tabIndex: -1 }, step.say);
      const note = el('p', { className: 'bubble', role: 'status' }, index ? 'Next one. Take your time.' : 'Hi, I am Bob! You can\'t break anything here.');
      const helper = bob('');
      const picture = el('img', { src: step.img, alt: step.alt || 'Picture of the phone screen', draggable: false });
      const spot = el('button', { type: 'button', className: 'spot', 'aria-label': 'The right spot' });
      const phone = el('div', { className: `phone ${lesson.phone || ''} ${index ? 'enter' : ''}` }, picture, spot);
      PT.placeBox(spot, step.box);

      function talk(words, mood) {
        note.textContent = words;
        helper.className = 'bob';
        void helper.offsetWidth; // Lets the same little move play again.
        helper.className = 'bob ' + mood;
      }

      function right(event) {
        locked = true;
        PT.stopSpeaking();
        phone.classList.remove('show');
        phone.classList.add('yes');
        talk(['Yes, that is it!', 'You got it!', 'Just right!'][index % 3], 'happy');
        const frame = phone.getBoundingClientRect();
        const r = spot.getBoundingClientRect();
        const known = event && event.detail > 0;
        splash(phone, (known ? event.clientX : r.left + r.width / 2) - frame.left, (known ? event.clientY : r.top + r.height / 2) - frame.top, 12, 80);
        setTimeout(() => {
          if (!phone.isConnected) return; // They left the lesson.
          index += 1;
          if (index < total) showStep();
          else showEnd();
        }, 1000);
      }

      function showSpot() {
        phone.classList.add('show');
        talk('Tap the part with the red ring.', 'point');
      }

      phone.addEventListener('click', (event) => {
        if (locked) return;
        const fromKeyboard = event.target === spot && event.detail === 0;
        const point = PT.pointOn(picture, event);
        if (fromKeyboard || PT.isHit(point, step.box, picture.getBoundingClientRect())) return right(event);
        misses += 1;
        if (misses >= 3) return showSpot();
        talk(misses === 2 && step.hint
          ? step.hint
          : 'That is okay, nothing happened. Look ' + PT.directionTo(point, step.box) + '.', 'think');
      });

      main.replaceChildren(el('div', { className: 'player' },
        el('div', { className: 'coach' },
          el('div', { className: 'lane' }, el('a', { className: 'leave', href: homePage }, 'Stop'), rope(total, index), el('span', { className: 'count' }, `Step ${index + 1} of ${total}`)),
          say,
          el('div', { className: 'helper' }, helper, note),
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
      PT.markDone(lesson.id);
      const title = el('h1', { tabIndex: -1 }, 'You did it!');
      const jumper = bob('jump');
      const party = el('div', { className: 'party' }, jumper);
      main.replaceChildren(el('div', { className: 'end' },
        el('div', { className: 'endwords' }, party, title,
          el('p', {}, lesson.result || `You finished "${lesson.title}".`),
          lesson.phone && el('p', { className: 'small' }, PT.phones[lesson.phone].note),
          el('div', { className: 'row' },
            el('a', { className: 'button main', href: homePage }, 'Pick another lesson'),
            el('button', { type: 'button', onclick: () => { index = 0; showStep(); } }, 'Practice again'))),
        lesson.after && el('div', { className: 'phone still ' + lesson.phone }, el('img', { src: lesson.after, alt: 'The phone after your last tap' }))));
      window.scrollTo(0, 0);
      splash(party, 70, 90, 26, 190);
      title.focus({ preventScroll: true });
    }

    showStep();
  };
})();
