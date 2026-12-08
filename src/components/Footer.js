/**
 * Reusable Corporate Footer Component for Prafnik Pharmaceuticals.
 * Contains only verified company details, navigation links, and therapeutic areas.
 */
(function (global) {
  function renderFooter(options) {
    var basePath = (options && options.basePath) || '';
    var productsHref = basePath + 'products/index.html';

    var footerHtml =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<a href="' + basePath + 'index.html" class="footer-logo-wrap" aria-label="Prafnik Pharmaceuticals Home">' +
                '<picture>' +
                  '<source srcset="' + basePath + 'assets/images/prafnik-logo.webp" type="image/webp">' +
                  '<img src="' + basePath + 'assets/images/prafnik-logo.png" alt="Prafnik Pharmaceuticals Logo" class="footer-logo" width="188" height="60">' +
                '</picture>' +
              '</a>' +
              '<p class="footer-about">' +
                'Prafnik Pharmaceuticals is a Mumbai-based specialty pharmaceutical company dedicated to delivering quality-driven healthcare solutions across India and beyond.' +
              '</p>' +
              '<p class="footer-tagline">Driven by Innovation. Committed to Healthcare. Inspired by Life.</p>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-heading">Quick Links</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="' + basePath + 'index.html">Home</a></li>' +
                '<li><a href="' + basePath + 'about-us/index.html">About Us</a></li>' +
                '<li><a href="' + productsHref + '">Products</a></li>' +
                '<li><a href="' + basePath + 'contact-us/index.html">Contact Us</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-heading">Product Portfolio</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="' + productsHref + '?category=gastroenterology#product-catalog">Gastroenterology</a></li>' +
                '<li><a href="' + productsHref + '?category=pain-orthopaedic#product-catalog">Pain &amp; Orthopaedic Care</a></li>' +
                '<li><a href="' + productsHref + '?category=bone-nutrition#product-catalog">Bone &amp; Nutritional Support</a></li>' +
                '<li><a href="' + productsHref + '?category=hematinic-maternal#product-catalog">Hematinic &amp; Maternal Care</a></li>' +
                '<li><a href="' + productsHref + '?category=respiratory-allergy#product-catalog">Respiratory &amp; Allergy Care</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-heading">Corporate Office</h3>' +
              '<ul class="footer-info-list">' +
                '<li class="footer-info-item">' +
                  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
                  '<span>Mumbai, Maharashtra, India</span>' +
                '</li>' +
                '<li class="footer-info-item">' +
                  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' +
                  '<a href="https://prafnikpharma.com/" target="_blank" rel="noopener noreferrer">prafnikpharma.com</a>' +
                '</li>' +
                '<li class="footer-info-item">' +
                  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>' +
                  '<a href="' + basePath + 'contact-us/index.html">Send an Inquiry</a>' +
                '</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; 2026 Prafnik Pharmaceuticals | All Rights Reserved.</span>' +
            '<span>Specialty Formulations &middot; Gastroenterology &middot; General Medicine &middot; Gynaecology &middot; Orthopaedic Care</span>' +
          '</div>' +
        '</div>' +
      '</footer>';

    var mount = document.getElementById('footer-mount');
    if (mount) {
      mount.innerHTML = footerHtml;
    }
  }

  global.PrafnikFooter = { render: renderFooter };
})(window);
