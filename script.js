(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- current year in footer ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---- staggered reveal on scroll ---- */
  const targets = Array.from(document.querySelectorAll('.reveal'));
  document.querySelectorAll('.stagger').forEach((group) => {
    Array.from(group.querySelectorAll('.reveal')).forEach((el, i) => {
      el.style.setProperty('--d', `${i * 70}ms`);
    });
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    targets.forEach((el) => io.observe(el));
  }

  /* ---- Boosty placeholder: toast instead of dead link ---- */
  const toast = document.getElementById('toast');
  let toastTimer = null;
  const showToast = () => {
    if (!toast) return;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => { toast.hidden = true; }, 300);
    }, 2600);
  };

  document.querySelectorAll('[data-boosty]').forEach((el) => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      showToast();
    });
  });
})();
