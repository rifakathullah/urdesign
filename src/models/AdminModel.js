window.URDesigns = window.URDesigns || {};
window.URDesigns.Models = window.URDesigns.Models || {};

/**
 * AdminModel manages admin authentication state, salted password hashing
 * in localStorage, and password changes.
 */
window.URDesigns.Models.AdminModel = class AdminModel {
  constructor(adminConfig = {}, helpers, dbService = null) {
    this.helpers = helpers;
    this.dbService = dbService;
    this.passwordStorageKey =
      adminConfig.passwordStorageKey || "urDesignsAdminPassHash";
    this.sessionStorageKey =
      adminConfig.sessionStorageKey || "urDesignsAdminSession";
    this.defaultPassword = adminConfig.defaultPassword || "admin123";
    this.salt = "ur-designs-admin-v1:";
  }

  /**
   * Compute salted SHA-256 hash for an admin password.
   */
  hashPassword(plainText) {
    return this.helpers.sha256(`${this.salt}${String(plainText)}`);
  }

  /**
   * Return stored password hash, or null if default password is still active.
   */
  getStoredHash() {
    try {
      return localStorage.getItem(this.passwordStorageKey);
    } catch {
      return null;
    }
  }

  /**
   * Return true if the admin has not yet changed the initial default password.
   */
  isUsingDefaultPassword() {
    return !this.getStoredHash();
  }

  /**
   * Verify whether the provided password matches the active admin password.
   */
  verifyPassword(plainText) {
    const activeHash =
      this.getStoredHash() || this.hashPassword(this.defaultPassword);
    return this.hashPassword(plainText) === activeHash;
  }

  /**
   * Return whether the current browser tab session is authenticated.
   */
  isLoggedIn() {
    try {
      return sessionStorage.getItem(this.sessionStorageKey) === "1";
    } catch {
      return false;
    }
  }

  /**
   * Attempt login with the supplied password.
   */
  login(plainText) {
    if (!this.verifyPassword(plainText)) {
      return false;
    }
    try {
      sessionStorage.setItem(this.sessionStorageKey, "1");
    } catch {
      // Ignore sessionStorage errors.
    }
    return true;
  }

  /**
   * End the current admin session.
   */
  logout() {
    try {
      sessionStorage.removeItem(this.sessionStorageKey);
    } catch {
      // Ignore sessionStorage errors.
    }
  }

  /**
   * Validate and persist a new admin password.
   */
  changePassword(currentPassword, newPassword, confirmPassword) {
    if (!this.verifyPassword(currentPassword)) {
      throw new Error("Current password is incorrect.");
    }
    const cleanNew = String(newPassword || "");
    if (cleanNew.length < 4) {
      throw new Error("New password must be at least 4 characters long.");
    }
    if (cleanNew !== String(confirmPassword || "")) {
      throw new Error("New password and confirmation do not match.");
    }
    try {
      const nextHash = this.hashPassword(cleanNew);
      localStorage.setItem(this.passwordStorageKey, nextHash);
      if (this.dbService) {
        this.dbService.setAdminPasswordHash(nextHash).catch(console.warn);
      }
    } catch {
      throw new Error("Could not save password to browser storage.");
    }
  }

  /**
   * Sync admin password hash from Firestore when connected.
   */
  async syncFromDatabase() {
    if (!this.dbService || !this.dbService.isConnected()) return;
    try {
      const remoteHash = await this.dbService.getAdminPasswordHash();
      if (remoteHash) {
        localStorage.setItem(this.passwordStorageKey, remoteHash);
      }
    } catch (err) {
      console.warn("Firestore admin sync failed:", err);
    }
  }
};
