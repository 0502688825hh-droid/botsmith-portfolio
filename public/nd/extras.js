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

// Логотип Botsmith: буквы разъезжаются от курсора, снизу плашка
(() => {
  let a = [...document.querySelectorAll('nav a, nav b')].find((x) => x.textContent.trim() === 'Botsmith');
  if (!a) return;
  if (a.tagName === 'B') { const l = document.createElement('a'); l.href = '/' + (document.documentElement.lang || 'ru'); l.className = a.className; l.textContent = 'Botsmith'; a.replaceWith(l); a = l; }
  if (!matchMedia('(hover:hover)').matches) return;
  const en = document.documentElement.lang === 'en';
  a.classList.add('bslogo');
  a.innerHTML = [...'Botsmith'].map((c) => `<span class="l">${c}</span>`).join('') +
    (en ? '<span class="tip"><b>Bot + smith = bot blacksmith</b>I forge websites, bots and automation. One person instead of an IT department.</span>'
        : '<span class="tip"><b>Bot + smith = кузнец ботов</b>Кую сайты, ботов и автоматизацию. Один человек вместо IT-отдела.</span>');
  const ls = [...a.querySelectorAll('.l')];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  a.addEventListener('pointermove', (e) => {
    a.classList.add('on');
    if (calm) return;
    ls.forEach((l) => {
      const r = l.getBoundingClientRect(), d = r.left + r.width / 2 - e.clientX;
      const k = Math.sign(d) * Math.max(0, 1 - Math.abs(d) / 90);
      l.style.transform = `translate(${k * 16}px,${-Math.abs(k) * 3}px) rotate(${k * 8}deg)`;
    });
  });
  a.addEventListener('pointerleave', () => { a.classList.remove('on'); ls.forEach((l) => (l.style.transform = '')); });
})();

// Кейсы: картинка поворачивается за курсором (только мышь, без лишней нагрузки)
(() => {
  if (!matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  document.querySelectorAll("#work .shot").forEach((s) => {
    const img = s.querySelector("img");
    if (!img) return;
    let raf = 0;
    s.addEventListener("pointermove", (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = s.getBoundingClientRect();
        img.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        img.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        s.classList.add("on");
      });
    });
    s.addEventListener("pointerleave", () => {
      s.classList.remove("on");
      img.style.setProperty("--mx", "0");
      img.style.setProperty("--my", "0");
    });
  });
})();
