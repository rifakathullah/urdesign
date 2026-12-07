window.URDesigns = window.URDesigns || {};
window.URDesigns.Controllers = window.URDesigns.Controllers || {};

/**
 * AdminController coordinates authentication, product & category CRUD,
 * password updates, and storefront synchronization.
 */
window.URDesigns.Controllers.AdminController = class AdminController {
  constructor({
    config,
    helpers,
    adminModel,
    productModel,
    adminView,
    onCatalogChanged,
  }) {
    this.config = config;
    this.helpers = helpers;
    this.adminModel = adminModel;
    this.productModel = productModel;
    this.adminView = adminView;
    this.onCatalogChanged = onCatalogChanged;

    this.activeTab = "products";
    this.formatMoney = (amount) =>
      this.helpers.formatMoney(amount, this.config.currency);
  }

  /**
   * Bind AdminView events and support #admin deep-link opening.
   */
  init() {
    this.adminView.bindEvents({
      onLogin: (password) => this.handleLogin(password),
      onLogout: () => this.handleLogout(),
      onTabChange: (tab) => this.handleTabChange(tab),
      onProductSearch: () => this.renderProducts(),
      onSaveProduct: (data) => this.handleSaveProduct(data),
      onCancelProductEdit: () => this.resetProductForm(),
      onSaveCategory: (data) => this.handleSaveCategory(data),
      onCancelCategoryEdit: () => this.resetCategoryForm(),
      onChangePassword: (data) => this.handleChangePassword(data),
      onResetCatalog: () => this.handleResetCatalog(),
    });

    const loggedIn = this.adminModel.isLoggedIn();
    this.adminView.setAuthenticated(
      loggedIn,
      this.adminModel.isUsingDefaultPassword(),
    );
    if (loggedIn) {
      this.renderDashboard();
    }
  }

  handleOpen() {
    const loggedIn = this.adminModel.isLoggedIn();
    this.adminView.setAuthenticated(
      loggedIn,
      this.adminModel.isUsingDefaultPassword(),
    );
    if (loggedIn) {
      this.renderDashboard();
    }
    this.adminView.open();
  }

  handleClose() {
    this.adminView.close();
  }

  handleLogin(password) {
    if (!this.adminModel.login(password)) {
      this.adminView.setLoginError("Incorrect password. Please try again.");
      return;
    }
    this.adminView.setLoginError("");
    this.adminView.setAuthenticated(
      true,
      this.adminModel.isUsingDefaultPassword(),
    );
    this.renderDashboard();
  }

  handleLogout() {
    this.adminModel.logout();
    this.adminView.clearNotice();
    this.adminView.setAuthenticated(
      false,
      this.adminModel.isUsingDefaultPassword(),
    );
  }

  handleTabChange(tab) {
    this.activeTab = tab;
    this.adminView.setActiveTab(tab);
    this.adminView.clearNotice();
    if (tab === "products") {
      this.renderProducts();
    } else if (tab === "categories") {
      this.renderCategories();
    }
  }

  renderDashboard() {
    this.adminView.setActiveTab(this.activeTab);
    this.renderProducts();
    this.renderCategories();
    this.resetProductForm();
    this.resetCategoryForm();
  }

  renderProducts() {
    this.adminView.renderProducts(
      this.productModel.getAll(),
      this.formatMoney,
      {
        onEdit: (id) => {
          const product = this.productModel.getById(id);
          if (!product) return;
          this.adminView.setProductForm(
            product,
            this.productModel.getCategories(),
          );
        },
        onDelete: (id) => {
          try {
            this.productModel.deleteProduct(id);
            this.renderProducts();
            this.renderCategories();
            this.resetProductForm();
            this.notifyStorefront();
            this.adminView.showNotice("Product deleted.");
          } catch (err) {
            this.adminView.showNotice(err.message, "error");
          }
        },
      },
    );
  }

  renderCategories() {
    this.adminView.renderCategories(
      this.productModel.getCategories(),
      (key) => this.productModel.getCategoryProductCount(key),
      {
        onEdit: (key) => {
          const cat = this.productModel
            .getCategories()
            .find((c) => c.key === key);
          if (!cat) return;
          this.adminView.setCategoryForm(cat);
        },
        onDelete: (key) => {
          try {
            this.productModel.deleteCategory(key);
            this.renderCategories();
            this.renderProducts();
            this.resetCategoryForm();
            this.resetProductForm();
            this.notifyStorefront();
            this.adminView.showNotice(`Category "${key}" deleted.`);
          } catch (err) {
            this.adminView.showNotice(err.message, "error");
          }
        },
      },
    );
  }

  resetProductForm() {
    this.adminView.setProductForm(null, this.productModel.getCategories());
  }

  resetCategoryForm() {
    this.adminView.setCategoryForm(null);
  }

  handleSaveProduct(data) {
    try {
      const isEdit = Boolean(data.id);
      if (isEdit) {
        this.productModel.updateProduct(data.id, data);
        this.adminView.showNotice("Product updated.");
      } else {
        this.productModel.addProduct(data, this.helpers.slugify);
        this.adminView.showNotice("Product added.");
      }
      this.renderProducts();
      this.renderCategories();
      this.resetProductForm();
      this.notifyStorefront();
    } catch (err) {
      this.adminView.showNotice(err.message, "error");
    }
  }

  handleSaveCategory(data) {
    try {
      const isEdit = Boolean(data.oldKey);
      if (isEdit) {
        this.productModel.updateCategory(data.oldKey, data);
        this.adminView.showNotice("Category updated.");
      } else {
        this.productModel.addCategory(data);
        this.adminView.showNotice("Category added.");
      }
      this.renderCategories();
      this.renderProducts();
      this.resetCategoryForm();
      this.resetProductForm();
      this.notifyStorefront(
        isEdit && data.oldKey !== data.key
          ? { oldCategory: data.oldKey, newCategory: data.key }
          : {},
      );
    } catch (err) {
      this.adminView.showNotice(err.message, "error");
    }
  }

  handleChangePassword({ currentPassword, newPassword, confirmPassword }) {
    try {
      this.adminModel.changePassword(
        currentPassword,
        newPassword,
        confirmPassword,
      );
      this.adminView.resetPasswordForm();
      this.adminView.showNotice("Admin password updated.");
    } catch (err) {
      this.adminView.showNotice(err.message, "error");
    }
  }

  handleResetCatalog() {
    this.productModel.resetToDefaults();
    this.renderDashboard();
    this.notifyStorefront();
    this.adminView.showNotice("Catalogue restored to default products.");
  }

  notifyStorefront(renameInfo = {}) {
    if (typeof this.onCatalogChanged === "function") {
      this.onCatalogChanged(renameInfo);
    }
  }
};
