(function (global) {
  'use strict';

  const RasaNusa = (global.RasaNusa = global.RasaNusa || {});

  const CATEGORIES = [
    {
      id: 'keripik-pisang',
      name: 'Keripik Pisang',
      description: 'Keripik pisang original, manis, dan berbagai varian rasa.',
      image: 'produk_1.png'
    },
    {
      id: 'keripik-singkong',
      name: 'Keripik Singkong',
      description: 'Keripik singkong gurih, balado, dan berbagai varian rasa.',
      image: 'produk_2.png'
    },
    {
      id: 'keripik-ubi',
      name: 'Keripik Ubi',
      description: 'Keripik ubi ungu dan ubi manis dengan tekstur renyah.',
      image: 'produk_3.png'
    },
    {
      id: 'keripik-tempe',
      name: 'Keripik Tempe',
      description: 'Keripik tempe gurih, tipis, dan renyah.',
      image: 'produk_4.png'
    },
    {
      id: 'keripik-pisang-cokelat',
      name: 'Keripik Pisang Cokelat',
      description: 'Keripik pisang dengan lapisan atau rasa cokelat.',
      image: 'produk_5.png'
    },
    {
      id: 'keripik-buah',
      name: 'Keripik Buah',
      description: 'Keripik nangka, apel, atau buah lainnya yang dikeringkan maupun digoreng.',
      image: 'produk_6.png'
    }
  ];

  const PRODUCTS = [
    {
      id: 'rn-pisang-original',
      categoryId: 'keripik-pisang',
      categoryName: 'Keripik Pisang',
      name: 'Keripik Pisang Original Renyah',
      description: 'Irisan pisang kepok pilihan yang digoreng renyah dengan rasa gurih manis alami tanpa pengawet.',
      image: 'produk_1.png',
      stock: 32,
      featured: true,
      taste: 'sweet',
      sizes: [
        { label: '100g', price: 14000 },
        { label: '250g', price: 29000 },
        { label: '500g', price: 54000 }
      ]
    },
    {
      id: 'rn-pisang-madu',
      categoryId: 'keripik-pisang',
      categoryName: 'Keripik Pisang',
      name: 'Keripik Pisang Karamel Madu',
      description: 'Keripik pisang renyah dengan balutan karamel madu nusantara yang manis pas dan wangi.',
      image: 'produk_1.png',
      stock: 18,
      featured: false,
      taste: 'sweet',
      sizes: [
        { label: '100g', price: 16000 },
        { label: '250g', price: 32000 },
        { label: '500g', price: 59000 }
      ]
    },
    {
      id: 'rn-singkong-gurih',
      categoryId: 'keripik-singkong',
      categoryName: 'Keripik Singkong',
      name: 'Keripik Singkong Gurih Bawang',
      description: 'Keripik singkong tipis beraroma bawang putih dan garam laut dengan tekstur renyah di setiap gigitan.',
      image: 'produk_2.png',
      stock: 40,
      featured: true,
      taste: 'savory',
      sizes: [
        { label: '100g', price: 12000 },
        { label: '250g', price: 24000 },
        { label: '500g', price: 45000 }
      ]
    },
    {
      id: 'rn-singkong-balado',
      categoryId: 'keripik-singkong',
      categoryName: 'Keripik Singkong',
      name: 'Keripik Singkong Balado Pedas Manis',
      description: 'Bumbu cabai merah balado khas nusantara yang melapisi keripik singkong renyah.',
      image: 'produk_2.png',
      stock: 22,
      featured: false,
      taste: 'savory',
      sizes: [
        { label: '100g', price: 13500 },
        { label: '250g', price: 27000 },
        { label: '500g', price: 50000 }
      ]
    },
    {
      id: 'rn-ubi-ungu',
      categoryId: 'keripik-ubi',
      categoryName: 'Keripik Ubi',
      name: 'Keripik Ubi Ungu Pilihan',
      description: 'Dibuat dari ubi ungu segar dengan warna alami menarik, rasa manis lembut, dan kerenyahan tahan lama.',
      image: 'produk_3.png',
      stock: 26,
      featured: true,
      taste: 'sweet',
      sizes: [
        { label: '100g', price: 15000 },
        { label: '250g', price: 30000 },
        { label: '500g', price: 56000 }
      ]
    },
    {
      id: 'rn-ubi-madu',
      categoryId: 'keripik-ubi',
      categoryName: 'Keripik Ubi',
      name: 'Keripik Ubi Madu Cilembu',
      description: 'Irisan tipis ubi madu dengan cita rasa manis legit alami dan tekstur ekstra garing.',
      image: 'produk_3.png',
      stock: 14,
      featured: false,
      taste: 'sweet',
      sizes: [
        { label: '100g', price: 16500 },
        { label: '250g', price: 33000 },
        { label: '500g', price: 61000 }
      ]
    },
    {
      id: 'rn-tempe-original',
      categoryId: 'keripik-tempe',
      categoryName: 'Keripik Tempe',
      name: 'Keripik Tempe Gurih Daun Jeruk',
      description: 'Tempe kedelai pilihan diiris tipis, dibalut tepung rempah ketumbar dan daun jeruk yang harum.',
      image: 'produk_4.png',
      stock: 35,
      featured: true,
      taste: 'savory',
      sizes: [
        { label: '100g', price: 14500 },
        { label: '250g', price: 29500 },
        { label: '500g', price: 55000 }
      ]
    },
    {
      id: 'rn-tempe-pedas',
      categoryId: 'keripik-tempe',
      categoryName: 'Keripik Tempe',
      name: 'Keripik Tempe Pedas Rempah',
      description: 'Perpaduan gurihnya tempe renyah dengan sensasi pedas hangat lada dan cabai pilihan.',
      image: 'produk_4.png',
      stock: 12,
      featured: false,
      taste: 'savory',
      sizes: [
        { label: '100g', price: 15500 },
        { label: '250g', price: 31000 },
        { label: '500g', price: 58000 }
      ]
    },
    {
      id: 'rn-pisang-cokelat-lumer',
      categoryId: 'keripik-pisang-cokelat',
      categoryName: 'Keripik Pisang Cokelat',
      name: 'Keripik Pisang Cokelat Premium',
      description: 'Keripik pisang renyah berbalut cokelat hitam pekat yang manis legit dan tidak mudah lengket.',
      image: 'produk_5.png',
      stock: 28,
      featured: true,
      taste: 'sweet',
      sizes: [
        { label: '100g', price: 18000 },
        { label: '250g', price: 36000 },
        { label: '500g', price: 68000 }
      ]
    },
    {
      id: 'rn-pisang-cokelat-susu',
      categoryId: 'keripik-pisang-cokelat',
      categoryName: 'Keripik Pisang Cokelat',
      name: 'Keripik Pisang Cokelat Susu',
      description: 'Lapisan cokelat susu lembut di atas irisan keripik pisang kepok pilihan favorit semua usia.',
      image: 'produk_5.png',
      stock: 19,
      featured: false,
      taste: 'sweet',
      sizes: [
        { label: '100g', price: 18500 },
        { label: '250g', price: 37000 },
        { label: '500g', price: 70000 }
      ]
    },
    {
      id: 'rn-buah-nangka',
      categoryId: 'keripik-buah',
      categoryName: 'Keripik Buah',
      name: 'Keripik Buah Nangka & Apel',
      description: 'Buah nangka dan apel segar yang diproses dengan teknik pengeringan vakum sehingga tetap renyah dan harum.',
      image: 'produk_6.png',
      stock: 20,
      featured: true,
      taste: 'sweet',
      sizes: [
        { label: '100g', price: 22000 },
        { label: '250g', price: 45000 },
        { label: '500g', price: 85000 }
      ]
    },
    {
      id: 'rn-buah-mix',
      categoryId: 'keripik-buah',
      categoryName: 'Keripik Buah',
      name: 'Keripik Buah Tropis Campur',
      description: 'Kombinasi keripik nangka, apel, dan salak renyah tanpa tambahan pemanis buatan.',
      image: 'produk_6.png',
      stock: 10,
      featured: false,
      taste: 'sweet',
      sizes: [
        { label: '100g', price: 24000 },
        { label: '250g', price: 48000 },
        { label: '500g', price: 90000 }
      ]
    }
  ];

  // Track currently selected size per product card
  const selectedSizes = {};
  PRODUCTS.forEach(function (p) {
    selectedSizes[p.id] = p.sizes[0].label;
  });

  function formatRupiah(amount) {
    return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProductById(productId) {
    return PRODUCTS.find(function (p) {
      return p.id === productId;
    }) || null;
  }

  function getSizeOption(product, sizeLabel) {
    if (!product || !product.sizes || !product.sizes.length) {
      return null;
    }
    return (
      product.sizes.find(function (s) {
        return s.label === sizeLabel;
      }) || product.sizes[0]
    );
  }

  function getBasePrice(product) {
    return product.sizes[0].price;
  }

  function filterAndSortProducts(state) {
    const query = (state.search || '').trim().toLowerCase();
    const category = state.category || 'all';
    const productFilter = state.productFilter || 'all';
    const sortBy = state.sort || 'default';

    let list = PRODUCTS.filter(function (item) {
      if (category !== 'all' && item.categoryId !== category) {
        return false;
      }

      if (productFilter === 'featured' && !item.featured) return false;
      if (productFilter === 'sweet' && item.taste !== 'sweet') return false;
      if (productFilter === 'savory' && item.taste !== 'savory') return false;
      if (productFilter === 'instock' && item.stock <= 15) return false;

      if (query) {
        const haystack = (
          item.name + ' ' + item.categoryName + ' ' + item.description
        ).toLowerCase();
        if (haystack.indexOf(query) === -1) {
          return false;
        }
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      list = list.slice().sort(function (a, b) {
        return getBasePrice(a) - getBasePrice(b);
      });
    } else if (sortBy === 'price-desc') {
      list = list.slice().sort(function (a, b) {
        return getBasePrice(b) - getBasePrice(a);
      });
    } else if (sortBy === 'name-asc') {
      list = list.slice().sort(function (a, b) {
        return a.name.localeCompare(b.name, 'id');
      });
    }

    return list;
  }

  function buildProductCardHtml(product) {
    const activeSizeLabel = selectedSizes[product.id] || product.sizes[0].label;
    const activeSizeObj = getSizeOption(product, activeSizeLabel);
    const stockClass = product.stock <= 0 ? 'is-out' : product.stock <= 15 ? 'is-low' : '';
    const stockText =
      product.stock <= 0 ? 'Stok Habis' : 'Stok: ' + product.stock + ' pcs';

    const sizeButtonsHtml = product.sizes
      .map(function (sz) {
        const activeClass = sz.label === activeSizeObj.label ? 'active' : '';
        return (
          '<button type="button" class="size-btn ' +
          activeClass +
          '" data-action="select-size" data-product-id="' +
          escapeHtml(product.id) +
          '" data-size="' +
          escapeHtml(sz.label) +
          '">' +
          escapeHtml(sz.label) +
          '</button>'
        );
      })
      .join('');

    const featuredBadge = product.featured
      ? '<span class="product-featured-tag">Unggulan</span>'
      : '';

    return (
      '<article class="product-card" data-product-card="' +
      escapeHtml(product.id) +
      '">' +
      '  <div class="product-img-wrap">' +
      '    <span class="product-category-tag">' +
      escapeHtml(product.categoryName) +
      '</span>' +
      featuredBadge +
      '    <img src="' +
      escapeHtml(product.image) +
      '" alt="' +
      escapeHtml(product.name) +
      '" class="product-img" loading="lazy">' +
      '  </div>' +
      '  <div class="product-body">' +
      '    <h3 class="product-name">' +
      escapeHtml(product.name) +
      '</h3>' +
      '    <p class="product-desc">' +
      escapeHtml(product.description) +
      '</p>' +
      '    <div class="product-meta-row">' +
      '      <span class="product-price" data-price-display="' +
      escapeHtml(product.id) +
      '">' +
      formatRupiah(activeSizeObj.price) +
      '</span>' +
      '      <span class="stock-badge ' +
      stockClass +
      '">' +
      stockText +
      '</span>' +
      '    </div>' +
      '    <div class="size-selector">' +
      '      <span class="size-label">Pilihan Ukuran:</span>' +
      '      <div class="size-options">' +
      sizeButtonsHtml +
      '      </div>' +
      '    </div>' +
      '    <div class="product-actions">' +
      '      <button type="button" class="btn btn-outline btn-sm" data-action="detail" data-product-id="' +
      escapeHtml(product.id) +
      '">Detail Produk</button>' +
      '      <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-product-id="' +
      escapeHtml(product.id) +
      '" ' +
      (product.stock <= 0 ? 'disabled' : '') +
      '>+ Keranjang</button>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  function renderCategoriesGrid(containerEl) {
    if (!containerEl) return;
    containerEl.innerHTML = CATEGORIES.map(function (cat) {
      return (
        '<button type="button" class="category-card" data-category-pick="' +
        escapeHtml(cat.id) +
        '">' +
        '  <div class="category-card-img-wrap">' +
        '    <img src="' +
        escapeHtml(cat.image) +
        '" alt="' +
        escapeHtml(cat.name) +
        '" class="category-card-img" loading="lazy">' +
        '  </div>' +
        '  <div class="category-card-body">' +
        '    <h3 class="category-card-title">' +
        escapeHtml(cat.name) +
        '</h3>' +
        '    <p class="category-card-desc">' +
        escapeHtml(cat.description) +
        '</p>' +
        '    <span class="category-card-link">Lihat Produk &rarr;</span>' +
        '  </div>' +
        '</button>'
      );
    }).join('');
  }

  function renderCategorySelectAndTabs(selectEl, tabsEl, activeCategory) {
    if (selectEl) {
      const options = ['<option value="all">Semua Kategori</option>'].concat(
        CATEGORIES.map(function (cat) {
          return (
            '<option value="' +
            escapeHtml(cat.id) +
            '">' +
            escapeHtml(cat.name) +
            '</option>'
          );
        })
      );
      selectEl.innerHTML = options.join('');
      selectEl.value = activeCategory || 'all';
    }

    if (tabsEl) {
      const allBtn =
        '<button type="button" role="tab" class="category-tab ' +
        (activeCategory === 'all' ? 'active' : '') +
        '" data-tab-category="all">Semua</button>';
      const catBtns = CATEGORIES.map(function (cat) {
        return (
          '<button type="button" role="tab" class="category-tab ' +
          (activeCategory === cat.id ? 'active' : '') +
          '" data-tab-category="' +
          escapeHtml(cat.id) +
          '">' +
          escapeHtml(cat.name) +
          '</button>'
        );
      });
      tabsEl.innerHTML = [allBtn].concat(catBtns).join('');
    }
  }

  function renderFeaturedGrid(containerEl) {
    if (!containerEl) return;
    const featured = PRODUCTS.filter(function (p) {
      return p.featured;
    });
    containerEl.innerHTML = featured.map(buildProductCardHtml).join('');
  }

  function renderCatalogGrid(containerEl, emptyEl, countEl, state) {
    if (!containerEl) return;
    const filtered = filterAndSortProducts(state);

    if (countEl) {
      countEl.textContent = 'Menampilkan ' + filtered.length + ' produk';
    }

    if (!filtered.length) {
      containerEl.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }

    if (emptyEl) emptyEl.classList.add('hidden');
    containerEl.innerHTML = filtered.map(buildProductCardHtml).join('');
  }

  function setSelectedSize(productId, sizeLabel) {
    const product = getProductById(productId);
    if (!product) return;
    const sizeObj = getSizeOption(product, sizeLabel);
    selectedSizes[productId] = sizeObj.label;

    // Update all matching product cards on the page (featured + catalog)
    const cards = document.querySelectorAll('[data-product-card="' + productId + '"]');
    cards.forEach(function (card) {
      const priceEl = card.querySelector('[data-price-display="' + productId + '"]');
      if (priceEl) {
        priceEl.textContent = formatRupiah(sizeObj.price);
      }
      const sizeBtns = card.querySelectorAll('[data-action="select-size"]');
      sizeBtns.forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-size') === sizeObj.label);
      });
    });
  }

  function getSelectedSize(productId) {
    return selectedSizes[productId] || (getProductById(productId) && getProductById(productId).sizes[0].label);
  }

  RasaNusa.Products = {
    CATEGORIES: CATEGORIES,
    PRODUCTS: PRODUCTS,
    formatRupiah: formatRupiah,
    escapeHtml: escapeHtml,
    getProductById: getProductById,
    getSizeOption: getSizeOption,
    setSelectedSize: setSelectedSize,
    getSelectedSize: getSelectedSize,
    renderCategoriesGrid: renderCategoriesGrid,
    renderCategorySelectAndTabs: renderCategorySelectAndTabs,
    renderFeaturedGrid: renderFeaturedGrid,
    renderCatalogGrid: renderCatalogGrid
  };
})(window);
