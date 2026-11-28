// Arrastar com o mouse nos trilhos de fotos (no celular o toque já rola nativo).
document.querySelectorAll('.rail, .strip, .provador').forEach(el => {
  let x0, s0, down = false;
  el.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || el.scrollWidth <= el.clientWidth) return;
    down = true; x0 = e.clientX; s0 = el.scrollLeft;
    el.style.scrollSnapType = 'none'; el.style.cursor = 'grabbing';
  });
  addEventListener('pointermove', e => { if (down) el.scrollLeft = s0 - (e.clientX - x0); });
  addEventListener('pointerup', () => {
    if (!down) return;
    down = false; el.style.scrollSnapType = el.style.cursor = '';
  });
  el.addEventListener('dragstart', e => e.preventDefault());
});

// Celular em modo economia bloqueia autoplay: força o play e tenta de novo no primeiro toque/rolagem.
const vids = document.querySelectorAll('video');
const playAll = () => vids.forEach(v => { v.muted = true; v.play().catch(() => {}); });
playAll();
['touchstart', 'scroll', 'pointerdown'].forEach(ev => addEventListener(ev, playAll, { once: true, passive: true }));
