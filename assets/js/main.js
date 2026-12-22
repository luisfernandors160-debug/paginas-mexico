document.addEventListener("DOMContentLoaded", () => {
  // Año automático en el pie de página.
  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

  // Menú adaptable para teléfonos.
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      toggle.textContent = open ? "×" : "☰";
    });
  }

  // Animaciones de entrada al desplazarse por la página.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // La encuesta prepara un mensaje para WhatsApp; el visitante lo revisa y lo envía.
  const survey = document.getElementById("project-survey");
  if (survey) {
    survey.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(survey);
      const fields = [
        ["Nombre", data.get("name")],
        ["Negocio", data.get("business")],
        ["Tipo de página", data.get("kind")],
        ["Objetivo", data.get("goal")],
        ["Página actual", data.get("stage")],
        ["Detalles", data.get("details")]
      ];
      const message = "Hola, Páginas México. Me gustaría recibir información sobre un proyecto web.%0A%0A" +
        fields.filter(([, value]) => value && String(value).trim())
          .map(([label, value]) => `${label}: ${String(value).trim()}`).join("%0A");
      // Sustituye el número de ejemplo por el WhatsApp de la empresa.
      const phone = "521XXXXXXXXXX";
      if (phone.includes("X")) {
        alert("Antes de publicar, configura el número de WhatsApp en assets/js/main.js y en los enlaces wa.me de los archivos HTML.");
        return;
      }
      window.open(`https://wa.me/${phone}?text=${message}`, "_blank", "noopener");
    });
  }
});