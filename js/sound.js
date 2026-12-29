// Small sounds made by the browser, so there are no sound files to load.
// Also remembers two choices: sound on or off, and moving pictures on or off.
(function () {
  const { el } = PT;
  const read = (key) => { try { return localStorage.getItem('pretend-tap-' + key); } catch (error) { return null; } };
  const write = (key, value) => { try { localStorage.setItem('pretend-tap-' + key, value); } catch (error) { /* The choice lasts until the page closes. */ } };
  let soundOn = read('sound') !== 'off';
  let still = read('still') === 'on';
  let audio;
  let bell;

  // One note: how high, when it starts, how long, and how loud.
  function note(pitch, start, length, loud = 0.12, kind = 'sine', slideTo) {
    const t = audio.currentTime + start;
    const wave = audio.createOscillator();
    const volume = audio.createGain();
    wave.type = kind;
    wave.frequency.setValueAtTime(pitch, t);
    if (slideTo) wave.frequency.exponentialRampToValueAtTime(slideTo, t + length);
    volume.gain.setValueAtTime(0.0001, t);
    volume.gain.exponentialRampToValueAtTime(loud, t + 0.012);
    volume.gain.exponentialRampToValueAtTime(0.0001, t + length);
    wave.connect(volume).connect(audio.destination);
    wave.start(t);
    wave.stop(t + length + 0.02);
  }

  const SOUNDS = {
    tap: () => note(620, 0, 0.09, 0.08, 'sine', 900),
    key: () => note(1100, 0, 0.04, 0.04, 'triangle'),
    yes: () => { note(660, 0, 0.18); note(990, 0.1, 0.3); },
    hint: () => note(300, 0, 0.22, 0.08, 'sine', 240),
    shutter: () => { note(1800, 0, 0.03, 0.08, 'square'); note(900, 0.07, 0.04, 0.08, 'square'); },
    splash: () => note(260, 0, 0.25, 0.1, 'sine', 780),
    win: () => [523, 659, 784, 1047].forEach((n, i) => note(n, i * 0.13, 0.4)),
    ring: () => [0, 0.45].forEach((s) => { note(784, s, 0.35, 0.07); note(988, s, 0.35, 0.07); }),
  };

  PT.soundIsOn = () => soundOn;
  PT.sound = function (name) {
    if (!soundOn || !SOUNDS[name]) return;
    try {
      audio = audio || new AudioContext();
      audio.resume();
      SOUNDS[name]();
    } catch (error) { /* No sound on this browser. Everything still works. */ }
  };
  PT.startRinging = () => { PT.stopRinging(); PT.sound('ring'); bell = setInterval(() => PT.sound('ring'), 2400); };
  PT.stopRinging = () => clearInterval(bell);

  // True when moving pictures should stay still.
  PT.calm = () => still || matchMedia('(prefers-reduced-motion: reduce)').matches;

  const showChoices = () => {
    document.documentElement.classList.toggle('still', still);
    for (const b of document.querySelectorAll('.soundbutton')) b.textContent = soundOn ? 'Sound is on' : 'Sound is off';
    for (const b of document.querySelectorAll('.stillbutton')) b.textContent = still ? 'Start the moving pictures' : 'Stop the moving pictures';
  };
  PT.soundButton = () => el('button', { type: 'button', className: 'quiet soundbutton', onclick: () => {
    soundOn = !soundOn;
    write('sound', soundOn ? 'on' : 'off');
    if (!soundOn && audio) audio.suspend();
    PT.sound('yes');
    showChoices();
  } }, soundOn ? 'Sound is on' : 'Sound is off');

  document.querySelector('footer').prepend(el('div', { className: 'row' }, PT.soundButton(),
    el('button', { type: 'button', className: 'quiet stillbutton', onclick: () => { still = !still; write('still', still ? 'on' : 'off'); showChoices(); } })));
  showChoices();

  // Water drops that fly out from one point. Only for fun.
  PT.splash = function (place, x, y, count, reach) {
    if (PT.calm() || !place.animate) return;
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
  };

  // Tap the water, get a splash.
  document.addEventListener('click', (event) => {
    if (event.target.closest('a, button, input, label, summary, .phone, .player, .maker')) return;
    const water = document.querySelector('.water');
    const r = water.getBoundingClientRect();
    if (event.clientY < r.bottom - 120) return;
    PT.sound('splash');
    PT.splash(water, event.clientX - r.left, event.clientY - r.top, 9, 70);
  });
})();
