/**
 * Accessible Product Monograph & Visual Aid Modal Component.
 * Displays strictly verified information from Prafnik's product literature.
 */
(function (global) {
  var lastFocusedElement = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ensureModalRoot() {
    var root = document.getElementById('product-modal-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'product-modal-root';
      document.body.appendChild(root);
    }
    return root;
  }

  function closeModal() {
    var backdrop = document.getElementById('product-modal-backdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    setTimeout(function () {
      var root = document.getElementById('product-modal-root');
      if (root) root.innerHTML = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }, 180);
  }

  function openModal(product, basePath) {
    if (!product) return;
    var prefix = basePath !== undefined ? basePath : '../';
    var brochureWebp = product.brochureImageWebp.replace('../', prefix);
    var brochureJpeg = product.brochureImageJpeg.replace('../', prefix);
    lastFocusedElement = document.activeElement;
    var root = ensureModalRoot();

    var ingredientsHtml = product.ingredients
      .map(function (ing) {
        var pts = ing.points
          .map(function (p) {
            return '<li>' + escapeHtml(p) + '</li>';
          })
          .join('');
        return (
          '<div class="modal-ingredient-card">' +
            '<h4>' + escapeHtml(ing.name) + '</h4>' +
            '<ul>' + pts + '</ul>' +
          '</div>'
        );
      })
      .join('');

    var indicationsHtml = product.indications
      .map(function (item) {
        return '<span class="indication-chip">' + escapeHtml(item) + '</span>';
      })
      .join('');

    var advantagesHtml = product.advantages
      .map(function (item) {
        return (
          '<li>' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>' +
            '<span>' + escapeHtml(item) + '</span>' +
          '</li>'
        );
      })
      .join('');

    var highlightsHtml = product.highlights
      .map(function (item) {
        return '<li>' + escapeHtml(item) + '</li>';
      })
      .join('');

    var rxTag = product.rxStatus
      ? '<span class="badge badge-rx">' + escapeHtml(product.rxStatus) + '</span>'
      : '';

    root.innerHTML =
      '<div class="modal-backdrop" id="product-modal-backdrop" role="presentation">' +
        '<div class="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-product-title">' +
          '<div class="modal-header">' +
            '<div>' +
              '<div class="modal-badges">' +
                '<span class="badge badge-category">' + escapeHtml(product.category) + '</span>' +
                '<span class="badge badge-dosage">' + escapeHtml(product.dosageForm) + '</span>' +
                '<span class="badge badge-pack">' + escapeHtml(product.packaging) + '</span>' +
                rxTag +
              '</div>' +
              '<h2 id="modal-product-title" class="modal-title">' + escapeHtml(product.name) + '</h2>' +
              '<p class="modal-subtitle">' + escapeHtml(product.genericTitle) + '</p>' +
            '</div>' +
            '<button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="Close product details">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
            '</button>' +
          '</div>' +
          '<div class="modal-body">' +
            '<div class="modal-visual-column">' +
              '<div class="modal-brochure-frame" id="modal-brochure-frame">' +
                '<picture>' +
                  '<source srcset="' + escapeHtml(brochureWebp) + '" type="image/webp">' +
                  '<img src="' + escapeHtml(brochureJpeg) + '" alt="' + escapeHtml(product.name + ' official product visual aid') + '" class="modal-brochure-img" id="modal-brochure-img">' +
                '</picture>' +
              '</div>' +
              '<div class="modal-visual-toolbar">' +
                '<span class="modal-tagline">' + escapeHtml(product.tagline) + '</span>' +
                '<button type="button" class="btn-zoom-toggle" id="modal-zoom-btn" aria-pressed="false">' +
                  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>' +
                  '<span>Zoom Visual Aid</span>' +
                '</button>' +
              '</div>' +
              '<div class="modal-spec-box">' +
                '<div class="spec-row"><span class="spec-label">Dosage Form</span><span class="spec-val">' + escapeHtml(product.dosageForm) + '</span></div>' +
                '<div class="spec-row"><span class="spec-label">Packaging</span><span class="spec-val">' + escapeHtml(product.packaging) + '</span></div>' +
                '<div class="spec-row"><span class="spec-label">Therapeutic Area</span><span class="spec-val">' + escapeHtml(product.category) + '</span></div>' +
                '<div class="spec-row"><span class="spec-label">Composition</span><span class="spec-val">' + escapeHtml(product.composition) + '</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="modal-info-column">' +
              '<section class="modal-section">' +
                '<h3>Key Benefits</h3>' +
                '<ul class="modal-highlights-list">' + highlightsHtml + '</ul>' +
              '</section>' +
              '<section class="modal-section">' +
                '<h3>Key Ingredients &amp; Pharmacology</h3>' +
                '<div class="modal-ingredients-stack">' + ingredientsHtml + '</div>' +
              '</section>' +
              '<section class="modal-section">' +
                '<h3>Indications</h3>' +
                '<div class="modal-indications-wrap">' + indicationsHtml + '</div>' +
              '</section>' +
              '<section class="modal-section">' +
                '<h3>Key Advantages</h3>' +
                '<ul class="modal-advantages-list">' + advantagesHtml + '</ul>' +
              '</section>' +
            '</div>' +
          '</div>' +
          '<div class="modal-footer">' +
            '<p class="modal-disclaimer">For healthcare professional and informational reference only. Use as per medical advice.</p>' +
            '<div class="modal-footer-actions">' +
              '<button type="button" class="btn btn-outline" id="modal-close-secondary">Close</button>' +
              '<a href="' + prefix + 'contact-us/index.html?product=' + encodeURIComponent(product.name) + '" class="btn btn-primary">' +
                'Inquire About ' + escapeHtml(product.name) +
              '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.classList.add('modal-open');
    var backdrop = document.getElementById('product-modal-backdrop');
    requestAnimationFrame(function () {
      backdrop.classList.add('is-open');
    });

    var closeBtn = document.getElementById('modal-close-btn');
    var closeSec = document.getElementById('modal-close-secondary');
    var zoomBtn = document.getElementById('modal-zoom-btn');
    var brochureFrame = document.getElementById('modal-brochure-frame');

    if (closeBtn) {
      closeBtn.focus();
      closeBtn.addEventListener('click', closeModal);
    }
    if (closeSec) {
      closeSec.addEventListener('click', closeModal);
    }
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
    if (zoomBtn && brochureFrame) {
      zoomBtn.addEventListener('click', function () {
        var zoomed = brochureFrame.classList.toggle('is-zoomed');
        zoomBtn.setAttribute('aria-pressed', zoomed ? 'true' : 'false');
        zoomBtn.querySelector('span').textContent = zoomed ? 'Reset Zoom' : 'Zoom Visual Aid';
      });
    }
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.getElementById('product-modal-backdrop')) {
      closeModal();
    }
  });

  global.PrafnikProductModal = { open: openModal, close: closeModal };
})(window);
