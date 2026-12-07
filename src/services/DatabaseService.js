window.URDesigns = window.URDesigns || {};
window.URDesigns.Services = window.URDesigns.Services || {};

/**
 * DatabaseService wraps Firebase Firestore operations for products,
 * categories, admin settings, and orders, with graceful fallback when
 * Firebase is not yet configured.
 */
window.URDesigns.Services.DatabaseService = class DatabaseService {
  constructor(firebaseConfig = {}) {
    this.config = firebaseConfig;
    this.db = null;
    this.ready = false;
    this.init();
  }

  /**
   * Initialize Firebase app and Firestore instance if enabled and configured.
   */
  init() {
    if (
      !this.config.enabled ||
      !this.config.apiKey ||
      !this.config.projectId ||
      typeof window.firebase === "undefined"
    ) {
      return;
    }

    try {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp({
          apiKey: this.config.apiKey,
          authDomain: this.config.authDomain,
          projectId: this.config.projectId,
          storageBucket: this.config.storageBucket,
          messagingSenderId: this.config.messagingSenderId,
          appId: this.config.appId,
        });
      }
      this.db = window.firebase.firestore();
      this.ready = true;
    } catch (err) {
      console.warn("Firebase initialization failed:", err);
      this.db = null;
      this.ready = false;
    }
  }

  /**
   * Return true when Firestore is initialized and ready.
   */
  isConnected() {
    return this.ready && this.db !== null;
  }

  /**
   * Load all products and categories from Firestore.
   */
  async loadCatalog() {
    if (!this.isConnected()) return null;
    const [prodSnap, catSnap] = await Promise.all([
      this.db.collection("products").get(),
      this.db.collection("categories").get(),
    ]);

    const products = prodSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    const categories = catSnap.docs.map((doc) => ({
      key: doc.id,
      ...doc.data(),
    }));
    return { products, categories };
  }

  /**
   * Seed initial products and categories into Firestore when empty.
   */
  async seedCatalog(products, categories) {
    if (!this.isConnected()) return;
    const batch = this.db.batch();
    categories.forEach((cat) => {
      const ref = this.db.collection("categories").doc(cat.key);
      batch.set(ref, { key: cat.key, label: cat.label });
    });
    products.forEach((prod) => {
      const ref = this.db.collection("products").doc(prod.id);
      batch.set(ref, prod);
    });
    await batch.commit();
  }

  async saveProduct(product) {
    if (!this.isConnected()) return;
    await this.db.collection("products").doc(product.id).set(product);
  }

  async deleteProduct(id) {
    if (!this.isConnected()) return;
    await this.db.collection("products").doc(id).delete();
  }

  async saveCategory(category) {
    if (!this.isConnected()) return;
    await this.db.collection("categories").doc(category.key).set(category);
  }

  async renameCategory(oldKey, newCategory, updatedProducts = []) {
    if (!this.isConnected()) return;
    const batch = this.db.batch();
    if (oldKey !== newCategory.key) {
      batch.delete(this.db.collection("categories").doc(oldKey));
    }
    batch.set(
      this.db.collection("categories").doc(newCategory.key),
      newCategory,
    );
    updatedProducts.forEach((prod) => {
      batch.set(this.db.collection("products").doc(prod.id), prod);
    });
    await batch.commit();
  }

  async deleteCategory(key, productIdsToDelete = []) {
    if (!this.isConnected()) return;
    const batch = this.db.batch();
    batch.delete(this.db.collection("categories").doc(key));
    productIdsToDelete.forEach((id) => {
      batch.delete(this.db.collection("products").doc(id));
    });
    await batch.commit();
  }

  async getAdminPasswordHash() {
    if (!this.isConnected()) return null;
    const doc = await this.db.collection("settings").doc("admin").get();
    return doc.exists ? doc.data().passwordHash || null : null;
  }

  async setAdminPasswordHash(passwordHash) {
    if (!this.isConnected()) return;
    await this.db.collection("settings").doc("admin").set({ passwordHash });
  }

  async saveOrder(order) {
    if (!this.isConnected()) return;
    await this.db.collection("orders").add({
      ...order,
      createdAt: new Date().toISOString(),
    });
  }
};
