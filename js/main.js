(function () {
  "use strict";

  function hideLoader() {
    const loader = document.querySelector("[data-loader]");
    document.body.classList.remove("loading");
    if (loader) loader.classList.add("is-hidden");
  }

  function bindReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    items.forEach((item) => observer.observe(item));
  }

  function bindFilters() {
    const filters = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-category]");
    if (!filters.length || !cards.length) return;

    filters.forEach((filter) => {
      filter.addEventListener("click", () => {
        const value = filter.dataset.filter;
        filters.forEach((item) => item.classList.remove("active"));
        filter.classList.add("active");

        cards.forEach((card) => {
          const categories = card.dataset.category || "";
          card.classList.toggle("is-hidden", value !== "all" && !categories.includes(value));
        });
      });
    });
  }

  function bindCookieBanner() {
    const banner = document.querySelector("[data-cookie-banner]");
    if (!banner) return;

    if (localStorage.getItem("neto-cookie-ok") === "1") {
      banner.classList.add("is-hidden");
      return;
    }

    banner.addEventListener("click", () => {
      localStorage.setItem("neto-cookie-ok", "1");
      banner.classList.add("is-hidden");
    });
  }

  function bindPhoneMask() {
    const input = document.querySelector("#telefone");
    if (!input) return;

    input.addEventListener("input", () => {
      const value = input.value.replace(/\D/g, "").slice(0, 11);
      if (value.length <= 2) {
        input.value = value;
      } else if (value.length <= 6) {
        input.value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length <= 10) {
        input.value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
      } else {
        input.value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      }
    });
  }

  function bindFaqBehavior() {
    const details = document.querySelectorAll(".accordion details");
    details.forEach((item) => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        details.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  }

  function bindParallax() {
    const media = document.querySelector(".hero__media img");
    if (!media || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    window.addEventListener("scroll", () => {
      const offset = Math.min(window.scrollY * 0.06, 36);
      media.style.transform = `scale(1.03) translateY(${offset}px)`;
    }, { passive: true });
  }

  document.body.classList.add("loading");

  document.addEventListener("DOMContentLoaded", () => {
    bindReveal();
    bindFilters();
    bindCookieBanner();
    bindPhoneMask();
    bindFaqBehavior();
    bindParallax();
  });

  window.addEventListener("load", () => {
    window.setTimeout(hideLoader, 380);
  });
})();
