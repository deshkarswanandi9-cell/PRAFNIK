/**
 * Shared Site Initialization: Page Loader, Header, Footer, 3D Scenes,
 * Scroll Reveal Observer, Desktop Cursor Spotlight, and Back-to-Top Button.
 */
(function (global) {
  function prefersReducedMotion() {
    return global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function isFinePointer() {
    return global.matchMedia && global.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  function initLoader() {
    var loader = document.getElementById('page-loader');
    if (!loader) return;
    var dismiss = function () {
      loader.classList.add('is-done');
      setTimeout(function () {
        if (loader.parentNode) loader.parentNode.removeChild(loader);
      }, 380);
    };
    if (prefersReducedMotion()) {
      dismiss();
    } else {
      global.setTimeout(dismiss, 220);
    }
  }

  function initCursorSpotlight() {
    if (!isFinePointer() || prefersReducedMotion()) return;
    var spot = document.createElement('div');
    spot.className = 'cursor-spotlight';
    spot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(spot);

    var rafId = null;
    document.addEventListener('pointermove', function (e) {
      if (rafId) global.cancelAnimationFrame(rafId);
      rafId = global.requestAnimationFrame(function () {
        spot.style.opacity = '1';
        spot.style.transform = 'translate3d(' + (e.clientX - 190) + 'px, ' + (e.clientY - 190) + 'px, 0)';
      });
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      spot.style.opacity = '0';
    });
  }

  function initBackToTop() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M18 15l-6-6-6 6"/>' +
      '</svg>';
    document.body.appendChild(btn);

    var updateVisibility = function () {
      btn.classList.toggle('is-visible', global.scrollY > 360);
    };
    updateVisibility();
    global.addEventListener('scroll', updateVisibility, { passive: true });

    btn.addEventListener('click', function () {
      global.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }

  function initReveals() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in global) || prefersReducedMotion()) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initSharedPage(options) {
    initLoader();
    if (global.PrafnikHeader) {
      global.PrafnikHeader.render(options);
    }
    if (global.PrafnikFooter) {
      global.PrafnikFooter.render(options);
    }
    if (global.Prafnik3D) {
      global.Prafnik3D.initAllScenes();
    }
    initReveals();
    initCursorSpotlight();
    initBackToTop();
  }

  global.PrafnikApp = { initSharedPage: initSharedPage };
})(window);
