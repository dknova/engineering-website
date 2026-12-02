(function () {
  var hero = document.getElementById("ntNext");
  if (!hero) return;

  /* countdown to the next key date */
  var target = new Date(hero.dataset.date + "T00:00:00");
  var u = {};
  hero.querySelectorAll("[data-u]").forEach(function (b) { u[b.dataset.u] = b; });
  function tick() {
    var ms = target - Date.now();
    if (ms <= 0) { hero.hidden = true; return; }
    u.d.textContent = Math.floor(ms / 864e5);
    u.h.textContent = Math.floor(ms / 36e5) % 24;
    u.m.textContent = Math.floor(ms / 6e4) % 60;
  }
  tick(); setInterval(tick, 30000);

  /* date timeline: mark past dates and the next one */
  var next = false;
  document.querySelectorAll(".nt-dates li").forEach(function (li) {
    if (new Date(li.dataset.d + "T23:59:59") < Date.now()) li.classList.add("past");
    else if (!next) { li.classList.add("next"); next = true; }
  });

  /* search + category filter */
  var q = document.getElementById("ntq"), none = document.getElementById("ntn"), tag = "";
  var items = [].slice.call(document.querySelectorAll(".nt-item"));
  var months = [].slice.call(document.querySelectorAll("[data-month]"));
  function run() {
    var words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), shown = 0;
    items.forEach(function (el) {
      var ok = (!tag || el.dataset.tag === tag) && words.every(function (w) { return el.dataset.kw.indexOf(w) > -1; });
      el.hidden = !ok; if (ok) { shown++; el.classList.add("in"); }
    });
    months.forEach(function (m) {
      var n = m.nextElementSibling, any = false;
      while (n && !n.hasAttribute("data-month")) { if (!n.hidden) any = true; n = n.nextElementSibling; }
      m.hidden = !any; if (any) m.classList.add("in");
    });
    none.hidden = shown > 0;
  }
  q.addEventListener("input", run);
  document.querySelectorAll(".nt-filters button").forEach(function (b) {
    b.addEventListener("click", function () {
      tag = b.dataset.f;
      document.querySelectorAll(".nt-filters button").forEach(function (x) { x.classList.toggle("on", x === b); });
      run();
    });
  });
})();
