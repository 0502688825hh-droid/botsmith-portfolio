// Botsmith: сцены «как это работает» (лента ползёт на прокрутке) и 3D-карточки цен.
(() => {
  const lim = (x) => Math.min(1, Math.max(0, x));
  const scenes = [...document.querySelectorAll('.fx')];
  let raf = 0;
  const run = () => {
    raf = 0;
    const v = innerHeight;
    for (const s of scenes) {
      const r = s.getBoundingClientRect();
      if (r.bottom < 0 || r.top > v) continue;
      const q = lim(-r.top / (r.height - v));
      s.style.setProperty('--q', q.toFixed(4));
      const step = Math.min(2, Math.floor(q * 3));
      s.querySelectorAll('.fx-s').forEach((e, i) => e.classList.toggle('on', i === step));
      const feed = s.querySelector('.fx-feed');
      if (feed) {
        const items = feed.children, show = Math.min(items.length, Math.floor(q * (items.length + 1.2)));
        for (let i = 0; i < items.length; i++) items[i].classList.toggle('in', i < show);
      }
    }
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(run); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  run();

  // карточки цен: наклон за мышкой и переворот
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  document.querySelectorAll('.pc').forEach((c) => {
    const flip = (on) => { c.classList.toggle('f', on); c.querySelector('.pc-fr').inert = on; c.querySelector('.pc-bk').inert = !on; };
    flip(false);
    c.querySelectorAll('[data-flip]').forEach((b) => b.addEventListener('click', () => flip(!c.classList.contains('f'))));
    if (!fine) return;
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--rx', ((0.5 - y) * 14).toFixed(2) + 'deg');
      c.style.setProperty('--ry', ((x - 0.5) * 18).toFixed(2) + 'deg');
      c.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });
})();
