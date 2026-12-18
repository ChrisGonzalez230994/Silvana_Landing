/* Movimento della landing: intro, scroll fluido, cursore, parallasse e micro-interazioni.
   Con prefers-reduced-motion resta solo il contenuto, senza animazioni. */
(() => {
  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  // ---------- intro ----------
  const loader = $('#loader');
  const ready = () => root.classList.add('ready');
  if (reduce || root.classList.contains('seen') || !loader) {
    loader?.remove();
    requestAnimationFrame(ready);
  } else {
    setTimeout(() => {
      loader.classList.add('done');
      ready();
      try { sessionStorage.setItem('intro', '1'); } catch (e) { /* storage not available */ }
      setTimeout(() => loader.remove(), 1100);
    }, 1500);
  }

  // stagger children of [data-stagger]
  $$('[data-stagger]').forEach(p => {
    const step = +p.dataset.stagger || 100;
    [...p.children].forEach((c, i) => c.style.setProperty('--d', i * step));
  });

  // dotted lines are drawn when they enter the screen (they are not .reveal themselves in every case)
  const lineIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); lineIO.unobserve(e.target); } }), { threshold: .3 });
  $$('.lined,.hline').forEach(el => lineIO.observe(el));

  if (reduce) return;

  // ---------- smooth scroll ----------
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: .085, wheelMultiplier: 1, anchors: { offset: -70, duration: 1.4 } });
    window.lenis = lenis;
  }

  // ---------- marquee: duplicate the group so it loops ----------
  const track = $('#marquee');
  if (track) track.append(track.firstElementChild.cloneNode(true), track.firstElementChild.cloneNode(true));

  // ---------- cursor ----------
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  let dot, ring, ringLabel;
  if (finePointer) {
    root.classList.add('has-cursor');
    dot = Object.assign(document.createElement('div'), { className: 'cursor-dot' });
    ring = Object.assign(document.createElement('div'), { className: 'cursor-ring' });
    ringLabel = document.createElement('span');
    ring.append(ringLabel);
    document.body.append(dot, ring);
    [dot, ring].forEach(el => el.setAttribute('aria-hidden', 'true'));

    addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      dot.classList.remove('hidden'); ring.classList.remove('hidden');
    }, { passive: true });
    document.addEventListener('mouseleave', () => { dot.classList.add('hidden'); ring.classList.add('hidden'); });
    addEventListener('mousedown', () => ring.classList.add('down'));
    addEventListener('mouseup', () => ring.classList.remove('down'));

    document.addEventListener('mouseover', e => {
      const t = e.target;
      const labelled = t.closest('[data-cursor]');
      const field = t.closest('input,textarea');
      const interactive = t.closest('a,button,label,select,summary,[data-magnetic],.card');
      ring.classList.toggle('text', !!field);
      ring.classList.toggle('label', !!labelled && !interactive && !field);
      ring.classList.toggle('hover', !!interactive && !field);
      dot.classList.toggle('big', !!labelled && !interactive);
      ringLabel.textContent = labelled && !interactive ? labelled.dataset.cursor : '';
    });

    // a little burst of palette colours on click
    addEventListener('click', e => {
      if (e.target.closest('input,textarea,select')) return;
      const cs = getComputedStyle(root);
      const colors = ['--accent', '--brand', '--soft-1', '--accent-dark', '--soft-2'].map(v => cs.getPropertyValue(v).trim());
      for (let i = 0; i < 8; i++) {
        const s = document.createElement('i');
        const a = (Math.PI * 2 * i) / 8 + Math.random() * .5, d = 26 + Math.random() * 26;
        s.className = 'spark';
        s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${colors[i % colors.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
        s.addEventListener('animationend', () => s.remove());
        document.body.append(s);
      }
    });

    // magnetic buttons
    $$('[data-magnetic]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        el.style.transition = 'transform .2s ease-out';
        el.style.transform = `translate(${x * .22}px,${y * .35}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transition = 'transform .7s cubic-bezier(.3,1.6,.5,1)';
        el.style.transform = '';
      });
    });

    // cards tilt in 3D and a soft light follows the mouse
    $$('.card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.classList.add('tilting');
        card.style.transform = `rotateX(${(py - .5) * -9}deg) rotateY(${(px - .5) * 9}deg) translateY(-6px)`;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
      });
      card.addEventListener('mouseleave', () => { card.classList.remove('tilting'); card.style.transform = ''; });
    });

    // hero layers follow the mouse at different depths
    const hero = $('.hero'), layers = $$('#circles .layer');
    hero?.addEventListener('mousemove', e => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      layers.forEach(l => { const d = +l.dataset.depth; l.style.transform = `translate3d(${nx * d}px,${ny * d}px,0)`; });
    });
    hero?.addEventListener('mouseleave', () => layers.forEach(l => { l.style.transform = ''; }));
  }

  // ---------- gallery: drag with momentum ----------
  const strip = $('#strip');
  if (strip) {
    let down = false, moved = false, startX = 0, startLeft = 0, lastX = 0, v = 0, raf;
    strip.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = lastX = e.clientX; startLeft = strip.scrollLeft; v = 0;
      cancelAnimationFrame(raf);
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; strip.classList.add('dragging'); }
      v = e.clientX - lastX; lastX = e.clientX;
      strip.scrollLeft = startLeft - dx;
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      const glide = () => {
        v *= .93; strip.scrollLeft -= v;
        if (Math.abs(v) > .4) raf = requestAnimationFrame(glide); else strip.classList.remove('dragging');
      };
      if (moved) glide(); else strip.classList.remove('dragging');
    });
    strip.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    strip.addEventListener('dragstart', e => e.preventDefault());
  }

  // ---------- one loop for everything tied to scroll ----------
  const progress = $('#progress'), nav = $('#nav'), timeline = $('#timeline'), circles = $('#circles');
  const tls = $$('.tl'), stripImgs = $$('#strip .ph img');
  let lastY = scrollY, vel = 0, mqX = 0, groupW = track?.firstElementChild.offsetWidth || 1;
  const measure = () => { groupW = track?.firstElementChild.offsetWidth || 1; };
  addEventListener('resize', measure);
  document.addEventListener('langchange', () => requestAnimationFrame(measure));

  const frame = t => {
    lenis?.raf(t);
    const y = scrollY, dy = y - lastY; lastY = y;
    vel = lerp(vel, dy, .12);
    const vh = innerHeight;

    const max = root.scrollHeight - vh;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    if (!nav.classList.contains('open')) {
      if (y > vh * .5 && dy > 3) nav.classList.add('hide');
      else if (dy < -3 || y < 80) nav.classList.remove('hide');
    }

    if (track) {
      const dir = vel < -0.5 ? -1 : 1;
      mqX -= (.55 + Math.min(Math.abs(vel), 40) * .18) * dir;
      if (mqX <= -groupW) mqX += groupW;
      if (mqX > 0) mqX -= groupW;
      track.style.transform = `translate3d(${mqX}px,0,0) skewX(${clamp(-vel * .15, -6, 6)}deg)`;
    }

    if (circles && y < vh * 1.2) circles.style.translate = `0 ${y * .12}px`;

    if (timeline) {
      const r = timeline.getBoundingClientRect();
      timeline.style.setProperty('--p', clamp((vh * .6 - r.top) / r.height, 0, 1));
      tls.forEach(li => li.classList.toggle('lit', li.getBoundingClientRect().top < vh * .6));
    }

    stripImgs.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.right < 0 || r.left > innerWidth) return;
      img.style.translate = `${(r.left + r.width / 2 - innerWidth / 2) * -.06}px 0`;
    });

    if (ring) {
      rx = lerp(rx, mx, .17); ry = lerp(ry, my, .17);
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();
