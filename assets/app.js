// Menu mobile
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navlinks');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Formulaire « Demandez votre site web » -> WhatsApp
const WHATSAPP = '2290156230406';
const form = document.querySelector('#request-form');
if (form) {
  const details = form.querySelector('.request-details');
  const send = form.querySelector('.btn-send');
  const clean = v => String(v || '').trim().replace(/\s+/g, ' ');
  const update = () => { send.disabled = !form.checkValidity(); };

  const posters = form.querySelector('.poster-block');
  form.querySelectorAll('input[name="option"]').forEach(radio => radio.addEventListener('change', () => {
    if (posters) posters.hidden = !radio.value.includes('affiche');
    if (details.hidden) {
      details.hidden = false;
      form.querySelector('#r-nom').focus({ preventScroll: true });
      details.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    update();
  }));
  form.addEventListener('input', update);

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const d = new FormData(form);
    const lines = [
      'Bonjour, je vous contacte depuis votre site pour une demande.',
      '',
      `Option choisie : ${clean(d.get('option'))}`,
      `Nom : ${clean(d.get('nom'))}`,
      clean(d.get('activite')) ? `Activité : ${clean(d.get('activite'))}` : null,
      String(d.get('option')).includes('affiche') && d.getAll('types').length ? `Type(s) d'affiche : ${d.getAll('types').join(', ')}` : null,
      '',
      'Mon projet :',
      String(d.get('projet') || '').trim()
    ].filter(l => l !== null);
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) window.location.href = url;
  });

  // Présélection depuis un lien (?option=gratuit ou ?option=app)
  const pre = new URLSearchParams(location.search).get('option');
  const target = pre === 'gratuit' ? 0 : pre === 'app' ? 1 : pre === 'affiche' ? 2 : -1;
  if (target >= 0) {
    const r = form.querySelectorAll('input[name="option"]')[target];
    r.checked = true; r.dispatchEvent(new Event('change'));
  }
}

// Apparition au défilement
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.card,.work-card,.price-card,.step,.stat,.cta-panel,.request-wrap,.info-block').forEach(el => {
    el.classList.add('reveal'); io.observe(el);
  });
}
