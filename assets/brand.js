/* Jenny M. site script.
   1. The name's width follows the pointer (variable font, width axis), always kept inside its column
   2. The brand plate: Mark / Grid / Code
   3. Menu state, print contact line, Save as PDF buttons */
(() => {
const d = document;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* 1. Stretchy name */
const name = d.querySelector('.name');
if (name) {
  const LO = 60, HI = 150, REST = 125;
  let upper = REST, cur = REST, target = REST, raf = 0;
  const set = v => name.style.setProperty('--wdth', v.toFixed(1) + '%');
  const fit = () => {
    const room = name.parentElement.clientWidth;
    set(LO); const a = name.offsetWidth;
    set(HI); const b = name.offsetWidth;
    upper = LO + (HI - LO) * Math.max(0, Math.min(1, (room - 4 - a) / Math.max(1, b - a)));
    cur = Math.min(cur, upper); target = Math.min(target, upper);
    if (!fine || reduce) cur = target = Math.min(REST, upper);
    set(cur);
  };
  const tick = () => {
    cur += (target - cur) * 0.12;
    set(cur);
    raf = Math.abs(target - cur) > 0.1 ? requestAnimationFrame(tick) : 0;
  };
  const hero = d.getElementById('top');
  if (fine && !reduce) {
    hero.addEventListener('pointermove', e => {
      target = 70 + (upper - 70) * (e.clientX / innerWidth);
      if (!raf) raf = requestAnimationFrame(tick);
    });
    hero.addEventListener('pointerleave', () => { target = Math.min(REST, upper); if (!raf) raf = requestAnimationFrame(tick); });
  }
  (d.fonts ? d.fonts.ready : Promise.resolve()).then(fit);
  addEventListener('resize', fit);
  fit();
}

/* 2. Brand plate */
const plate = d.querySelector('.plate');
d.querySelectorAll('input[name="plate"]').forEach(r => r.addEventListener('change', () => {
  if (r.checked && plate) plate.dataset.view = r.value;
}));

/* Light / dark switch (choice remembered in localStorage) */
const html = d.documentElement;
d.querySelectorAll('[data-mode-switch]').forEach(sw => {
  const show = () => sw.setAttribute('aria-checked', String(html.dataset.mode === 'dark'));
  show();
  sw.addEventListener('click', () => {
    html.classList.add('mode-anim');
    html.dataset.mode = html.dataset.mode === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('mode', html.dataset.mode); } catch (e) {}
    show();
    setTimeout(() => html.classList.remove('mode-anim'), 700);
  });
});

/* 3. Menu state: underline the section in view */
const links = [...d.querySelectorAll('.navlink')];
const so = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; links.forEach(a => a.removeAttribute('aria-current')); const a = links.find(l => l.hash === '#' + e.target.id); if (a) a.setAttribute('aria-current', 'true'); }), { rootMargin: '-45% 0px -50% 0px' });
d.querySelectorAll('main section[id]').forEach(s => so.observe(s));
d.querySelectorAll('.dropdown-content a, .dropdown-content button').forEach(a => a.addEventListener('click', () => d.activeElement && d.activeElement.blur()));

/* Print contact line: built from the contact rows that hold real details (rows still showing "#" or XXX are skipped),
   plus this site's address when served over http(s) */
const pc = d.querySelector('.pc');
if (pc) {
  const bare = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const real = a => { const h = a.getAttribute('href') || ''; return h !== '#' && !/X{3,}/.test(h + a.textContent); };
  const items = [...d.querySelectorAll('#contact a.crow')].filter(real).map(a => { const h = a.getAttribute('href'), x = d.createElement('a'); x.href = h; x.textContent = /^(mailto|tel):/.test(h) ? a.querySelector('b').textContent : bare(h); return x; });
  if (/^https?:$/.test(location.protocol)) { const x = d.createElement('a'); x.href = location.origin + location.pathname.replace(/index\.html$/, ''); x.textContent = bare(x.href); items.push(x); }
  if (items.length) pc.replaceChildren(...items.flatMap((x, k) => k ? [' · ', x] : [x]));
}
d.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => print()));
})();
