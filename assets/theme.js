(() => {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      menu.hidden = expanded;
    });
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
      }
    });
  }

  document.querySelectorAll('[data-copy-code]').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.dataset.copyCode || '';
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
        const previous = button.textContent;
        button.textContent = 'Copié !';
        window.setTimeout(() => { button.textContent = previous; }, 1800);
      } catch (_) {
        button.textContent = code;
      }
    });
  });

  document.querySelectorAll('[data-promo-expiry]').forEach((promo) => {
    const expiry = Date.parse(promo.getAttribute('data-promo-expiry') || '');
    const countdown = promo.querySelector('[data-countdown]');
    const timer = promo.querySelector('[data-countdown-value]');
    if (!Number.isFinite(expiry)) return;

    const update = () => {
      const remaining = expiry - Date.now();
      if (remaining <= 0) {
        promo.hidden = true;
        return false;
      }
      if (timer) {
        const days = Math.floor(remaining / 86400000);
        const hours = Math.floor((remaining % 86400000) / 3600000);
        const minutes = Math.floor((remaining % 3600000) / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        timer.textContent = `${days} j · ${String(hours).padStart(2, '0')} h · ${String(minutes).padStart(2, '0')} min · ${String(seconds).padStart(2, '0')} s`;
      }
      if (countdown) countdown.hidden = false;
      return true;
    };
    if (update()) {
      const interval = window.setInterval(() => {
        if (!update()) window.clearInterval(interval);
      }, 1000);
    }
  });

  document.querySelectorAll('[data-variant-select]').forEach((select) => {
    const form = select.closest('form');
    if (!form) return;
    const price = form.parentElement.querySelector('[data-variant-price]');
    const compare = form.parentElement.querySelector('[data-variant-compare]');
    const submit = form.querySelector('[data-add-to-cart]');
    const updateVariant = () => {
      const option = select.options[select.selectedIndex];
      if (!option) return;
      if (price) price.textContent = option.dataset.price || '';
      if (compare) {
        compare.textContent = option.dataset.compare || '';
        compare.hidden = !option.dataset.compare;
      }
      if (submit) {
        submit.disabled = option.dataset.available !== 'true';
        submit.textContent = option.dataset.available === 'true' ? submit.dataset.addLabel : submit.dataset.soldLabel;
      }
    };
    select.addEventListener('change', updateVariant);
    updateVariant();
  });
})();
