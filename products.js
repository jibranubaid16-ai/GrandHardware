/**
 * Grand Hardware — Products Catalog Script
 * Progressive enhancement over statically rendered product cards for SEO.
 * Supports category URL sync (?category=...), live search, recently viewed & quote modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  const productGrid = document.getElementById('productGrid');
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const emptyState = document.getElementById('emptyState');
  const resetSearchBtn = document.getElementById('resetSearchBtn');
  const catalogResultsCount = document.getElementById('catalogResultsCount');
  const catalogCategoryTitle = document.getElementById('catalogCategoryTitle');
  const openQuoteModalBtn = document.getElementById('openQuoteModalBtn');

  let currentCategory = 'all';
  let searchQuery = '';

  // Read ?category=... from URL if present
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get('category');
  if (initialCat) {
    const matchedTab = Array.from(filterTabs).find(
      (t) => t.dataset.category.toLowerCase() === initialCat.toLowerCase()
    );
    if (matchedTab) {
      currentCategory = matchedTab.dataset.category;
    }
  }

  function syncActiveTab() {
    filterTabs.forEach((tab) => {
      const isMatch = tab.dataset.category.toLowerCase() === currentCategory.toLowerCase();
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });
  }

  function createProductCard(product) {
    const isSection = product.isAluminiumSection;
    const href = `products/${product.slug}.html`;
    return `
      <article class="product-card">
        <div class="product-image">
          ${isSection ? '<span class="product-badge">Aluminium Section</span>' : ''}
          <a href="${href}" tabindex="-1" aria-hidden="true">
            <img src="${product.image}" alt="${product.alt}" width="${product.imageWidth}" height="${product.imageHeight}" loading="lazy" decoding="async">
          </a>
        </div>
        <div class="product-card-body">
          <span class="card-category">${product.category}</span>
          <h3><a href="${href}">${product.name}</a></h3>
          <p class="card-short-desc">${product.shortDesc}</p>
          <div class="card-footer-actions">
            <a href="${href}" class="btn btn-dark btn-sm btn-block">View Details &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }

  function filterAndRender() {
    const allProducts = getAllProducts();
    const query = searchQuery.toLowerCase().trim();
    const filtered = allProducts.filter((p) => {
      const matchesCategory =
        currentCategory === 'all' || p.category.toLowerCase() === currentCategory.toLowerCase();
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.shortDesc.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.applications && p.applications.some((a) => a.toLowerCase().includes(query)));
      return matchesCategory && matchesSearch;
    });

    if (catalogCategoryTitle) {
      catalogCategoryTitle.textContent =
        currentCategory === 'all' ? 'All Aluminium & Hardware Products' : currentCategory;
    }

    if (catalogResultsCount) {
      catalogResultsCount.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
      productGrid.style.display = 'none';
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
      productGrid.style.display = 'grid';
      productGrid.innerHTML = filtered.map(createProductCard).join('');
    }
  }

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (clearSearchBtn) clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
    filterAndRender();
  });

  clearSearchBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    filterAndRender();
    searchInput?.focus();
  });

  resetSearchBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    currentCategory = 'all';
    if (clearSearchBtn) clearSearchBtn.style.display = 'none';
    syncActiveTab();
    history.replaceState(null, '', 'products.html');
    filterAndRender();
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentCategory = tab.dataset.category;
      syncActiveTab();
      const nextUrl =
        currentCategory === 'all'
          ? 'products.html'
          : `products.html?category=${encodeURIComponent(currentCategory)}`;
      history.replaceState(null, '', nextUrl);
      filterAndRender();
    });
  });

  // Recently Viewed Products (stored locally in browser)
  function renderRecentlyViewed() {
    const wrap = document.getElementById('recentlyViewedWrap');
    const grid = document.getElementById('recentlyViewedGrid');
    if (!wrap || !grid) return;
    try {
      const viewedIds = JSON.parse(localStorage.getItem('gh_recently_viewed') || '[]');
      const viewedProducts = viewedIds.map((id) => getProductById(id)).filter(Boolean).slice(0, 4);
      if (viewedProducts.length > 0) {
        grid.innerHTML = viewedProducts.map(createProductCard).join('');
        wrap.style.display = 'block';
      }
    } catch (err) {
      console.warn('Could not read recently viewed products:', err);
    }
  }

  openQuoteModalBtn?.addEventListener('click', () => {
    if (window.openQuoteModal) window.openQuoteModal('Aluminium Sections & Profiles');
  });

  syncActiveTab();
  // Only re-render immediately if URL filtered; otherwise keep SEO static markup intact until user interacts
  if (currentCategory !== 'all') {
    filterAndRender();
  }
  renderRecentlyViewed();
});
