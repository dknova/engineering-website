(function () {
  var tabs = [].slice.call(document.querySelectorAll(".cl-tabs [role=tab]")), pin = document.getElementById("clPin");
  if (!tabs.length || !pin) return;
  var panels = tabs.map(function (b) { return document.getElementById(b.getAttribute("aria-controls")); });
  var desk = matchMedia("(min-width: 961px)"), cur = -1, ticking = false, io = null, TOP = 96;
  function play(v, on) {
    if (!v) return;
    if (on) { v.preload = "auto"; var r = v.play(); if (r && r.catch) r.catch(function () {}); } else v.pause();
  }
  function show(i) {
    if (i === cur) return; cur = i;
    tabs.forEach(function (b, j) {
      var on = i === j; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on; play(panels[j].querySelector("video"), on);
    });
  }
  function update() {
    ticking = false; if (!desk.matches) return;
    var r = pin.getBoundingClientRect(), stage = pin.querySelector(".cl-stage").offsetHeight, D = r.height - stage;
    var p = Math.max(0, Math.min(0.999, (TOP - r.top) / D));
    show(Math.floor(p * tabs.length));
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  function mode() {
    if (io) { io.disconnect(); io = null; }
    if (desk.matches) { cur = -1; update(); if (cur < 0) show(0); return; }
    panels.forEach(function (p) { p.hidden = false; });
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { play(e.target.querySelector("video"), e.isIntersecting); });
    }, { threshold: 0.35 });
    panels.forEach(function (p) { io.observe(p); });
  }
  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () {
      var r = pin.getBoundingClientRect(), D = r.height - pin.querySelector(".cl-stage").offsetHeight;
      window.scrollTo({ top: window.pageYOffset + r.top - TOP + (i + 0.5) / tabs.length * D, behavior: "smooth" });
    });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (d) { e.preventDefault(); var n = (i + d + tabs.length) % tabs.length; tabs[n].focus(); tabs[n].click(); }
    });
  });
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll);
  if (desk.addEventListener) desk.addEventListener("change", mode);
  mode();
})();
