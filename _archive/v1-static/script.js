/* ============================================================
   VASK HUB — shared behaviour
   ============================================================ */

/* The WhatsApp business number, in international format without "+".
   REPLACE: 919000000000 with your real number (country code + number). */
var WA_NUMBER = "919000000000";

(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    /* Close the menu when a link inside it is tapped */
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById("siteHeader");

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Contact form → WhatsApp ---------- */
  var form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var data = new FormData(form);
      var get = function (key) {
        var v = data.get(key);
        return v ? String(v).trim() : "";
      };
      var name = get("name");
      var business = get("business");
      var phone = get("phone");
      var service = get("service");
      var message = get("message");

      var lines = ["Hi VASK HUB, I'd like to know more."];
      if (name) lines.push("Name: " + name);
      if (business) lines.push("Business: " + business);
      if (phone) lines.push("Phone: " + phone);
      if (service) lines.push("Service: " + service);
      if (message) lines.push("Details: " + message);

      var url =
        "https://wa.me/" + WA_NUMBER +
        "?text=" + encodeURIComponent(lines.join("\n"));

      window.open(url, "_blank", "noopener");
    });
  }
})();