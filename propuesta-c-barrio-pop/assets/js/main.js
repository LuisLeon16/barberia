/* =========================================================
   FRESCO — Interacciones (Propuesta C)
   Edita CONFIG si cambias número de WhatsApp u horario.
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = {
    whatsapp: "503XXXXXXXX",          // código de país + número, sin "+"
    businessName: "Fresco",
    timeZone: "America/El_Salvador",
    // 0 = domingo. null = cerrado. Formato 24 h.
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

  document.documentElement.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menú móvil ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");

  function setMenu(open) {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 1200px)").addEventListener("change", function (mq) { if (mq.matches) setMenu(false); });
  }

  /* ---------- Encabezado con borde al hacer scroll ---------- */
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 10); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Aparición al hacer scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    reveals.forEach(function (el) {
      var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("reveal"); });
      var i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty("--delay", Math.min(i, 4) * 90 + "ms");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Stickers con parallax (cursor y scroll) ---------- */
  var art = document.querySelector(".hero__art");
  var layers = art ? art.querySelectorAll("[data-depth]") : [];
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function moveLayers(x, y) {
    layers.forEach(function (el) {
      var d = parseFloat(el.getAttribute("data-depth")) || 1;
      el.style.setProperty("--px", (x * d).toFixed(1) + "px");
      el.style.setProperty("--py", (y * d).toFixed(1) + "px");
    });
  }

  if (art && !reduceMotion) {
    if (canHover) {
      var hero = document.querySelector(".hero");
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width - 0.5) * 16;
        var y = ((e.clientY - r.top) / r.height - 0.5) * 16;
        moveLayers(x, y);
      });
      hero.addEventListener("pointerleave", function () { moveLayers(0, 0); });
    } else {
      // En táctil: deriva leve con el scroll
      var ticking = false;
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var y = Math.min(window.scrollY, 600) / 600;
          moveLayers(0, -y * 14);
          ticking = false;
        });
      }, { passive: true });
    }
  }

  /* ---------- Tarjetas del menú → WhatsApp con el servicio ---------- */
  document.querySelectorAll("[data-service]").forEach(function (a) {
    var service = a.getAttribute("data-service");
    var msg = "Hola " + CONFIG.businessName + ", quiero reservar: " + service + ". ¿Qué horarios tienen?";
    a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
    a.target = "_blank";
    a.rel = "noopener";
    var price = a.querySelector(".card__price");
    a.setAttribute("aria-label", "Reservar " + service + (price ? ", " + price.textContent : "") + ", por WhatsApp (se abre en una pestaña nueva)");
  });

  /* ---------- Abierto / cerrado (hora de El Salvador) ---------- */
  function localNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: CONFIG.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
      var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[get("weekday")], mins: (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10) };
    } catch (err) {
      var d = new Date();
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function toMin(s) { var p = s.split(":"); return +p[0] * 60 + +p[1]; }

  var now = localNow();
  var range = CONFIG.hours[now.day];
  var isOpen = !!range && now.mins >= toMin(range[0]) && now.mins < toMin(range[1]);
  var statusEl = document.querySelector("[data-open-status]");
  if (statusEl) {
    statusEl.textContent = isOpen ? "Abierto ahora · hasta las " + range[1] : "Cerrado ahora · escríbenos y apartas para después";
    statusEl.classList.add(isOpen ? "is-open" : "is-closed");
  }
  document.querySelectorAll(".hours [data-days]").forEach(function (row) {
    if (row.getAttribute("data-days").split(",").indexOf(String(now.day)) !== -1) row.classList.add("is-today");
  });

  /* ---------- Año ---------- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
})();
