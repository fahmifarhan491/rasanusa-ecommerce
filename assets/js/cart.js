(function (global) {
  'use strict';

  const RasaNusa = (global.RasaNusa = global.RasaNusa || {});
  const CART_STORAGE_KEY = 'rasanusa_cart';

  let cartItems = [];

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      cartItems = Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      cartItems = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (err) {
      // Ignore storage quota errors cleanly
    }
  }

  function getTotalQtyForProduct(productId) {
    return cartItems.reduce(function (sum, item) {
      return item.productId === productId ? sum + item.quantity : sum;
    }, 0);
  }

  function addItem(productId, sizeLabel, qty) {
    const Products = RasaNusa.Products;
    const Modal = RasaNusa.Modal;
    const product = Products.getProductById(productId);
    if (!product) return false;

    const addQty = Math.max(1, parseInt(qty, 10) || 1);
    const sizeObj = Products.getSizeOption(product, sizeLabel);
    const currentTotalForProduct = getTotalQtyForProduct(productId);

    if (product.stock <= 0) {
      Modal.showToast('Maaf, stok produk sedang habis.', 'error');
      return false;
    }

    if (currentTotalForProduct + addQty > product.stock) {
      Modal.showToast(
        'Stok ' + product.name + ' tersisa ' + product.stock + ' pcs.',
        'error'
      );
      return false;
    }

    const key = product.id + '__' + sizeObj.label;
    const existing = cartItems.find(function (item) {
      return item.key === key;
    });

    if (existing) {
      existing.quantity += addQty;
      existing.price = sizeObj.price;
    } else {
      cartItems.push({
        key: key,
        productId: product.id,
        name: product.name,
        image: product.image,
        size: sizeObj.label,
        price: sizeObj.price,
        quantity: addQty
      });
    }

    saveCart();
    renderCart();
    Modal.showToast(
      product.name + ' (' + sizeObj.label + ') ditambahkan ke keranjang.',
      'success'
    );
    return true;
  }

  function updateQuantity(key, delta) {
    const Products = RasaNusa.Products;
    const Modal = RasaNusa.Modal;
    const idx = cartItems.findIndex(function (item) {
      return item.key === key;
    });
    if (idx === -1) return;

    const item = cartItems[idx];
    const nextQty = item.quantity + delta;

    if (nextQty <= 0) {
      cartItems.splice(idx, 1);
      saveCart();
      renderCart();
      Modal.showToast(item.name + ' dihapus dari keranjang.', 'success');
      return;
    }

    const product = Products.getProductById(item.productId);
    if (product && delta > 0) {
      const totalForProduct = getTotalQtyForProduct(item.productId);
      if (totalForProduct + delta > product.stock) {
        Modal.showToast(
          'Jumlah melebihi stok tersedia (' + product.stock + ' pcs).',
          'error'
        );
        return;
      }
    }

    item.quantity = nextQty;
    saveCart();
    renderCart();
  }

  function removeItem(key) {
    const Modal = RasaNusa.Modal;
    const target = cartItems.find(function (item) {
      return item.key === key;
    });
    cartItems = cartItems.filter(function (item) {
      return item.key !== key;
    });
    saveCart();
    renderCart();
    if (target) {
      Modal.showToast(target.name + ' dihapus dari keranjang.', 'success');
    }
  }

  function clearCart() {
    cartItems = [];
    saveCart();
    renderCart();
  }

  function getItems() {
    return cartItems.slice();
  }

  function getTotalCount() {
    return cartItems.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);
  }

  function getSubtotal() {
    return cartItems.reduce(function (sum, item) {
      return sum + item.price * item.quantity;
    }, 0);
  }

  function renderCart() {
    const Products = RasaNusa.Products;
    const badgeEl = document.getElementById('cartBadge');
    const bodyEl = document.getElementById('cartDrawerBody');
    const footerEl = document.getElementById('cartDrawerFooter');

    const totalCount = getTotalCount();
    const subtotal = getSubtotal();

    if (badgeEl) {
      badgeEl.textContent = String(totalCount);
    }

    if (!bodyEl || !footerEl) return;

    if (!cartItems.length) {
      bodyEl.innerHTML =
        '<div class="cart-empty">' +
        '  <p><strong>Keranjang belanja Anda masih kosong.</strong></p>' +
        '  <p>Silakan pilih camilan tradisional favorit Anda dari katalog RasaNusa.</p>' +
        '  <button type="button" class="btn btn-primary" id="cartStartShoppingBtn">Belanja Sekarang</button>' +
        '</div>';

      footerEl.innerHTML = '';

      const startBtn = document.getElementById('cartStartShoppingBtn');
      if (startBtn) {
        startBtn.addEventListener('click', function () {
          RasaNusa.Modal.closeAll();
          const catalogSection = document.getElementById('produk');
          if (catalogSection) {
            catalogSection.scrollIntoView({ behavior: 'smooth' });
          }
        });
      }
      return;
    }

    bodyEl.innerHTML =
      '<div class="cart-list">' +
      cartItems
        .map(function (item) {
          const itemSubtotal = item.price * item.quantity;
          return (
            '<div class="cart-item" data-cart-key="' +
            Products.escapeHtml(item.key) +
            '">' +
            '  <img src="' +
            Products.escapeHtml(item.image) +
            '" alt="' +
            Products.escapeHtml(item.name) +
            '" class="cart-item-img">' +
            '  <div class="cart-item-info">' +
            '    <div class="cart-item-head">' +
            '      <h4 class="cart-item-name">' +
            Products.escapeHtml(item.name) +
            '</h4>' +
            '      <button type="button" class="btn btn-danger-outline" data-cart-action="remove" data-cart-key="' +
            Products.escapeHtml(item.key) +
            '" aria-label="Hapus produk">Hapus</button>' +
            '    </div>' +
            '    <span class="cart-item-size">Ukuran: ' +
            Products.escapeHtml(item.size) +
            ' &bull; ' +
            Products.formatRupiah(item.price) +
            '</span>' +
            '    <div class="cart-item-bottom">' +
            '      <div class="qty-stepper">' +
            '        <button type="button" class="qty-btn" data-cart-action="dec" data-cart-key="' +
            Products.escapeHtml(item.key) +
            '" aria-label="Kurangi jumlah">&minus;</button>' +
            '        <span class="qty-value">' +
            item.quantity +
            '</span>' +
            '        <button type="button" class="qty-btn" data-cart-action="inc" data-cart-key="' +
            Products.escapeHtml(item.key) +
            '" aria-label="Tambah jumlah">+</button>' +
            '      </div>' +
            '      <span class="cart-item-price">' +
            Products.formatRupiah(itemSubtotal) +
            '</span>' +
            '    </div>' +
            '  </div>' +
            '</div>'
          );
        })
        .join('') +
      '</div>';

    footerEl.innerHTML =
      '<div class="cart-summary-rows">' +
      '  <div class="summary-row">' +
      '    <span>Total Item</span>' +
      '    <strong>' +
      totalCount +
      ' pcs</strong>' +
      '  </div>' +
      '  <div class="summary-row">' +
      '    <span>Subtotal</span>' +
      '    <strong>' +
      Products.formatRupiah(subtotal) +
      '</strong>' +
      '  </div>' +
      '  <div class="summary-row total">' +
      '    <span>Total Belanja</span>' +
      '    <span>' +
      Products.formatRupiah(subtotal) +
      '</span>' +
      '  </div>' +
      '</div>' +
      '<button type="button" class="btn btn-primary btn-full btn-lg" id="proceedCheckoutBtn">Checkout</button>';

    const checkoutBtn = document.getElementById('proceedCheckoutBtn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', function () {
        if (RasaNusa.Checkout) {
          RasaNusa.Checkout.openCheckout();
        }
      });
    }
  }

  function init() {
    loadCart();
    renderCart();

    const bodyEl = document.getElementById('cartDrawerBody');
    if (bodyEl) {
      bodyEl.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-cart-action]');
        if (!btn) return;
        const action = btn.getAttribute('data-cart-action');
        const key = btn.getAttribute('data-cart-key');
        if (action === 'inc') updateQuantity(key, 1);
        else if (action === 'dec') updateQuantity(key, -1);
        else if (action === 'remove') removeItem(key);
      });
    }
  }

  RasaNusa.Cart = {
    init: init,
    addItem: addItem,
    updateQuantity: updateQuantity,
    removeItem: removeItem,
    clearCart: clearCart,
    getItems: getItems,
    getTotalCount: getTotalCount,
    getSubtotal: getSubtotal,
    renderCart: renderCart
  };
})(window);
