(function () {
  var stage = document.getElementById("asStage");
  if (!stage) return;
  var pin = stage.querySelector(".as-pin"), slides = [].slice.call(stage.querySelectorAll(".as-slide")),
    dots = [].slice.call(stage.querySelectorAll(".as-dot")), bar = document.getElementById("asBar"),
    num = document.getElementById("asNum"), cards = [].slice.call(document.querySelectorAll(".as-card")),
    chips = [].slice.call(document.querySelectorAll(".as-chip")), n = slides.length, cur = -1, tick = false,
    feat = stage.querySelector(".as-feat"), bgs = [];
  slides.forEach(function (s, i) { var b = document.createElement("div"); b.className = "as-bg"; b.setAttribute("data-t", i); feat.insertBefore(b, feat.firstChild); bgs.push(b); });
  function geo() {
    var top = parseFloat(getComputedStyle(pin).top) || 0;
    return { top: top, total: Math.max(1, stage.offsetHeight - pin.offsetHeight) };
  }
  function set(i) {
    if (i === cur) return; cur = i;
    slides.forEach(function (s, j) { s.classList.toggle("on", j === i); s.classList.toggle("past", j < i); });
    dots.forEach(function (d, j) { d.classList.toggle("on", j === i); });
    bgs.forEach(function (b, j) { b.classList.toggle("on", j === i); });
    feat.setAttribute("data-t", i);
    cards.forEach(function (c, j) { c.setAttribute("aria-pressed", j === i); });
    num.textContent = (i + 1 < 10 ? "0" : "") + (i + 1);
  }
  function update() {
    tick = false;
    var g = geo(), p = (g.top - stage.getBoundingClientRect().top) / g.total;
    p = Math.min(1, Math.max(0, p));
    bar.style.width = (p * 100) + "%";
    set(Math.min(n - 1, Math.floor(p * n)));
  }
  function go(i) {
    var g = geo(), y = window.pageYOffset + stage.getBoundingClientRect().top - g.top + ((i + 0.5) / n) * g.total;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
  window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
  cards.forEach(function (c, i) { c.addEventListener("click", function () { go(i); }); });
  chips.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      cards.forEach(function (c) { c.hidden = f !== "all" && c.getAttribute("data-d") !== f; });
    });
  });
  update();
})();
