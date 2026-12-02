/* mobile menu */
(function () {
  var nav = document.getElementById("nav"),
    btn = document.getElementById("navToggle"),
    links = document.getElementById("navLinks");
  if (!nav || !btn || !links) return;
  function set(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  btn.addEventListener("click", function () {
    set(!nav.classList.contains("open"));
  });
  links.addEventListener("click", function (e) {
    if (e.target.closest("a")) set(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") set(false);
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("open") && !nav.contains(e.target)) set(false);
  });
  matchMedia("(min-width:1181px)").addEventListener("change", function (m) {
    if (m.matches) set(false);
  });
})();

/* About dropdown: click or keyboard toggle (hover and focus also open it on desktop) */
(function () {
  var nav = document.getElementById("nav");
  if (!nav) return;
  var menus = nav.querySelectorAll(".has-dd");
  function setDD(p, open) {
    p.classList.toggle("open", open);
    var b = p.querySelector(".dd-toggle");
    if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function closeAll(except) {
    menus.forEach(function (p) {
      if (p !== except) setDD(p, false);
    });
  }
  menus.forEach(function (p) {
    var b = p.querySelector(".dd-toggle");
    if (!b) return;
    b.addEventListener("click", function () {
      var open = !p.classList.contains("open");
      closeAll(p);
      setDD(p, open);
      if (!open) b.blur();
    });
    p.querySelector(".dd").addEventListener("click", function (e) {
      if (e.target.closest("a")) setDD(p, false);
    });
  });
  document.addEventListener("click", function (e) {
    menus.forEach(function (p) {
      if (!p.contains(e.target)) setDD(p, false);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    menus.forEach(function (p) {
      var inside = p.contains(document.activeElement);
      setDD(p, false);
      if (inside) {
        var b = p.querySelector(".dd-toggle");
        if (b) b.focus();
      }
    });
  });
})();
