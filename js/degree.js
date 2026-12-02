(function () {
  var tabs = [].slice.call(document.querySelectorAll(".dg-tabs [role=tab]"));
  if (!tabs.length) return;
  function pick(i, focus) {
    tabs.forEach(function (b, j) {
      var on = i === j, p = document.getElementById(b.getAttribute("aria-controls"));
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      p.hidden = !on;
      if (on) { p.classList.add("in"); if (focus) b.focus(); }
    });
  }
  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () { pick(i); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); }
    });
  });
  var k = location.hash.replace("#", ""), start = tabs.findIndex(function (b) { return b.id === "dgt-" + k; });
  pick(start > -1 ? start : 0);
})();
