// The certificate. It is drawn in the browser, and the name is never sent anywhere.
(function () {
  const { el } = PT;
  const WIDE = 1600;
  const HIGH = 1130;

  PT.PRIZE_AT = 6; // How many finished lessons earn the certificate.
  const finished = (phone) => PT.readyLessons.filter((l) => l.phone === phone && PT.doneList().includes(l.id));
  PT.earnedPrize = (phone) => finished(phone).length >= PT.PRIZE_AT;

  function draw(canvas, phone, name, picture) {
    const pen = canvas.getContext('2d');
    canvas.width = WIDE; // Setting the size also wipes the old drawing.
    canvas.height = HIGH;
    const words = (text, y, size, color = '#10233f', weight = 400) => {
      let fit = size;
      do { pen.font = `${weight} ${fit}px Andika, Verdana, sans-serif`; fit -= 4; } while (pen.measureText(text).width > 1300 && fit > 20);
      pen.fillStyle = color;
      pen.textAlign = 'center';
      pen.fillText(text, WIDE / 2, y);
    };
    pen.fillStyle = '#ffffff';
    pen.fillRect(0, 0, WIDE, HIGH);
    // The lane rope goes all the way around.
    const bead = (x, y, w, h, red) => { pen.fillStyle = red ? '#cf2e2e' : '#0f4c9c'; pen.beginPath(); pen.roundRect(x, y, w, h, 14); pen.fill(); };
    for (let i = 0; i < 20; i += 1) { bead(44 + i * 76, 32, 68, 28, i % 2); bead(44 + i * 76, HIGH - 60, 68, 28, i % 2); }
    for (let i = 0; i < 13; i += 1) { bead(32, 76 + i * 76, 28, 66, i % 2); bead(WIDE - 60, 76 + i * 76, 28, 66, i % 2); }
    // Water at the bottom.
    pen.fillStyle = '#bcd9f5';
    pen.beginPath();
    pen.moveTo(76, 900);
    for (let x = 76; x <= WIDE - 76; x += 4) pen.lineTo(x, 900 + Math.sin(x / 90) * 18);
    pen.lineTo(WIDE - 76, HIGH - 76);
    pen.lineTo(76, HIGH - 76);
    pen.fill();
    if (picture) pen.drawImage(picture, 1030, 690, 440, 330);

    words('Pretend Tap certificate', 190, 52, '#0f4c9c', 700);
    words(name || 'Your name', 345, 120, '#10233f', 700);
    const lessons = finished(phone);
    words(`finished ${lessons.length} ${phone === 'apple' ? 'iPhone' : 'Android'} practice lessons:`, 435, 44);
    // A long list gets more on each line and smaller letters, so it stays above the swimmer.
    const [each, size, gap] = lessons.length > 20 ? [5, 23, 36] : [4, 32, 46];
    for (let i = 0; i < lessons.length; i += each) words(lessons.slice(i, i + each).map((l) => l.title.toLowerCase()).join(', ') + (i + each < lessons.length ? ',' : ''), 496 + (i / each) * gap, size, '#41546f');
    pen.textAlign = 'left';
    pen.fillStyle = '#10233f';
    pen.font = '700 40px Andika, Verdana, sans-serif';
    pen.fillText(new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), 130, 1000);
  }

  PT.showPrize = function (main, phone) {
    const title = el('h1', { tabIndex: -1 }, 'You earned this!');
    const canvas = el('canvas', { className: 'paper', role: 'img', 'aria-label': 'Your certificate' });
    const note = el('p', { className: 'note', role: 'status' });
    let picture = new Image();
    const redraw = () => draw(canvas, phone, name.value.trim(), picture && picture.complete && picture.naturalWidth ? picture : null);
    const name = el('input', { type: 'text', maxLength: 40, autocomplete: 'off', oninput: redraw });
    picture.onload = redraw;
    picture.src = 'hero.svg';
    document.fonts.load('700 40px Andika').then(redraw, redraw);

    const save = () => canvas.toBlob((file) => {
      const url = URL.createObjectURL(file);
      const link = el('a', { href: url, download: 'pretend-tap-certificate.png' });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      note.textContent = 'Saved. Look in your downloads.';
    });
    main.replaceChildren(el('div', { className: 'prize' }, title,
      el('label', {}, 'Write your name', name),
      el('p', { className: 'small' }, 'Your name stays on this device.'),
      canvas,
      el('div', { className: 'row' },
        el('button', { type: 'button', className: 'main', onclick: () => {
          // Opened by double click, some browsers won't save a drawing with a picture in it.
          try { save(); } catch (error) { picture = null; redraw(); save(); }
        } }, 'Save as a picture'),
        el('button', { type: 'button', onclick: () => window.print() }, 'Print'),
        el('a', { className: 'button', href: '#/' + phone }, 'Back to lessons')),
      note));
    redraw();
    return title;
  };
})();
