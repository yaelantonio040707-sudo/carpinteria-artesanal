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
