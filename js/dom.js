// Small helpers for building the page.
// Text is always added as text, never as HTML, so a lesson file from
// someone else can't sneak code into the page.
const PT = {};

PT.el = function (tag, props, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key in node && key !== 'list') node[key] = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node;
};

PT.clamp = (n, low, high) => Math.min(high, Math.max(low, n));

PT.newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// Put a box (saved as parts of the picture, 0 to 1) on top of a picture.
PT.placeBox = function (node, box) {
  node.style.left = box.x * 100 + '%';
  node.style.top = box.y * 100 + '%';
  node.style.width = box.w * 100 + '%';
  node.style.height = box.h * 100 + '%';
};

// Where on the picture was this click? Answers with 0 to 1 for each side.
PT.pointOn = function (picture, event) {
  const r = picture.getBoundingClientRect();
  return {
    x: PT.clamp((event.clientX - r.left) / r.width, 0, 1),
    y: PT.clamp((event.clientY - r.top) / r.height, 0, 1),
  };
};
