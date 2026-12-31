// Opens the real site in Chrome and uses it like a person would.
// Run: npm install, then npm test
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'text/plain' });
  res.end(fs.readFileSync(file));
});

let bad = 0;
const check = (name, ok) => { console.log((ok ? 'ok    ' : 'FAIL  ') + name); if (!ok) bad += 1; };
const shots = process.env.SHOTS;

(async () => {
  await new Promise((r) => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'pt-'));

  const sizes = [['phone', { width: 360, height: 740 }, true], ['computer', { width: 1280, height: 800 }, false]];
  await Promise.all(sizes.map(async ([size, viewport, touch]) => {
    const context = await browser.newContext({ viewport, hasTouch: touch, isMobile: touch, acceptDownloads: true });
    const page = await context.newPage();
    page.setDefaultTimeout(6000);
    const problems = [];
    const outside = [];
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    page.on('request', (r) => { if (!/^(data|blob):/.test(r.url()) && !r.url().startsWith(url)) outside.push(r.url()); });
    const shot = (name) => shots && page.screenshot({ path: path.join(shots, `${size}-${name}.png`), fullPage: true });
    const noSideScroll = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    const landed = () => page.waitForFunction(() => !document.querySelector('.moving'));
    const tapAt = async (fx, fy) => {
      await landed();
      const [x, y] = await page.locator('.phone').evaluate((p, [px, py]) => {
        const r = p.getBoundingClientRect();
        return [r.left + p.clientLeft + p.clientWidth * px, r.top + p.clientTop + p.clientHeight * py];
      }, [fx, fy]);
      return touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y);
    };

    // Drag the knob of a slide step. part is how far to go: 1 is all the way.
    const slide = async (part) => {
      await landed();
      const [x1, y1, x2, y2] = await page.locator('.knob').evaluate((k, p) => {
        const step = PT.readyLessons.find((l) => location.hash.endsWith(l.id)).steps[parseInt(document.querySelector('.count').textContent.slice(5), 10) - 1];
        const down = ['down', 'up'].includes(step.slide.way);
        const far = down ? k.parentElement.clientHeight * (step.slide.to.y - step.slide.from.y) : k.parentElement.clientWidth * (step.slide.to.x - step.slide.from.x);
        const r = k.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        return down ? [x, y, x, y + far * p] : [x, y, x + far * p, y];
      }, part);
      await page.mouse.move(x1, y1);
      await page.mouse.down();
      await page.mouse.move((x1 + x2) / 2, (y1 + y2) / 2, { steps: 5 });
      await page.mouse.move(x2, y2, { steps: 5 });
      await page.mouse.up();
    };

    await page.goto(url);
    await page.waitForSelector('.square');
    const squares = await page.locator('.square').evaluateAll((all) => all.map((s) => [s.offsetWidth, s.offsetHeight]));
    check(`${size}: two big square buttons`, squares.length === 2 && squares.every(([w, h]) => Math.abs(w - h) < 3 && w > 140));
    check(`${size}: home has no sideways scroll`, await noSideScroll());
    await shot('home');

    // Finish every ready-made lesson with taps in the right place.
    await page.locator('.square.apple').click();
    await page.getByRole('heading', { name: 'Practice on an iPhone' }).waitFor();
    await page.getByRole('link', { name: 'Switch to Android' }).click();
    await page.getByRole('heading', { name: 'Practice on an Android' }).waitFor();
    check(`${size}: can pick and switch phones`, true);
    for (let n = 0; n < 52; n += 1) {
      await page.goto(url + (n < 26 ? '#/apple' : '#/android'));
      await page.locator('.pick a').nth(n % 26).click();
      const steps = await page.evaluate((i) => PT.readyLessons[i].steps.map((s) => ({ ...s.box, slide: Boolean(s.slide), keys: s.type && s.type.keys })), n);
      for (let i = 0; i < steps.length; i += 1) {
        await page.getByText(`Step ${i + 1} of ${steps.length}`).waitFor();
        await page.locator('.phone > img').evaluate((im) => im.decode());
        if (i === 0) {
          const r = await page.locator('.phone').boundingBox();
          check(`${size}: lesson ${n + 1} picture fits on screen`, r.y + r.height <= viewport.height + 1);
        }
        await shot(`lesson${n + 1}-step${i + 1}`);
        const dark = await page.evaluate(() => document.documentElement.classList.contains('night'));
        const wantDark = n % 26 === 6 && i === 2;
        if (dark || wantDark) check(`${size}: lesson ${n + 1} goes dark only for the flashlight`, dark && wantDark);
        if (steps[i].slide) await slide(1);
        else for (const k of steps[i].keys || [steps[i]]) await tapAt(k.x + k.w / 2, k.y + k.h / 2);
      }
      await page.getByRole('heading', { name: 'You did it!' }).waitFor();
      check(`${size}: lesson ${n + 1} can be finished`, true);
      if (n === 0) {
        await page.goto(url + '#/apple');
        check(`${size}: the big button goes to the next lesson`, await page.locator('.next').getAttribute('href') === '#/play/apple-call');
        check(`${size}: no certificate yet`, await page.getByRole('link', { name: 'Get your certificate' }).count() === 0);
        await page.getByRole('button', { name: 'Stay safe' }).click();
        await page.waitForFunction(() => document.querySelector('#group-safe').getBoundingClientRect().top < innerHeight / 2);
        check(`${size}: group buttons jump down the page`, true);
      }
      if (n === 5) {
        await page.getByText('You earned a certificate.').waitFor();
        await page.getByRole('link', { name: 'Get your certificate' }).click();
        await page.getByRole('heading', { name: 'You earned this!' }).waitFor();
        check(`${size}: six lessons earn a certificate`, true);
      }
    }
    await page.waitForTimeout(1500);
    await shot('end');
    await page.getByRole('link', { name: 'Pick another lesson' }).click();
    await page.getByText('You finished them all. Great work!').waitFor();
    check(`${size}: finished lessons get a badge`, (await page.locator('.tick').count()) === 26);
    await shot('lessons');

    // The certificate.
    await page.getByRole('link', { name: 'Get your certificate' }).click();
    await page.getByLabel('Write your name').fill('W'.repeat(60));
    const [paper] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save as a picture' }).click()]);
    const paperFile = path.join(temp, size + '-paper.png');
    await paper.saveAs(paperFile);
    check(`${size}: certificate saves as a picture`, fs.readFileSync(paperFile).subarray(1, 4).toString() === 'PNG' && fs.statSync(paperFile).size > 20000);
    check(`${size}: certificate has no sideways scroll`, await noSideScroll());
    await shot('prize');

    // Sliding: half way, a tap, the wrong way, then the easy way out.
    await page.goto(url + '#/play/android-answer');
    await page.getByText('Step 1 of 3').waitFor();
    await slide(0.4);
    check(`${size}: half a slide is not enough`, /all the way/.test(await page.locator('.bubble').textContent()));
    await page.waitForTimeout(350);
    await slide(-1);
    await page.waitForTimeout(350);
    check(`${size}: sliding the wrong way does not move on`, await page.getByText('Step 1 of 3').isVisible());
    await page.getByRole('button', { name: 'Show me' }).click();
    await tapAt(0.5, 0.84);
    await page.getByText('Step 2 of 3').waitFor();
    check(`${size}: after help, a tap works in place of a slide`, true);

    // The browser drops its hold on the knob in the middle of a slide.
    await page.goto(url + '#/play/apple-bright');
    await page.getByText('Step 1 of 2').waitFor();
    await page.evaluate(() => { Element.prototype.setPointerCapture = () => {}; });
    await slide(1);
    await page.getByText('Step 2 of 2').waitFor();
    await slide(0.3);
    check(`${size}: a slide still counts when the browser loses hold`, /all the way up/.test(await page.locator('.bubble').textContent()));
    await page.waitForTimeout(350);
    await slide(1);
    await page.getByRole('heading', { name: 'You did it!' }).waitFor();
    await page.reload();

    // A small phone, such as an iPhone SE: the whole pretend phone must fit.
    if (touch) {
      await page.setViewportSize({ width: 375, height: 550 });
      const cut = [];
      for (const id of await page.evaluate(() => PT.readyLessons.map((l) => l.id))) {
        await page.goto(url + '#/play/' + id);
        await page.waitForFunction((i) => location.hash.endsWith(i) && document.querySelector('.player'), id);
        if (await page.locator('.phone').evaluate((x) => x.getBoundingClientRect().bottom > innerHeight)) cut.push(id);
      }
      check(`${size}: every lesson fits on a small phone ${cut}`, cut.length === 0);
      await page.setViewportSize(viewport);
    }

    // Typing: a wrong key does nothing, and the keyboard alone can do it.
    await page.goto(url + '#/play/apple-text');
    for (let i = 0; i < 3; i += 1) {
      await page.getByText(`Step ${i + 1} of 5`).waitFor();
      await page.locator('.spot').focus();
      await page.keyboard.press('Enter');
    }
    await page.getByText('Step 4 of 5').waitFor();
    const m = await page.evaluate(() => PT.draw.keyBox('m'));
    await tapAt(m.x + m.w / 2, m.y + m.h / 2);
    check(`${size}: wrong letter gives a hint`, /higher up/.test(await page.locator('.bubble').textContent()));
    await page.locator('.spot').focus();
    for (const k of ['E', 'S']) { await page.keyboard.press('Enter'); await page.getByText(`Now tap ${k}`).waitFor(); }
    await page.keyboard.press('Enter');
    await page.getByText('Step 5 of 5').waitFor();
    check(`${size}: spelling a word works`, true);

    // The game: answer everything right, then everything wrong.
    for (const good of [true, false]) {
      await page.goto(url + '#/');
      await page.locator('.gamecard').click();
      for (let i = 0; i < 8; i += 1) {
        await page.getByText(`${i + 1} of 8`, { exact: true }).waitFor();
        const words = await page.locator('.message').textContent();
        const scam = await page.evaluate((w) => PT.gameTexts.find((t) => t.words.replaceAll('*', '') === w).scam, words);
        await page.locator(scam === good ? '.choices .scam' : '.choices .safe').click();
        if (i === 0) await shot('game-' + good);
        await page.locator('.choices .main').click();
      }
      check(`${size}: game counts ${good ? 'right' : 'wrong'} answers`, await page.getByRole('heading', { name: `You got ${good ? 8 : 0} of 8!` }).waitFor().then(() => true));
    }
    await shot('game-end');

    // Sound and motion choices stay after a reload.
    await page.goto(url + '#/');
    await page.getByRole('button', { name: 'Sound is on' }).click();
    await page.getByRole('button', { name: 'Stop the moving pictures' }).click();
    await page.reload();
    check(`${size}: sound and motion choices are remembered`, await page.getByRole('button', { name: 'Sound is off' }).isVisible() && await page.getByRole('button', { name: 'Start the moving pictures' }).isVisible());
    check(`${size}: nothing moves when motion is off`, await page.evaluate(() => document.getAnimations().length === 0));
    await page.getByRole('button', { name: 'Start the moving pictures' }).click();

    // Wrong taps.
    await page.goto(url + '#/play/apple-text');
    await page.getByText('Step 1 of 5').waitFor();
    await page.locator('.phone > img').evaluate((im) => im.decode());
    check(`${size}: the right spot is not given away`, await page.locator('.spot').evaluate((b) => getComputedStyle(b).boxShadow === 'none' && getComputedStyle(b).borderTopWidth === '0px'));
    await tapAt(0.1, 0.1);
    check(`${size}: wrong tap says where to look`, /lower down and more to the right/.test(await page.locator('.bubble').textContent()));
    await tapAt(0.1, 0.1);
    check(`${size}: second wrong tap gives the hint`, /speech bubble/.test(await page.locator('.bubble').textContent()));
    await tapAt(0.1, 0.1);
    check(`${size}: third wrong tap shows the spot`, (await page.locator('.phone.show').count()) === 1);
    await shot('show');
    check(`${size}: wrong taps never move on`, await page.getByText('Step 1 of 5').isVisible());
    const b = await page.evaluate(() => PT.readyLessons[0].steps[0].box);
    await tapAt(b.x + b.w / 2, b.y + b.h / 2);
    await tapAt(b.x + b.w / 2, b.y + b.h / 2);
    await page.getByText('Step 2 of 5').waitFor();
    await page.waitForTimeout(1200);
    check(`${size}: double tap moves one step only`, await page.getByText('Step 2 of 5').isVisible());

    // Keyboard only.
    await page.locator('.spot').focus();
    await page.keyboard.press('Enter');
    await page.getByText('Step 3 of 5').waitFor();
    check(`${size}: works with only the keyboard`, true);

    // Make a lesson.
    const pic = path.join(temp, size + '.png');
    await page.locator('.phone').screenshot({ path: pic });
    const notPic = path.join(temp, 'not-a-picture.png');
    fs.writeFileSync(notPic, 'hello');
    await page.goto(url + '#/make');
    await page.getByLabel('Lesson name').fill('My <b>test</b> lesson');
    await page.locator('input[type=file]').setInputFiles([pic, notPic, pic]);
    await page.getByText('Could not open: not-a-picture.png').waitFor();
    check(`${size}: broken picture is refused, good ones stay`, (await page.locator('.steps > li').count()) === 2);
    const tryIt = page.getByRole('button', { name: 'Try the lesson' });
    check(`${size}: unfinished lesson can't start`, await tryIt.isDisabled());
    for (let i = 0; i < 2; i += 1) {
      const step = page.locator('.steps > li').nth(i);
      await step.getByLabel('What should they do?').fill(i ? 'x'.repeat(500) : 'Tap here first.');
      const target = step.locator('.phone');
      await landed();
      await target.scrollIntoViewIfNeeded();
      const r = await target.locator('img').boundingBox();
      if (touch) await page.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2);
      else await page.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
      check(`${size}: step ${i + 1} tap spot is marked`, await step.locator('.mark').first().isVisible());
    }
    check(`${size}: long words are cut to 200`, (await page.getByLabel('What should they do?').nth(1).inputValue()).length === 200);

    // Cover private info: the picture itself must change.
    const one = page.locator('.steps > li').first();
    await one.getByRole('button', { name: 'Cover private info' }).click();
    const oldPic = await one.locator('img').getAttribute('src');
    await one.locator('.phone').scrollIntoViewIfNeeded();
    const r = await one.locator('.phone > img').boundingBox();
    await page.mouse.move(r.x + 20, r.y + 20);
    await page.mouse.down();
    await page.mouse.move(r.x + 120, r.y + 60, { steps: 4 });
    await page.mouse.up();
    await page.waitForFunction((old) => document.querySelector('.steps img').src !== old, oldPic);
    const pixel = await one.locator('img').evaluate(async (im) => {
      await im.decode();
      const c = document.createElement('canvas');
      c.width = im.naturalWidth; c.height = im.naturalHeight;
      const pen = c.getContext('2d');
      pen.drawImage(im, 0, 0);
      const s = im.naturalWidth / im.clientWidth;
      return [...pen.getImageData(Math.round(70 * s), Math.round(40 * s), 1, 1).data];
    });
    check(`${size}: cover is painted into the picture`, Math.abs(pixel[0] - 16) < 12 && Math.abs(pixel[1] - 35) < 12 && Math.abs(pixel[2] - 63) < 12);
    check(`${size}: maker has no sideways scroll`, await noSideScroll());
    await shot('maker');

    // Save to a file, remove, open again.
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Get lesson file' }).click()]);
    const file = path.join(temp, size + '.json');
    await download.saveAs(file);
    await page.goto(url + '#/mine');
    await page.getByRole('heading', { name: 'My <b>test</b> lesson' }).waitFor();
    await page.reload();
    await page.getByRole('heading', { name: 'My <b>test</b> lesson' }).waitFor();
    check(`${size}: lesson is still there after reload`, true);
    await shot('home-own');
    await page.getByRole('button', { name: 'Remove' }).click();
    check(`${size}: one tap on Remove does not remove`, (await page.locator('.card').count()) === 1);
    await page.getByRole('button', { name: 'Tap again to remove' }).click();
    await page.waitForFunction(() => document.querySelectorAll('.card').length === 0);
    check(`${size}: second tap removes`, true);
    await page.locator('input[type=file]').setInputFiles(file);
    await page.getByText('Step 1 of 2').waitFor();
    check(`${size}: lesson file opens and starts`, true);

    // A wide photo and a very small picture must not squeeze the words.
    for (const [shapeName, w, h] of [['wide', 1600, 1000], ['very tall', 400, 2400], ['tiny', 40, 40]]) {
      const id = await page.evaluate(async ([pw, ph]) => {
        const c = document.createElement('canvas');
        c.width = pw; c.height = ph;
        const pen = c.getContext('2d');
        pen.fillStyle = '#7a9'; pen.fillRect(0, 0, pw, ph);
        const lesson = { id: 'shape' + pw, title: 'Shape', steps: [{ img: c.toDataURL('image/jpeg'), say: 'Tap the middle of this picture.', hint: '', box: { x: 0.4, y: 0.4, w: 0.2, h: 0.2 } }] };
        await PT.store.save(lesson);
        return lesson.id;
      }, [w, h]);
      await page.goto(url + '#/play/' + id);
      await page.getByText('Tap the middle of this picture.').waitFor();
      await page.waitForTimeout(200);
      const coach = await page.locator('.coach').boundingBox();
      const button = await page.getByRole('button', { name: 'Read aloud' }).boundingBox();
      check(`${size}: ${shapeName} picture leaves room for words`, coach.width >= 300 && button.height < 70 && await noSideScroll());
      await shot('shape-' + shapeName.replace(' ', '-'));
      await page.goto(url + '#/make/' + id);
      await page.getByRole('heading', { name: 'Step 1' }).waitFor();
      check(`${size}: ${shapeName} picture fits in the maker`, await noSideScroll());
      await shot('make-' + shapeName.replace(' ', '-'));
    }

    // Bad files.
    for (const [name, words] of [['empty', ''], ['not a lesson', '{"a":1}'], ['link instead of picture', '{"app":"pretend-tap","steps":[{"img":"https://example.com/a.png","say":"x"}]}']]) {
      const evil = path.join(temp, `${size} ${name}.json`); // Both sizes run at once, so each needs its own file.
      fs.writeFileSync(evil, words);
      await page.goto(url + '#/mine');
      await page.getByRole('heading', { name: 'My lessons' }).waitFor();
      await page.locator('input[type=file]').setInputFiles(evil);
      await page.getByText('That file did not open').waitFor();
      check(`${size}: bad file refused (${name})`, true);
    }

    await page.goto(url + '#/play/nothing-here');
    check(`${size}: missing lesson has a clear page`, await page.getByRole('heading', { name: 'That lesson is not here' }).waitFor().then(() => true));

    // Big text (200%).
    await page.goto(url + '#/');
    await page.evaluate(() => { document.documentElement.style.fontSize = '225%'; });
    check(`${size}: big text has no sideways scroll`, await noSideScroll());
    await shot('bigtext');

    check(`${size}: no errors (${problems.join(' | ') || 'none'})`, problems.length === 0);
    check(`${size}: nothing sent to other sites`, outside.length === 0);

    // No internet.
    await page.goto(url);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await context.setOffline(true);
    await page.reload();
    check(`${size}: opens with no internet`, await page.locator('.square').first().waitFor({ timeout: 5000 }).then(() => true, () => false));
    await context.close();
  }));

  // Opening index.html by double click.
  const page = await browser.newPage();
  await page.goto('file://' + path.join(ROOT, 'index.html') + '#/play/apple-text');
  check('works by double-clicking index.html', await page.getByText('Step 1 of 5').waitFor({ timeout: 5000 }).then(() => true, () => false));

  await browser.close();
  server.close();
  console.log(bad ? `\n${bad} failed` : '\nAll passed');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
