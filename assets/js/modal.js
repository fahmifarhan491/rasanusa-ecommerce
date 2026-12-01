(function (global) {
  'use strict';

  const RasaNusa = (global.RasaNusa = global.RasaNusa || {});

  let activeDrawerId = null;
  let overlayEl = null;
  let toastContainerEl = null;

  function init() {
    overlayEl = document.getElementById('drawerOverlay');
    toastContainerEl = document.getElementById('toastContainer');

    if (overlayEl) {
      overlayEl.addEventListener('click', closeAll);
    }

    document.addEventListener('click', function (e) {
      const closeBtn = e.target.closest('[data-close-drawer]');
      if (closeBtn) {
        closeAll();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && activeDrawerId) {
        closeAll();
      }
    });
  }

  function openDrawer(drawerId) {
    const target = document.getElementById(drawerId);
    if (!target) return;

    // Close any open drawer first to prevent modal conflicts
    document.querySelectorAll('.drawer.is-open').forEach(function (el) {
      if (el.id !== drawerId) {
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
      }
    });

    activeDrawerId = drawerId;
    if (overlayEl) {
      overlayEl.classList.add('is-active');
      overlayEl.setAttribute('aria-hidden', 'false');
    }

    target.classList.add('is-open');
    target.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
  }

  function closeAll() {
    document.querySelectorAll('.drawer.is-open').forEach(function (el) {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    });

    if (overlayEl) {
      overlayEl.classList.remove('is-active');
      overlayEl.setAttribute('aria-hidden', 'true');
    }

    document.body.classList.remove('drawer-open');
    activeDrawerId = null;
  }

  function showToast(message, type) {
    if (!toastContainerEl) return;

    const toast = document.createElement('div');
    toast.className = 'toast ' + (type === 'error' ? 'is-error' : 'is-success');

    const textSpan = document.createElement('span');
    textSpan.textContent = message;

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-icon';
    closeBtn.style.width = '26px';
    closeBtn.style.height = '26px';
    closeBtn.style.fontSize = '1rem';
    closeBtn.setAttribute('aria-label', 'Tutup notifikasi');
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', function () {
      toast.remove();
    });

    toast.appendChild(textSpan);
    toast.appendChild(closeBtn);
    toastContainerEl.appendChild(toast);

    setTimeout(function () {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 3400);
  }

  RasaNusa.Modal = {
    init: init,
    openDrawer: openDrawer,
    closeAll: closeAll,
    showToast: showToast,
    getActiveDrawerId: function () {
      return activeDrawerId;
    }
  };
})(window);
