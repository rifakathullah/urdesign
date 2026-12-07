(function () {
  window.URDesigns = window.URDesigns || {};
  window.URDesigns.Models = window.URDesigns.Models || {};

  // Edit this catalogue to change product names, sample prices, variants and image URLs.
  const INITIAL_PRODUCTS = [
  {
    id: "bottle",
    name: "Vacuum-Insulated Water Bottle",
    category: "Bottles",
    price: 4500,
    badge: "Popular",
    tone: "#dce4ed",
    label: "YOUR NAME",
    desc: "A practical insulated bottle made personal with a name, logo or short message.",
    variants: ["Silver", "Black", "White", "Navy Blue", "Custom colour"],
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "pen",
    name: "Personalised Engraved Pen",
    category: "Pens",
    price: 1800,
    badge: "Gift idea",
    tone: "#e9e8e4",
    label: "SIGNATURE",
    desc: "A refined pen customised with a name, initials, company logo or message.",
    variants: ["Silver", "Black", "Gold", "Rose Gold"],
    image:
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "wood-round",
    name: "Round Wooden Key Tag",
    category: "Wooden Key Tags",
    price: 650,
    badge: "Natural",
    tone: "#c99b6b",
    label: "HELLO",
    desc: "Natural wood grain with a personalised engraving. A simple everyday keepsake.",
    variants: ["Natural wood", "Dark wood finish"],
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "wood-rect",
    name: "Rectangular Wooden Key Tag",
    category: "Wooden Key Tags",
    price: 700,
    tone: "#d4b18b",
    label: "YOUR LOGO",
    desc: "A clean rectangular wooden key tag for names, logos, dates or short messages.",
    variants: ["Natural wood", "Dark wood finish"],
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "acrylic",
    name: "Custom Acrylic Key Tag",
    category: "Acrylic Key Tags",
    price: 850,
    badge: "Customisable",
    tone: "#d7dff0",
    label: "BE UNIQUE",
    desc: "A colourful acrylic key tag. Choose a shape and colour, then add your design.",
    variants: [
      "Clear",
      "Black",
      "White",
      "Red",
      "Blue",
      "Pink",
      "Custom shape",
    ],
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "metal-key",
    name: "Personalised Metal Key Tag",
    category: "Metal Key Tags",
    price: 1200,
    tone: "#c8cdd2",
    label: "EST. 2026",
    desc: "A sleek metal key tag with a crisp personalised engraving.",
    variants: [
      "Silver rectangle",
      "Black rectangle",
      "Gold rectangle",
      "Round silver",
      "Custom style",
    ],
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "bracelet",
    name: "Engraved Bracelet",
    category: "Bracelets",
    price: 2200,
    badge: "Personal gift",
    tone: "#d9d1c8",
    label: "ALWAYS",
    desc: "A thoughtful bracelet personalised with a name, date, initials or short message.",
    variants: ["Silver", "Gold", "Black", "Rose Gold", "Adjustable style"],
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "ring",
    name: "Personalised Engraving Ring",
    category: "Rings",
    price: 2000,
    tone: "#dedbd4",
    label: "LOVE",
    desc: "Minimal rings in silver and gold finishes, personalised with a small inscription.",
    variants: ["Silver", "Gold", "Black", "Please confirm ring size"],
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "glass-4",
    name: "Photo Glass Frame 4 × 4″",
    category: "Photo Glass Frames",
    price: 3500,
    badge: "Keepsake",
    tone: "#d9e2eb",
    label: "YOUR PHOTO",
    desc: "A compact photo glass frame for a favourite memory. Upload your photo when ordering.",
    variants: ["4 × 4 inch"],
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "glass-a5",
    name: "Photo Glass Frame A5",
    category: "Photo Glass Frames",
    price: 5500,
    tone: "#d9e2eb",
    label: "YOUR PHOTO",
    desc: "A personalised A5 glass photo frame, ideal for desks and thoughtful gifts.",
    variants: ["A5"],
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "glass-a4",
    name: "Photo Glass Frame A4",
    category: "Photo Glass Frames",
    price: 8500,
    badge: "Best seller",
    tone: "#d9e2eb",
    label: "YOUR PHOTO",
    desc: "A larger A4 glass photo frame to showcase your favourite photograph.",
    variants: ["A4"],
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "glass-a3",
    name: "Photo Glass Frame A3",
    category: "Photo Glass Frames",
    price: 12500,
    tone: "#d9e2eb",
    label: "YOUR PHOTO",
    desc: "An impressive A3 glass photo frame for a standout personalised display.",
    variants: ["A3"],
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "glass-custom",
    name: "Custom-Size Photo Glass Frame",
    category: "Photo Glass Frames",
    price: 0,
    badge: "Made to order",
    tone: "#d9e2eb",
    label: "YOUR SIZE",
    desc: "Need a different dimension? Choose custom size and tell us the measurements for a quotation.",
    variants: ["Custom size — quote required"],
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85",
  },
];

/**
 * ProductModel encapsulates product catalogue data, category metadata,
 * localStorage persistence, CRUD operations, lookup, filtering, and sorting.
 */
window.URDesigns.Models.ProductModel = class ProductModel {
  constructor(
    defaultProducts = INITIAL_PRODUCTS,
    defaultCategories = [],
    storageKeys = {},
    dbService = null,
  ) {
    this.dbService = dbService;
    this.defaultProducts = defaultProducts.map((p) => ({
      ...p,
      variants: Array.isArray(p.variants) ? p.variants.slice() : [],
    }));
    this.defaultCategories = defaultCategories.map((c) => ({ ...c }));
    this.productsStorageKey =
      storageKeys.productsStorageKey || "urDesignsProducts";
    this.categoriesStorageKey =
      storageKeys.categoriesStorageKey || "urDesignsCategories";

    this.products = this.loadList(
      this.productsStorageKey,
      this.defaultProducts,
    );
    this.categories = this.loadList(
      this.categoriesStorageKey,
      this.defaultCategories,
    );
  }

  /**
   * Sync catalogue from Firestore when connected; seed defaults if empty.
   */
  async syncFromDatabase() {
    if (!this.dbService || !this.dbService.isConnected()) return false;
    try {
      const remote = await this.dbService.loadCatalog();
      if (!remote) return false;
      if (remote.products.length === 0 && remote.categories.length === 0) {
        await this.dbService.seedCatalog(this.products, this.categories);
        return false;
      }
      if (remote.categories.length) {
        this.categories = remote.categories;
      }
      if (remote.products.length) {
        this.products = remote.products;
      }
      this.save();
      return true;
    } catch (err) {
      console.warn("Firestore catalog sync failed:", err);
      return false;
    }
  }

  /**
   * Load an array from localStorage safely, falling back to cloned defaults.
   */
  loadList(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback.map((item) => ({ ...item }));
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed
        : fallback.map((item) => ({ ...item }));
    } catch {
      return fallback.map((item) => ({ ...item }));
    }
  }

  /**
   * Persist products and categories to localStorage.
   */
  save() {
    try {
      localStorage.setItem(
        this.productsStorageKey,
        JSON.stringify(this.products),
      );
      localStorage.setItem(
        this.categoriesStorageKey,
        JSON.stringify(this.categories),
      );
    } catch {
      // Ignore storage quota/availability errors in restricted contexts.
    }
  }

  /**
   * Return all products in catalogue order.
   */
  getAll() {
    return this.products.slice();
  }

  /**
   * Return total number of products in the catalogue.
   */
  getTotalCount() {
    return this.products.length;
  }

  /**
   * Return configured category metadata list.
   */
  getCategories() {
    return this.categories.slice();
  }

  /**
   * Count how many products belong to a given category key.
   */
  getCategoryProductCount(categoryKey) {
    return this.products.filter((p) => p.category === categoryKey).length;
  }

  /**
   * Find a single product by its unique ID.
   */
  getById(id) {
    return this.products.find((product) => product.id === id) || null;
  }

  /**
   * Find the representative (first) product for a given category.
   */
  getFirstByCategory(category) {
    return (
      this.products.find((product) => product.category === category) || null
    );
  }

  /**
   * Add a new category ({ key, label }).
   */
  addCategory({ key, label }) {
    const cleanKey = String(key || "").trim();
    const cleanLabel = String(label || "").trim() || cleanKey;
    if (!cleanKey) {
      throw new Error("Category name is required.");
    }
    const exists = this.categories.some(
      (c) => c.key.toLowerCase() === cleanKey.toLowerCase(),
    );
    if (exists) {
      throw new Error(`Category "${cleanKey}" already exists.`);
    }
    const created = { key: cleanKey, label: cleanLabel };
    this.categories.push(created);
    this.save();
    if (this.dbService) this.dbService.saveCategory(created).catch(console.warn);
    return created;
  }

  /**
   * Update an existing category and cascade key renames to matching products.
   */
  updateCategory(oldKey, { key, label }) {
    const target = this.categories.find((c) => c.key === oldKey);
    if (!target) {
      throw new Error("Category not found.");
    }
    const cleanKey = String(key || "").trim();
    const cleanLabel = String(label || "").trim() || cleanKey;
    if (!cleanKey) {
      throw new Error("Category name is required.");
    }
    const conflict = this.categories.some(
      (c) => c.key !== oldKey && c.key.toLowerCase() === cleanKey.toLowerCase(),
    );
    if (conflict) {
      throw new Error(`Category "${cleanKey}" already exists.`);
    }

    target.key = cleanKey;
    target.label = cleanLabel;

    const updatedProducts = [];
    if (oldKey !== cleanKey) {
      this.products.forEach((product) => {
        if (product.category === oldKey) {
          product.category = cleanKey;
          updatedProducts.push(product);
        }
      });
    }

    this.save();
    if (this.dbService) {
      this.dbService
        .renameCategory(oldKey, { ...target }, updatedProducts)
        .catch(console.warn);
    }
    return { ...target };
  }

  /**
   * Delete a category and any products assigned to it.
   */
  deleteCategory(key) {
    const before = this.categories.length;
    this.categories = this.categories.filter((c) => c.key !== key);
    if (this.categories.length === before) {
      throw new Error("Category not found.");
    }
    const removedProductIds = this.products
      .filter((p) => p.category === key)
      .map((p) => p.id);
    this.products = this.products.filter((p) => p.category !== key);
    this.save();
    if (this.dbService) {
      this.dbService
        .deleteCategory(key, removedProductIds)
        .catch(console.warn);
    }
  }

  /**
   * Add a new product to the catalogue.
   */
  addProduct(productData, slugify) {
    const name = String(productData.name || "").trim();
    const category = String(productData.category || "").trim();
    if (!name) throw new Error("Product name is required.");
    if (!category) throw new Error("Please select a category.");

    const baseId = slugify ? slugify(name) : `prod-${Date.now()}`;
    let id = baseId;
    let suffix = 2;
    while (this.products.some((p) => p.id === id)) {
      id = `${baseId}-${suffix++}`;
    }

    const product = this.normalizeProduct({ ...productData, id });
    this.products.unshift(product);
    this.save();
    if (this.dbService) this.dbService.saveProduct(product).catch(console.warn);
    return product;
  }

  /**
   * Update an existing product by ID.
   */
  updateProduct(id, productData) {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error("Product not found.");
    }
    const name = String(productData.name || "").trim();
    const category = String(productData.category || "").trim();
    if (!name) throw new Error("Product name is required.");
    if (!category) throw new Error("Please select a category.");

    const updated = this.normalizeProduct({ ...productData, id });
    this.products[index] = updated;
    this.save();
    if (this.dbService) this.dbService.saveProduct(updated).catch(console.warn);
    return updated;
  }

  /**
   * Delete a product by ID.
   */
  deleteProduct(id) {
    const before = this.products.length;
    this.products = this.products.filter((p) => p.id !== id);
    if (this.products.length === before) {
      throw new Error("Product not found.");
    }
    this.save();
    if (this.dbService) this.dbService.deleteProduct(id).catch(console.warn);
  }

  /**
   * Normalize product fields before persisting.
   */
  normalizeProduct(data) {
    const variantsRaw = Array.isArray(data.variants)
      ? data.variants
      : String(data.variants || "")
          .split(",")
          .map((v) => v.trim())
          .filter(Boolean);

    const priceNum = Math.max(0, Number(data.price) || 0);
    return {
      id: data.id,
      name: String(data.name || "").trim(),
      category: String(data.category || "").trim(),
      price: priceNum,
      badge: String(data.badge || "").trim(),
      tone: String(data.tone || "#dce4ed").trim() || "#dce4ed",
      label: String(data.label || "PERSONALISED").trim() || "PERSONALISED",
      desc: String(data.desc || "").trim(),
      variants: variantsRaw.length ? variantsRaw : ["Standard"],
      image: String(data.image || "").trim(),
    };
  }

  /**
   * Restore default catalogue products and categories.
   */
  resetToDefaults() {
    this.products = this.defaultProducts.map((p) => ({
      ...p,
      variants: p.variants.slice(),
    }));
    this.categories = this.defaultCategories.map((c) => ({ ...c }));
    try {
      localStorage.removeItem(this.productsStorageKey);
      localStorage.removeItem(this.categoriesStorageKey);
    } catch {
      // Ignore storage errors.
    }
  }

  /**
   * Filter and sort products based on active category, search query, and sort mode.
   */
  query({ category = "All", searchTerm = "", sortBy = "featured" } = {}) {
    const normalizedSearch = String(searchTerm).toLowerCase().trim();
    const list = this.products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;
      if (!matchesCategory) return false;
      if (!normalizedSearch) return true;
      const haystack = `${product.name} ${product.category} ${product.desc}`;
      return haystack.toLowerCase().includes(normalizedSearch);
    });

    if (sortBy === "low") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }
};
})();
