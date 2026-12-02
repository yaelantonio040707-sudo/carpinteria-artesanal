// Año actual en el pie de página
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Menú móvil
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

// Filtros de la galería (página Trabajos)
const filters = document.querySelectorAll(".filter");
const items = document.querySelectorAll(".gallery-item[data-cat]");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;
    items.forEach((item) =>
      item.classList.toggle("hidden", cat !== "todos" && item.dataset.cat !== cat)
    );
  })
);

// Contadores animados (página Nosotros)
const counters = document.querySelectorAll(".stat-number");
if (counters.length) {
  const animate = (el) => {
    const target = +el.dataset.target;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / 1500, 1);
      el.textContent = Math.floor(target * p);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animate(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => observer.observe(c));
}

// Formulario de contacto (solo validación; para enviar de verdad conecta un servicio como Formspree)
const form = document.getElementById("contact-form");
if (form) {
  const msg = form.querySelector(".form-msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const vacio = ["nombre", "contacto", "mensaje"].some((k) => !data.get(k).trim());
    if (vacio) {
      msg.textContent = "Por favor llena nombre, contacto y mensaje.";
      msg.className = "form-msg error";
      return;
    }
    msg.textContent = `¡Gracias, ${data.get("nombre")}! Te contactaremos pronto.`;
    msg.className = "form-msg ok";
    form.reset();
  });
}
