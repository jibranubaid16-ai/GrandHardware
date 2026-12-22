/**
 * Grand Hardware — Product Detail & Interactive 3D Extrusion Viewer
 * Works on both static SEO pages (/products/<slug>.html) and legacy /product-detail.html?id=<slug>.
 * Fixes Photo Mode toggle centering and mobile toolbar controls.
 */

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const basePrefix = document.body.dataset.base || '';
  let productId = document.body.dataset.productId || urlParams.get('id') || 'top-section';

  let product = getProductById(productId);
  if (!product) {
    product = getProductById('top-section');
    productId = 'top-section';
  }

  const assetUrl = (path) => `${basePrefix}${path}`;
  const isLegacyPage = Boolean(document.body.dataset.legacyDetail);

  // If on legacy product-detail.html, populate dynamic DOM metadata & content
  if (isLegacyPage) {
    document.title = `${product.name} | Grand Hardware Kolkata`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = `https://grandhardware.in/products/${product.slug}.html`;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setText('breadcrumbCategory', product.category);
    setText('breadcrumbProductName', product.name);
    setText('productCategoryBadge', product.category);
    setText('productTitle', product.name);
    setText('productShortDesc', product.shortDesc);
    setText('specMaterial', product.material || 'Aluminium');
    setText('sideCategory', product.category);
    setText('sideSpecs', product.specs);
    setText('productFullDesc', product.fullDesc);

    const canvasEl = document.getElementById('threeCanvas');
    if (canvasEl) {
      canvasEl.setAttribute('aria-label', `Interactive 3D extrusion preview of ${product.name}`);
    }
    const addQuoteBtn = document.getElementById('detailAddQuoteBtn');
    if (addQuoteBtn) {
      addQuoteBtn.dataset.addQuote = product.id;
      addQuoteBtn.dataset.quoteName = product.name;
      if (window.syncQuoteListUI) window.syncQuoteListUI();
    }

    const appList = document.getElementById('applicationsList');
    if (appList && product.applications) {
      appList.innerHTML = product.applications
        .map((a) => `<li><span class="check-icon" aria-hidden="true">&#10003;</span><span>${a}</span></li>`)
        .join('');
    }
    const featList = document.getElementById('featuresList');
    if (featList && product.features) {
      featList.innerHTML = product.features
        .map((f) => `<li><span class="check-icon" aria-hidden="true">&#10003;</span><span>${f}</span></li>`)
        .join('');
    }

    const relatedGrid = document.getElementById('relatedGrid');
    if (relatedGrid) {
      relatedGrid.innerHTML = getRelatedProducts(productId, 4)
        .map(
          (rel) => `
        <article class="product-card">
          <div class="product-image">
            <a href="products/${rel.slug}.html" tabindex="-1" aria-hidden="true">
              <img src="${rel.image}" alt="${rel.alt}" width="${rel.imageWidth}" height="${rel.imageHeight}" loading="lazy" decoding="async">
            </a>
          </div>
          <div class="product-card-body">
            <span class="card-category">${rel.category}</span>
            <h3><a href="products/${rel.slug}.html">${rel.name}</a></h3>
            <p class="card-short-desc">${rel.shortDesc}</p>
            <div class="card-footer-actions">
              <a href="products/${rel.slug}.html" class="btn btn-dark btn-sm btn-block">View Details &rarr;</a>
            </div>
          </div>
        </article>`
        )
        .join('');
    }
  }

  // WhatsApp & Quote actions
  const detailWhatsappLink = document.getElementById('detailWhatsappLink');
  if (detailWhatsappLink) {
    const waText = `Hello Grand Hardware, I am interested in ${product.name}. Please share availability and pricing details.`;
    detailWhatsappLink.href = `https://wa.me/918240522314?text=${encodeURIComponent(waText)}`;
  }

  const quoteProductName = document.getElementById('quoteProductName');
  if (quoteProductName) quoteProductName.value = product.name;

  ['detailQuoteBtn', 'sideQuoteBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      if (window.openQuoteModal) window.openQuoteModal(product.name);
    });
  });

  // Save to recently viewed
  try {
    let viewed = JSON.parse(localStorage.getItem('gh_recently_viewed') || '[]');
    viewed = viewed.filter((id) => id !== productId);
    viewed.unshift(productId);
    localStorage.setItem('gh_recently_viewed', JSON.stringify(viewed.slice(0, 8)));
  } catch (err) {
    console.warn('LocalStorage unavailable:', err);
  }

  // Interactive 3D Viewer & Photo Mode
  const viewerCard = document.getElementById('viewerCard');
  const viewerBadge = document.getElementById('viewerBadgeText');
  const viewerFooterText = document.getElementById('viewerFooterText');
  const canvas = document.getElementById('threeCanvas');
  const fallbackWrap = document.getElementById('fallbackImageWrap');
  const fallbackImg = document.getElementById('fallbackProductImg');
  const autoRotateBtn = document.getElementById('autoRotateBtn');
  const resetCameraBtn = document.getElementById('resetCameraBtn');
  const togglePhotoBtn = document.getElementById('togglePhotoBtn');

  if (fallbackImg && (!fallbackImg.getAttribute('src') || isLegacyPage)) {
    fallbackImg.src = assetUrl(product.image);
    fallbackImg.alt = product.alt;
    fallbackImg.width = product.imageWidth;
    fallbackImg.height = product.imageHeight;
  }

  let scene, camera, renderer, meshGroup;
  let isAutoRotate = true;
  let isPhotoView = false;
  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };

  const PHOTO_ICON = '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>';
  const CUBE_ICON = '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>';

  function showPhotoOnly(modeLabel) {
    isPhotoView = true;
    viewerCard?.classList.add('is-photo-mode');
    if (canvas) canvas.style.display = 'none';
    fallbackWrap?.classList.add('is-visible');
    if (viewerBadge) viewerBadge.textContent = modeLabel || 'Product Photo';
    if (viewerFooterText) viewerFooterText.textContent = 'Reference photograph. Contact our Kolkata desk for exact finishes and profiles.';
    if (togglePhotoBtn) {
      const span = togglePhotoBtn.querySelector('span');
      const svg = togglePhotoBtn.querySelector('svg');
      if (span) span.textContent = '3D View';
      if (svg) svg.innerHTML = CUBE_ICON;
    }
  }

  function show3DView() {
    isPhotoView = false;
    viewerCard?.classList.remove('is-photo-mode');
    if (canvas) canvas.style.display = 'block';
    fallbackWrap?.classList.remove('is-visible');
    if (viewerBadge) viewerBadge.textContent = '3D Interactive View';
    if (viewerFooterText) viewerFooterText.textContent = 'Illustrative 3D profile preview — drag to rotate, scroll to zoom or switch to photo.';
    if (togglePhotoBtn) {
      const span = togglePhotoBtn.querySelector('span');
      const svg = togglePhotoBtn.querySelector('svg');
      if (span) span.textContent = 'Photo';
      if (svg) svg.innerHTML = PHOTO_ICON;
    }
  }

  if (typeof THREE === 'undefined' || !canvas) {
    if (togglePhotoBtn) togglePhotoBtn.style.display = 'none';
    showPhotoOnly('Product Photo');
    return;
  }

  function createProfileShape(type) {
    const s = new THREE.Shape();
    switch (type) {
      case 'squaretube': {
        s.moveTo(-8, -8); s.lineTo(8, -8); s.lineTo(8, 8); s.lineTo(-8, 8); s.closePath();
        const hole = new THREE.Path();
        hole.moveTo(-6, -6); hole.lineTo(6, -6); hole.lineTo(6, 6); hole.lineTo(-6, 6); hole.closePath();
        s.holes.push(hole);
        break;
      }
      case 'angle':
        s.moveTo(-8, -8); s.lineTo(8, -8); s.lineTo(8, -5); s.lineTo(-5, -5); s.lineTo(-5, 8); s.lineTo(-8, 8); s.closePath();
        break;
      case 'tclip':
        s.moveTo(-9, 5); s.lineTo(9, 5); s.lineTo(9, 7); s.lineTo(1.5, 7); s.lineTo(1.5, -8); s.lineTo(-1.5, -8); s.lineTo(-1.5, 7); s.lineTo(-9, 7); s.closePath();
        break;
      case 'bottom':
        s.moveTo(-10, -5); s.lineTo(10, -5); s.lineTo(10, 5); s.lineTo(7, 5); s.lineTo(7, -2); s.lineTo(3, -2); s.lineTo(3, 5); s.lineTo(-3, 5); s.lineTo(-3, -2); s.lineTo(-7, -2); s.lineTo(-7, 5); s.lineTo(-10, 5); s.closePath();
        break;
      case 'runner':
        s.moveTo(-12, -4); s.lineTo(12, -4); s.lineTo(12, 6); s.lineTo(9, 6); s.lineTo(9, -1); s.lineTo(4, -1); s.lineTo(4, 6); s.lineTo(1, 6); s.lineTo(1, -1); s.lineTo(-4, -1); s.lineTo(-4, 6); s.lineTo(-9, 6); s.lineTo(-9, -1); s.lineTo(-12, -1); s.closePath();
        break;
      case 'interlock':
        s.moveTo(-6, -8); s.lineTo(4, -8); s.lineTo(4, -5); s.lineTo(-3, -5); s.lineTo(-3, 5); s.lineTo(7, 5); s.lineTo(7, 8); s.lineTo(-6, 8); s.closePath();
        break;
      case 'asection':
        s.moveTo(-7, -7); s.lineTo(7, -7); s.lineTo(4, 7); s.lineTo(1.5, 7); s.lineTo(0, -2); s.lineTo(-1.5, 7); s.lineTo(-4, 7); s.closePath();
        break;
      case 'euro':
        s.moveTo(-9, -9); s.lineTo(9, -9); s.lineTo(9, -6); s.lineTo(3, -6); s.lineTo(3, 6); s.lineTo(9, 6); s.lineTo(9, 9); s.lineTo(-9, 9); s.lineTo(-9, 6); s.lineTo(-3, 6); s.lineTo(-3, -6); s.lineTo(-9, -6); s.closePath();
        break;
      default:
        s.moveTo(-9, -6); s.lineTo(9, -6); s.lineTo(9, 6); s.lineTo(6, 6); s.lineTo(6, -3); s.lineTo(-6, -3); s.lineTo(-6, 6); s.lineTo(-9, 6); s.closePath();
        break;
    }
    return s;
  }

  function init3DViewer() {
    const container = canvas.parentElement;
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 400;

    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x14181e, 55, 115);

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 10, 55);

    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height, false);
      renderer.setClearColor(0x14181e, 1);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
    } catch (e) {
      if (togglePhotoBtn) togglePhotoBtn.style.display = 'none';
      showPhotoOnly('Product Photo');
      return;
    }

    scene.add(new THREE.AmbientLight(0xffffff, 0.78));
    const dir1 = new THREE.DirectionalLight(0xffffff, 1.5);
    dir1.position.set(40, 50, 40);
    scene.add(dir1);

    const dir2 = new THREE.DirectionalLight(0x9ab3cc, 0.95);
    dir2.position.set(-30, -20, -30);
    scene.add(dir2);

    const warmLight = new THREE.PointLight(0xe8a666, 0.85, 110);
    warmLight.position.set(0, 30, 20);
    scene.add(warmLight);

    const geometry = new THREE.ExtrudeGeometry(createProfileShape(product.profileType || 'top'), {
      steps: 1,
      depth: 35,
      bevelEnabled: true,
      bevelThickness: 0.4,
      bevelSize: 0.4,
      bevelOffset: 0,
      bevelSegments: 3
    });
    geometry.center();
    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
      color: 0xd0d7e0,
      metalness: 0.9,
      roughness: 0.24
    });

    meshGroup = new THREE.Group();
    meshGroup.add(new THREE.Mesh(geometry, material));
    meshGroup.rotation.x = 0.35;
    meshGroup.rotation.y = -0.55;
    scene.add(meshGroup);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(150, 150),
      new THREE.MeshStandardMaterial({ color: 0x11151b, metalness: 0.12, roughness: 0.9 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -15;
    scene.add(floor);

    canvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('mousemove', (e) => {
      if (!isDragging || !meshGroup) return;
      meshGroup.rotation.y += (e.clientX - previousMousePosition.x) * 0.01;
      meshGroup.rotation.x += (e.clientY - previousMousePosition.y) * 0.01;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('mouseup', () => { isDragging = false; });

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      camera.position.z = Math.max(25, Math.min(120, camera.position.z + e.deltaY * 0.04));
    }, { passive: false });

    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });
    canvas.addEventListener('touchmove', (e) => {
      if (!isDragging || !meshGroup || e.touches.length !== 1) return;
      meshGroup.rotation.y += (e.touches[0].clientX - previousMousePosition.x) * 0.012;
      meshGroup.rotation.x += (e.touches[0].clientY - previousMousePosition.y) * 0.012;
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });
    canvas.addEventListener('touchend', () => { isDragging = false; });

    window.addEventListener('resize', () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
    });

    const animate = () => {
      requestAnimationFrame(animate);
      if (meshGroup && isAutoRotate && !isDragging && !isPhotoView) {
        meshGroup.rotation.y += 0.008;
      }
      if (!isPhotoView) renderer.render(scene, camera);
    };
    animate();
  }

  autoRotateBtn?.addEventListener('click', () => {
    isAutoRotate = !isAutoRotate;
    autoRotateBtn.classList.toggle('active', isAutoRotate);
    autoRotateBtn.setAttribute('aria-pressed', String(isAutoRotate));
    const span = autoRotateBtn.querySelector('span');
    if (span) span.textContent = isAutoRotate ? 'Auto Rotate' : 'Paused';
  });

  resetCameraBtn?.addEventListener('click', () => {
    if (!camera || !meshGroup) return;
    camera.position.set(0, 10, 55);
    meshGroup.rotation.set(0.35, -0.55, 0);
  });

  togglePhotoBtn?.addEventListener('click', () => {
    if (isPhotoView) show3DView();
    else showPhotoOnly('Product Photo');
  });

  init3DViewer();
});
