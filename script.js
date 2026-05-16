/* ==========================================================
   এক মিনিটে শিখো — Interactive Behaviors
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- HEADER HEIGHT CSS VAR (for fixed mobile dropdown) ---------- */
  function syncHeaderHeight() {
    const h = document.querySelector('.site-header');
    if (h) {
      document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px');
    }
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);

  /* ---------- MOBILE MENU TOGGLE ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuToggle.textContent = navLinks.classList.contains('open') ? 'বন্ধ' : 'মেনু';
    });

    // Close menu on link click (mobile)
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.textContent = 'মেনু';
      });
    });
  }

  /* ---------- SCROLL REVEAL ANIMATION ---------- */
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger reveals slightly
          setTimeout(() => {
            entry.target.classList.add('in-view');
          }, i * 100);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  } else {
    // Fallback: show everything immediately
    reveals.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- COUNTDOWN TIMERS ---------- */
  function startCountdown(wrapperId, isoDeadline) {
    const wrap = document.getElementById(wrapperId);
    if (!wrap) return;
    const deadline = new Date(isoDeadline + 'T23:59:59');

    function tick() {
      const diff = deadline - new Date();
      if (diff <= 0) {
        const timerEl = wrap.querySelector('.countdown-timer');
        const labelEl = wrap.querySelector('.countdown-deadline');
        if (timerEl) timerEl.innerHTML = '<div class="countdown-expired">সময় শেষ হয়ে গেছে।</div>';
        if (labelEl) labelEl.remove();
        return;
      }
      const d = Math.floor(diff / 864e5);
      const h = Math.floor((diff % 864e5) / 36e5);
      const m = Math.floor((diff % 36e5) / 6e4);
      const s = Math.floor((diff % 6e4) / 1e3);
      const pad = n => String(n).padStart(2, '0');
      wrap.querySelector('[data-cd="d"]').textContent = pad(d);
      wrap.querySelector('[data-cd="h"]').textContent = pad(h);
      wrap.querySelector('[data-cd="m"]').textContent = pad(m);
      wrap.querySelector('[data-cd="s"]').textContent = pad(s);
    }
    tick();
    setInterval(tick, 1000);
  }

  startCountdown('scriptCountdown', '2026-05-19');
  startCountdown('notesCountdown', '2026-05-22');

  /* ---------- GOOGLE FORM POPUP ----------
   * Google Forms with file upload block iframe embedding (X-Frame-Options).
   * Opens the form in a centered popup window instead.
   * --------------------------------------------------------- */
  window.openFormPopup = function(url) {
    const w = Math.min(900, Math.round(window.screen.width * 0.9));
    const h = Math.min(820, Math.round(window.screen.height * 0.9));
    const left = Math.round((window.screen.width - w) / 2);
    const top = Math.round((window.screen.height - h) / 2);
    const popup = window.open(
      url,
      'googleForm',
      `width=${w},height=${h},left=${left},top=${top},scrollbars=yes,resizable=yes`
    );
    if (!popup) {
      window.open(url, '_blank');
    }
  };

  /* ---------- SMOOTH SCROLL FOR ANCHOR LINKS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---------- LOGO IMAGE FALLBACK ----------
   * If a logo fails to load, replace with a text placeholder
   * --------------------------------------------------------- */
  document.querySelectorAll('.logo-wrap img').forEach(img => {
    img.addEventListener('error', function () {
      const alt = this.alt || 'Logo';
      const span = document.createElement('span');
      span.style.cssText = 'font-family: "Tiro Bangla", serif; font-size: 1rem; font-weight: 600; color: var(--ink);';
      span.textContent = alt;
      this.replaceWith(span);
    });
  });

});
