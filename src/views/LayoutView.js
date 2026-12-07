window.URDesigns = window.URDesigns || {};
window.URDesigns.Views = window.URDesigns.Views || {};

/**
 * LayoutView manages global chrome elements: mobile navigation menu,
 * footer copyright year, and custom-order WhatsApp links.
 */
window.URDesigns.Views.LayoutView = class LayoutView {
  constructor(helpers) {
    this.helpers = helpers;
    this.menuToggle = document.querySelector("#menuToggle");
    this.mobileNav = document.querySelector("#mobileNav");
    this.mobileLinks = document.querySelectorAll(".mobile-nav a");
    this.yearEl = document.querySelector("#year");
    this.customWhatsApp = document.querySelector("#customWhatsApp");
    this.footerWhatsApp = document.querySelector("#footerWhatsApp");
    this.contactWhatsAppLink = document.querySelector("#contactWhatsAppLink");
    this.contactGrid = document.querySelector("#contactGrid");
  }

  /**
   * Populate dynamic footer year, WhatsApp deep links, and contact cards.
   */
  render({ year, customOrderUrl, contact = [] }) {
    if (this.yearEl) {
      this.yearEl.textContent = year;
    }
    [this.customWhatsApp, this.footerWhatsApp, this.contactWhatsAppLink].forEach(
      (link) => {
        if (!link) return;
        link.href = customOrderUrl;
        link.target = "_blank";
      },
    );
    this.renderContact(contact);
  }

  /**
   * Render store contact details into the contact section grid.
   */
  renderContact(contactItems) {
    if (!this.contactGrid) return;
    this.contactGrid.innerHTML = contactItems
      .map((item) => {
        const icon = this.helpers.escapeHtml(item.icon || "✦");
        const label = this.helpers.escapeHtml(item.label || "");
        const value = this.helpers.escapeHtml(item.value || "");
        const inner =
          `<div class="contact-icon" aria-hidden="true">${icon}</div>` +
          `<div>` +
          `<span class="contact-label">${label}</span>` +
          `<strong class="contact-value">${value}</strong>` +
          `</div>` +
          (item.href ? `<span class="contact-arrow">↗</span>` : "");

        if (item.href) {
          const href = this.helpers.escapeHtml(item.href);
          const targetAttr = item.external
            ? ` target="_blank" rel="noopener noreferrer"`
            : "";
          return `<a class="contact-card" href="${href}"${targetAttr}>${inner}</a>`;
        }
        return `<article class="contact-card">${inner}</article>`;
      })
      .join("");
  }

  /**
   * Wire mobile navigation drawer toggle and auto-close on link click.
   */
  bindNavigation() {
    if (this.menuToggle && this.mobileNav) {
      this.menuToggle.onclick = () => this.mobileNav.classList.toggle("show");
    }
    this.mobileLinks.forEach((link) => {
      link.onclick = () => {
        if (this.mobileNav) this.mobileNav.classList.remove("show");
      };
    });
  }

  /**
   * Progressively reveal major page sections as they enter the viewport.
   */
  initScrollReveal() {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = document.querySelectorAll(
      ".trust-strip, .categories-section, .custom-banner, .frame-section, .how-section, .custom-order-section, .about-section, .contact-section",
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" },
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) return;
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
};
