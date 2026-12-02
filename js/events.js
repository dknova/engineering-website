/* Life beyond the lecture hall: one panel open at a time on small / touch screens */
(function () {
  var acc = document.querySelector(".acc");
  if (!acc) return;
  var pns = Array.prototype.slice.call(acc.querySelectorAll(".pn"));
  var mq = matchMedia("(max-width:800px), (hover:none) and (max-width:1100px)");
  var io = null,
    lock = 0;
  function setActive(p, hold) {
    pns.forEach(function (x) {
      x.classList.toggle("is-active", x === p);
    });
    if (hold) lock = performance.now() + 900;
  }
  function enable() {
    if (mq.matches) {
      if (!io) {
        io = new IntersectionObserver(
          function (es) {
            if (performance.now() < lock) return;
            es.forEach(function (e) {
              if (e.isIntersecting && !e.target.classList.contains("is-active"))
                setActive(e.target, true);
            });
          },
          { rootMargin: "-42% 0px -42% 0px" },
        );
        pns.forEach(function (p) {
          io.observe(p);
        });
      }
      if (
        !pns.some(function (p) {
          return p.classList.contains("is-active");
        })
      )
        setActive(pns[0], false);
    } else {
      if (io) {
        io.disconnect();
        io = null;
      }
      pns.forEach(function (p) {
        p.classList.remove("is-active");
      });
    }
  }
  pns.forEach(function (p) {
    p.addEventListener("click", function (e) {
      if (!mq.matches) return;
      var ph = p.getAttribute("href") === "#";
      if (!p.classList.contains("is-active")) {
        e.preventDefault();
        setActive(p, true);
      } else if (ph) {
        e.preventDefault();
      }
    });
    p.addEventListener("focus", function () {
      if (mq.matches) setActive(p, true);
    });
  });
  if (mq.addEventListener) mq.addEventListener("change", enable);
  else mq.addListener(enable);
  enable();
})();
