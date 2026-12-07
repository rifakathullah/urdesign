window.URDesigns = window.URDesigns || {};
window.URDesigns.Views = window.URDesigns.Views || {};

/**
 * CartView manages the slide-out cart drawer DOM, header badge counters,
 * empty state, and line-item quantity/removal event bindings.
 */
window.URDesigns.Views.CartView = class CartView {
  constructor(helpers) {
    this.helpers = helpers;
    this.overlay = document.querySelector("#overlay");
    this.drawer = document.querySelector("#cartDrawer");
    this.openBtn = document.querySelector("#cartOpen");
    this.closeBtn = document.querySelector("#cartClose");
    this.continueBtn = document.querySelector("#continueShopping");
    this.checkoutBtn = document.querySelector("#checkoutBtn");
    this.cartCount = document.querySelector("#cartCount");
    this.drawerCount = document.querySelector("#drawerCount");
    this.cartTotal = document.querySelector("#cartTotal");
    this.cartItems = document.querySelector("#cartItems");
    this.cartEmpty = document.querySelector("#cartEmpty");
    this.cartBottom = document.querySelector("#cartBottom");
  }

  /**
   * Render cart line items, badge counters, and total price.
   */
  render({ items, count, total, getProductById, formatMoney, onUpdateQty, onRemove }) {
    if (this.cartCount) this.cartCount.textContent = count;
    if (this.drawerCount) this.drawerCount.textContent = `(${count})`;
    if (this.cartTotal) this.cartTotal.textContent = formatMoney(total);

    if (this.cartItems) {
      this.cartItems.innerHTML = items
        .map((item) => {
          const product = getProductById(item.id) || {
            tone: "#e9e8e4",
            label: "CUSTOM",
          };
          const engravingMeta = item.engraving
            ? ` · Text: ${this.helpers.escapeHtml(item.engraving)}`
            : "";
          const fileMeta = item.file
            ? ` · File: ${this.helpers.escapeHtml(item.file)}`
            : "";
          const linePrice = item.price
            ? formatMoney(item.price * item.qty)
            : "Quote";
          const safeKey = this.helpers.escapeHtml(item.key);

          return (
            `<div class="cart-row">` +
            `<div class="cart-thumb" style="--tone:${this.helpers.escapeHtml(product.tone)}">${this.helpers.escapeHtml(product.label)}</div>` +
            `<div>` +
            `<h4>${this.helpers.escapeHtml(item.name)}</h4>` +
            `<small>${this.helpers.escapeHtml(item.variant)}${engravingMeta}${fileMeta}</small>` +
            `<div class="cart-qty">` +
            `<button data-qty="-1" data-key="${safeKey}">−</button>` +
            `<span>${item.qty}</span>` +
            `<button data-qty="1" data-key="${safeKey}">+</button>` +
            `</div>` +
            `<button class="remove-item" data-remove="${safeKey}">Remove</button>` +
            `</div>` +
            `<strong>${this.helpers.escapeHtml(linePrice)}</strong>` +
            `</div>`
          );
        })
        .join("");

      this.cartItems.querySelectorAll("[data-qty]").forEach((btn) => {
        btn.onclick = () =>
          onUpdateQty(btn.dataset.key, Number(btn.dataset.qty));
      });
      this.cartItems.querySelectorAll("[data-remove]").forEach((btn) => {
        btn.onclick = () => onRemove(btn.dataset.remove);
      });
    }

    const hasItems = items.length > 0;
    if (this.cartEmpty) this.cartEmpty.classList.toggle("hidden", hasItems);
    if (this.cartBottom) this.cartBottom.classList.toggle("hidden", !hasItems);
    if (this.cartItems) this.cartItems.classList.toggle("hidden", !hasItems);
  }

  /**
   * Open the slide-out cart drawer and backdrop overlay.
   */
  open() {
    if (this.overlay) this.overlay.classList.add("show");
    if (this.drawer) this.drawer.classList.add("open");
  }

  /**
   * Close the slide-out cart drawer and backdrop overlay.
   */
  close() {
    if (this.overlay) this.overlay.classList.remove("show");
    if (this.drawer) this.drawer.classList.remove("open");
  }

  /**
   * Bind drawer open/close, continue-shopping, and WhatsApp checkout buttons.
   */
  bindEvents({ onOpen, onClose, onContinueShopping, onCheckout }) {
    if (this.openBtn) this.openBtn.onclick = onOpen;
    if (this.closeBtn) this.closeBtn.onclick = onClose;
    if (this.overlay) this.overlay.onclick = onClose;
    if (this.continueBtn) this.continueBtn.onclick = onContinueShopping;
    if (this.checkoutBtn) this.checkoutBtn.onclick = onCheckout;
  }
};
