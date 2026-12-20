/**
 * Grand Hardware — Shared UI Script
 * Mobile nav, GA4 event hooks, contact/quote modal handlers, and scroll-to-top.
 * Note: Uses verified international WhatsApp format (918240522314).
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

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (quoteModal?.classList.contains('is-active')) {
      window.closeQuoteModal();
    } else if (mainNav?.classList.contains('open')) {
      closeMenu();
      menuButton?.focus();
    }
  }
});

// Track WhatsApp / Call / Email clicks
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

// Lazy-load video only when scrolled near viewport (prevents aborted initial loads)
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
