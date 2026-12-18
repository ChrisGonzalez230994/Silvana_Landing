/* Silvana Mascagni · landing */
{
  // ===== CONFIGURAZIONE: da completare con i dati di Silvana =====
  const CONFIG = {
    whatsapp: '390000000000',          // numero con prefisso internazionale, senza + né spazi
    whatsappLabel: '+39 000 000 0000', // come si mostra sul sito
    zona: {                            // zona in cui lavora, nelle tre lingue
      it: 'In presenza e online',
      en: 'In person and online',
      es: 'Presencial y online',
    },
  };

  // ===== Recensioni reali delle clienti (i testi sono in js/i18n.js, chiavi rv.1 … rv.12) =====
  const REVIEWS = [
    { a: 'G', c: '#B98A73', s: 'src.google' },
    { a: 'E', c: '#E8741E', s: 'src.avf' },
    { a: '♥', c: '#6F5462', s: 'src.msg' },
    { a: 'L', c: '#B5175C', s: 'src.google' },
    { a: '♥', c: '#9A7B8A', s: 'src.msg' },
    { a: 'A', c: '#6B8798', s: 'src.armo' },
    { a: 'C', c: '#1D7FC1', s: 'src.armo' },
    { a: 'B', c: '#5E3B2E', s: 'src.google' },
    { a: '★', c: '#C98B6B', s: 'src.cfs' },
    { a: '★', c: '#D07A8A', s: 'src.abf' },
    { a: '★', c: '#8E9C8A', s: 'src.armo' },
    { a: '★', c: '#A58AA0', s: 'src.avf' },
  ];
  const SHOWN = 6;

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const t = (k, v) => window.I18N ? I18N.t(k, v) : k;
  const lang = () => window.I18N ? I18N.lang : 'it';
  const waUrl = text => `https://wa.me/${CONFIG.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

  // config into page
  const localize = () => {
    $$('[data-wa]').forEach(a => { a.href = waUrl(t('wa.default')); a.target = '_blank'; a.rel = 'noopener'; });
    $$('[data-zona]').forEach(el => el.textContent = CONFIG.zona[lang()] || CONFIG.zona.it);
  };
  localize();
  $$('[data-wa-label]').forEach(el => el.textContent = CONFIG.whatsappLabel);
  $('#year').textContent = new Date().getFullYear();

  // reviews
  const rvBox = $('#reviews');
  rvBox.innerHTML = REVIEWS.map((r, i) => `
    <figure class="rv reveal${i >= SHOWN ? ' hidden' : ''}" style="--d:${(i % 3) * 120}">
      <div class="st" role="img" data-i18n-attr="aria-label:rec.stars">★★★★★</div>
      <blockquote><p data-i18n="rv.${i + 1}"></p></blockquote>
      <figcaption class="who"><span class="av" style="background:${r.c}" aria-hidden="true">${esc(r.a)}</span><span data-i18n="${r.s}"></span></figcaption>
    </figure>`).join('');
  window.I18N?.translate(rvBox);
  const moreBtn = $('#moreReviews');
  if (REVIEWS.length <= SHOWN) moreBtn.parentElement.remove();
  moreBtn?.addEventListener('click', () => {
    $$('.rv.hidden').forEach(el => { el.classList.remove('hidden'); el.classList.add('in'); });
    moreBtn.parentElement.remove();
  });

  // reveal on scroll
  const revealer = 'IntersectionObserver' in window
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); } }), { threshold: .1, rootMargin: '0px 0px -40px 0px' })
    : null;
  $$('.reveal').forEach(el => revealer ? revealer.observe(el) : el.classList.add('in'));

  // nav: shadow, mobile menu, active link
  const nav = $('#nav'), burger = $('#burger');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });
  const setMenu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open')); };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  const links = $$('#menu a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = $(l.getAttribute('href')); if (s) spy.observe(s); });

  // seasons: the chosen palette recolours the whole page (see html[data-season] in the CSS)
  const root = document.documentElement, blob = $('#blob'), seasonName = $('#seasonName'), reset = $('#seasonReset');
  const swatches = $$('#seasons button[data-n]');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  let themingTimer;
  const seasonLabel = () => {
    const key = root.dataset.season;
    seasonName.textContent = key ? t('hero.palette', { n: t('season.' + key) }) : t('hero.seasonHint');
  };
  const applySeason = (key, animate = true, ev) => {
    const run = () => {
      if (key) root.dataset.season = key; else delete root.dataset.season;
      swatches.forEach(x => x.setAttribute('aria-pressed', x.dataset.n.toLowerCase() === key));
      const active = swatches.find(x => x.dataset.n.toLowerCase() === key);
      seasonLabel();
      reset.hidden = !key;
      blob.style.background = '';
      metaTheme.content = getComputedStyle(root).getPropertyValue('--bg').trim();
      try { key ? localStorage.setItem('season', key) : localStorage.removeItem('season'); } catch (e) { /* storage not available */ }
    };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate && ev && document.startViewTransition && !calm) {
      // the new palette spreads from the swatch like a drop of colour
      let x = ev.clientX, y = ev.clientY;
      if (!x && !y) { const r = ev.currentTarget.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(run).ready.then(() => {
        root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 950, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
      });
      return;
    }
    if (animate) { root.classList.add('theming'); clearTimeout(themingTimer); themingTimer = setTimeout(() => root.classList.remove('theming'), 800); }
    run();
  };
  swatches.forEach(b => {
    const key = b.dataset.n.toLowerCase();
    b.addEventListener('click', e => applySeason(root.dataset.season === key ? null : key, true, e));
    // hover previews the colour on the hero circle only
    b.addEventListener('mouseenter', () => { if (root.dataset.season !== key) blob.style.background = b.dataset.c; });
    b.addEventListener('mouseleave', () => { blob.style.background = ''; });
  });
  reset.addEventListener('click', e => applySeason(null, true, e));
  try { const saved = localStorage.getItem('season'); if (swatches.some(x => x.dataset.n.toLowerCase() === saved)) applySeason(saved, false); } catch (e) { /* storage not available */ }

  // gallery: loops forever, drifts on its own and pauses while someone is looking or touching
  const strip = $('#strip');
  const originals = [...strip.children];
  for (let k = 0; k < 2; k++) originals.forEach(f => {
    const c = f.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.classList.add('clone');
    c.querySelectorAll('img').forEach(img => { img.alt = ''; img.removeAttribute('data-i18n-attr'); });
    strip.append(c);
  });
  const loopW = () => strip.children[originals.length].offsetLeft - originals[0].offsetLeft;
  let pauseUntil = 0;
  const pause = (ms = 4000) => { pauseUntil = performance.now() + ms; };
  const step = dir => {
    pause(5000);
    const f = strip.querySelector('figure'), w = loopW();
    const d = f.offsetWidth + (parseFloat(getComputedStyle(strip).columnGap) || 22);
    if (dir < 0 && strip.scrollLeft < d) strip.scrollLeft += w;
    if (dir > 0 && strip.scrollLeft >= w) strip.scrollLeft -= w;
    strip.scrollBy({ left: dir * d, behavior: 'smooth' });
  };
  $('#prev').addEventListener('click', () => step(-1));
  $('#next').addEventListener('click', () => step(1));
  strip.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    strip.classList.add('auto');
    const SPEED = 38; // px per second
    let x = 0, speed = 0, last = performance.now(), hover = false, visible = false, lastSet = -1;
    ['pointerdown', 'wheel', 'touchstart', 'touchmove'].forEach(ev => strip.addEventListener(ev, () => pause(), { passive: true }));
    strip.addEventListener('pointermove', e => { if (e.buttons) pause(); }, { passive: true });
    strip.addEventListener('mouseenter', () => { hover = true; });
    strip.addEventListener('mouseleave', () => { hover = false; pause(800); });
    strip.addEventListener('focusin', () => { hover = true; });
    strip.addEventListener('focusout', () => { hover = false; });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(strip);
    const tick = now => {
      const dt = Math.min(64, now - last); last = now;
      if (visible && !document.hidden) {
        const cur = strip.scrollLeft;
        if (lastSet < 0 || Math.abs(cur - lastSet) > 1.5) x = cur; // someone else moved it
        const target = hover || now < pauseUntil ? 0 : SPEED;
        speed += (target - speed) * Math.min(1, dt / 400);
        if (speed > .5) {
          x += speed * dt / 1000;
          const w = loopW();
          if (x >= w) x -= w;
          strip.scrollLeft = x;
          lastSet = strip.scrollLeft;
        } else lastSet = -1;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // "Chiedi info" on the full path card preselects the service
  $$('[data-servizio]').forEach(a => a.addEventListener('click', () => {
    $$('#chips input').forEach(i => { if (i.id === a.dataset.servizio) i.checked = true; });
  }));

  // form → WhatsApp
  const form = $('#waForm'), nome = $('#nome');
  nome.addEventListener('input', () => nome.removeAttribute('aria-invalid'));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = nome.value.trim();
    if (!n) { nome.setAttribute('aria-invalid', 'true'); nome.focus(); return; }
    const servizi = $$('#chips input:checked').map(i => i.value);
    const msg = $('#messaggio').value.trim();
    let text = t('wa.hi', { n });
    if (servizi.length) text += '\n' + t('wa.int', { s: servizi.join(', ') });
    text += '\n' + t('wa.mod', { m: $('#modalita').value });
    if (msg) text += `\n${msg}`;
    window.open(waUrl(text), '_blank', 'noopener');
    form.reset();
  });

  seasonLabel();

  // language switch: refresh what JavaScript writes
  document.addEventListener('langchange', () => {
    localize();
    seasonLabel();
    burger.setAttribute('aria-label', t(nav.classList.contains('open') ? 'nav.close' : 'nav.open'));
  });
}
