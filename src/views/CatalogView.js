window.URDesigns = window.URDesigns || {};
window.URDesigns.Views = window.URDesigns.Views || {};

/**
 * CatalogView renders the category cards, filter chips, product grid,
 * result count, and empty state, and delegates catalog user interactions.
 */
window.URDesigns.Views.CatalogView = class CatalogView {
  constructor(helpers) {
    this.helpers = helpers;
    this.categoryGrid = document.querySelector("#categoryGrid");
    this.filterRow = document.querySelector("#filterRow");
    this.productGrid = document.querySelector("#productGrid");
    this.resultCount = document.querySelector("#resultCount");
    this.emptyState = document.querySelector("#emptyState");
    this.searchInput = document.querySelector("#searchInput");
    this.sortSelect = document.querySelector("#sortSelect");
    this.clearFiltersBtn = document.querySelector("#clearFilters");
    this.shopSection = document.querySelector("#shop");
    this.categoryLinks = document.querySelectorAll("[data-category-link]");
  }

  /**
   * Render the category showcase cards.
   */
  renderCategories(categories, getProductForCategory, onSelectCategory) {
    if (!this.categoryGrid) return;
    this.categoryGrid.innerHTML = categories
      .map(({ key, label }) => {
        const sampleProduct = getProductForCategory(key) || {
          name: label,
          tone: "#e8edf3",
          label: "PERSONALISED",
        };
        return (
          `<button class="category-card" data-category="${this.helpers.escapeHtml(key)}">` +
          `${this.helpers.artMarkup(sampleProduct, "category-art")}` +
          `<div class="category-info"><b>${this.helpers.escapeHtml(label)}</b><span>↗</span></div>` +
          `</button>`
        );
      })
      .join("");

    this.categoryGrid
      .querySelectorAll(".category-card")
      .forEach((btn) => (btn.onclick = () => onSelectCategory(btn.dataset.category)));
  }

  /**
   * Render the category filter chips with the active selection highlighted.
   */
  renderFilters(categories, activeCategory, onSelectCategory) {
    if (!this.filterRow) return;
    const keys = ["All", ...categories.map((c) => c.key)];
    this.filterRow.innerHTML = keys
      .map((key) => {
        const activeClass = activeCategory === key ? "active" : "";
        const safeKey = this.helpers.escapeHtml(key);
        return `<button class="filter-chip ${activeClass}" data-filter="${safeKey}">${safeKey}</button>`;
      })
      .join("");

    this.filterRow
      .querySelectorAll(".filter-chip")
      .forEach((btn) => (btn.onclick = () => onSelectCategory(btn.dataset.filter)));
  }

  /**
   * Render the filtered & sorted product cards, result counter, and empty state.
   */
  renderProducts(products, totalCount, formatMoney, onOpenProduct) {
    if (!this.productGrid) return;
    this.productGrid.innerHTML = products
      .map((product) => {
        const badgeHtml = product.badge
          ? `<span class="product-badge">${this.helpers.escapeHtml(product.badge)}</span>`
          : "";
        const priceLabel = product.price
          ? formatMoney(product.price)
          : "Request a quote";
        const safeId = this.helpers.escapeHtml(product.id);
        const safeName = this.helpers.escapeHtml(product.name);
        return (
          `<article class="product-card" data-id="${safeId}">` +
          `${this.helpers.artMarkup(product, "product-art")}` +
          `${badgeHtml}` +
          `<button class="quick-view" aria-label="View ${safeName}" data-open="${safeId}">＋</button>` +
          `<div class="product-meta">` +
          `<span class="product-category">${this.helpers.escapeHtml(product.category)}</span>` +
          `<h3>${safeName}</h3>` +
          `<p>${this.helpers.escapeHtml(product.desc)}</p>` +
          `<div class="product-meta-bottom">` +
          `<span class="price">${this.helpers.escapeHtml(priceLabel)}</span>` +
          `<span class="view-link">Customise ↗</span>` +
          `</div></div></article>`
        );
      })
      .join("");

    if (this.resultCount) {
      this.resultCount.textContent = `Showing ${products.length} of ${totalCount} products`;
    }
    if (this.emptyState) {
      this.emptyState.classList.toggle("hidden", products.length !== 0);
    }

    this.productGrid
      .querySelectorAll(".product-card")
      .forEach((card) => (card.onclick = () => onOpenProduct(card.dataset.id)));
  }

  /**
   * Reset search input and sort dropdown back to defaults.
   */
  resetControls() {
    if (this.searchInput) this.searchInput.value = "";
    if (this.sortSelect) this.sortSelect.value = "featured";
  }

  /**
   * Smoothly scroll the shop section into view.
   */
  scrollToShop() {
    if (this.shopSection) {
      this.shopSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  /**
   * Bind search, sort, clear-filters, and inline category CTA links.
   */
  bindControls({ onSearch, onSort, onClearFilters, onCategoryLink }) {
    if (this.searchInput) {
      this.searchInput.addEventListener("input", (event) => {
        onSearch(event.target.value);
      });
    }
    if (this.sortSelect) {
      this.sortSelect.onchange = (event) => onSort(event.target.value);
    }
    if (this.clearFiltersBtn) {
      this.clearFiltersBtn.onclick = onClearFilters;
    }
    this.categoryLinks.forEach((link) => {
      link.onclick = (event) => {
        event.preventDefault();
        onCategoryLink(link.dataset.categoryLink);
      };
    });
  }
};
