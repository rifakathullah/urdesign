window.URDesigns = window.URDesigns || {};
window.URDesigns.Controllers = window.URDesigns.Controllers || {};

/**
 * StoreController coordinates application state, models, and views.
 * All DOM updates flow through Views; all data/persistence lives in Models.
 */
window.URDesigns.Controllers.StoreController = class StoreController {
  constructor({
    config,
    helpers,
    productModel,
    cartModel,
    layoutView,
    catalogView,
    productModalView,
    cartView,
  }) {
    this.config = config;
    this.helpers = helpers;
    this.productModel = productModel;
    this.cartModel = cartModel;
    this.layoutView = layoutView;
    this.catalogView = catalogView;
    this.productModalView = productModalView;
    this.cartView = cartView;

    this.state = {
      activeCategory: "All",
      searchTerm: "",
      sortBy: "featured",
      selectedProduct: null,
      uploadedFileName: "",
    };

    this.formatMoney = (amount) =>
      this.helpers.formatMoney(amount, this.config.currency);
  }

  /**
   * Initialize views, bind event handlers, and render initial state.
   */
  init() {
    const customOrderUrl = this.helpers.buildWhatsAppUrl(
      this.config.whatsappNumber,
      `Hello ${this.config.brand}! I'd like to discuss a custom UV laser engraving order.`,
    );

    this.layoutView.render({
      year: new Date().getFullYear(),
      customOrderUrl,
      contact: this.config.contact || [],
    });
    this.layoutView.bindNavigation();

    this.catalogView.bindControls({
      onSearch: (term) => this.handleSearch(term),
      onSort: (sortBy) => this.handleSort(sortBy),
      onClearFilters: () => this.handleClearFilters(),
      onCategoryLink: (category) => this.handleCategorySelect(category),
    });

    this.productModalView.bindEvents({
      onClose: () => this.handleCloseModal(),
      onAddToCart: () => this.handleAddToCart(),
      onFileSelected: (fileName) => this.handleFileSelected(fileName),
    });

    this.cartView.bindEvents({
      onOpen: () => this.cartView.open(),
      onClose: () => this.cartView.close(),
      onContinueShopping: () => {
        this.cartView.close();
        this.catalogView.scrollToShop();
      },
      onCheckout: () => this.handleCheckout(),
    });

    this.renderCategories();
    this.renderFilters();
    this.renderProducts();
    this.renderCart();
    this.layoutView.initScrollReveal();
  }

  renderCategories() {
    this.catalogView.renderCategories(
      this.productModel.getCategories(),
      (category) => this.productModel.getFirstByCategory(category),
      (category) => this.handleCategorySelect(category),
    );
  }

  renderFilters() {
    this.catalogView.renderFilters(
      this.productModel.getCategories(),
      this.state.activeCategory,
      (category) => this.handleCategorySelect(category),
    );
  }

  renderProducts() {
    const products = this.productModel.query({
      category: this.state.activeCategory,
      searchTerm: this.state.searchTerm,
      sortBy: this.state.sortBy,
    });

    this.catalogView.renderProducts(
      products,
      this.productModel.getTotalCount(),
      this.formatMoney,
      (productId) => this.handleOpenProduct(productId),
    );
  }

  renderCart() {
    this.cartView.render({
      items: this.cartModel.getItems(),
      count: this.cartModel.getCount(),
      total: this.cartModel.getTotal(),
      getProductById: (id) => this.productModel.getById(id),
      formatMoney: this.formatMoney,
      onUpdateQty: (key, delta) => this.handleUpdateCartQty(key, delta),
      onRemove: (key) => this.handleRemoveCartItem(key),
    });
  }

  /**
   * Re-render storefront views after catalogue edits in the Admin Panel.
   */
  refreshCatalog({ oldCategory, newCategory } = {}) {
    if (oldCategory && this.state.activeCategory === oldCategory) {
      this.state.activeCategory = newCategory || "All";
    }
    const validCategories = new Set(
      this.productModel.getCategories().map((c) => c.key),
    );
    if (
      this.state.activeCategory !== "All" &&
      !validCategories.has(this.state.activeCategory)
    ) {
      this.state.activeCategory = "All";
    }

    this.renderCategories();
    this.renderFilters();
    this.renderProducts();
    this.renderCart();
  }

  handleCategorySelect(category) {
    this.state.activeCategory = category;
    this.renderFilters();
    this.renderProducts();
    this.catalogView.scrollToShop();
  }

  handleSearch(term) {
    this.state.searchTerm = term;
    this.renderProducts();
  }

  handleSort(sortBy) {
    this.state.sortBy = sortBy;
    this.renderProducts();
  }

  handleClearFilters() {
    this.state.activeCategory = "All";
    this.state.searchTerm = "";
    this.state.sortBy = "featured";
    this.catalogView.resetControls();
    this.renderFilters();
    this.renderProducts();
  }

  handleOpenProduct(productId) {
    const product = this.productModel.getById(productId);
    if (!product) return;
    this.state.selectedProduct = product;
    this.state.uploadedFileName = "";
    this.productModalView.open(product, this.formatMoney);
  }

  handleCloseModal() {
    this.productModalView.close();
  }

  handleFileSelected(fileName) {
    this.state.uploadedFileName = fileName;
    this.productModalView.setUploadLabel(fileName);
  }

  handleAddToCart() {
    if (!this.state.selectedProduct) return;
    const formData = this.productModalView.getFormData();
    this.cartModel.addItem({
      product: this.state.selectedProduct,
      variant: formData.variant,
      engraving: formData.engraving,
      notes: formData.notes,
      file: this.state.uploadedFileName,
      qty: formData.qty,
    });
    this.renderCart();
    this.productModalView.close();
    this.cartView.open();
  }

  handleUpdateCartQty(key, delta) {
    this.cartModel.updateQuantity(key, delta);
    this.renderCart();
  }

  handleRemoveCartItem(key) {
    this.cartModel.removeItem(key);
    this.renderCart();
  }

  handleCheckout() {
    const message = this.cartModel.buildOrderMessage(
      this.config.brand,
      this.formatMoney,
    );
    if (!message) return;
    if (this.productModel.dbService) {
      this.productModel.dbService
        .saveOrder({
          items: this.cartModel.getItems(),
          total: this.cartModel.getTotal(),
          currency: this.config.currency,
        })
        .catch(console.warn);
    }
    const url = this.helpers.buildWhatsAppUrl(
      this.config.whatsappNumber,
      message,
    );
    window.open(url, "_blank");
  }
};
