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

  PT.isHit = function (point, box, size, finger) {
    const extraX = finger / size.width;
    const extraY = finger / size.height;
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
    phone.firstChild.style.maxHeight = Math.max(250, window.innerHeight - top - 46) + 'px';
  }
  window.addEventListener('resize', fitPicture);
  document.fonts.ready.then(fitPicture);

  const bob = (mood) => el('img', { className: 'bob ' + mood, src: 'bob.svg', alt: '' });
  PT.bob = bob;
  PT.rope = rope;

  // A phone body around the screen: metal edge and side buttons.
  PT.phoneCase = (kind, screen) => el('div', { className: 'case ' + (kind || 'plain') },
    kind && el('i', { className: 'key one' }), kind && el('i', { className: 'key two' }), kind && el('i', { className: 'key three' }), screen);

  // How the next screen comes in: an app grows out of its icon, a page slides in.
  function moveIn(picture, how, from) {
    if (PT.calm() || !picture.animate || how === 'stay') return;
    if (how === 'zoom' && from) {
      picture.style.transformOrigin = `${(from.x + from.w / 2) * 100}% ${(from.y + from.h / 2) * 100}%`;
      picture.animate([{ transform: 'scale(0.12)', borderRadius: '90px', opacity: 0.5 }, { transform: 'scale(1)', borderRadius: '30px', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    } else if (how === 'up') {
      picture.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    } else {
      picture.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    }
  }

  // A soft ring where the finger touched.
  function ripple(phone, event) {
    if (PT.calm() || !event.detail) return;
    const r = phone.getBoundingClientRect();
    const ring = el('span', { className: 'ripple' });
    ring.style.left = event.clientX - r.left - phone.clientLeft + 'px';
    ring.style.top = event.clientY - r.top - phone.clientTop + 'px';
    phone.append(ring);
    ring.animate([{ transform: 'translate(-50%, -50%) scale(0.2)', opacity: 0.9 }, { transform: 'translate(-50%, -50%) scale(1.3)', opacity: 0 }], { duration: 450, easing: 'ease-out' }).onfinish = () => ring.remove();
  }

  // The part of the page where the screen is, without the phone's edge.
  // The picture itself can be moving, so it can't be measured.
  function screenOf(phone) {
    const r = phone.getBoundingClientRect();
    return { left: r.left + phone.clientLeft, top: r.top + phone.clientTop, width: phone.clientWidth, height: phone.clientHeight };
  }

  // Something to drag, such as the answer slider. t is how far it went, 0 to 1.
  function makeKnob(slide, phone, picture, tell) {
    const { from, to } = slide;
    const down = slide.way === 'down' || slide.way === 'up'; // Everything else slides to the right.
    const way = { down: 'pull it down', up: 'push it up' }[slide.way] || 'move it to the right';
    const knob = el('div', { className: 'knob', 'aria-hidden': 'true' }, el('img', { src: slide.knob, alt: '', draggable: false }));
    let t = 0;
    let start = null;
    let far = 0;
    let level = 0;
    const put = (value) => {
      t = value;
      knob.style.left = (from.x + (to.x - from.x) * t) * 100 + '%';
      knob.style.top = (from.y + (down ? (to.y - from.y) * t : 0)) * 100 + '%';
      const next = Math.round(PT.clamp(t, 0, 1) * 6) / 6;
      if (slide.draw && next !== level) { level = next; picture.src = slide.draw(level); PT.sound('key'); }
    };
    knob.style.width = slide.size * 100 + '%';
    put(0);
    knob.addEventListener('pointerdown', (event) => {
      if (tell.busy()) return;
      event.preventDefault();
      knob.setPointerCapture(event.pointerId);
      knob.classList.add('held');
      start = down ? event.clientY : event.clientX;
      far = 0;
      // The whole window listens, so letting go is noticed even if the browser loses its hold on the knob.
      window.addEventListener('pointermove', drag);
      window.addEventListener('pointerup', letGo);
      window.addEventListener('pointercancel', letGo);
    });
    const drag = (event) => {
      if (start === null) return;
      const moved = (down ? event.clientY : event.clientX) - start;
      far = Math.max(far, Math.abs(moved));
      put(PT.clamp(moved / (down ? phone.clientHeight * (to.y - from.y) : phone.clientWidth * (to.x - from.x)), slide.no ? -1 : 0, 1));
    };
    const letGo = (event) => {
      if (start === null) return;
      start = null;
      window.removeEventListener('pointermove', drag);
      window.removeEventListener('pointerup', letGo);
      window.removeEventListener('pointercancel', letGo);
      knob.classList.remove('held');
      tell.letGo();
      if (event.type === 'pointerup' && (t > 0.8 || (far < 8 && tell.isShown()))) { put(1); tell.done(); return; }
      const saidNo = t < -0.6;
      put(0);
      if (event.type !== 'pointerup') return;
      tell.miss(saidNo ? slide.no : far < 8 ? `Right place! Now keep your finger down and ${way}.` : `Almost! Keep going, all the way ${slide.way || 'to the right'}.`);
    };
    return knob;
  }

  PT.showPlayer = function (main, lesson) {
    const total = lesson.steps.length;
    const homePage = lesson.phone ? '#/' + lesson.phone : '#/mine';
    let index = 0;
    let misses = 0;
    let locked = false;
    let lastPicture = '';
    let early = null; // The next picture, made ready while the praise shows. Safari shows black until a picture is ready.

    function showStep(praise) {
      const step = lesson.steps[index];
      const { slide, type } = step;
      let box = type ? type.keys[0] : step.box;
      let letters = 0; // How much of the word is spelled.
      let shown = false; // The red ring is on.
      let slidAt = -1000; // When the last slide ended. The click that comes with it is not a tap.
      misses = 0;
      locked = false;
      PT.night(step.light);
      const say = el('h1', { className: 'say', tabIndex: -1 }, step.say);
      const note = el('p', { className: 'bubble', role: 'status' }, step.light ? 'Move your finger or mouse. The light follows you!' : index ? (praise || '') + ' Here is the next one.' : 'Hi, I am Bob! You can\'t break anything here.');
      const helper = bob('');
      const picture = early && early.step === step ? early.picture : el('img', { src: step.img });
      early = null;
      picture.alt = step.alt || 'Picture of the phone screen';
      picture.draggable = false;
      const spot = el('button', { type: 'button', className: 'spot', 'aria-label': 'The right spot' });
      const phone = el('div', { className: 'phone ' + (lesson.phone || '') }, picture, spot);
      PT.placeBox(spot, box);
      if (lesson.ready && index) {
        phone.style.backgroundImage = `url("${lastPicture}")`; // The old screen stays behind while the new one comes in.
        moveIn(picture, step.move, lesson.steps[index - 1].box);
      }
      lastPicture = step.img;

      function talk(words, mood) {
        note.textContent = words;
        helper.className = 'bob';
        void helper.offsetWidth; // Lets the same little move play again.
        helper.className = 'bob ' + mood;
      }

      function right(event) {
        locked = true;
        PT.stopSpeaking();
        PT.stopRinging();
        PT.sound(step.sound || (step.shutter ? 'shutter' : 'yes'));
        phone.classList.remove('show');
        phone.classList.add('yes');
        const praise = ['Yes, that is it!', 'You got it!', 'Just right!'][index % 3];
        talk(praise, 'happy');
        const frame = phone.getBoundingClientRect();
        const r = spot.getBoundingClientRect();
        const known = event && event.detail > 0;
        if (step.shutter && !PT.calm()) {
          const flash = el('span', { className: 'flash' });
          phone.append(flash);
          flash.animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: 350 }).onfinish = () => flash.remove();
        } else {
          PT.splash(phone, (known ? event.clientX : r.left + r.width / 2) - frame.left, (known ? event.clientY : r.top + r.height / 2) - frame.top, 12, 80);
        }
        const after = lesson.steps[index + 1];
        if (after) {
          early = { step: after, picture: el('img', { src: after.img }) };
          early.picture.decode().catch(() => {});
        }
        setTimeout(() => {
          if (!phone.isConnected) return; // They left the lesson.
          index += 1;
          if (index < total) showStep(praise);
          else showEnd();
        }, step.shutter ? 900 : 700);
      }

      // Spelling a word: one key at a time.
      function rightKey(event) {
        letters += 1;
        misses = 0;
        shown = false;
        phone.classList.remove('show');
        picture.src = type.draw(letters);
        lastPicture = picture.src;
        if (letters === type.keys.length) return right(event);
        PT.sound('key');
        box = type.keys[letters];
        PT.placeBox(spot, box);
        talk(`Good! Now tap ${type.word[letters].toUpperCase()}.`, 'happy');
      }

      function showSpot() {
        shown = true;
        phone.classList.add('show');
        talk(slide ? `Slide it ${slide.way || 'to the right'}. If sliding is hard, just tap inside the red ring.` : 'Tap the part with the red ring.', 'point');
      }

      function miss(words) {
        misses += 1;
        PT.sound('hint');
        if (misses >= 3) return showSpot();
        talk(misses === 2 && step.hint && !type ? step.hint : words, 'think');
      }

      phone.addEventListener('click', (event) => {
        if (locked || event.target.closest('.knob') || performance.now() - slidAt < 60) return;
        ripple(phone, event);
        const fromKeyboard = event.target === spot && event.detail === 0;
        const frame = screenOf(phone);
        const point = { x: PT.clamp((event.clientX - frame.left) / frame.width, 0, 1), y: PT.clamp((event.clientY - frame.top) / frame.height, 0, 1) };
        if (fromKeyboard || PT.isHit(point, box, frame, type ? 8 : FINGER)) {
          if (type) return rightKey(event);
          if (!slide || shown || fromKeyboard) return right(event);
          return miss('You found it! This one needs a slide, not a tap.');
        }
        miss('That is okay, nothing happened. Look ' + PT.directionTo(point, box) + '.');
      });
      if (slide) phone.append(makeKnob(slide, phone, picture, {
        busy: () => locked, letGo: () => { slidAt = performance.now(); }, done: right, miss, isShown: () => shown,
      }));
      if (step.ring) PT.startRinging();

      main.replaceChildren(el('div', { className: 'player' },
        el('div', { className: 'coach' },
          el('div', { className: 'lane' }, el('a', { className: 'leave', href: homePage }, 'Stop'), rope(total, index), el('span', { className: 'count' }, `Step ${index + 1} of ${total}`), step.ring && PT.soundButton()),
          say,
          el('div', { className: 'helper' }, helper, note),
          el('div', { className: 'row tools' },
            'speechSynthesis' in window && el('button', { type: 'button', onclick: () => speak(step.say) }, 'Read aloud'),
            el('button', { type: 'button', onclick: () => { if (!locked) showSpot(); } }, 'Show me'),
            index > 0 && el('button', { type: 'button', onclick: () => { if (!locked) { PT.stopRinging(); index -= 1; showStep(''); } } }, 'Back'))),
        PT.phoneCase(lesson.phone, phone)));
      window.scrollTo(0, 0);
      fitPicture();
      say.focus({ preventScroll: true });
    }

    function showEnd() {
      PT.night(false);
      PT.markDone(lesson.id);
      if (lesson.speak && PT.soundIsOn()) speak(lesson.speak);
      else PT.sound('win');
      const title = el('h1', { tabIndex: -1 }, 'You did it!');
      const party = el('div', { className: 'party' }, bob('jump'));
      const others = lesson.phone ? PT.readyLessons.filter((l) => l.phone === lesson.phone && !PT.doneList().includes(l.id)) : [];
      const prize = lesson.phone && !others.length;
      const earned = lesson.phone && !prize && PT.earnedPrize(lesson.phone);
      const justNow = earned && PT.readyLessons.filter((l) => l.phone === lesson.phone).length - others.length === PT.PRIZE_AT;
      const frames = lesson.after ? [].concat(lesson.after).map((f) => (typeof f === 'string' ? { img: f } : f)) : [];
      const last = frames.length > 0 && el('img', { src: frames[0].img, alt: 'The phone after your last tap' });
      main.replaceChildren(el('div', { className: 'end' },
        el('div', { className: 'endwords' }, party, title,
          el('p', {}, lesson.result || `You finished "${lesson.title}".`),
          prize && el('p', {}, 'That was the last one. You finished them all!'),
          justNow && el('p', {}, `That makes ${PT.PRIZE_AT}! You earned a certificate.`),
          el('div', { className: 'row' },
            prize ? el('a', { className: 'button main', href: '#/prize/' + lesson.phone }, 'Get your certificate')
              : others.length > 0 && el('a', { className: 'button main', href: '#/play/' + others[0].id }, 'Next: ' + others[0].title),
            justNow && el('a', { className: 'button', href: '#/prize/' + lesson.phone }, 'Get your certificate'),
            el('a', { className: 'button', href: homePage }, 'Pick another lesson'),
            el('button', { type: 'button', onclick: () => { index = 0; showStep(''); } }, 'Practice again')),
          lesson.phone && el('p', { className: 'small' }, PT.phones[lesson.phone].note)),
        last && PT.phoneCase(lesson.phone, el('div', { className: 'phone still ' + lesson.phone }, last))));
      window.scrollTo(0, 0);
      PT.splash(party, 70, 90, 26, 190);
      title.focus({ preventScroll: true });
      // Some lessons keep going for a moment, like a friend writing back.
      (function play(i) {
        if (i + 1 >= frames.length) return;
        setTimeout(() => {
          if (!last.isConnected) return;
          last.src = frames[i + 1].img;
          if (frames[i + 1].sound) PT.sound(frames[i + 1].sound);
          play(i + 1);
        }, frames[i].wait);
      })(0);
    }

    showStep('');
  };
})();
