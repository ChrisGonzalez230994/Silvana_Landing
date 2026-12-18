/* Silvana Mascagni · landing */
{
  // ===== CONFIGURAZIONE: da completare con i dati di Silvana =====
  const CONFIG = {
    whatsapp: '390000000000',          // numero con prefisso internazionale, senza + né spazi
    whatsappLabel: '+39 000 000 0000', // come si mostra sul sito
    zona: 'In presenza e online',      // zona in cui lavora
  };

  // ===== Recensioni reali delle clienti =====
  const REVIEWS = [
    { a: 'G', c: '#B98A73', s: 'Recensione Google', t: 'Il suo approccio è accogliente e mai giudicante: con lei impari a riconoscere i colori che ti valorizzano davvero, ma soprattutto a guardarti con occhi diversi, più consapevoli e più gentili.' },
    { a: 'E', c: '#E8741E', s: 'Armocromia, viso e figura', t: 'Se negli anni impariamo a capire quali colori ci stanno meglio, lo stesso non è così scontato per le forme. Silvana in questo è stata veramente una guida chiara e professionale. Ha questo dono meraviglioso di metterti sin da subito a tuo agio e di farti sentire capita e ascoltata.' },
    { a: '♥', c: '#6F5462', s: 'Messaggio di una cliente', t: 'Mi hai aiutato a trovare tra i vestiti che avevo già delle nuove combinazioni. Adesso quando apro l’armadio trovo vestiti che mi piacciono e che mi valorizzano. Grazie di cuore 🤍' },
    { a: 'L', c: '#B5175C', s: 'Recensione Google', t: 'Rende il mondo della consulenza d’immagine alla portata di chiunque. Non è necessario essere appassionata di moda, anzi! Silvana ti dona gli strumenti per navigare nel mondo fashion con efficacia e consapevolezza.' },
    { a: '♥', c: '#9A7B8A', s: 'Messaggio di una cliente', t: 'Con i tuoi consigli ho fatto un figurone un’altra volta! Mi sono sentita bella e per la prima volta apprezzo i complimenti perché mi sento esattamente come mi dicono! Grazie grazie grazie! 💜' },
    { a: 'A', c: '#6B8798', s: 'Armocromia', t: 'La consulenza è stata piacevole e divertente, Silvana è stata scrupolosa e attenta. Consiglio di provare questa esperienza con lei!' },
    { a: 'C', c: '#1D7FC1', s: 'Armocromia', t: 'Mi ha aiutato a comprendere non solo quello che mi poteva stare meglio, ma anche ad acquistare sicurezza nel fare shopping in modo consapevole… un valido aiuto per le persone un po’ “indecise” come me ☺️' },
    { a: 'B', c: '#5E3B2E', s: 'Recensione Google', t: 'Ogni domanda, dubbio, incertezza vengono esposti senza mai l’impressione di essere giudicata. È come se ti cucisse su misura ciò che è adatto a te come persona, così alla prossima sessione di shopping potrai andare a colpo sicuro.' },
    { a: '★', c: '#C98B6B', s: 'Colori, forme e stile', t: 'Con Silvana abbiamo fatto un bellissimo percorso sulla mia immagine. Competente ed empatica, la sua passione è travolgente. Il mio armadio lo sento sempre più mio e guardandomi allo specchio mi vedo sempre più bella!' },
    { a: '★', c: '#D07A8A', s: 'Armocromia, body e facial shape', t: 'Non si è limitata a darmi nozioni teoriche, ma ha fatto in modo che le comprendessi appieno, mostrandomi anche in pratica come applicare i suoi consigli. Mi ha fatto sentire supportata e mai sola nel processo.' },
    { a: '★', c: '#8E9C8A', s: 'Armocromia', t: 'Non avendo mai fatto una seduta di armocromia, struccata e coi capelli coperti è stato facile demoralizzarsi. Ma Silvana è stata bravissima nel farmi scoprire i colori e le forme che mi valorizzano, facendomi sentire tranquilla. Super competente, simpatica e soprattutto empatica!' },
    { a: '★', c: '#A58AA0', s: 'Armocromia, viso e figura', t: 'Ho fatto la consulenza di armocromia, facial e body shape: è stata attenta, meticolosa, mi ha trasmesso sicurezza e passione. È la persona giusta che ti apre la porta verso questo mondo infinito. Grazie Silvana!' },
  ];
  const SHOWN = 6;

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waUrl = text => `https://wa.me/${CONFIG.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

  // config into page
  $$('[data-wa]').forEach(a => { a.href = waUrl('Ciao Silvana! Vorrei informazioni sulle tue consulenze.'); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-wa-label]').forEach(el => el.textContent = CONFIG.whatsappLabel);
  $$('[data-zona]').forEach(el => el.textContent = CONFIG.zona);
  $('#year').textContent = new Date().getFullYear();

  // reviews
  const rvBox = $('#reviews');
  rvBox.innerHTML = REVIEWS.map((r, i) => `
    <figure class="rv reveal${i >= SHOWN ? ' hidden' : ''}">
      <div class="st" aria-label="5 stelle su 5">★★★★★</div>
      <blockquote><p>${esc(r.t)}</p></blockquote>
      <figcaption class="who"><span class="av" style="background:${r.c}" aria-hidden="true">${esc(r.a)}</span>${esc(r.s)}</figcaption>
    </figure>`).join('');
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
  const setMenu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu'); };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  const links = $$('#menu a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = $(l.getAttribute('href')); if (s) spy.observe(s); });

  // seasons: tint the hero circle
  const blob = $('#blob'), seasonName = $('#seasonName');
  $$('#seasons button').forEach(b => {
    const pick = () => {
      $$('#seasons button').forEach(x => x.setAttribute('aria-pressed', x === b));
      blob.style.background = b.dataset.c;
      seasonName.textContent = b.dataset.n;
    };
    b.addEventListener('mouseenter', pick);
    b.addEventListener('click', pick);
  });

  // gallery arrows
  const strip = $('#strip');
  const step = dir => { const f = strip.querySelector('figure'); strip.scrollBy({ left: dir * (f.offsetWidth + 22), behavior: 'smooth' }); };
  $('#prev').addEventListener('click', () => step(-1));
  $('#next').addEventListener('click', () => step(1));
  strip.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });

  // "Chiedi info" on the full path card preselects the service
  $$('[data-servizio]').forEach(a => a.addEventListener('click', () => {
    $$('#chips input').forEach(i => { if (i.value === a.dataset.servizio) i.checked = true; });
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
    let text = `Ciao Silvana! Sono ${n}.`;
    if (servizi.length) text += `\nMi interessa: ${servizi.join(', ')}.`;
    text += `\nModalità: ${$('#modalita').value}.`;
    if (msg) text += `\n${msg}`;
    window.open(waUrl(text), '_blank', 'noopener');
    form.reset();
  });
}
