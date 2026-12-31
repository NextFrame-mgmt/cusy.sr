// CUSY - script principale (anteprima)
// TODO DA CONFERMARE: sostituire il numero segnaposto con il WhatsApp reale.
const WHATSAPP_NUMBER = '393331234567';
const waLink = (msg) => 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
document.addEventListener('DOMContentLoaded', () => {
  const cursor = document.getElementById('custom-cursor');
  if (cursor && window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', (e) => { cursor.style.transform = 'translate(' + (e.clientX-16) + 'px,' + (e.clientY-16) + 'px)'; });
  }
  const container = document.getElementById('clothesline-container');
  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const status = document.getElementById('gallery-status');
  // CTA su ogni lavoro + scheda dettaglio al click/tastiera
  const modal = document.getElementById('modal-lightbox');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalCta = document.getElementById('modal-cta');
  const closeModal = () => { if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); } };
  const openModal = (card) => {
    const img = card.querySelector('img');
    const title = card.querySelector('h4') ? card.querySelector('h4').textContent.trim() : '';
    const desc = card.querySelector('p') ? card.querySelector('p').textContent.trim() : '';
    if (!modal || !img) return;
    modalImg.src = img.src; modalImg.alt = img.alt || title;
    modalTitle.textContent = title; modalDesc.textContent = desc;
    if (modalCta) modalCta.href = waLink('Ciao! Vorrei informazioni su questo modello: ' + title + ' (' + desc + ').');
    modal.classList.remove('hidden'); modal.classList.add('flex');
    const closeBtn = document.getElementById('close-modal'); if (closeBtn) closeBtn.focus();
  };
  cards.forEach((card) => {
    const title = card.querySelector('h4') ? card.querySelector('h4').textContent.trim() : 'questo modello';
    const box = card.querySelector('div.mt-3') || card;
    const cta = document.createElement('a');
    cta.className = 'gallery-cta'; cta.target = '_blank'; cta.rel = 'noopener';
    cta.href = waLink('Ciao! Vorrei chiedere questo modello: ' + title + '.');
    cta.textContent = 'Chiedi questo modello';
    cta.addEventListener('click', (e) => e.stopPropagation());
    box.appendChild(cta);
    card.tabIndex = 0; card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Apri la scheda di ' + title);
    card.addEventListener('click', () => openModal(card));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card); } });
  });
  const closeBtn = document.getElementById('close-modal');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  // Filtri galleria funzionanti
  buttons.forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => { b.classList.remove('active','bg-salvia-dark','text-latte'); b.classList.add('bg-latte','text-inchiostro'); b.setAttribute('aria-pressed','false'); });
      btn.classList.add('active','bg-salvia-dark','text-latte'); btn.classList.remove('bg-latte','text-inchiostro'); btn.setAttribute('aria-pressed','true');
      let visible = 0;
      cards.forEach((card) => { const show = filter === 'all' || card.dataset.category === filter; card.hidden = !show; if (show) visible++; });
      if (status) status.textContent = visible ? visible + ' lavori in questa categoria.' : 'Nessun lavoro in questa categoria al momento: scrivimi per un lavoro su misura.';
      if (container) container.scrollTo({ left: 0, behavior: 'smooth' });
    });
  });
  // Frecce galleria
  const prev = document.getElementById('gallery-prev');
  const next = document.getElementById('gallery-next');
  if (prev && container) prev.addEventListener('click', () => container.scrollBy({ left: -320, behavior: 'smooth' }));
  if (next && container) next.addEventListener('click', () => container.scrollBy({ left: 320, behavior: 'smooth' }));
  // Servizi cliccabili anche da tastiera, con messaggio precompilato
  document.querySelectorAll('.servizio-item').forEach((item) => {
    const name = item.querySelector('h3') ? item.querySelector('h3').textContent.trim() : 'un servizio';
    item.tabIndex = 0; item.setAttribute('role', 'link');
    item.setAttribute('aria-label', 'Chiedi su WhatsApp: ' + name);
    const go = () => window.open(waLink('Ciao! Vorrei informazioni su: ' + name + '.'), '_blank', 'noopener');
    item.addEventListener('click', go);
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
});
