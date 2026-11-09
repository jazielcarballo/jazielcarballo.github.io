// Light/dark toggle (remembers choice per browser)
(function () {
  var root = document.documentElement;
  root.classList.add("has-js");
  try {
    var saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
    document.querySelectorAll(".copy-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var done = function () { b.textContent = "Copied!"; setTimeout(function () { b.textContent = "Copy"; }, 1500); };
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, function () {});
      });
    });
    // Mobile menu toggle
    var header = document.querySelector(".masthead");
    var navBtn = document.querySelector(".nav-toggle");
    if (header && navBtn) {
      var setOpen = function (open) {
        header.classList.toggle("is-open", open);
        navBtn.setAttribute("aria-expanded", open ? "true" : "false");
        navBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      };
      navBtn.addEventListener("click", function () {
        setOpen(!header.classList.contains("is-open"));
      });
      header.querySelectorAll(".nav a").forEach(function (a) {
        a.addEventListener("click", function () { setOpen(false); });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && header.classList.contains("is-open")) { setOpen(false); navBtn.focus(); }
      });
      document.addEventListener("click", function (e) {
        if (header.classList.contains("is-open") && !header.contains(e.target)) setOpen(false);
      });
      window.matchMedia("(min-width: 768px)").addEventListener("change", function (m) {
        if (m.matches) setOpen(false);
      });
    }

    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
