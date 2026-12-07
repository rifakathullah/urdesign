window.URDesigns = window.URDesigns || {};
window.URDesigns.Views = window.URDesigns.Views || {};

/**
 * AdminView manages the Admin Panel modal DOM: login gate,
 * product CRUD form & list, category CRUD form & list, and password settings.
 */
window.URDesigns.Views.AdminView = class AdminView {
  constructor(helpers) {
    this.helpers = helpers;
    this.modal = document.querySelector("#adminModal");
    this.openBtn = document.querySelector("#adminOpenBtn");
    this.closeBtn = document.querySelector("#adminCloseBtn");

    this.loginSection = document.querySelector("#adminLoginSection");
    this.loginForm = document.querySelector("#adminLoginForm");
    this.loginPassword = document.querySelector("#adminLoginPassword");
    this.loginHint = document.querySelector("#adminDefaultHint");
    this.loginError = document.querySelector("#adminLoginError");

    this.dashboardSection = document.querySelector("#adminDashboardSection");
    this.logoutBtn = document.querySelector("#adminLogoutBtn");
    this.tabButtons = document.querySelectorAll("[data-admin-tab]");
    this.tabPanels = document.querySelectorAll("[data-admin-panel]");
    this.noticeEl = document.querySelector("#adminNotice");

    this.productSearch = document.querySelector("#adminProductSearch");
    this.productList = document.querySelector("#adminProductList");
    this.productForm = document.querySelector("#adminProductForm");
    this.productFormTitle = document.querySelector("#adminProductFormTitle");
    this.prodIdInput = document.querySelector("#adminProdId");
    this.prodNameInput = document.querySelector("#adminProdName");
    this.prodCategorySelect = document.querySelector("#adminProdCategory");
    this.prodPriceInput = document.querySelector("#adminProdPrice");
    this.prodBadgeInput = document.querySelector("#adminProdBadge");
    this.prodLabelInput = document.querySelector("#adminProdLabel");
    this.prodToneInput = document.querySelector("#adminProdTone");
    this.prodVariantsInput = document.querySelector("#adminProdVariants");
    this.prodImageInput = document.querySelector("#adminProdImage");
    this.prodImageFileInput = document.querySelector("#adminProdImageFile");
    this.prodSubmitBtn = document.querySelector("#adminProdSubmitBtn");
    this.prodCancelBtn = document.querySelector("#adminProdCancelBtn");
    this.prodDescInput = document.querySelector("#adminProdDesc");

    this.categoryList = document.querySelector("#adminCategoryList");
    this.categoryForm = document.querySelector("#adminCategoryForm");
    this.categoryFormTitle = document.querySelector("#adminCategoryFormTitle");
    this.catOldKeyInput = document.querySelector("#adminCatOldKey");
    this.catKeyInput = document.querySelector("#adminCatKey");
    this.catLabelInput = document.querySelector("#adminCatLabel");
    this.catSubmitBtn = document.querySelector("#adminCatSubmitBtn");
    this.catCancelBtn = document.querySelector("#adminCatCancelBtn");

    this.passwordForm = document.querySelector("#adminPasswordForm");
    this.currPassInput = document.querySelector("#adminCurrentPassword");
    this.newPassInput = document.querySelector("#adminNewPassword");
    this.confirmPassInput = document.querySelector("#adminConfirmPassword");
    this.resetCatalogBtn = document.querySelector("#adminResetCatalogBtn");

    this.pendingDeleteId = null;
    this.pendingDeleteCat = null;
    this.pendingReset = false;
  }

  /**
   * Open the Admin modal and lock background scroll.
   */
  open() {
    if (!this.modal) return;
    this.modal.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  /**
   * Close the Admin modal and restore page scroll.
   */
  close() {
    if (!this.modal) return;
    this.modal.classList.remove("show");
    document.body.style.overflow = "";
    this.clearNotice();
  }

  /**
   * Toggle between Login view and authenticated Dashboard view.
   */
  setAuthenticated(isLoggedIn, isDefaultPassword) {
    if (this.loginSection) {
      this.loginSection.classList.toggle("hidden", isLoggedIn);
    }
    if (this.dashboardSection) {
      this.dashboardSection.classList.toggle("hidden", !isLoggedIn);
    }
    if (this.logoutBtn) {
      this.logoutBtn.classList.toggle("hidden", !isLoggedIn);
    }
    if (this.loginHint) {
      this.loginHint.classList.toggle("hidden", !isDefaultPassword);
    }
    if (!isLoggedIn && this.loginPassword) {
      this.loginPassword.value = "";
      this.setLoginError("");
      setTimeout(() => this.loginPassword.focus(), 50);
    }
  }

  /**
   * Display or clear login error feedback.
   */
  setLoginError(message) {
    if (!this.loginError) return;
    this.loginError.textContent = message || "";
    this.loginError.classList.toggle("hidden", !message);
  }

  /**
   * Switch active Admin Panel tab.
   */
  setActiveTab(tabName) {
    this.tabButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.adminTab === tabName);
    });
    this.tabPanels.forEach((panel) => {
      panel.classList.toggle("hidden", panel.dataset.adminPanel !== tabName);
    });
    this.pendingDeleteId = null;
    this.pendingDeleteCat = null;
    this.pendingReset = false;
    if (this.resetCatalogBtn) {
      this.resetCatalogBtn.textContent = "Reset to default catalogue";
    }
  }

  /**
   * Show status notification inside the dashboard.
   */
  showNotice(message, type = "success") {
    if (!this.noticeEl) return;
    this.noticeEl.textContent = message;
    this.noticeEl.className = `admin-notice ${type}`;
  }

  /**
   * Clear status notification.
   */
  clearNotice() {
    if (!this.noticeEl) return;
    this.noticeEl.textContent = "";
    this.noticeEl.className = "admin-notice hidden";
  }

  /**
   * Render category dropdown options inside the Product form.
   */
  renderCategoryOptions(categories, selectedValue = "") {
    if (!this.prodCategorySelect) return;
    if (!categories.length) {
      this.prodCategorySelect.innerHTML =
        '<option value="">Add a category first</option>';
      return;
    }
    this.prodCategorySelect.innerHTML = categories
      .map((cat) => {
        const safeKey = this.helpers.escapeHtml(cat.key);
        const selected = cat.key === selectedValue ? "selected" : "";
        return `<option value="${safeKey}" ${selected}>${safeKey}</option>`;
      })
      .join("");
  }

  /**
   * Render products list in the Products management tab.
   */
  renderProducts(products, formatMoney, { onEdit, onDelete }) {
    if (!this.productList) return;
    const filter = String(this.productSearch?.value || "")
      .toLowerCase()
      .trim();
    const visible = filter
      ? products.filter((p) =>
          `${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(filter),
        )
      : products;

    if (!visible.length) {
      this.productList.innerHTML =
        '<div class="admin-empty">No matching products found.</div>';
      return;
    }

    this.productList.innerHTML = visible
      .map((product) => {
        const safeId = this.helpers.escapeHtml(product.id);
        const safeName = this.helpers.escapeHtml(product.name);
        const safeCat = this.helpers.escapeHtml(product.category);
        const safeTone = this.helpers.escapeHtml(product.tone || "#e8edf3");
        const priceLabel = product.price
          ? formatMoney(product.price)
          : "Quote required";
        const isConfirming = this.pendingDeleteId === product.id;

        const thumbHtml = product.image
          ? `<img src="${this.helpers.escapeHtml(product.image)}" alt="${safeName}" onerror="this.style.display='none'">`
          : `<span>${this.helpers.escapeHtml((product.label || "UR").slice(0, 6))}</span>`;

        return (
          `<div class="admin-item-row">` +
          `<div class="admin-item-thumb" style="--tone:${safeTone}">${thumbHtml}</div>` +
          `<div class="admin-item-info">` +
          `<strong>${safeName}</strong>` +
          `<small>${safeCat} · ${this.helpers.escapeHtml(priceLabel)}${product.badge ? ` · ${this.helpers.escapeHtml(product.badge)}` : ""}</small>` +
          `</div>` +
          `<div class="admin-item-actions">` +
          `<button type="button" class="admin-btn-sm" data-edit-prod="${safeId}">Edit</button>` +
          `<button type="button" class="admin-btn-sm danger ${isConfirming ? "confirming" : ""}" data-del-prod="${safeId}">${isConfirming ? "Confirm?" : "Delete"}</button>` +
          `</div>` +
          `</div>`
        );
      })
      .join("");

    this.productList.querySelectorAll("[data-edit-prod]").forEach((btn) => {
      btn.onclick = () => onEdit(btn.dataset.editProd);
    });
    this.productList.querySelectorAll("[data-del-prod]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.delProd;
        if (this.pendingDeleteId === id) {
          this.pendingDeleteId = null;
          onDelete(id);
        } else {
          this.pendingDeleteId = id;
          this.renderProducts(products, formatMoney, { onEdit, onDelete });
        }
      };
    });
  }

  /**
   * Populate the Product form for creating a new product or editing an existing one.
   */
  setProductForm(product = null, categories = []) {
    const isEdit = Boolean(product);
    if (this.productFormTitle) {
      this.productFormTitle.textContent = isEdit
        ? "Edit product"
        : "Add new product";
    }
    if (this.prodSubmitBtn) {
      this.prodSubmitBtn.textContent = isEdit ? "Save changes" : "Add product";
    }
    if (this.prodCancelBtn) {
      this.prodCancelBtn.classList.toggle("hidden", !isEdit);
    }

    if (this.prodIdInput) this.prodIdInput.value = product ? product.id : "";
    if (this.prodNameInput) this.prodNameInput.value = product ? product.name : "";
    this.renderCategoryOptions(
      categories,
      product ? product.category : categories[0]?.key || "",
    );
    if (this.prodPriceInput) {
      this.prodPriceInput.value = product ? product.price : "";
    }
    if (this.prodBadgeInput) {
      this.prodBadgeInput.value = product ? product.badge || "" : "";
    }
    if (this.prodLabelInput) {
      this.prodLabelInput.value = product ? product.label || "" : "YOUR NAME";
    }
    if (this.prodToneInput) {
      this.prodToneInput.value = product ? product.tone || "#dce4ed" : "#dce4ed";
    }
    if (this.prodVariantsInput) {
      this.prodVariantsInput.value = product
        ? (product.variants || []).join(", ")
        : "Standard";
    }
    if (this.prodImageInput) {
      this.prodImageInput.value = product ? product.image || "" : "";
    }
    if (this.prodImageFileInput) {
      this.prodImageFileInput.value = "";
    }
    if (this.prodDescInput) {
      this.prodDescInput.value = product ? product.desc || "" : "";
    }
  }

  /**
   * Read values from the Product form.
   */
  getProductFormData() {
    return {
      id: this.prodIdInput?.value || "",
      name: this.prodNameInput?.value || "",
      category: this.prodCategorySelect?.value || "",
      price: this.prodPriceInput?.value || 0,
      badge: this.prodBadgeInput?.value || "",
      label: this.prodLabelInput?.value || "",
      tone: this.prodToneInput?.value || "#dce4ed",
      variants: this.prodVariantsInput?.value || "",
      image: this.prodImageInput?.value || "",
      desc: this.prodDescInput?.value || "",
    };
  }

  /**
   * Render categories list in the Categories management tab.
   */
  renderCategories(categories, getProductCount, { onEdit, onDelete }) {
    if (!this.categoryList) return;
    if (!categories.length) {
      this.categoryList.innerHTML =
        '<div class="admin-empty">No categories yet. Add one using the form.</div>';
      return;
    }

    this.categoryList.innerHTML = categories
      .map((cat) => {
        const safeKey = this.helpers.escapeHtml(cat.key);
        const safeLabel = this.helpers.escapeHtml(cat.label);
        const count = getProductCount(cat.key);
        const isConfirming = this.pendingDeleteCat === cat.key;
        const delText = isConfirming
          ? count > 0
            ? `Delete + ${count} item(s)?`
            : "Confirm?"
          : "Delete";

        return (
          `<div class="admin-item-row category-row">` +
          `<div class="admin-item-info">` +
          `<strong>${safeKey}</strong>` +
          `<small>${safeLabel} · ${count} product${count === 1 ? "" : "s"}</small>` +
          `</div>` +
          `<div class="admin-item-actions">` +
          `<button type="button" class="admin-btn-sm" data-edit-cat="${safeKey}">Edit</button>` +
          `<button type="button" class="admin-btn-sm danger ${isConfirming ? "confirming" : ""}" data-del-cat="${safeKey}">${delText}</button>` +
          `</div>` +
          `</div>`
        );
      })
      .join("");

    this.categoryList.querySelectorAll("[data-edit-cat]").forEach((btn) => {
      btn.onclick = () => onEdit(btn.dataset.editCat);
    });
    this.categoryList.querySelectorAll("[data-del-cat]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.delCat;
        if (this.pendingDeleteCat === key) {
          this.pendingDeleteCat = null;
          onDelete(key);
        } else {
          this.pendingDeleteCat = key;
          this.renderCategories(categories, getProductCount, {
            onEdit,
            onDelete,
          });
        }
      };
    });
  }

  /**
   * Populate the Category form for adding or editing a category.
   */
  setCategoryForm(category = null) {
    const isEdit = Boolean(category);
    if (this.categoryFormTitle) {
      this.categoryFormTitle.textContent = isEdit
        ? "Edit category"
        : "Add new category";
    }
    if (this.catSubmitBtn) {
      this.catSubmitBtn.textContent = isEdit ? "Save category" : "Add category";
    }
    if (this.catCancelBtn) {
      this.catCancelBtn.classList.toggle("hidden", !isEdit);
    }
    if (this.catOldKeyInput) {
      this.catOldKeyInput.value = category ? category.key : "";
    }
    if (this.catKeyInput) {
      this.catKeyInput.value = category ? category.key : "";
    }
    if (this.catLabelInput) {
      this.catLabelInput.value = category ? category.label : "";
    }
  }

  /**
   * Read values from the Category form.
   */
  getCategoryFormData() {
    return {
      oldKey: this.catOldKeyInput?.value || "",
      key: this.catKeyInput?.value || "",
      label: this.catLabelInput?.value || "",
    };
  }

  /**
   * Read values from the Change Password form.
   */
  getPasswordFormData() {
    return {
      currentPassword: this.currPassInput?.value || "",
      newPassword: this.newPassInput?.value || "",
      confirmPassword: this.confirmPassInput?.value || "",
    };
  }

  /**
   * Clear password inputs.
   */
  resetPasswordForm() {
    if (this.passwordForm) this.passwordForm.reset();
  }

  /**
   * Convert an uploaded image file into a compact resized data URL for storage.
   */
  readResizedImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image file."));
        img.onload = () => {
          const maxDim = 520;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /**
   * Bind all Admin Panel DOM event listeners.
   */
  bindEvents({
    onOpen,
    onClose,
    onLogin,
    onLogout,
    onTabChange,
    onProductSearch,
    onSaveProduct,
    onCancelProductEdit,
    onSaveCategory,
    onCancelCategoryEdit,
    onChangePassword,
    onResetCatalog,
  }) {
    if (this.openBtn) this.openBtn.onclick = onOpen;
    if (this.closeBtn) this.closeBtn.onclick = onClose;
    if (this.modal) {
      this.modal.onclick = (event) => {
        if (event.target === this.modal) onClose();
      };
    }

    if (this.loginForm) {
      this.loginForm.onsubmit = (event) => {
        event.preventDefault();
        onLogin(this.loginPassword?.value || "");
      };
    }
    if (this.logoutBtn) this.logoutBtn.onclick = onLogout;

    this.tabButtons.forEach((btn) => {
      btn.onclick = () => onTabChange(btn.dataset.adminTab);
    });

    if (this.productSearch) {
      this.productSearch.addEventListener("input", onProductSearch);
    }

    if (this.prodImageFileInput) {
      this.prodImageFileInput.onchange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        try {
          const dataUrl = await this.readResizedImageFile(file);
          if (this.prodImageInput) this.prodImageInput.value = dataUrl;
          this.showNotice("Image attached. Save product to apply.", "success");
        } catch (err) {
          this.showNotice(err.message, "error");
        }
      };
    }

    if (this.productForm) {
      this.productForm.onsubmit = (event) => {
        event.preventDefault();
        onSaveProduct(this.getProductFormData());
      };
    }
    if (this.prodCancelBtn) {
      this.prodCancelBtn.onclick = onCancelProductEdit;
    }

    if (this.categoryForm) {
      this.categoryForm.onsubmit = (event) => {
        event.preventDefault();
        onSaveCategory(this.getCategoryFormData());
      };
    }
    if (this.catCancelBtn) {
      this.catCancelBtn.onclick = onCancelCategoryEdit;
    }

    if (this.passwordForm) {
      this.passwordForm.onsubmit = (event) => {
        event.preventDefault();
        onChangePassword(this.getPasswordFormData());
      };
    }

    if (this.resetCatalogBtn) {
      this.resetCatalogBtn.onclick = () => {
        if (this.pendingReset) {
          this.pendingReset = false;
          this.resetCatalogBtn.textContent = "Reset to default catalogue";
          onResetCatalog();
        } else {
          this.pendingReset = true;
          this.resetCatalogBtn.textContent = "Click again to confirm reset";
        }
      };
    }
  }
};
