window.URDesigns = window.URDesigns || {};
window.URDesigns.Models = window.URDesigns.Models || {};

/**
 * CartModel manages shopping cart state, browser localStorage persistence,
 * quantity calculations, and WhatsApp order message construction.
 */
window.URDesigns.Models.CartModel = class CartModel {
  constructor(storageKey = "urDesignsCart") {
    this.storageKey = storageKey;
    this.items = this.load();
  }

  /**
   * Load persisted cart items from localStorage safely.
   */
  load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  /**
   * Persist current cart items to localStorage.
   */
  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch {
      // Ignore storage quota/availability errors in restricted contexts.
    }
  }

  /**
   * Return a shallow copy of cart items.
   */
  getItems() {
    return this.items.slice();
  }

  /**
   * Return total item quantity across all cart lines.
   */
  getCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  }

  /**
   * Return estimated monetary total across all cart lines.
   */
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  /**
   * Add a new customised product entry to the cart and persist it.
   */
  addItem({ product, variant, engraving, notes, file, qty }) {
    const clampedQty = Math.max(1, Math.min(99, Number(qty) || 1));
    const entry = {
      key: Date.now() + Math.random(),
      id: product.id,
      name: product.name,
      price: product.price,
      variant,
      engraving: String(engraving || "").trim(),
      notes: String(notes || "").trim(),
      file: file || "",
      qty: clampedQty,
    };
    this.items.push(entry);
    this.save();
    return entry;
  }

  /**
   * Adjust an item's quantity by delta (minimum 1) and persist.
   */
  updateQuantity(key, delta) {
    const item = this.items.find((entry) => String(entry.key) === String(key));
    if (!item) return;
    item.qty = Math.max(1, item.qty + Number(delta));
    this.save();
  }

  /**
   * Remove a cart line item by key and persist.
   */
  removeItem(key) {
    this.items = this.items.filter(
      (entry) => String(entry.key) !== String(key),
    );
    this.save();
  }

  /**
   * Build the formatted WhatsApp order summary message for the current cart.
   */
  buildOrderMessage(brandName, formatMoney) {
    if (!this.items.length) return "";
    const lines = this.items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name}\n` +
          `   Variant: ${item.variant}\n` +
          `   Quantity: ${item.qty}\n` +
          `   Engraving: ${item.engraving || "Not specified"}\n` +
          `   Notes: ${item.notes || "None"}\n` +
          `   Artwork: ${item.file || "Not attached"}\n` +
          `   Price: ${item.price ? formatMoney(item.price * item.qty) : "Quote required"}`,
      )
      .join("\n\n");

    const total = this.getTotal();
    return (
      `Hello ${brandName}! I'd like to place an order:\n\n` +
      `${lines}\n\n` +
      `Estimated total: ${formatMoney(total)}\n\n` +
      `Please confirm availability, final price and delivery details.`
    );
  }
};
