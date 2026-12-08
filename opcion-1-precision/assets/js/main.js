/* =========================================================
   MILÍMETRO — Interacciones (Propuesta A)
   Edita CONFIG si cambias número de WhatsApp u horario.
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = {
    whatsapp: "503XXXXXXXX",          // código de país + número, sin "+"
    businessName: "Milímetro",
    timeZone: "America/El_Salvador",  // el reloj muestra la hora del local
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
  var DAY_NAMES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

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
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 1200px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---------- Hora del local (zona horaria de El Salvador) ---------- */
  function localNow() {
    // Devuelve {day, h, m} en la zona horaria del negocio, aunque el visitante esté en otra.
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: CONFIG.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
      var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[get("weekday")], h: parseInt(get("hour"), 10) % 24, m: parseInt(get("minute"), 10) };
    } catch (err) {
      var d = new Date();
      return { day: d.getDay(), h: d.getHours(), m: d.getMinutes() };
    }
  }
  function toMin(hhmm) { var p = hhmm.split(":"); return +p[0] * 60 + +p[1]; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var clockEl = document.querySelector("[data-clock]");
  var statusEl = document.querySelector("[data-status]");
  var dotEl = document.querySelector("[data-status-dot]");

  function nextOpening(now) {
    for (var i = 0; i <= 7; i++) {
      var day = (now.day + i) % 7;
      var range = CONFIG.hours[day];
      if (!range) continue;
      if (i === 0 && now.h * 60 + now.m >= toMin(range[0])) continue;
      var label = i === 0 ? "hoy" : i === 1 ? "mañana" : DAY_NAMES[day];
      return label + " " + range[0];
    }
    return "";
  }

  function updateStatus() {
    var now = localNow();
    if (clockEl) {
      clockEl.innerHTML = pad(now.h) + '<span class="colon">:</span>' + pad(now.m);
      clockEl.setAttribute("aria-label", "Son las " + pad(now.h) + ":" + pad(now.m) + " en San Salvador");
    }
    var range = CONFIG.hours[now.day];
    var mins = now.h * 60 + now.m;
    var open = !!range && mins >= toMin(range[0]) && mins < toMin(range[1]);
    if (statusEl) statusEl.textContent = open ? "Abierto · cierra " + range[1] : "Cerrado · abre " + nextOpening(now);
    if (dotEl) { dotEl.classList.toggle("is-open", open); dotEl.classList.toggle("is-closed", !open); }

    var row = document.querySelector('.timetable tr[data-day="' + now.day + '"]');
    document.querySelectorAll(".timetable tr.is-today").forEach(function (r) { if (r !== row) r.classList.remove("is-today"); });
    if (row) row.classList.add("is-today");
  }
  updateStatus();
  setInterval(updateStatus, 20000);

  /* ---------- Regla: se dibuja al cargar ---------- */
  var ruler = document.querySelector(".ruler");
  if (ruler) requestAnimationFrame(function () { ruler.classList.add("is-drawn"); });

  /* ---------- Aparición al hacer scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    reveals.forEach(function (el) {
      var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("reveal"); });
      var i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty("--delay", Math.min(i, 4) * 80 + "ms");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Enlaces «Reservar» con el servicio ya escrito ---------- */
  document.querySelectorAll("[data-service]").forEach(function (a) {
    var service = a.getAttribute("data-service");
    var msg = "Hola " + CONFIG.businessName + ", quiero reservar: " + service + ". ¿Qué horarios tienen?";
    a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
    a.target = "_blank";
    a.rel = "noopener";
    if (!a.hasAttribute("aria-label")) {
      a.setAttribute("aria-label", a.textContent.trim() + ": " + service + " por WhatsApp (se abre en una pestaña nueva)");
    }
  });

  /* ---------- Reservador: servicio → barbero → ticket ---------- */
  var booker = document.querySelector("[data-booker]");
  if (booker) {
    var totalBox = booker.querySelector(".ticket__total");
    var cta = booker.querySelector("[data-t-cta]");
    var state = { service: null, barber: "El primero libre" };

    var field = function (k) { return booker.querySelector('[data-t="' + k + '"]'); };

    function setField(k, text, empty) {
      var el = field(k);
      if (!el) return;
      el.textContent = text;
      el.classList.toggle("is-empty", !!empty);
    }
    function renderTicket() {
      var s = state.service;
      setField("servicio", s ? s.name : "Elige uno", !s);
      setField("barbero", state.barber);
      setField("duracion", s ? s.min + " min" : "—", !s);
      var total = "$" + (s ? s.price : 0);
      if (field("total").textContent !== total) {
        field("total").textContent = total;
        totalBox.classList.remove("is-bump"); void totalBox.offsetWidth; totalBox.classList.add("is-bump");
      }
      // El horario no se elige en la web: el cliente pregunta y la barbería ofrece lo que tenga libre.
      var lines = ["Hola " + CONFIG.businessName + ", quiero agendar una cita:"];
      lines.push("• Servicio: " + (s ? s.name + " ($" + s.price + ", " + s.min + " min)" : "aún no lo elijo"));
      lines.push("• Barbero: " + state.barber);
      lines.push("¿Cuándo tienen espacio para agendar?");
      cta.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
    }

    booker.addEventListener("change", function (e) {
      var input = e.target;
      if (input.name === "servicio") {
        state.service = { name: input.value, min: +input.getAttribute("data-min"), price: +input.getAttribute("data-price") };
      } else if (input.name === "barbero") {
        state.barber = input.value;
      }
      renderTicket();
    });

    var pre = booker.querySelector('[name="servicio"]:checked'); // el navegador puede recordar la selección
    if (pre) state.service = { name: pre.value, min: +pre.getAttribute("data-min"), price: +pre.getAttribute("data-price") };
    renderTicket();

    // «Reservar con …» en Equipo: elige al barbero y lleva al reservador
    document.querySelectorAll("[data-pick-barber]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var radio = booker.querySelector('[name="barbero"][value="' + a.getAttribute("data-pick-barber") + '"]');
        if (!radio) return;
        e.preventDefault();
        radio.checked = true;
        radio.dispatchEvent(new Event("change", { bubbles: true }));
        radio.closest(".pick-row").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        radio.focus({ preventScroll: true });
      });
    });
  }

  /* ---------- Año ---------- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
})();
