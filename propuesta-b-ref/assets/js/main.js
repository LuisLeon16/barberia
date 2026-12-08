/* =========================================================
   NAVAJA & CO. — Interacciones
   Sin dependencias. Si cambias el número de WhatsApp o el
   horario, edita el objeto CONFIG.
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = {
    // Número con código de país, sin "+" ni espacios (igual que en index.html)
    whatsapp: "503XXXXXXXX",
    businessName: "Navaja & Co.",
    // Horario por día (0 = domingo). null = cerrado. Formato 24h "HH:MM".
    hours: {
      0: null,
      1: ["10:00", "19:00"],
      2: ["10:00", "19:00"],
      3: ["10:00", "19:00"],
      4: ["10:00", "20:00"],
      5: ["10:00", "20:00"],
      6: ["08:00", "18:00"]
    }
  };

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menú móvil ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-principal");

  function setMenu(open) {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    // Cierra al elegir un enlace
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    // Cierra con Escape y devuelve el foco al botón
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    // Si se agranda la ventana a escritorio, reinicia el estado
    window.matchMedia("(min-width: 1200px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---------- Encabezado con fondo al hacer scroll ---------- */
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Animaciones de aparición ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    // Escalonado suave entre hermanos (máx. 4 pasos)
    revealEls.forEach(function (el) {
      var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
        return c.classList.contains("reveal");
      });
      var i = siblings.indexOf(el);
      if (i > 0) el.style.setProperty("--reveal-delay", Math.min(i, 4) * 90 + "ms");
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Enlaces de servicio → WhatsApp con mensaje ---------- */
  function waLink(text) {
    return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
  }

  document.querySelectorAll("[data-service]").forEach(function (link) {
    var service = link.getAttribute("data-service");
    link.href = waLink("Hola, quiero reservar: " + service + " en " + CONFIG.businessName + ". ¿Qué horarios tienen disponibles?");
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", "Reservar " + service + " por WhatsApp (se abre en una pestaña nueva)");
  });

  /* ---------- Horario: resalta hoy y muestra si está abierto ---------- */
  function toMinutes(hhmm) {
    var p = hhmm.split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }

  var now = new Date();
  var today = now.getDay();
  var todayRow = document.querySelector('.hours tr[data-day="' + today + '"]');
  if (todayRow) todayRow.classList.add("is-today");

  var status = document.querySelector("[data-open-status]");
  if (status) {
    var range = CONFIG.hours[today];
    var mins = now.getHours() * 60 + now.getMinutes();
    var open = range && mins >= toMinutes(range[0]) && mins < toMinutes(range[1]);
    status.textContent = open
      ? "Abierto ahora · cerramos a las " + range[1]
      : "Cerrado ahora · reserva por WhatsApp para tu próxima cita";
    status.classList.add(open ? "is-open" : "is-closed");
  }

  /* ---------- Año del footer ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(now.getFullYear());
})();
