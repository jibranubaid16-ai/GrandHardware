/**
 * Grand Hardware — Products Catalog Script
 * Progressive enhancement over statically rendered editorial sections.
 * Supports bento category jump links, ?category= URL sync, live search & recently viewed.
 */

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const bentoTriggers = document.querySelectorAll('[data-jump-category]');
  const catalogShowcase = document.getElementById('catalogShowcase');
  const groupedCatalog = document.getElementById('groupedCatalog');
  const filteredWrap = document.getElementById('filteredResultsWrap');
  const filteredGrid = document.getElementById('filteredGrid');
  const filteredTitle = document.getElementById('filteredTitle');
  const filteredCount = document.getElementById('filteredCount');
  const emptyState = document.getElementById('emptyState');
  const resetSearchBtn = document.getElementById('resetSearchBtn');
  const openQuoteModalBtn = document.getElementById('openQuoteModalBtn');

  let currentCategory = 'all';
  let searchQuery = '';

  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get('category');
  if (initialCat) {
    const matchedTab = Array.from(filterTabs).find(
      (t) => t.dataset.category.toLowerCase() === initialCat.toLowerCase()
    );
    if (matchedTab) currentCategory = matchedTab.dataset.category;
  }

  function syncActiveTab() {
    filterTabs.forEach((tab) => {
      const isMatch = tab.dataset.category.toLowerCase() === currentCategory.toLowerCase();
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });
  }

  function createSpecRowCard(product, idx) {
    const href = `products/${product.slug}.html`;
    const num = String(idx + 1).padStart(2, '0');
    return `
      <article class="spec-item-card">
        <a class="spec-item-media" href="${href}" tabindex="-1" aria-hidden="true">
          <img src="${product.image}" alt="${product.alt}" width="${product.imageWidth}" height="${product.imageHeight}" loading="lazy" decoding="async">
        </a>
        <div class="spec-item-body">
          <div class="spec-item-meta">
            <span class="spec-index">${num}</span>
            <span class="card-category">${product.category}</span>
          </div>
          <h3><a href="${href}">${product.name}</a></h3>
          <p>${product.shortDesc}</p>
          <div class="spec-item-actions">
            <a href="${href}" class="spec-item-link">Details &amp; 3D <span aria-hidden="true">&rarr;</span></a>
            <button type="button" class="btn-quote-add" data-add-quote="${product.id}" data-quote-name="${product.name}" aria-pressed="false">+ Add to Quote List</button>
          </div>
        </div>
      </article>`;
  }

  function updateView() {
    const query = searchQuery.toLowerCase().trim();
    const isDefaultAll = currentCategory === 'all' && !query;

    if (catalogShowcase) catalogShowcase.style.display = isDefaultAll ? '' : 'none';
    if (groupedCatalog) groupedCatalog.style.display = isDefaultAll ? '' : 'none';

    if (isDefaultAll) {
      if (filteredWrap) filteredWrap.style.display = 'none';
      if (emptyState) emptyState.style.display = 'none';
      return;
    }

    const filtered = getAllProducts().filter((p) => {
      const matchesCat =
        currentCategory === 'all' || p.category.toLowerCase() === currentCategory.toLowerCase();
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.shortDesc.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.applications && p.applications.some((a) => a.toLowerCase().includes(query)));
      return matchesCat && matchesQuery;
    });

    if (filteredTitle) {
      filteredTitle.textContent = query
        ? `Search results for "${searchQuery.trim()}"`
        : currentCategory;
    }
    if (filteredCount) {
      filteredCount.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
      if (filteredWrap) filteredWrap.style.display = 'none';
      if (emptyState) emptyState.style.display = 'block';
    } else {
      if (emptyState) emptyState.style.display = 'none';
      if (filteredWrap) filteredWrap.style.display = 'block';
      if (filteredGrid) filteredGrid.innerHTML = filtered.map(createSpecRowCard).join('');
      if (window.syncQuoteListUI) window.syncQuoteListUI();
    }
  }

  function setCategory(cat, scrollToResults = false) {
    currentCategory = cat;
    syncActiveTab();
    const nextUrl =
      cat === 'all' ? 'products.html' : `products.html?category=${encodeURIComponent(cat)}`;
    history.replaceState(null, '', nextUrl);
    updateView();
    if (scrollToResults) {
      const target = cat === 'all' ? groupedCatalog : filteredWrap;
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (clearSearchBtn) clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
    updateView();
  });

  clearSearchBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    updateView();
    searchInput?.focus();
  });

  resetSearchBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    if (clearSearchBtn) clearSearchBtn.style.display = 'none';
    setCategory('all', false);
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => setCategory(tab.dataset.category, false));
  });

  bentoTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      setCategory(trigger.dataset.jumpCategory, true);
    });
  });

  // Recently viewed products
  function renderRecentlyViewed() {
    const wrap = document.getElementById('recentlyViewedWrap');
    const grid = document.getElementById('recentlyViewedGrid');
    if (!wrap || !grid) return;
    try {
      const viewedIds = JSON.parse(localStorage.getItem('gh_recently_viewed') || '[]');
      const viewedProducts = viewedIds.map((id) => getProductById(id)).filter(Boolean).slice(0, 4);
      if (viewedProducts.length > 0) {
        grid.innerHTML = viewedProducts.map(createSpecRowCard).join('');
        wrap.style.display = 'block';
        if (window.syncQuoteListUI) window.syncQuoteListUI();
      }
    } catch (err) {
      console.warn('Could not read recently viewed products:', err);
    }
  }

  openQuoteModalBtn?.addEventListener('click', () => {
    if (window.openQuoteModal) window.openQuoteModal('Aluminium Sections & Profiles');
  });

  syncActiveTab();
  updateView();
  renderRecentlyViewed();
});
