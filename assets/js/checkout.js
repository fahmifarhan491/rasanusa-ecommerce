(function (global) {
  'use strict';

  const RasaNusa = (global.RasaNusa = global.RasaNusa || {});
  const ORDERS_STORAGE_KEY = 'rasanusa_orders';
  const WA_BUSINESS_NUMBER = '6282189122546';

  let orders = [];

  function loadOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      orders = Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      orders = [];
    }
  }

  function saveOrders() {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (err) {
      // Ignore storage error cleanly
    }
  }

  function getShippingInfo() {
    const selectEl = document.getElementById('shippingMethod');
    if (!selectEl || !selectEl.value) {
      return { value: '', label: 'Belum dipilih', cost: 0 };
    }
    const opt = selectEl.options[selectEl.selectedIndex];
    const cost = parseInt(opt.getAttribute('data-cost'), 10) || 0;
    const label = opt.getAttribute('data-label') || opt.textContent;
    return { value: selectEl.value, label: label, cost: cost };
  }

  function renderCheckoutSummary() {
    const Products = RasaNusa.Products;
    const Cart = RasaNusa.Cart;
    const itemsEl = document.getElementById('checkoutSummaryItems');
    const totalsEl = document.getElementById('checkoutTotals');
    if (!itemsEl || !totalsEl) return;

    const items = Cart.getItems();
    const subtotal = Cart.getSubtotal();
    const shipping = getShippingInfo();
    const grandTotal = subtotal + shipping.cost;

    if (!items.length) {
      itemsEl.innerHTML = '<p>Keranjang kosong.</p>';
      totalsEl.innerHTML = '';
      return;
    }

    itemsEl.innerHTML = items
      .map(function (item) {
        return (
          '<div class="checkout-item-row">' +
          '  <div>' +
          '    <strong>' +
          Products.escapeHtml(item.name) +
          '</strong>' +
          '    <div>Ukuran: ' +
          Products.escapeHtml(item.size) +
          ' &bull; Jumlah: ' +
          item.quantity +
          '</div>' +
          '  </div>' +
          '  <strong>' +
          Products.formatRupiah(item.price * item.quantity) +
          '</strong>' +
          '</div>'
        );
      })
      .join('');

    totalsEl.innerHTML =
      '<div class="summary-row">' +
      '  <span>Subtotal Produk</span>' +
      '  <strong>' +
      Products.formatRupiah(subtotal) +
      '</strong>' +
      '</div>' +
      '<div class="summary-row">' +
      '  <span>Ongkos Kirim (' +
      Products.escapeHtml(shipping.label) +
      ')</span>' +
      '  <strong>' +
      (shipping.value ? Products.formatRupiah(shipping.cost) : 'Rp 0') +
      '</strong>' +
      '</div>' +
      '<div class="summary-row total">' +
      '  <span>Total Pembayaran</span>' +
      '  <span>' +
      Products.formatRupiah(grandTotal) +
      '</span>' +
      '</div>';
  }

  function openCheckout() {
    const Cart = RasaNusa.Cart;
    const Modal = RasaNusa.Modal;
    if (!Cart.getItems().length) {
      Modal.showToast('Keranjang masih kosong. Tambahkan produk terlebih dahulu.', 'error');
      return;
    }
    clearErrors();
    renderCheckoutSummary();
    Modal.openDrawer('checkoutDrawer');
  }

  function setFieldError(id, message) {
    const inputEl = document.getElementById(id);
    const errEl = document.getElementById('err-' + id);
    if (inputEl) {
      inputEl.classList.toggle('is-invalid', Boolean(message));
    }
    if (errEl) {
      errEl.textContent = message || '';
    }
  }

  function clearErrors() {
    const fields = [
      'custName',
      'custPhone',
      'custAddress',
      'custDistrict',
      'custCity',
      'custProvince',
      'custPostal',
      'shippingMethod'
    ];
    fields.forEach(function (id) {
      setFieldError(id, '');
    });
  }

  function validateForm() {
    clearErrors();
    let isValid = true;
    let firstInvalid = null;

    function fail(id, msg) {
      setFieldError(id, msg);
      isValid = false;
      if (!firstInvalid) {
        firstInvalid = document.getElementById(id);
      }
    }

    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const address = document.getElementById('custAddress').value.trim();
    const district = document.getElementById('custDistrict').value.trim();
    const city = document.getElementById('custCity').value.trim();
    const province = document.getElementById('custProvince').value.trim();
    const postal = document.getElementById('custPostal').value.trim();
    const notes = document.getElementById('custNotes').value.trim();
    const shipping = getShippingInfo();

    if (name.length < 2) fail('custName', 'Nama lengkap wajib diisi (minimal 2 karakter).');

    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^(\+?62|0)[0-9]{8,14}$/.test(cleanPhone)) {
      fail('custPhone', 'Masukkan nomor WhatsApp yang valid (contoh: 081234567890).');
    }

    if (address.length < 5) fail('custAddress', 'Alamat lengkap wajib diisi.');
    if (!district) fail('custDistrict', 'Kecamatan wajib diisi.');
    if (!city) fail('custCity', 'Kota/Kabupaten wajib diisi.');
    if (!province) fail('custProvince', 'Provinsi wajib diisi.');
    if (!/^[0-9]{5}$/.test(postal)) fail('custPostal', 'Kode pos harus terdiri dari 5 digit angka.');
    if (!shipping.value) fail('shippingMethod', 'Silakan pilih metode pengiriman.');

    if (firstInvalid) {
      firstInvalid.focus();
    }

    return {
      isValid: isValid,
      data: {
        name: name,
        phone: phone,
        address: address,
        district: district,
        city: city,
        province: province,
        postal: postal,
        notes: notes || '-',
        shipping: shipping
      }
    };
  }

  function generateOrderNumber() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const seq = String(orders.length + 1).padStart(3, '0');
    return 'RN-' + y + m + d + '-' + seq;
  }

  function formatOrderDate(dateObj) {
    return dateObj.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function buildWhatsAppMessage(customer, items, subtotal, shippingCost, total) {
    const Products = RasaNusa.Products;
    const itemLines = items
      .map(function (item, idx) {
        const lineTotal = item.price * item.quantity;
        return (
          idx +
          1 +
          '. ' +
          item.name +
          ' | Ukuran: ' +
          item.size +
          ' | Jumlah: ' +
          item.quantity +
          ' | Harga: ' +
          Products.formatRupiah(lineTotal)
        );
      })
      .join('\n');

    return (
      'PESANAN BARU - RASANUSA\n\n' +
      'Nama Pelanggan: ' + customer.name + '\n' +
      'Nomor WhatsApp: ' + customer.phone + '\n' +
      'Alamat: ' + customer.address + '\n' +
      'Kecamatan: ' + customer.district + '\n' +
      'Kota/Kabupaten: ' + customer.city + '\n' +
      'Provinsi: ' + customer.province + '\n' +
      'Kode Pos: ' + customer.postal + '\n\n' +
      'DETAIL PESANAN:\n\n' +
      itemLines + '\n\n' +
      'Subtotal: ' + Products.formatRupiah(subtotal) + '\n' +
      'Ongkos Kirim: ' + Products.formatRupiah(shippingCost) + ' (' + customer.shipping.label + ')\n' +
      'Total Pembayaran: ' + Products.formatRupiah(total) + '\n\n' +
      'Catatan: ' + customer.notes
    );
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const Cart = RasaNusa.Cart;
    const Modal = RasaNusa.Modal;
    const items = Cart.getItems();

    if (!items.length) {
      Modal.showToast('Keranjang Anda kosong.', 'error');
      return;
    }

    const validation = validateForm();
    if (!validation.isValid) {
      Modal.showToast('Mohon lengkapi seluruh data wajib pada formulir checkout.', 'error');
      return;
    }

    const customer = validation.data;
    const subtotal = Cart.getSubtotal();
    const shippingCost = customer.shipping.cost;
    const total = subtotal + shippingCost;

    const waMessage = buildWhatsAppMessage(customer, items, subtotal, shippingCost, total);
    const waUrl =
      'https://wa.me/' +
      WA_BUSINESS_NUMBER +
      '?text=' +
      encodeURIComponent(waMessage);

    // Open WhatsApp
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    // Save order to LocalStorage
    const newOrder = {
      orderNumber: generateOrderNumber(),
      customerName: customer.name,
      customerPhone: customer.phone,
      addressSummary:
        customer.address +
        ', Kec. ' +
        customer.district +
        ', ' +
        customer.city +
        ', ' +
        customer.province +
        ' ' +
        customer.postal,
      orderDate: formatOrderDate(new Date()),
      items: items.map(function (it) {
        return {
          name: it.name,
          size: it.size,
          quantity: it.quantity,
          price: it.price
        };
      }),
      shippingLabel: customer.shipping.label,
      shippingCost: shippingCost,
      subtotal: subtotal,
      total: total,
      notes: customer.notes,
      status: 'Menunggu Konfirmasi',
      waUrl: waUrl
    };

    orders.unshift(newOrder);
    saveOrders();
    renderOrders();

    // Empty cart and reset form after order starts
    Cart.clearCart();
    e.target.reset();
    clearErrors();

    Modal.showToast(
      'Pesanan ' + newOrder.orderNumber + ' berhasil dibuat! Mengarahkan ke WhatsApp.',
      'success'
    );
    Modal.openDrawer('ordersDrawer');
  }

  function renderOrders() {
    const Products = RasaNusa.Products;
    const badgeEl = document.getElementById('ordersBadge');
    const mobileBadgeEl = document.getElementById('mobileOrdersBadge');
    const bodyEl = document.getElementById('ordersDrawerBody');

    if (badgeEl) badgeEl.textContent = String(orders.length);
    if (mobileBadgeEl) mobileBadgeEl.textContent = String(orders.length);
    if (!bodyEl) return;

    if (!orders.length) {
      bodyEl.innerHTML =
        '<div class="cart-empty">' +
        '  <p><strong>Belum ada riwayat pesanan.</strong></p>' +
        '  <p>Pesanan yang Anda buat melalui checkout akan tersimpan di sini.</p>' +
        '  <button type="button" class="btn btn-primary" id="ordersShopBtn">Mulai Belanja</button>' +
        '</div>';

      const shopBtn = document.getElementById('ordersShopBtn');
      if (shopBtn) {
        shopBtn.addEventListener('click', function () {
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
      '<div class="orders-list">' +
      orders
        .map(function (order) {
          const itemsHtml = order.items
            .map(function (it) {
              return (
                '<li>' +
                Products.escapeHtml(it.name) +
                ' (' +
                Products.escapeHtml(it.size) +
                ') &times; ' +
                it.quantity +
                ' &mdash; <strong>' +
                Products.formatRupiah(it.price * it.quantity) +
                '</strong></li>'
              );
            })
            .join('');

          return (
            '<article class="order-card">' +
            '  <div class="order-card-head">' +
            '    <div>' +
            '      <div class="order-id">' +
            Products.escapeHtml(order.orderNumber) +
            '</div>' +
            '      <div class="order-date">' +
            Products.escapeHtml(order.orderDate) +
            '</div>' +
            '    </div>' +
            '    <span class="order-status">' +
            Products.escapeHtml(order.status) +
            '</span>' +
            '  </div>' +
            '  <div><strong>Pemesan:</strong> ' +
            Products.escapeHtml(order.customerName) +
            ' (' +
            Products.escapeHtml(order.customerPhone) +
            ')</div>' +
            '  <ul class="order-items-mini">' +
            itemsHtml +
            '  </ul>' +
            '  <div class="order-card-foot">' +
            '    <span>Total Pembayaran</span>' +
            '    <span>' +
            Products.formatRupiah(order.total) +
            '</span>' +
            '  </div>' +
            '  <a href="' +
            Products.escapeHtml(order.waUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm btn-full">Kirim Ulang ke WhatsApp</a>' +
            '</article>'
          );
        })
        .join('') +
      '</div>';
  }

  function init() {
    loadOrders();
    renderOrders();

    const shippingEl = document.getElementById('shippingMethod');
    if (shippingEl) {
      shippingEl.addEventListener('change', function () {
        setFieldError('shippingMethod', '');
        renderCheckoutSummary();
      });
    }

    const formEl = document.getElementById('checkoutForm');
    if (formEl) {
      formEl.addEventListener('submit', handleCheckoutSubmit);
    }

    const backBtn = document.getElementById('backToCartBtn');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        RasaNusa.Modal.openDrawer('cartDrawer');
      });
    }
  }

  RasaNusa.Checkout = {
    init: init,
    openCheckout: openCheckout,
    renderCheckoutSummary: renderCheckoutSummary,
    renderOrders: renderOrders,
    getOrders: function () {
      return orders.slice();
    }
  };
})(window);
