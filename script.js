/**
 * Grand Hardware — Shared UI Script
 * Accessible mobile nav, GA4 events, contact/quote modal handlers,
 * lazy video loader, scroll-to-top, and lightweight dismissible 3D mascot guide.
 */

const GH_WHATSAPP = '918240522314';
const GH_EMAIL = 'grandhardware37@gmail.com';

function trackEvent(name, params = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
}

// Dynamic copyright year
document.querySelectorAll('[data-current-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// Fast architectural brand intro overlay (once per session, respects reduced motion)
const ghIntro = document.getElementById('ghIntro');
if (ghIntro) {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem('gh_intro_seen') === '1';
  } catch (e) {}

  const dismissIntro = () => {
    if (ghIntro.classList.contains('is-leaving')) return;
    ghIntro.classList.add('is-leaving');
    try {
      sessionStorage.setItem('gh_intro_seen', '1');
    } catch (e) {}
    setTimeout(() => ghIntro.remove(), 480);
  };

  if (prefersReduced || alreadySeen) {
    ghIntro.remove();
  } else {
    document.getElementById('ghIntroSkip')?.addEventListener('click', dismissIntro);
    ghIntro.addEventListener('click', (e) => {
      if (e.target === ghIntro) dismissIntro();
    });
    setTimeout(dismissIntro, 1550);
  }
}

// Accessible mobile navigation
const menuButton = document.querySelector('.menu-button');
const mainNav = document.querySelector('.nav');

function closeMenu() {
  if (!mainNav || !menuButton) return;
  mainNav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}

menuButton?.addEventListener('click', () => {
  const isOpen = mainNav?.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(Boolean(isOpen)));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('click', (event) => {
  if (mainNav?.classList.contains('open') && !event.target.closest('.nav-wrap')) {
    closeMenu();
  }
});

// Track WhatsApp / Call / Email / Google Reviews clicks
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  if (href.includes('wa.me')) {
    trackEvent('contact_whatsapp_click', { link_text: link.textContent.trim().slice(0, 60) });
  } else if (href.startsWith('tel:')) {
    trackEvent('contact_phone_click', { phone: href.replace('tel:', '') });
  } else if (href.startsWith('mailto:')) {
    trackEvent('contact_email_click');
  } else if (href.includes('share.google')) {
    trackEvent('google_reviews_click');
  }
});

// Contact form handler (homepage & contact page)
document.querySelectorAll('.contact-form:not(.modal-form)').forEach((form) => {
  form.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-contact-action]');
    if (!trigger) return;
    const action = trigger.dataset.contactAction;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const message = [
      'New enquiry from Grand Hardware website',
      '',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email') || 'Not provided'}`,
      `Interested in: ${data.get('interest') || 'Aluminium profiles'}`,
      '',
      'Message:',
      `${data.get('text')}`
    ].join('\n');

    if (action === 'whatsapp') {
      trackEvent('form_submit_whatsapp', { interest: data.get('interest') || 'general' });
      window.open(`https://wa.me/${GH_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    } else {
      trackEvent('form_submit_email', { interest: data.get('interest') || 'general' });
      window.location.href = `mailto:${GH_EMAIL}?subject=${encodeURIComponent('New website enquiry — Grand Hardware')}&body=${encodeURIComponent(message)}`;
    }
  });
});

// Global quote modal with focus restoration
const quoteModal = document.getElementById('quoteModal');
const closeQuoteModalBtn = document.getElementById('closeQuoteModalBtn');
const quoteModalForm = document.getElementById('quoteModalForm');
const quoteProductName = document.getElementById('quoteProductName');
let lastFocusedEl = null;

window.openQuoteModal = (productName = 'Aluminium Sections & Profiles') => {
  lastFocusedEl = document.activeElement;
  if (quoteProductName) quoteProductName.value = productName;
  if (!quoteModal) return;
  quoteModal.classList.add('is-active');
  quoteModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const firstInput = quoteModal.querySelector('input[name="name"]');
  setTimeout(() => firstInput?.focus(), 40);
};

window.closeQuoteModal = () => {
  if (!quoteModal) return;
  quoteModal.classList.remove('is-active');
  quoteModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
};

closeQuoteModalBtn?.addEventListener('click', window.closeQuoteModal);
quoteModal?.addEventListener('click', (event) => {
  if (event.target === quoteModal) window.closeQuoteModal();
});

quoteModalForm?.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-modal-submit]');
  if (!trigger) return;
  const action = trigger.dataset.modalSubmit;
  if (!quoteModalForm.reportValidity()) return;

  const data = new FormData(quoteModalForm);
  const selectedProd = data.get('product') || 'Aluminium Product';
  const message = [
    'Hello Grand Hardware,',
    '',
    `I am requesting a quote for: ${selectedProd}`,
    '',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Email: ${data.get('email') || 'Not provided'}`,
    '',
    'Requirements:',
    `${data.get('text')}`
  ].join('\n');

  if (action === 'whatsapp') {
    trackEvent('quote_modal_whatsapp', { product: selectedProd });
    window.open(`https://wa.me/${GH_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  } else {
    trackEvent('quote_modal_email', { product: selectedProd });
    window.location.href = `mailto:${GH_EMAIL}?subject=${encodeURIComponent('Quote Request: ' + selectedProd)}&body=${encodeURIComponent(message)}`;
  }
  window.closeQuoteModal();
});

// Lazy-load video only when scrolled near viewport
const lazyVideos = document.querySelectorAll('video[data-lazy-src]');
if (lazyVideos.length && 'IntersectionObserver' in window) {
  const videoObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const video = entry.target;
      const src = video.dataset.lazySrc;
      if (src) {
        video.src = src;
        video.load();
        video.play().catch(() => {});
      }
      observer.unobserve(video);
    });
  }, { rootMargin: '200px 0px' });
  lazyVideos.forEach((v) => videoObserver.observe(v));
}

// Scroll-to-top button
const scrollToTopBtn = document.getElementById('scrollToTopBtn');
if (scrollToTopBtn) {
  const toggleScrollBtn = () => {
    scrollToTopBtn.classList.toggle('visible', window.scrollY > 360);
  };
  window.addEventListener('scroll', toggleScrollBtn, { passive: true });
  toggleScrollBtn();
  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Lightweight 3D Mascot Guide (dismissible, zero heavy animation libraries)
const mascotWidget = document.getElementById('ghMascot');
const mascotToggle = document.getElementById('ghMascotToggle');
const mascotClose = document.getElementById('ghMascotHide');
const mascotPanel = document.getElementById('ghMascotPanel');
const mascotPanelClose = document.getElementById('ghMascotPanelClose');

if (mascotWidget) {
  try {
    if (sessionStorage.getItem('gh_mascot_hidden') === '1') {
      mascotWidget.hidden = true;
    }
  } catch (e) {}

  const closeMascotPanel = () => {
    if (!mascotPanel || !mascotToggle) return;
    mascotPanel.hidden = true;
    mascotToggle.setAttribute('aria-expanded', 'false');
  };

  mascotToggle?.addEventListener('click', () => {
    if (!mascotPanel) return;
    const willOpen = mascotPanel.hidden;
    mascotPanel.hidden = !willOpen;
    mascotToggle.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) trackEvent('mascot_guide_open');
  });

  mascotPanelClose?.addEventListener('click', closeMascotPanel);

  mascotClose?.addEventListener('click', () => {
    closeMascotPanel();
    mascotWidget.hidden = true;
    try {
      sessionStorage.setItem('gh_mascot_hidden', '1');
    } catch (e) {}
  });

  // On narrow screens, reveal mascot cleanly only after scrolling past initial hero fold
  const syncMascotVisibility = () => {
    const isNarrow = window.innerWidth <= 1024;
    const isPanelOpen = mascotPanel && !mascotPanel.hidden;
    if (isNarrow && window.scrollY < 220 && !isPanelOpen) {
      mascotWidget.classList.add('is-collapsed-mobile');
    } else {
      mascotWidget.classList.remove('is-collapsed-mobile');
    }
  };
  window.addEventListener('scroll', syncMascotVisibility, { passive: true });
  window.addEventListener('resize', syncMascotVisibility, { passive: true });
  syncMascotVisibility();

  document.addEventListener('click', (event) => {
    if (mascotPanel && !mascotPanel.hidden && !event.target.closest('#ghMascot')) {
      closeMascotPanel();
    }
  });
}

// Global Escape key handler
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (quoteListModal?.classList.contains('is-active')) {
    closeQuoteListDrawer();
  } else if (quoteModal?.classList.contains('is-active')) {
    window.closeQuoteModal();
  } else if (mascotPanel && !mascotPanel.hidden) {
    mascotPanel.hidden = true;
    mascotToggle?.setAttribute('aria-expanded', 'false');
    mascotToggle?.focus();
  } else if (mainNav?.classList.contains('open')) {
    closeMenu();
    menuButton?.focus();
  }
});

// Multi-Item Wholesale Quote List (persisted via localStorage)
const QUOTE_LIST_KEY = 'gh_quote_list_v1';
const quoteListPill = document.getElementById('quoteListPill');
const quoteListCount = document.getElementById('quoteListCount');
const quoteListModal = document.getElementById('quoteListModal');
const quoteListItemsEl = document.getElementById('quoteListItems');
const quoteListCloseBtn = document.getElementById('closeQuoteListBtn');
const quoteListClearBtn = document.getElementById('clearQuoteListBtn');
const quoteListForm = document.getElementById('quoteListForm');

function readQuoteList() {
  try {
    const raw = JSON.parse(localStorage.getItem(QUOTE_LIST_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch (e) {
    return [];
  }
}

function saveQuoteList(items) {
  try {
    localStorage.setItem(QUOTE_LIST_KEY, JSON.stringify(items));
  } catch (e) {}
  syncQuoteListUI();
}

function syncQuoteListUI() {
  const items = readQuoteList();
  const ids = new Set(items.map((i) => i.id));
  document.querySelectorAll('[data-add-quote]').forEach((btn) => {
    const added = ids.has(btn.dataset.addQuote);
    btn.classList.toggle('is-added', added);
    btn.setAttribute('aria-pressed', String(added));
    btn.textContent = added ? '✓ In Quote List' : '+ Add to Quote List';
  });
  if (quoteListPill && quoteListCount) {
    quoteListCount.textContent = String(items.length);
    quoteListPill.hidden = items.length === 0;
  }
}

function renderQuoteListDrawer() {
  if (!quoteListItemsEl) return;
  const items = readQuoteList();
  if (items.length === 0) {
    quoteListItemsEl.innerHTML = '<li class="quote-drawer-empty">Your quote list is empty. Add profiles from the catalog to send one combined enquiry.</li>';
    return;
  }
  quoteListItemsEl.innerHTML = items
    .map(
      (item, idx) => `
      <li class="quote-drawer-item">
        <strong>${item.name}</strong>
        <input type="text" value="${item.qty || ''}" placeholder="Qty/len" aria-label="Quantity or length for ${item.name}" data-quote-qty="${idx}">
        <button type="button" class="quote-drawer-remove" aria-label="Remove ${item.name}" data-quote-remove="${item.id}">&times;</button>
      </li>`
    )
    .join('');
}

function openQuoteListDrawer() {
  if (!quoteListModal) return;
  renderQuoteListDrawer();
  quoteListModal.classList.add('is-active');
  quoteListModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeQuoteListDrawer() {
  if (!quoteListModal) return;
  quoteListModal.classList.remove('is-active');
  quoteListModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

window.syncQuoteListUI = syncQuoteListUI;

document.addEventListener('click', (event) => {
  const addBtn = event.target.closest('[data-add-quote]');
  if (addBtn) {
    const id = addBtn.dataset.addQuote;
    const name = addBtn.dataset.quoteName || id;
    const items = readQuoteList();
    const exists = items.some((i) => i.id === id);
    if (exists) {
      saveQuoteList(items.filter((i) => i.id !== id));
    } else {
      items.push({ id, name, qty: '' });
      saveQuoteList(items);
      trackEvent('quote_list_add', { product: name });
    }
    return;
  }

  const removeBtn = event.target.closest('[data-quote-remove]');
  if (removeBtn) {
    saveQuoteList(readQuoteList().filter((i) => i.id !== removeBtn.dataset.quoteRemove));
    renderQuoteListDrawer();
  }
});

quoteListItemsEl?.addEventListener('input', (event) => {
  const input = event.target.closest('[data-quote-qty]');
  if (!input) return;
  const idx = Number(input.dataset.quoteQty);
  const items = readQuoteList();
  if (items[idx]) {
    items[idx].qty = input.value;
    try {
      localStorage.setItem(QUOTE_LIST_KEY, JSON.stringify(items));
    } catch (e) {}
  }
});

quoteListPill?.addEventListener('click', openQuoteListDrawer);
quoteListCloseBtn?.addEventListener('click', closeQuoteListDrawer);
quoteListModal?.addEventListener('click', (event) => {
  if (event.target === quoteListModal) closeQuoteListDrawer();
});
quoteListClearBtn?.addEventListener('click', () => {
  saveQuoteList([]);
  renderQuoteListDrawer();
});

quoteListForm?.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-list-submit]');
  if (!trigger) return;
  const items = readQuoteList();
  if (items.length === 0) return;
  if (!quoteListForm.reportValidity()) return;

  const data = new FormData(quoteListForm);
  const itemLines = items.map((i, n) => `${n + 1}. ${i.name}${i.qty ? ` (${i.qty})` : ''}`).join('\n');
  const message = [
    'Hello Grand Hardware,',
    '',
    'I would like a quote for the following items:',
    itemLines,
    '',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    data.get('notes') ? `Notes: ${data.get('notes')}` : ''
  ].filter(Boolean).join('\n');

  if (trigger.dataset.listSubmit === 'whatsapp') {
    trackEvent('quote_list_submit_whatsapp', { count: items.length });
    window.open(`https://wa.me/${GH_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  } else {
    trackEvent('quote_list_submit_email', { count: items.length });
    window.location.href = `mailto:${GH_EMAIL}?subject=${encodeURIComponent(`Bulk Quote Enquiry (${items.length} items)`)}&body=${encodeURIComponent(message)}`;
  }
  closeQuoteListDrawer();
});

syncQuoteListUI();
