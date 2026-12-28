// Lesson maker: add screenshots, mark where to tap, write the words.
(function () {
  const { el } = PT;
  const LONGEST_SIDE = 1400;
  const TAP_BOX = 0.2; // A plain tap makes a box this wide.

  // Read a picture file and make it smaller, so lessons stay light.
  // Drawing it again also drops hidden details such as where it was taken.
  async function readPicture(file) {
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const scale = Math.min(1, LONGEST_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const pen = canvas.getContext('2d');
      pen.fillStyle = '#fff';
      pen.fillRect(0, 0, canvas.width, canvas.height);
      pen.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', 0.88);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  // Paint a solid box into the picture itself, so nobody can peel it off.
  async function paintOver(src, box) {
    const image = new Image();
    image.src = src;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const pen = canvas.getContext('2d');
    pen.drawImage(image, 0, 0);
    pen.fillStyle = '#10233f';
    pen.fillRect(box.x * canvas.width, box.y * canvas.height, box.w * canvas.width, box.h * canvas.height);
    return canvas.toDataURL('image/jpeg', 0.92);
  }

  // Let someone tap or drag on a picture. Calls done(box) at the end.
  function listenForBox(phone, picture, sketch, done) {
    let start = null;
    const boxTo = (p) => ({ x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) });
    phone.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      phone.focus({ preventScroll: true });
      phone.setPointerCapture(event.pointerId);
      start = PT.pointOn(picture, event);
    });
    phone.addEventListener('pointermove', (event) => {
      if (!start) return;
      sketch.hidden = false;
      PT.placeBox(sketch, boxTo(PT.pointOn(picture, event)));
    });
    phone.addEventListener('pointercancel', () => { start = null; sketch.hidden = true; });
    phone.addEventListener('pointerup', (event) => {
      if (!start) return;
      let box = boxTo(PT.pointOn(picture, event));
      const size = picture.getBoundingClientRect();
      if (box.w * size.width < 12 && box.h * size.height < 12) {
        const w = TAP_BOX;
        const h = Math.min(1, (TAP_BOX * size.width) / size.height);
        box = { x: PT.clamp(start.x - w / 2, 0, 1 - w), y: PT.clamp(start.y - h / 2, 0, 1 - h), w, h };
      }
      // A very thin drag becomes a box that is still big enough to tap.
      box.w = Math.max(box.w, 0.04);
      box.h = Math.max(box.h, 0.02);
      box.x = Math.min(box.x, 1 - box.w);
      box.y = Math.min(box.y, 1 - box.h);
      start = null;
      sketch.hidden = true;
      done(box);
    });
  }

  PT.showMaker = function (main, lesson) {
    let timer;
    const status = el('p', { className: 'note', role: 'status' });
    const list = el('ol', { className: 'steps' });
    const finish = el('div', { className: 'finish' });

    function tell(words, bad) {
      status.className = bad ? 'note bad' : 'note';
      status.textContent = words;
    }

    async function saveNow() {
      clearTimeout(timer);
      if (!lesson.steps.length && !lesson.title.trim()) return;
      try {
        await PT.store.save(lesson);
        tell('Saved in this browser.');
      } catch (error) {
        tell('This browser could not save the lesson. Get the lesson file below so you do not lose it.', true);
      }
    }
    const saveSoon = () => { clearTimeout(timer); timer = setTimeout(saveNow, 500); };
    PT.beforeLeaving = saveNow;

    async function addPictures(files) {
      const failed = [];
      const room = PT.store.MAX_STEPS - lesson.steps.length;
      for (const file of files.slice(0, room)) {
        try {
          lesson.steps.push({ img: await readPicture(file), say: '', hint: '', box: null });
        } catch (error) {
          failed.push(file.name);
        }
      }
      drawSteps();
      await saveNow();
      if (failed.length) tell('Could not open: ' + failed.join(', ') + '. Try a PNG or JPG picture.', true);
      else if (files.length > room) tell(`A lesson can have ${PT.store.MAX_STEPS} pictures at most.`, true);
    }

    function drawFinish() {
      const left = lesson.steps.filter((s) => !PT.stepDone(s)).length;
      const ready = PT.lessonDone(lesson);
      finish.replaceChildren(
        el('h2', {}, 'Try it and share it'),
        el('p', {}, !lesson.steps.length ? 'Add a picture first.'
          : ready ? 'Your lesson is ready.'
            : `${left} ${left === 1 ? 'step still needs' : 'steps still need'} words or a tap spot.`),
        el('div', { className: 'row' },
          el('button', { type: 'button', className: 'main', disabled: !ready, onclick: async () => { await saveNow(); location.hash = '#/play/' + lesson.id; } }, 'Try the lesson'),
          el('button', { type: 'button', disabled: !lesson.steps.length, onclick: () => PT.store.download(lesson) }, 'Get lesson file')),
        el('p', { className: 'small' }, 'Send the file to someone. They open this website and choose "Open a lesson file". Keep a copy too, because browsers can clear saved lessons. Check that names, numbers and codes are covered before you send it.'));
    }

    function drawStep(step, i) {
      const picture = el('img', { src: step.img, alt: 'Your picture for step ' + (i + 1), draggable: false });
      const mark = el('div', { className: 'mark', hidden: !step.box });
      const sketch = el('div', { className: 'mark sketch', hidden: true });
      const phone = el('div', { className: 'phone editing', tabIndex: 0, role: 'group' }, picture, mark, sketch);
      const tip = el('p', { className: 'small' });
      let covering = false;
      let before = null;

      const setMark = (box) => {
        step.box = box;
        mark.hidden = false;
        PT.placeBox(mark, box);
        drawFinish();
        saveSoon();
      };
      if (step.box) PT.placeBox(mark, step.box);

      const markButton = el('button', { type: 'button', onclick: () => setMode(false) }, 'Mark tap spot');
      const coverButton = el('button', { type: 'button', onclick: () => setMode(true) }, 'Cover private info');
      const undo = el('button', { type: 'button', hidden: true, onclick: () => {
        step.img = picture.src = before;
        undo.hidden = true;
        saveSoon();
      } }, 'Undo cover');

      function setMode(cover) {
        covering = cover;
        markButton.setAttribute('aria-pressed', String(!cover));
        coverButton.setAttribute('aria-pressed', String(cover));
        tip.textContent = cover
          ? 'Drag a box over names, numbers or codes to hide them for good.'
          : 'Tap the right spot, or drag a box around it. Arrow keys move the box.';
        phone.setAttribute('aria-label', cover ? 'Drag to cover private info' : 'Mark the tap spot. Arrow keys move the box, plus and minus change its size.');
      }
      setMode(false);

      listenForBox(phone, picture, sketch, async (box) => {
        if (!covering) return setMark(box);
        before = step.img;
        step.img = await paintOver(step.img, box);
        picture.src = step.img;
        undo.hidden = false;
        saveSoon();
      });

      phone.addEventListener('keydown', (event) => {
        if (covering) return;
        const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
        const grow = { '+': 0.02, '=': 0.02, '-': -0.02 }[event.key];
        if (!move && !grow) return;
        event.preventDefault();
        const b = step.box ? { ...step.box } : { x: 0.4, y: 0.45, w: 0.2, h: 0.1 };
        if (grow) {
          b.w = PT.clamp(b.w + grow, 0.04, 1);
          b.h = PT.clamp(b.h + grow / 2, 0.02, 1);
        } else {
          b.x += move[0] * 0.02;
          b.y += move[1] * 0.02;
        }
        b.x = PT.clamp(b.x, 0, 1 - b.w);
        b.y = PT.clamp(b.y, 0, 1 - b.h);
        setMark(b);
      });

      const field = (label, key, example) => el('label', {}, label,
        el('input', { type: 'text', value: step[key], maxLength: 200, placeholder: example, oninput: (event) => {
          step[key] = event.target.value;
          drawFinish();
          saveSoon();
        } }));

      const swap = (to) => {
        lesson.steps.splice(to, 0, lesson.steps.splice(i, 1)[0]);
        drawSteps();
        saveSoon();
      };

      const row = el('li', {},
        el('div', {}, phone),
        el('div', { className: 'fields' },
          el('h2', {}, 'Step ' + (i + 1)),
          el('div', { className: 'row' }, markButton, coverButton, undo), tip,
          field('What should they do?', 'say', 'Tap the green phone button.'),
          field('Extra hint (you can skip this)', 'hint', 'It is at the bottom.'),
          el('div', { className: 'row' },
            i > 0 && el('button', { type: 'button', className: 'quiet', onclick: () => swap(i - 1) }, 'Move up'),
            i < lesson.steps.length - 1 && el('button', { type: 'button', className: 'quiet', onclick: () => swap(i + 1) }, 'Move down'),
            PT.sureButton('Remove step', () => { lesson.steps.splice(i, 1); drawSteps(); saveSoon(); }))));
      // A wide picture gets half of the row, so nothing is squeezed.
      const measure = () => row.classList.toggle('wide', picture.naturalWidth > picture.naturalHeight);
      picture.addEventListener('load', measure);
      measure();
      return row;
    }

    function drawSteps() {
      list.replaceChildren(...lesson.steps.map(drawStep));
      drawFinish();
    }

    const title = el('h1', { tabIndex: -1 }, 'Make a lesson');
    main.replaceChildren(el('div', { className: 'maker' }, title,
      el('p', {}, 'Take a screenshot of each step on a phone. Add them here in order, then mark where to tap.'),
      el('label', {}, 'Lesson name',
        el('input', { type: 'text', value: lesson.title, maxLength: 80, placeholder: 'Call Maya on video', oninput: (event) => { lesson.title = event.target.value; saveSoon(); } })),
      el('label', { className: 'button file' }, 'Add pictures',
        el('input', { type: 'file', accept: 'image/*', multiple: true, onchange: (event) => {
          const files = [...event.target.files];
          event.target.value = '';
          addPictures(files);
        } })),
      status, list, finish));
    drawSteps();
    title.focus({ preventScroll: true });
  };

  // A button that asks "are you sure" by changing its own words.
  PT.sureButton = function (words, action) {
    let armed = false;
    const button = el('button', { type: 'button', className: 'quiet', onclick: () => {
      if (armed) return action();
      armed = true;
      button.textContent = 'Tap again to remove';
      button.classList.add('danger');
    }, onblur: () => {
      armed = false;
      button.textContent = words;
      button.classList.remove('danger');
    } }, words);
    return button;
  };
})();
