window.URDesigns = window.URDesigns || {};

/**
 * Storefront configuration and category metadata.
 * Edit whatsappNumber, currency, and brand details here before publishing.
 */
window.URDesigns.Config = {
  brand: "UR Designs",
  currency: "LKR",
  // Replace this with your WhatsApp number including country code, digits only. Example: 94771234567
  whatsappNumber: "94760151919",
  // Sample prices are starting/demo prices. Update these to your real selling prices before publishing.
  pricesAreDemo: true,
  storageKey: "urDesignsCart",
  adminConfig: {
    productsStorageKey: "urDesignsProducts",
    categoriesStorageKey: "urDesignsCategories",
    passwordStorageKey: "urDesignsAdminPassHash",
    sessionStorageKey: "urDesignsAdminSession",
    // Default password for first-time login; change it inside the Admin Panel.
    defaultPassword: "admin123",
  },
  firebase: {
    enabled: true,
    apiKey: "AIzaSyAziMP5_v9KRCc94Yrc8hPMyL0lCU34-Vg",
    authDomain: "urdesign-f1122.firebaseapp.com",
    projectId: "urdesign-f1122",
    storageBucket: "urdesign-f1122.firebasestorage.app",
    messagingSenderId: "413901432989",
    appId: "1:413901432989:web:6deee49d8fd6fdf2258c74",
    measurementId: "G-S5EYHS5YTL",
  },
  contact: [
    {
      label: "Location",
      value: "Oddamavadi, Sri Lanka",
      icon: "⌖",
    },
    {
      label: "WhatsApp / Phone",
      value: "+94 76 015 1919",
      icon: "✆",
      href: "https://wa.me/94760151919",
      external: true,
    },
    {
      label: "Email",
      value: "urdesigns99@gmail.com",
      icon: "✉",
      href: "mailto:urdesigns99@gmail.com",
    },
    {
      label: "Instagram",
      value: "@urdesigns99",
      icon: "◎",
      href: "https://www.instagram.com/urdesigns99",
      external: true,
    },
    {
      label: "TikTok",
      value: "@ur.designs",
      icon: "♪",
      href: "https://www.tiktok.com/@ur.designs",
      external: true,
    },
    {
      label: "Facebook",
      value: "UR Designs",
      icon: "f",
    },
  ],
  categories: [
    { key: "Bottles", label: "Insulated bottles" },
    { key: "Pens", label: "Personalised pens" },
    { key: "Wooden Key Tags", label: "Wooden key tags" },
    { key: "Acrylic Key Tags", label: "Acrylic key tags" },
    { key: "Metal Key Tags", label: "Metal key tags" },
    { key: "Bracelets", label: "Engraved bracelets" },
    { key: "Rings", label: "Silver & gold rings" },
    { key: "Photo Glass Frames", label: "Photo glass frames" },
  ],
};
