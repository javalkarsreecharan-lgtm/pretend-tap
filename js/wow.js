// The two big moments: solid phones that turn on the first page, and the
// flashlight that shines on the whole dark page.
(function () {
  const { el } = PT;
  const d = PT.draw;

  // ---- Solid phones ----
  const CHIPS = { apple: ['Messages', 'Camera', 'Music'], android: ['Photos', 'Phone', 'Weather'] };
  const SHOW = {}; // What each screen plays, drawn the first time it is needed.
  const show = (id) => SHOW[id] || (SHOW[id] = [d.home(id), d.sent(id, 2), d.ringing(id), d.photo(id), d.torch(id, true)]);

  // A front, a back with cameras, and thin layers in between.
  PT.solidPhone = (id) => el('span', { className: 'peek' }, el('span', { className: 'solid ' + id },
    Array.from({ length: 7 }, () => el('i', { className: 'layer' })),
    el('span', { className: 'back' }, el('span', { className: 'lenses' }, el('i', {}), el('i', {}), el('i', {}))),
    PT.phoneCase(id, el('span', { className: 'phone still ' + id }, el('img', { src: show(id)[0], alt: '' }))),
    CHIPS[id].map((name) => el('img', { className: 'chip', src: d.chip(name), alt: '' }))));

  let spun = false; // The big spin is only for the first look.
  PT.bringToLife = function (place) {
    const phones = [...place.querySelectorAll('.solid')];
    const turn = (phone, x, y) => { phone.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`; };
    const rest = [-20, 20];
    phones.forEach((p, i) => turn(p, 6, rest[i]));
    if (PT.calm()) return;
    const begin = performance.now();
    const spin = !spun;
    spun = true;
    let aim = null;
    const now = [0, 0];
    const look = (event) => { if (event.pointerType === 'mouse') aim = [event.clientX, event.clientY]; };
    window.addEventListener('pointermove', look);
    let nextShow = begin + (spin ? 3200 : 1800);
    let shown = 0;
    (function frame(time) {
      if (!place.isConnected) { window.removeEventListener('pointermove', look); return; }
      requestAnimationFrame(frame);
      if (PT.calm()) return;
      const age = Math.max(0, time - begin);
      // The phones turn to look at the mouse. With no mouse they sway.
      const goal = aim ? [aim[0] / innerWidth - 0.5, aim[1] / innerHeight - 0.5] : [Math.sin(age / 1500) * 0.28, Math.cos(age / 1900) * 0.2];
      now[0] += (goal[0] - now[0]) * 0.07;
      now[1] += (goal[1] - now[1]) * 0.07;
      phones.forEach((phone, i) => {
        const left = spin ? Math.max(0, 1 - Math.max(0, age - i * 250) / 1900) : 0;
        turn(phone, 6 - now[1] * 22, rest[i] * 0.75 + now[0] * 46 + (i ? 1 : -1) * 540 * left ** 3);
      });
      if (time < nextShow) return;
      nextShow = time + 2800;
      shown += 1;
      phones.forEach((phone, i) => {
        const list = show(phone.classList.contains('apple') ? 'apple' : 'android');
        const picture = phone.querySelector('.phone > img');
        // Safari shows black until a picture is ready, so get it ready first.
        const next = el('img', { src: list[(shown + i * 2) % list.length], alt: '' });
        next.decode().catch(() => {}).then(() => {
          if (!picture.isConnected) return;
          phone.querySelector('.phone').style.backgroundImage = `url("${picture.src}")`;
          picture.replaceWith(next);
          next.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2, .8, .2, 1)' });
        });
      });
    })(begin);
  };

  // ---- The dark page ----
  const dark = el('div', { className: 'dark', 'aria-hidden': 'true' }, el('div', { className: 'beam' }, el('img', { src: 'night.svg', alt: '' })));
  document.body.append(dark);
  const root = document.documentElement;
  let stop = null;
  PT.night = function (on) {
    if (Boolean(on) === Boolean(stop)) return;
    root.classList.toggle('night', Boolean(on));
    if (!on) { stop(); stop = null; return; }
    let aim = null;
    const at = [innerWidth / 2, innerHeight / 2];
    const look = (event) => { aim = [event.clientX, event.clientY]; };
    const shine = () => { dark.style.setProperty('--x', at[0] + 'px'); dark.style.setProperty('--y', at[1] + 'px'); };
    window.addEventListener('pointermove', look);
    let going = true;
    const begin = performance.now();
    if (PT.calm()) window.addEventListener('pointermove', stay);
    function stay(event) { at[0] = event.clientX; at[1] = event.clientY; shine(); }
    shine();
    (function frame(time) {
      if (!going || PT.calm()) return;
      requestAnimationFrame(frame);
      // The light goes where you point. Before that, it looks around by itself.
      const age = Math.max(0, time - begin) / 1000;
      const goal = aim || [innerWidth * (0.5 + 0.42 * Math.sin(age * 0.9)), innerHeight * (0.5 + 0.4 * Math.sin(age * 1.35 + 1))];
      at[0] += (goal[0] - at[0]) * 0.14;
      at[1] += (goal[1] - at[1]) * 0.14;
      shine();
    })(begin);
    stop = () => { going = false; window.removeEventListener('pointermove', look); window.removeEventListener('pointermove', stay); };
  };
})();
