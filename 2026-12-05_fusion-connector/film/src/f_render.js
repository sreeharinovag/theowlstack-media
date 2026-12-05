// ---------- render ----------
function render(t) {
  W.innerHTML = world(t);
  chrome(t);
  return Promise.all([...document.querySelectorAll('#world img, #sxscr img')].map(i => i.decode().catch(() => {})));
}
window.render = render;
window.TEXTS = t => [];
await document.fonts.load('600 38px Mal'); await document.fonts.load('16px Inter'); await document.fonts.load('24px Mono'); await document.fonts.load('800 40px Mont');
await render(+(Q.get('t') || 0));
window.READY = true;
