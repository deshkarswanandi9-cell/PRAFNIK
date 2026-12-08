/**
 * Reusable 3D Product Card Component for Prafnik Pharmaceuticals.
 * Includes desktop pointer-based 3D perspective tilt & specular sheen,
 * gracefully disabled on mobile/touch and reduced-motion preferences.
 */
(function (global) {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function canTilt() {
    if (!global.matchMedia) return false;
    var fine = global.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var reduced = global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return fine && !reduced;
  }

  function attach3DTilt(card) {
    if (!canTilt()) return;
    var rafId = null;

    card.addEventListener('pointermove', function (e) {
      if (rafId) global.cancelAnimationFrame(rafId);
      rafId = global.requestAnimationFrame(function () {
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var tiltY = (px - 0.5) * 8;
        var tiltX = (0.5 - py) * 7;

        card.style.setProperty('--tilt-x', tiltX.toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', tiltY.toFixed(2) + 'deg');
        card.style.setProperty('--glow-x', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--glow-y', (py * 100).toFixed(1) + '%');
        card.classList.add('is-tilting');
      });
    });

    card.addEventListener('pointerleave', function () {
      if (rafId) global.cancelAnimationFrame(rafId);
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      card.classList.remove('is-tilting');
    });
  }

  function createProductCard(product, index, basePath) {
    var prefix = basePath !== undefined ? basePath : '../';
    var cardWebp = product.cardImageWebp.replace('../', prefix);
    var cardJpeg = product.cardImageJpeg.replace('../', prefix);

    var rxBadge = product.rxStatus
      ? '<span class="badge badge-rx" title="Prescription formulation">' + escapeHtml(product.rxStatus) + '</span>'
      : '';

    var card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product.id);
    card.style.setProperty('--stagger-index', String(index || 0));

    card.innerHTML =
      '<div class="product-card-sheen" aria-hidden="true"></div>' +
      '<div class="product-card-media">' +
        '<div class="product-card-badges">' +
          '<span class="badge badge-dosage">' + escapeHtml(product.dosageForm) + '</span>' +
          rxBadge +
        '</div>' +
        '<picture>' +
          '<source srcset="' + escapeHtml(cardWebp) + '" type="image/webp">' +
          '<img src="' + escapeHtml(cardJpeg) + '" ' +
            'alt="' + escapeHtml(product.name + ' - ' + product.genericTitle) + '" ' +
            'class="product-card-img" loading="lazy" decoding="async" width="530" height="715">' +
        '</picture>' +
      '</div>' +
      '<div class="product-card-body">' +
        '<div class="product-card-category">' + escapeHtml(product.category) + '</div>' +
        '<h3 class="product-card-title">' + escapeHtml(product.name) + '</h3>' +
        '<p class="product-card-composition">' + escapeHtml(product.shortComposition) + '</p>' +
        '<div class="product-card-meta">' +
          '<span class="meta-pill">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/></svg>' +
            escapeHtml(product.packaging) +
          '</span>' +
          '<span class="meta-positioning">' + escapeHtml(product.positioning) + '</span>' +
        '</div>' +
        '<div class="product-card-actions">' +
          '<button type="button" class="btn btn-primary product-details-btn" data-view-product="' + escapeHtml(product.id) + '" aria-label="View details for ' + escapeHtml(product.name) + '">' +
            '<span>View Details</span>' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';

    attach3DTilt(card);
    return card;
  }

  global.PrafnikProductCard = { create: createProductCard };
})(window);
