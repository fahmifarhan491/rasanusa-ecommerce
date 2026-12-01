(function (global) {
  'use strict';

  const RasaNusa = (global.RasaNusa = global.RasaNusa || {});

  const catalogState = {
    search: '',
    category: 'all',
    productFilter: 'all',
    sort: 'default'
  };

  let detailState = {
    productId: null,
    size: null,
    qty: 1
  };

  function refreshCatalogView() {
    const Products = RasaNusa.Products;
    const catalogGrid = document.getElementById('catalogGrid');
    const emptyEl = document.getElementById('emptyCatalog');
    const countEl = document.getElementById('catalogCount');
    const catSelect = document.getElementById('categoryFilter');
    const catTabs = document.getElementById('categoryTabs');

    Products.renderCategorySelectAndTabs(catSelect, catTabs, catalogState.category);
    Products.renderCatalogGrid(catalogGrid, emptyEl, countEl, catalogState);
  }

  function resetCatalogFilters() {
    catalogState.search = '';
    catalogState.category = 'all';
    catalogState.productFilter = 'all';
    catalogState.sort = 'default';

    const searchInput = document.getElementById('searchInput');
    const productFilter = document.getElementById('productFilter');
    const sortSelect = document.getElementById('sortSelect');

    if (searchInput) searchInput.value = '';
    if (productFilter) productFilter.value = 'all';
    if (sortSelect) sortSelect.value = 'default';

    refreshCatalogView();
  }

  function scrollToElement(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function openProductDetail(productId) {
    const Products = RasaNusa.Products;
    const Modal = RasaNusa.Modal;
    const product = Products.getProductById(productId);
    if (!product) return;

    const initialSize = Products.getSelectedSize(product.id);
    detailState = {
      productId: product.id,
      size: initialSize,
      qty: 1
    };

    renderProductDetailDrawer();
    Modal.openDrawer('productDetailDrawer');
  }

  function renderProductDetailDrawer() {
    const Products = RasaNusa.Products;
    const Cart = RasaNusa.Cart;
    const container = document.getElementById('productDetailContent');
    if (!container || !detailState.productId) return;

    const product = Products.getProductById(detailState.productId);
    if (!product) return;

    const activeSize = Products.getSizeOption(product, detailState.size);
    const stockClass = product.stock <= 0 ? 'is-out' : product.stock <= 15 ? 'is-low' : '';
    const stockText =
      product.stock <= 0
        ? 'Stok Habis'
        : 'Tersedia ' + product.stock + ' pcs';
    const subtotal = activeSize.price * detailState.qty;

    const sizesHtml = product.sizes
      .map(function (sz) {
        const activeClass = sz.label === activeSize.label ? 'active' : '';
        return (
          '<button type="button" class="size-btn ' +
          activeClass +
          '" data-detail-size="' +
          Products.escapeHtml(sz.label) +
          '">' +
          Products.escapeHtml(sz.label) +
          '</button>'
        );
      })
      .join('');

    container.innerHTML =
      '<div class="detail-layout">' +
      '  <div class="detail-img-box">' +
      '    <img src="' +
      Products.escapeHtml(product.image) +
      '" alt="' +
      Products.escapeHtml(product.name) +
      '">' +
      '  </div>' +
      '  <div class="detail-info-col">' +
      '    <div>' +
      '      <span class="detail-cat">' +
      Products.escapeHtml(product.categoryName) +
      '</span>' +
      '      <h3 class="detail-title">' +
      Products.escapeHtml(product.name) +
      '</h3>' +
      '    </div>' +
      '    <div class="product-meta-row">' +
      '      <span class="detail-price">' +
      Products.formatRupiah(activeSize.price) +
      '</span>' +
      '      <span class="stock-badge ' +
      stockClass +
      '">' +
      stockText +
      '</span>' +
      '    </div>' +
      '    <p class="detail-desc">' +
      Products.escapeHtml(product.description) +
      '</p>' +
      '    <div class="size-selector">' +
      '      <span class="size-label">Pilih Ukuran Kemasan:</span>' +
      '      <div class="size-options">' +
      sizesHtml +
      '      </div>' +
      '    </div>' +
      '    <div class="detail-qty-row">' +
      '      <span>Jumlah Pembelian</span>' +
      '      <div class="qty-stepper">' +
      '        <button type="button" class="qty-btn" id="detailQtyDec" aria-label="Kurangi jumlah">&minus;</button>' +
      '        <span class="qty-value" id="detailQtyVal">' +
      detailState.qty +
      '</span>' +
      '        <button type="button" class="qty-btn" id="detailQtyInc" aria-label="Tambah jumlah">+</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="summary-row total">' +
      '      <span>Total Harga</span>' +
      '      <span>' +
      Products.formatRupiah(subtotal) +
      '</span>' +
      '    </div>' +
      '    <button type="button" class="btn btn-primary btn-lg btn-full" id="detailAddCartBtn" ' +
      (product.stock <= 0 ? 'disabled' : '') +
      '>Tambah ke Keranjang</button>' +
      '  </div>' +
      '</div>';

    container.querySelectorAll('[data-detail-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        detailState.size = btn.getAttribute('data-detail-size');
        Products.setSelectedSize(product.id, detailState.size);
        renderProductDetailDrawer();
      });
    });

    const decBtn = document.getElementById('detailQtyDec');
    const incBtn = document.getElementById('detailQtyInc');
    const addBtn = document.getElementById('detailAddCartBtn');

    if (decBtn) {
      decBtn.addEventListener('click', function () {
        if (detailState.qty > 1) {
          detailState.qty -= 1;
          renderProductDetailDrawer();
        }
      });
    }

    if (incBtn) {
      incBtn.addEventListener('click', function () {
        if (detailState.qty < product.stock) {
          detailState.qty += 1;
          renderProductDetailDrawer();
        } else {
          RasaNusa.Modal.showToast(
            'Maksimal pembelian sesuai stok (' + product.stock + ' pcs).',
            'error'
          );
        }
      });
    }

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        const added = Cart.addItem(product.id, detailState.size, detailState.qty);
        if (added) {
          RasaNusa.Modal.openDrawer('cartDrawer');
        }
      });
    }
  }

  function handleProductGridClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const action = btn.getAttribute('data-action');
    const productId = btn.getAttribute('data-product-id');
    const Products = RasaNusa.Products;
    const Cart = RasaNusa.Cart;

    if (action === 'select-size') {
      const size = btn.getAttribute('data-size');
      Products.setSelectedSize(productId, size);
    } else if (action === 'detail') {
      openProductDetail(productId);
    } else if (action === 'add-cart') {
      const activeSize = Products.getSelectedSize(productId);
      Cart.addItem(productId, activeSize, 1);
    }
  }

  function setupNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    function setMobileMenu(open) {
      if (!hamburgerBtn || !mobileMenu) return;
      hamburgerBtn.classList.toggle('is-active', open);
      hamburgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    if (hamburgerBtn) {
      hamburgerBtn.addEventListener('click', function () {
        const isOpen = mobileMenu.classList.contains('is-open');
        setMobileMenu(!isOpen);
      });
    }

    function setActiveNav(targetId) {
      document.querySelectorAll('[data-nav-target]').forEach(function (link) {
        if (link.classList.contains('brand')) return;
        link.classList.toggle(
          'active',
          link.getAttribute('data-nav-target') === targetId
        );
      });
    }

    document.addEventListener('click', function (e) {
      const navLink = e.target.closest('[data-nav-target]');
      if (!navLink) return;
      const targetId = navLink.getAttribute('data-nav-target');
      setActiveNav(targetId);
      setMobileMenu(false);
    });

    // Sticky shadow & scroll spy
    const sections = ['beranda', 'produk', 'tentang', 'kontak'];
    window.addEventListener(
      'scroll',
      function () {
        if (navbar) {
          navbar.classList.toggle('is-scrolled', window.scrollY > 12);
        }

        const scrollPos = window.scrollY + 140;
        let current = 'beranda';
        sections.forEach(function (secId) {
          const el = document.getElementById(secId);
          if (el && el.offsetTop <= scrollPos) {
            current = secId;
          }
        });
        setActiveNav(current);
      },
      { passive: true }
    );
  }

  function setupEventListeners() {
    const Modal = RasaNusa.Modal;
    const Checkout = RasaNusa.Checkout;

    // Product grid delegations
    const featuredGrid = document.getElementById('featuredGrid');
    const catalogGrid = document.getElementById('catalogGrid');
    if (featuredGrid) featuredGrid.addEventListener('click', handleProductGridClick);
    if (catalogGrid) catalogGrid.addEventListener('click', handleProductGridClick);

    // Category cards click -> filter & scroll to catalog
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (categoriesGrid) {
      categoriesGrid.addEventListener('click', function (e) {
        const card = e.target.closest('[data-category-pick]');
        if (!card) return;
        catalogState.category = card.getAttribute('data-category-pick');
        catalogState.productFilter = 'all';
        const productFilter = document.getElementById('productFilter');
        if (productFilter) productFilter.value = 'all';
        refreshCatalogView();
        scrollToElement('produk');
      });
    }

    // Quick category tabs
    const categoryTabs = document.getElementById('categoryTabs');
    if (categoryTabs) {
      categoryTabs.addEventListener('click', function (e) {
        const tab = e.target.closest('[data-tab-category]');
        if (!tab) return;
        catalogState.category = tab.getAttribute('data-tab-category');
        refreshCatalogView();
      });
    }

    // Toolbar controls
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const productFilter = document.getElementById('productFilter');
    const sortSelect = document.getElementById('sortSelect');
    const resetFilterBtn = document.getElementById('resetFilterBtn');
    const emptyResetBtn = document.getElementById('emptyResetBtn');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        catalogState.search = searchInput.value;
        refreshCatalogView();
      });
    }

    if (categoryFilter) {
      categoryFilter.addEventListener('change', function () {
        catalogState.category = categoryFilter.value;
        refreshCatalogView();
      });
    }

    if (productFilter) {
      productFilter.addEventListener('change', function () {
        catalogState.productFilter = productFilter.value;
        refreshCatalogView();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        catalogState.sort = sortSelect.value;
        refreshCatalogView();
      });
    }

    if (resetFilterBtn) resetFilterBtn.addEventListener('click', resetCatalogFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetCatalogFilters);

    // Home & Section CTA buttons
    const heroShopBtn = document.getElementById('heroShopBtn');
    const heroCategoriesBtn = document.getElementById('heroCategoriesBtn');
    const viewAllFromCatBtn = document.getElementById('viewAllFromCatBtn');
    const viewAllFromFeaturedBtn = document.getElementById('viewAllFromFeaturedBtn');
    const promoFilterBtn = document.getElementById('promoFilterBtn');

    if (heroShopBtn) {
      heroShopBtn.addEventListener('click', function () {
        scrollToElement('kategori');
      });
    }

    if (heroCategoriesBtn) {
      heroCategoriesBtn.addEventListener('click', function () {
        resetCatalogFilters();
        scrollToElement('produk');
      });
    }

    if (viewAllFromCatBtn) {
      viewAllFromCatBtn.addEventListener('click', function () {
        resetCatalogFilters();
        scrollToElement('produk');
      });
    }

    if (viewAllFromFeaturedBtn) {
      viewAllFromFeaturedBtn.addEventListener('click', function () {
        resetCatalogFilters();
        scrollToElement('produk');
      });
    }

    if (promoFilterBtn) {
      promoFilterBtn.addEventListener('click', function () {
        catalogState.category = 'all';
        catalogState.productFilter = 'featured';
        if (productFilter) productFilter.value = 'featured';
        refreshCatalogView();
        scrollToElement('produk');
      });
    }

    // Drawer Triggers
    const openCartBtn = document.getElementById('openCartBtn');
    const footerCartBtn = document.getElementById('footerCartBtn');
    const openOrdersBtn = document.getElementById('openOrdersBtn');
    const mobileOrdersBtn = document.getElementById('mobileOrdersBtn');
    const contactOrderHistoryBtn = document.getElementById('contactOrderHistoryBtn');
    const footerOrdersBtn = document.getElementById('footerOrdersBtn');
    const openTeamBtn = document.getElementById('openTeamBtn');

    if (openCartBtn) {
      openCartBtn.addEventListener('click', function () {
        Modal.openDrawer('cartDrawer');
      });
    }

    if (footerCartBtn) {
      footerCartBtn.addEventListener('click', function () {
        Modal.openDrawer('cartDrawer');
      });
    }

    [openOrdersBtn, mobileOrdersBtn, contactOrderHistoryBtn, footerOrdersBtn].forEach(
      function (btn) {
        if (btn) {
          btn.addEventListener('click', function () {
            Checkout.renderOrders();
            Modal.openDrawer('ordersDrawer');
          });
        }
      }
    );

    if (openTeamBtn) {
      openTeamBtn.addEventListener('click', function () {
        Modal.openDrawer('teamDrawer');
      });
    }
  }

  function setupRevealAnimations() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in global)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    const Products = RasaNusa.Products;

    RasaNusa.Modal.init();
    RasaNusa.Cart.init();
    RasaNusa.Checkout.init();

    Products.renderCategoriesGrid(document.getElementById('categoriesGrid'));
    Products.renderFeaturedGrid(document.getElementById('featuredGrid'));
    refreshCatalogView();

    setupNavigation();
    setupEventListeners();
    setupRevealAnimations();
  });
})(window);
