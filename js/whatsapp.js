(function () {
  "use strict";

  const NETO_WHATSAPP = "551146793006";
  const DEFAULT_MESSAGE = "Olá Neto! Gostaria de fazer uma simulação.";

  function buildUrl(message) {
    return `https://wa.me/${NETO_WHATSAPP}?text=${encodeURIComponent(message || DEFAULT_MESSAGE)}`;
  }

  function trackConversion(label) {
    if (typeof window.gtag === "function") {
      window.gtag("event", "whatsapp_click", {
        event_category: "lead",
        event_label: label || "whatsapp"
      });
    }

    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_name: label || "WhatsApp"
      });
    }
  }

  function bindWhatsappLinks() {
    document.querySelectorAll(".js-whatsapp").forEach((link) => {
      const message = link.dataset.message || DEFAULT_MESSAGE;
      link.setAttribute("href", buildUrl(message));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");

      link.addEventListener("click", () => {
        trackConversion(message);
      });
    });
  }

  function getValue(form, id) {
    const field = form.querySelector(`#${id}`);
    return field ? field.value.trim() : "";
  }

  function bindSimulationForm() {
    const form = document.querySelector("#simulation-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const nome = getValue(form, "nome");
      const telefone = getValue(form, "telefone");
      const modelo = getValue(form, "modelo");
      const entrada = getValue(form, "entrada");
      const uso = getValue(form, "uso");

      const message = [
        "Olá Neto! Gostaria de fazer uma simulação.",
        "",
        `Nome: ${nome}`,
        `Telefone: ${telefone}`,
        `Modelo de interesse: ${modelo}`,
        `Entrada disponível: ${entrada}`,
        `Uso principal: ${uso}`
      ].join("\n");

      trackConversion("formulario_simulacao");
      window.open(buildUrl(message), "_blank", "noopener");
      window.location.href = "pages/obrigado.html";
    });
  }

  window.NetoWhatsApp = {
    number: NETO_WHATSAPP,
    buildUrl
  };

  document.addEventListener("DOMContentLoaded", () => {
    bindWhatsappLinks();
    bindSimulationForm();
  });
})();
