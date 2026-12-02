(function () {
  var chart = document.getElementById("psChart"), list = document.getElementById("psDepts");
  if (!chart || !list) return;
  var scale = { p: 100, m: 10, h: 50 }, unit = { p: "%", m: " LPA", h: " LPA" };
  function setTabs(box, attr, val) {
    [].forEach.call(box.querySelectorAll("button"), function (b) {
      var on = b.getAttribute(attr) === val; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    });
  }
  function measure(k) {
    [].forEach.call(chart.children, function (c) {
      var v = parseFloat(c.getAttribute("data-" + k));
      c.querySelector("i").style.setProperty("--h", (v / scale[k] * 100) + "%");
      c.querySelector("em").textContent = v + unit[k];
    });
  }
  function sort(k) {
    var items = [].slice.call(list.children).sort(function (a, b) { return b.getAttribute("data-" + k) - a.getAttribute("data-" + k); });
    items.forEach(function (li, i) { li.querySelector(".ps-rank").textContent = i + 1; list.appendChild(li); });
  }
  document.querySelectorAll(".ps-tabs").forEach(function (box) {
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-k")) { setTabs(box, "data-k", b.getAttribute("data-k")); measure(b.getAttribute("data-k")); }
      else { setTabs(box, "data-s", b.getAttribute("data-s")); sort(b.getAttribute("data-s")); }
    });
  });
  measure("p");
})();
