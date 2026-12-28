// Saves lessons in this browser (IndexedDB) and in lesson files.
(function () {
  const MAX_STEPS = 40;
  const MAX_FILE = 60 * 1024 * 1024;
  let opening;

  function open() {
    opening = opening || new Promise((resolve, reject) => {
      const request = indexedDB.open('pretend-tap', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('lessons', { keyPath: 'id' });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => { opening = null; reject(request.error); };
    });
    return opening;
  }

  async function run(mode, action) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const change = db.transaction('lessons', mode);
      const request = action(change.objectStore('lessons'));
      change.oncomplete = () => resolve(request.result);
      change.onerror = change.onabort = () => reject(change.error);
    });
  }

  const cut = (value, max) => (typeof value === 'string' ? value.slice(0, max) : '');
  const part = (n) => (Number.isFinite(n) ? PT.clamp(n, 0, 1) : 0);

  // Only keep what a lesson is allowed to have. Used on files people open.
  function clean(raw) {
    if (!raw || raw.app !== 'pretend-tap' || !Array.isArray(raw.steps)) throw new Error('not a lesson');
    const steps = raw.steps.slice(0, MAX_STEPS).map((s) => {
      if (!s || typeof s.img !== 'string' || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s.img)) throw new Error('bad picture');
      const b = s.box;
      const box = b && b.w > 0 && b.h > 0 ? { x: part(b.x), y: part(b.y), w: part(b.w), h: part(b.h) } : null;
      return { img: s.img, say: cut(s.say, 200), hint: cut(s.hint, 200), box };
    });
    return { id: PT.newId(), title: cut(raw.title, 80) || 'My lesson', steps };
  }

  PT.store = {
    MAX_STEPS,
    all: () => run('readonly', (s) => s.getAll()),
    get: (id) => run('readonly', (s) => s.get(id)),
    save: (lesson) => run('readwrite', (s) => s.put(lesson)),
    remove: (id) => run('readwrite', (s) => s.delete(id)),

    download(lesson) {
      const file = new Blob([JSON.stringify({ app: 'pretend-tap', version: 1, title: lesson.title, steps: lesson.steps })], { type: 'application/json' });
      const url = URL.createObjectURL(file);
      const name = lesson.title.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'lesson';
      const link = PT.el('a', { href: url, download: name + '.json' });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    },

    async openFile(file) {
      if (file.size > MAX_FILE) throw new Error('too big');
      const lesson = clean(JSON.parse(await file.text()));
      await PT.store.save(lesson);
      return lesson;
    },
  };

  // Remember which ready-made lessons were finished, for the badges.
  const DONE = 'pretend-tap-done';
  PT.doneList = () => {
    try { return JSON.parse(localStorage.getItem(DONE)) || []; } catch (error) { return []; }
  };
  PT.markDone = (id) => {
    try { localStorage.setItem(DONE, JSON.stringify([...new Set([...PT.doneList(), id])])); } catch (error) { /* No badge then. */ }
  };

  // A step is finished when it has words and a tap spot.
  PT.stepDone = (step) => Boolean(step.say.trim() && step.box);
  PT.lessonDone = (lesson) => lesson.steps.length > 0 && lesson.steps.every(PT.stepDone);
})();
