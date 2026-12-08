/**
 * Interactive Products Page Controller.
 * Handles therapeutic category cards, dosage form filters, real-time search,
 * clear filters, URL query pre-filtering, and Product Details modal.
 */
(function (global) {
  var catalog = global.PrafnikCatalog;
  var cardComponent = global.PrafnikProductCard;
  var modalComponent = global.PrafnikProductModal;

  if (!catalog || !cardComponent || !modalComponent) return;

  var state = {
    search: '',
    category: 'all',
    dosage: 'all'
  };

  var CATEGORY_ICONS = {
    grid: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    stomach: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v3m0 0c-3.5 0-6 2.5-6 6.5 0 3.2 2.2 5.5 5 5.5 1.8 0 3.2-.7 4.2-1.8 1.5-1.6 2.3-3.8 2.3-6.2C17.5 7.5 15 6 12 6z"/><path d="M8 18v3"/></svg>',
    bone: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 1 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/></svg>',
    shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v8M8 12h8"/></svg>',
    drop: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    lungs: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v8"/><path d="M12 11c-2.5 0-4.5 1.8-6 4.5C4.5 18 4 20 5.5 20.5S9 19 10 17V11"/><path d="M12 11c2.5 0 4.5 1.8 6 4.5 1.5 2.5 2 4.5.5 5S15 19 14 17V11"/></svg>'
  };

  function getCategoryCount(catId) {
    if (catId === 'all') return catalog.PRODUCTS.length;
    return catalog.PRODUCTS.filter(function (p) {
      return p.categoryId === catId;
    }).length;
  }

  function getDosageCount(dosageId) {
    if (dosageId === 'all') return catalog.PRODUCTS.length;
    return catalog.PRODUCTS.filter(function (p) {
      return p.dosageFormId === dosageId;
    }).length;
  }

  function renderDosageTabs() {
    var container = document.getElementById('dosage-tabs-bar');
    if (!container) return;

    container.innerHTML = catalog.DOSAGE_FORMS.map(function (df) {
      var count = getDosageCount(df.id);
      var activeClass = state.dosage === df.id ? ' is-active' : '';
      return (
        '<button type="button" class="dosage-tab-btn' + activeClass + '" data-dosage-tab="' + df.id + '" title="' + df.description + '">' +
          '<span>' + df.name + '</span>' +
          '<span class="dosage-count">' + count + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderCategoryCards() {
    var container = document.getElementById('categories-grid');
    if (!container) return;

    container.innerHTML = catalog.THERAPEUTIC_CATEGORIES.map(function (cat) {
      var count = getCategoryCount(cat.id);
      var activeClass = state.category === cat.id ? ' is-active' : '';
      var label = count === 1 ? '1 Formulation' : count + ' Formulations';
      return (
        '<button type="button" class="category-card' + activeClass + '" data-category-card="' + cat.id + '">' +
          '<div class="category-card-top">' +
            '<span class="category-icon">' + (CATEGORY_ICONS[cat.icon] || CATEGORY_ICONS.grid) + '</span>' +
            '<span class="category-count-pill">' + label + '</span>' +
          '</div>' +
          '<h3>' + cat.name + '</h3>' +
          '<p>' + cat.description + '</p>' +
          '<span class="category-card-cta">' +
            'View Products ' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>' +
          '</span>' +
        '</button>'
      );
    }).join('');
  }

  function populateCategorySelect() {
    var select = document.getElementById('category-filter');
    if (!select) return;
    select.innerHTML = catalog.THERAPEUTIC_CATEGORIES.map(function (cat) {
      return '<option value="' + cat.id + '">' + cat.name + ' (' + getCategoryCount(cat.id) + ')</option>';
    }).join('');
    select.value = state.category;
  }

  function populateDosageSelect() {
    var select = document.getElementById('dosage-filter');
    if (!select) return;
    select.innerHTML = catalog.DOSAGE_FORMS.map(function (df) {
      return '<option value="' + df.id + '">' + df.name + ' (' + getDosageCount(df.id) + ')</option>';
    }).join('');
    select.value = state.dosage;
  }

  function matchesFilters(product) {
    if (state.category !== 'all' && product.categoryId !== state.category) {
      return false;
    }
    if (state.dosage !== 'all' && product.dosageFormId !== state.dosage) {
      return false;
    }
    var q = state.search.trim().toLowerCase();
    if (!q) return true;

    var haystack = [
      product.name,
      product.genericTitle,
      product.composition,
      product.category,
      product.dosageForm,
      product.positioning,
      product.indications.join(' '),
      product.highlights.join(' '),
      product.ingredients.map(function (i) { return i.name; }).join(' ')
    ]
      .join(' ')
      .toLowerCase();

    return haystack.indexOf(q) !== -1;
  }

  function renderActiveFilterPills() {
    var wrap = document.getElementById('active-filter-pills');
    var clearBtn = document.getElementById('clear-filters-btn');
    if (!wrap) return;

    var pills = [];
    if (state.search.trim()) {
      pills.push('<span class="active-pill">Search: &ldquo;' + state.search.trim().replace(/</g, '&lt;') + '&rdquo;</span>');
    }
    if (state.category !== 'all') {
      var catObj = catalog.THERAPEUTIC_CATEGORIES.find(function (c) { return c.id === state.category; });
      if (catObj) pills.push('<span class="active-pill">Category: ' + catObj.name + '</span>');
    }
    if (state.dosage !== 'all') {
      var dosObj = catalog.DOSAGE_FORMS.find(function (d) { return d.id === state.dosage; });
      if (dosObj) pills.push('<span class="active-pill">Form: ' + dosObj.name + '</span>');
    }

    wrap.innerHTML = pills.join('');
    if (clearBtn) {
      clearBtn.disabled = pills.length === 0;
    }
  }

  function renderProducts() {
    var grid = document.getElementById('products-grid');
    var empty = document.getElementById('products-empty-state');
    var countEl = document.getElementById('results-count');
    if (!grid) return;

    var filtered = catalog.PRODUCTS.filter(matchesFilters);

    if (countEl) {
      countEl.innerHTML =
        'Showing <strong>' + filtered.length + '</strong> of <strong>' + catalog.PRODUCTS.length + '</strong> products';
    }

    grid.classList.add('is-filtering');
    grid.innerHTML = '';
    if (filtered.length === 0) {
      grid.hidden = true;
      grid.classList.remove('is-filtering');
      if (empty) empty.hidden = false;
    } else {
      grid.hidden = false;
      if (empty) empty.hidden = true;
      filtered.forEach(function (product, idx) {
        grid.appendChild(cardComponent.create(product, idx, '../'));
      });
      global.requestAnimationFrame(function () {
        grid.classList.remove('is-filtering');
      });
    }

    renderDosageTabs();
    renderCategoryCards();
    renderActiveFilterPills();

    var catSelect = document.getElementById('category-filter');
    var dosSelect = document.getElementById('dosage-filter');
    if (catSelect) catSelect.value = state.category;
    if (dosSelect) dosSelect.value = state.dosage;

    var searchClear = document.getElementById('search-clear-btn');
    if (searchClear) {
      searchClear.hidden = state.search.trim().length === 0;
    }
  }

  function clearAllFilters() {
    state.search = '';
    state.category = 'all';
    state.dosage = 'all';
    var searchInput = document.getElementById('product-search-input');
    if (searchInput) searchInput.value = '';
    renderProducts();
  }

  function scrollToCatalog() {
    var target = document.getElementById('product-catalog');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function applyQueryParams() {
    var params = new URLSearchParams(global.location.search);
    var cat = params.get('category');
    var dosage = params.get('dosage');
    var q = params.get('q');

    if (cat && catalog.THERAPEUTIC_CATEGORIES.some(function (c) { return c.id === cat; })) {
      state.category = cat;
    }
    if (dosage && catalog.DOSAGE_FORMS.some(function (d) { return d.id === dosage; })) {
      state.dosage = dosage;
    }
    if (q) {
      state.search = q;
      var searchInput = document.getElementById('product-search-input');
      if (searchInput) searchInput.value = q;
    }
  }

  function bindEvents() {
    var searchInput = document.getElementById('product-search-input');
    var searchClear = document.getElementById('search-clear-btn');
    var catSelect = document.getElementById('category-filter');
    var dosSelect = document.getElementById('dosage-filter');
    var clearBtn = document.getElementById('clear-filters-btn');
    var emptyResetBtn = document.getElementById('empty-reset-btn');

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.search = e.target.value;
        renderProducts();
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', function () {
        state.search = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        renderProducts();
      });
    }

    if (catSelect) {
      catSelect.addEventListener('change', function (e) {
        state.category = e.target.value;
        renderProducts();
      });
    }

    if (dosSelect) {
      dosSelect.addEventListener('change', function (e) {
        state.dosage = e.target.value;
        renderProducts();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', clearAllFilters);
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener('click', clearAllFilters);
    }

    document.addEventListener('click', function (e) {
      var catCard = e.target.closest('[data-category-card]');
      if (catCard) {
        state.category = catCard.getAttribute('data-category-card');
        renderProducts();
        scrollToCatalog();
        return;
      }

      var dosageTab = e.target.closest('[data-dosage-tab]');
      if (dosageTab) {
        state.dosage = dosageTab.getAttribute('data-dosage-tab');
        renderProducts();
        scrollToCatalog();
        return;
      }

      var viewBtn = e.target.closest('[data-view-product]');
      if (viewBtn) {
        var pid = viewBtn.getAttribute('data-view-product');
        var product = catalog.PRODUCTS.find(function (p) { return p.id === pid; });
        if (product) modalComponent.open(product, '../');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (global.PrafnikApp) {
      global.PrafnikApp.initSharedPage({ basePath: '../', activePage: 'products' });
    }
    populateCategorySelect();
    populateDosageSelect();
    applyQueryParams();
    bindEvents();
    renderProducts();
  });
})(window);
