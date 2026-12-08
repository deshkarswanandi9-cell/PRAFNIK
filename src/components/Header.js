/**
 * Reusable Site Header Component for Prafnik Pharmaceuticals.
 * Preserves authentic navigation routes (Home, About Us, Products, Contact Us)
 * and marks the currently active page.
 */
(function (global) {
  function renderHeader(options) {
    var basePath = (options && options.basePath) || '';
    var activePage = (options && options.activePage) || 'products';

    var navItems = [
      { id: 'home', label: 'Home', href: basePath + 'index.html' },
      { id: 'about-us', label: 'About Us', href: basePath + 'about-us/index.html' },
      { id: 'products', label: 'Products', href: basePath + 'products/index.html' },
      { id: 'contact-us', label: 'Contact Us', href: basePath + 'contact-us/index.html' }
    ];

    var navLinksHtml = navItems
      .map(function (item) {
        var isActive = item.id === activePage;
        return (
          '<li>' +
          '<a href="' + item.href + '" class="nav-link' + (isActive ? ' is-active' : '') + '"' +
          (isActive ? ' aria-current="page"' : '') + '>' +
          item.label +
          '</a>' +
          '</li>'
        );
      })
      .join('');

    var mobileLinksHtml = navItems
      .map(function (item) {
        var isActive = item.id === activePage;
        return (
          '<li>' +
          '<a href="' + item.href + '" class="mobile-nav-link' + (isActive ? ' is-active' : '') + '"' +
          (isActive ? ' aria-current="page"' : '') + '>' +
          '<span>' + item.label + '</span>' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>' +
          '</a>' +
          '</li>'
        );
      })
      .join('');

    var headerHtml =
      '<div class="top-utility-bar">' +
        '<div class="container top-utility-inner">' +
          '<span class="top-utility-tagline">DRIVEN BY INNOVATION, COMMITTED TO HEALTHCARE, INSPIRED BY LIFE.</span>' +
          '<div class="top-utility-meta">' +
            '<span>Mumbai, India</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<header class="site-header" id="site-header">' +
        '<div class="container header-inner">' +
          '<a href="' + basePath + 'index.html" class="brand-link" aria-label="Prafnik Pharmaceuticals Home">' +
            '<picture>' +
              '<source srcset="' + basePath + 'assets/images/prafnik-logo.webp" type="image/webp">' +
              '<img src="' + basePath + 'assets/images/prafnik-logo.png" alt="Prafnik Pharmaceuticals Logo" class="brand-logo" width="213" height="68">' +
            '</picture>' +
          '</a>' +
          '<nav class="primary-nav" aria-label="Primary navigation">' +
            '<ul class="nav-list">' + navLinksHtml + '</ul>' +
            '<a href="' + basePath + 'contact-us/index.html" class="btn btn-primary header-cta">Business Inquiry</a>' +
          '</nav>' +
          '<button type="button" class="menu-toggle" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-nav-drawer">' +
            '<svg class="icon-open" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
              '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>' +
            '</svg>' +
          '</button>' +
        '</div>' +
        '<div class="mobile-drawer" id="mobile-nav-drawer" aria-label="Mobile navigation" hidden>' +
          '<ul class="mobile-nav-list">' + mobileLinksHtml + '</ul>' +
        '</div>' +
      '</header>';

    var mount = document.getElementById('header-mount');
    if (mount) {
      mount.innerHTML = headerHtml;
      bindHeaderInteractions();
    }
  }

  function bindHeaderInteractions() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');

    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (toggle && drawer) {
      var setMenuState = function (open) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          drawer.removeAttribute('hidden');
          drawer.classList.add('is-open');
        } else {
          drawer.classList.remove('is-open');
          drawer.setAttribute('hidden', '');
        }
      };

      toggle.addEventListener('click', function () {
        var isOpen = toggle.getAttribute('aria-expanded') === 'true';
        setMenuState(!isOpen);
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          setMenuState(false);
          toggle.focus();
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 900 && toggle.getAttribute('aria-expanded') === 'true') {
          setMenuState(false);
        }
      });
    }
  }

  global.PrafnikHeader = { render: renderHeader };
})(window);
