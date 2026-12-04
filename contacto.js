// ============================================================
//  Página de cotización: formulario por pasos + envío por WhatsApp
// ============================================================
(() => {
  const C = window.CONFIG || {};

  // ---------- Rellenar datos del negocio desde config.js ----------
  document.querySelectorAll("[data-config]").forEach((el) => {
    const v = C[el.dataset.config];
    if (v !== undefined && v !== "") el.textContent = v;
  });
  // Ocultar filas cuyo dato no está configurado
  document.querySelectorAll("[data-config-row]").forEach((el) => {
    if (!C[el.dataset.configRow]) el.hidden = true;
  });
  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const v = C[el.dataset.configHref];
    if (v) el.href = v;
    else el.hidden = true;
  });
  document.querySelectorAll("[data-config-tel]").forEach((el) => {
    el.textContent = C.telefono;
    el.href = "tel:" + String(C.telefono || "").replace(/\s/g, "");
  });
  document.querySelectorAll("[data-config-mail]").forEach((el) => {
    el.textContent = C.correo;
    el.href = "mailto:" + C.correo;
  });

  const waUrl = (texto) =>
    `https://wa.me/${C.whatsapp}${texto ? "?text=" + encodeURIComponent(texto) : ""}`;

  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    el.href = waUrl(`Hola, me gustaría información sobre sus servicios de carpintería.`);
    el.target = "_blank";
    el.rel = "noopener";
  });

  // Datos bancarios
  const hayBanco = C.banco && C.titular && C.clabe;
  document.getElementById("bank-data").hidden = !hayBanco;
  document.getElementById("bank-pending").hidden = !!hayBanco;
  document.querySelectorAll("[data-copy]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(C[btn.dataset.copy]);
        btn.textContent = "¡Copiado!";
        setTimeout(() => (btn.textContent = "Copiar"), 1500);
      } catch {
        btn.textContent = "Cópialo a mano";
      }
    })
  );

  // ---------- Formulario por pasos ----------
  const form = document.getElementById("cotizacion-form");
  const steps = [...form.querySelectorAll(".step")];
  const indicators = [...form.querySelectorAll("[data-step-indicator]")];
  const btnPrev = form.querySelector('[data-action="prev"]');
  const btnNext = form.querySelector('[data-action="next"]');
  const btnSubmit = form.querySelector('[data-action="submit"]');
  const msg = form.querySelector(".form-msg");
  const done = document.getElementById("cotizacion-ok");
  let current = 0;

  const showStep = (i) => {
    current = i;
    steps.forEach((s, n) => s.classList.toggle("active", n === i));
    indicators.forEach((el, n) => {
      el.classList.toggle("active", n === i);
      el.classList.toggle("done", n < i);
    });
    btnPrev.hidden = i === 0;
    btnNext.hidden = i === steps.length - 1;
    btnSubmit.hidden = i !== steps.length - 1;
    msg.textContent = "";
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const fail = (texto, el) => {
    msg.textContent = texto;
    if (el) {
      el.classList.add("invalid");
      el.focus({ preventScroll: false });
      el.addEventListener("input", () => el.classList.remove("invalid"), { once: true });
    }
    return false;
  };

  const validateStep = (i) => {
    const step = steps[i];
    for (const el of step.querySelectorAll("input[required], textarea[required], select[required]")) {
      if (el.type === "radio") continue;
      if (el.type === "checkbox") {
        if (!el.checked) return fail("Debes aceptar el aviso de privacidad para continuar.", el);
        continue;
      }
      if (!el.value.trim()) {
        const label = el.closest("label")?.childNodes[0]?.textContent.trim().replace(" *", "");
        return fail(`Por favor llena: ${label || "este campo"}.`, el);
      }
    }
    const tel = step.querySelector('[name="telefono"]');
    if (tel && tel.value.replace(/\D/g, "").length < 10)
      return fail("Escribe un teléfono válido de al menos 10 dígitos.", tel);

    const correo = step.querySelector('[name="correo"]');
    if (correo && correo.value && !correo.checkValidity())
      return fail("El correo no parece válido.", correo);

    const grupo = step.querySelector('[data-group="servicios"]');
    if (grupo && !grupo.querySelector("input:checked"))
      return fail("Elige al menos un tipo de trabajo.");

    msg.textContent = "";
    return true;
  };

  btnNext.addEventListener("click", () => {
    if (validateStep(current)) showStep(current + 1);
  });
  btnPrev.addEventListener("click", () => showStep(current - 1));

  // Permitir regresar a un paso anterior desde el indicador
  indicators.forEach((el, n) =>
    el.addEventListener("click", () => {
      if (n < current) showStep(n);
    })
  );

  // ---------- Envío ----------
  const generarFolio = () => {
    const d = new Date();
    const yymm = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0");
    const rnd = Math.floor(1000 + Math.random() * 9000);
    return `CAR-${yymm}-${rnd}`;
  };

  const armarMensaje = (data, folio) => {
    const servicios = data.getAll("servicios").join(", ");
    const medidas = ["ancho", "alto", "fondo"]
      .map((k) => (data.get(k) ? `${k[0].toUpperCase() + k.slice(1)} ${data.get(k)} m` : null))
      .filter(Boolean)
      .join(" × ");
    const linea = (etiqueta, valor) => (valor ? `*${etiqueta}:* ${valor}\n` : "");
    return (
      `Hola, quiero cotizar un proyecto 🪵\n` +
      `*Folio:* ${folio}\n\n` +
      `👤 *DATOS*\n` +
      linea("Nombre", data.get("nombre")) +
      linea("Tipo de cliente", data.get("tipoCliente")) +
      linea("Teléfono", data.get("telefono")) +
      linea("Correo", data.get("correo")) +
      linea("Nos encontró por", data.get("fuente")) +
      `\n🛠️ *PROYECTO*\n` +
      linea("Necesito", servicios) +
      linea("Material", data.get("material") || "Necesito asesoría") +
      linea("Medidas", medidas) +
      linea("Ciudad", data.get("ciudad")) +
      linea("Etapa", data.get("etapa")) +
      linea("Presupuesto", data.get("presupuesto")) +
      linea("Fecha deseada", data.get("fecha")) +
      linea("Referencias", data.get("referencias")) +
      `\n📝 *Descripción:*\n${data.get("descripcion")}\n\n` +
      `(Adjunto fotos o planos a continuación)`
    );
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateStep(current)) return;

    const data = new FormData(form);
    const folio = generarFolio();
    const url = waUrl(armarMensaje(data, folio));

    window.open(url, "_blank", "noopener");

    document.getElementById("folio").textContent = folio;
    document.getElementById("wa-retry").href = url;
    form.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("nueva-cotizacion").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    done.hidden = true;
    showStep(0);
  });
})();
