(function () {
  "use strict";

  // ---- Sticky nav shading ----
  var nav = document.getElementById("nav");
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    parallax();
  }

  // ---- Mobile menu ----
  var toggle = document.querySelector(".nav-toggle");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  });
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  // ---- Scroll reveal ----
  var targets = document.querySelectorAll(".reveal, .reveal-stagger");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }

  // ---- Gentle parallax on the services background ----
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pBg = document.querySelector(".services-bg");
  function parallax() {
    if (reduce || !pBg) return;
    var r = pBg.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    var offset = (r.top + r.height / 2 - window.innerHeight / 2) * -0.12;
    pBg.style.setProperty("--parallax", offset.toFixed(1) + "px");
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Footer year ----
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---- Netlify form: submit in place, fall back to normal POST ----
  var form = document.querySelector(".contact-form");
  var status = form.querySelector(".form-status");
  var btn = form.querySelector("button[type=submit]");
  var label = btn.querySelector(".btn-label");

  form.addEventListener("submit", function (ev) {
    if (!window.fetch) return; // let the browser post normally
    ev.preventDefault();
    btn.disabled = true;
    label.textContent = "Sending…";
    status.className = "form-status";
    status.textContent = "";

    var body = new URLSearchParams(new FormData(form)).toString();
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body
    })
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.classList.add("ok");
        status.textContent = "Thank you! Your message has been sent. We'll be in touch soon — God bless!";
      })
      .catch(function () {
        status.classList.add("err");
        status.textContent = "Sorry, something went wrong. Please try again or call us at (903) 532-6032.";
      })
      .finally(function () {
        btn.disabled = false;
        label.textContent = "Send Message";
      });
  });
})();
