window.URDesigns = window.URDesigns || {};
window.URDesigns.Views = window.URDesigns.Views || {};

/**
 * ProductModalView manages the product customisation modal DOM,
 * variant selector, engraving fields, artwork selection feedback, and open/close state.
 */
window.URDesigns.Views.ProductModalView = class ProductModalView {
  constructor(helpers) {
    this.helpers = helpers;
    this.modal = document.querySelector("#productModal");
    this.closeBtn = document.querySelector("#modalClose");
    this.imageEl = document.querySelector("#modalImage");
    this.categoryEl = document.querySelector("#modalCategory");
    this.nameEl = document.querySelector("#modalName");
    this.descriptionEl = document.querySelector("#modalDescription");
    this.priceEl = document.querySelector("#modalPrice");
    this.variantSelect = document.querySelector("#variantSelect");
    this.engravingText = document.querySelector("#engravingText");
    this.engravingNotes = document.querySelector("#engravingNotes");
    this.artworkUpload = document.querySelector("#artworkUpload");
    this.uploadName = document.querySelector("#uploadName");
    this.quantityInput = document.querySelector("#quantityInput");
    this.addToCartBtn = document.querySelector("#addToCart");
    this.defaultUploadText =
      "Optional — attach an image for your custom design.";
  }

  /**
   * Populate modal fields for the selected product and display the modal.
   */
  open(product, formatMoney) {
    if (!product || !this.modal) return;

    if (this.imageEl) {
      this.imageEl.innerHTML = this.helpers.artInnerMarkup(product);
      this.imageEl.style.setProperty("--tone", product.tone || "#e8edf3");
    }
    if (this.categoryEl) this.categoryEl.textContent = product.category;
    if (this.nameEl) this.nameEl.textContent = product.name;
    if (this.descriptionEl) this.descriptionEl.textContent = product.desc;
    if (this.priceEl) {
      this.priceEl.textContent = product.price
        ? formatMoney(product.price)
        : "Price on request";
    }
    if (this.variantSelect) {
      this.variantSelect.innerHTML = product.variants
        .map((variant) => `<option>${this.helpers.escapeHtml(variant)}</option>`)
        .join("");
    }
    if (this.engravingText) this.engravingText.value = "";
    if (this.engravingNotes) this.engravingNotes.value = "";
    if (this.artworkUpload) this.artworkUpload.value = "";
    this.setUploadLabel("");
    if (this.quantityInput) this.quantityInput.value = 1;

    this.modal.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  /**
   * Hide the product customisation modal and restore page scroll.
   */
  close() {
    if (!this.modal) return;
    this.modal.classList.remove("show");
    document.body.style.overflow = "";
  }

  /**
   * Update helper text beneath the artwork upload input.
   */
  setUploadLabel(fileName) {
    if (!this.uploadName) return;
    this.uploadName.textContent = fileName
      ? `Selected: ${fileName} (you'll attach it in WhatsApp)`
      : this.defaultUploadText;
  }

  /**
   * Read the current form values entered by the user.
   */
  getFormData() {
    return {
      variant: this.variantSelect ? this.variantSelect.value : "",
      engraving: this.engravingText ? this.engravingText.value : "",
      notes: this.engravingNotes ? this.engravingNotes.value : "",
      qty: this.quantityInput ? this.quantityInput.value : 1,
    };
  }

  /**
   * Bind modal close, artwork file selection, and add-to-cart interactions.
   */
  bindEvents({ onClose, onAddToCart, onFileSelected }) {
    if (this.closeBtn) {
      this.closeBtn.onclick = onClose;
    }
    if (this.modal) {
      this.modal.onclick = (event) => {
        if (event.target === this.modal) onClose();
      };
    }
    if (this.addToCartBtn) {
      this.addToCartBtn.onclick = onAddToCart;
    }
    if (this.artworkUpload) {
      this.artworkUpload.onchange = (event) => {
        const fileName = event.target.files[0]?.name || "";
        onFileSelected(fileName);
      };
    }
  }
};
