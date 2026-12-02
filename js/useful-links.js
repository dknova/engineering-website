(function () {
  var q = document.getElementById("ulq");
  if (!q) return;
  var count = document.getElementById("ulc"), none = document.getElementById("uln");
  var blocks = [].slice.call(document.querySelectorAll("#useful-links .ul-block"));

  function run() {
    var t = q.value.trim().toLowerCase(), words = t.split(/\s+/).filter(Boolean), shown = 0;
    blocks.forEach(function (b) {
      if (b.hasAttribute("data-nosearch")) { b.hidden = words.length > 0; return; }
      var items = [].slice.call(b.querySelectorAll("[data-kw]")), hit = 0;
      items.forEach(function (el) {
        var ok = words.every(function (w) { return el.dataset.kw.indexOf(w) > -1; });
        el.hidden = !ok;
        if (ok) { hit++; el.classList.add("in"); }
      });
      b.hidden = words.length > 0 && hit === 0;
      shown += hit;
    });
    none.hidden = !(words.length && shown === 0);
    count.textContent = words.length ? shown + (shown === 1 ? " link" : " links") + " found" : "";
  }
  q.addEventListener("input", run);

  var tabs = [].slice.call(document.querySelectorAll(".ul-tabbar [role=tab]"));
  function pick(i, focus) {
    tabs.forEach(function (b, j) {
      var on = i === j;
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
      if (on && focus) b.focus();
    });
  }
  tabs.forEach(function (b, i) {
    b.tabIndex = i ? -1 : 0;
    b.addEventListener("click", function () { pick(i); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); }
    });
  });
})();
