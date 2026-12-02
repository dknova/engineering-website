(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Text reveal: split headings into masked words */
  document.querySelectorAll("[data-split]").forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words
      .map(function (w, i) {
        return (
          '<span class="w" aria-hidden="true"><i style="--d:' +
          i +
          '">' +
          w +
          "</i></span>" +
          (el.dataset.break && i === +el.dataset.break - 1 ? "<br>" : "")
        );
      })
      .join(" ");
  });

  /* Reveal on enter */
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          if (e.target.id === "steps") e.target.style.setProperty("--p", 1);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.2 },
  );
  var heroEls = [];
  document.querySelectorAll(".rv,.fade,#steps").forEach(function (el) {
    if (el.closest(".hero")) heroEls.push(el);
    else io.observe(el);
  });
  setTimeout(
    function () {
      heroEls.forEach(function (el) {
        io.observe(el);
      });
    },
    reduce ? 0 : 1500,
  );
  var timeline = document.getElementById("steps");
  if (timeline) io.observe(timeline);

  /* Manifesto: words light up with scroll */
  var m = document.getElementById("manifesto");
  var mw = [];
  if (m) {
    m.innerHTML = m.textContent
      .trim()
      .split(/\s+/)
      .map(function (w) {
        return "<span>" + w + "</span>";
      })
      .join(" ");
    mw = m.querySelectorAll("span");
  }
  var nav = document.getElementById("nav"),
    progress = document.getElementById("progress"),
    heroWrap = document.querySelector(".hero .wrap"),
    lastY = 0;
  function onScroll() {
    nav.classList.toggle("solid", scrollY > 40);
    if (progress)
      progress.style.transform =
        "scaleX(" +
        scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight) +
        ")";
    if (!reduce) {
      var hy = Math.min(scrollY, innerHeight);
      if (heroWrap) {
        heroWrap.style.transform = "translateY(" + hy * 0.22 + "px)";
        heroWrap.style.opacity = Math.max(0, 1 - hy / (innerHeight * 0.75));
      }
      /* nav stays visible on every page (no hide-on-scroll) */
    }
    if (!m) return;
    var r = m.getBoundingClientRect(),
      vh = innerHeight;
    var p = Math.min(
      1,
      Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)),
    );
    var n = Math.round(p * mw.length);
    for (var i = 0; i < mw.length; i++) mw[i].classList.toggle("on", i < n);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* opening curtain */
  var curtain = document.getElementById("curtain");
  if (curtain) {
    setTimeout(
      function () {
        curtain.classList.add("out");
      },
      reduce ? 0 : 1400,
    );
    setTimeout(
      function () {
        curtain.remove();
      },
      reduce ? 50 : 2700,
    );
  }

  /* count-up numbers */
  var cio = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var el = e.target,
          to = +el.dataset.count,
          pre = el.dataset.prefix || "",
          suf = el.dataset.suffix || "";
        if (reduce) {
          el.textContent = pre + to + suf;
          return;
        }
        var t0 = performance.now();
        (function tick(now) {
          var k = Math.min(1, (now - t0) / 1600),
            v = Math.round(to * (1 - Math.pow(1 - k, 3)));
          el.textContent = pre + v + suf;
          if (k < 1) requestAnimationFrame(tick);
        })(t0);
      });
    },
    { threshold: 0.6 },
  );
  document.querySelectorAll("[data-count]").forEach(function (el) {
    el.textContent =
      (el.dataset.prefix || "") + "0" + (el.dataset.suffix || "");
    cio.observe(el);
  });

  /* card tilt and magnetic buttons */
  if (!reduce && matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(".tilt").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = "transform .12s ease-out";
        el.style.transform =
          "perspective(800px) rotateX(" +
          -y * 8 +
          "deg) rotateY(" +
          x * 10 +
          "deg) translateY(-6px)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transition = "";
        el.style.transform = "";
      });
    });
    document.querySelectorAll(".btn").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform =
          "translate(" +
          (e.clientX - r.left - r.width / 2) * 0.2 +
          "px," +
          (e.clientY - r.top - r.height / 2) * 0.3 +
          "px)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });
  }
})();

/* Admissions: pinned section, steps appear one by one while scrolling */
(function () {
  var sec = document.getElementById("admissions"),
    bar = document.getElementById("stairs");
  if (!sec || !bar) return;
  var st = Array.prototype.slice.call(bar.querySelectorAll(".stair")),
    T = [0.04, 0.29, 0.54, 0.79],
    reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches,
    small = window.matchMedia("(max-width:900px), (max-height:680px)");
  function update() {
    var vh = window.innerHeight;
    if (reduce) {
      st.forEach(function (s) {
        s.classList.add("on");
      });
      bar.style.setProperty("--p", 1);
      return;
    }
    if (small.matches) {
      st.forEach(function (s) {
        s.classList.toggle("on", s.getBoundingClientRect().top < vh * 0.88);
      });
      return;
    }
    var r = sec.getBoundingClientRect(),
      span = sec.offsetHeight - vh,
      p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
    st.forEach(function (s, i) {
      s.classList.toggle("on", p >= T[i]);
    });
    bar.style.setProperty("--p", Math.min(1, p / T[3]));
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();


/* hero video: respect reduced motion (poster stays visible) */
(function () {
  var v = document.querySelector(".hero-video");
  if (v && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.removeAttribute("autoplay"); v.pause(); }
})();

/* Motion layer: site-wide animations */
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* 1. Stagger siblings */
  var seen = [];
  document.querySelectorAll(".fade").forEach(function (el) {
    var p = el.parentElement;
    if (!p || seen.indexOf(p) > -1) return;
    seen.push(p);
    var kids = [].filter.call(p.children, function (c) { return c.classList.contains("fade") && !c.style.getPropertyValue("--base"); });
    if (kids.length > 1) kids.forEach(function (c, i) { c.style.setProperty("--base", Math.min(i, 6) * 90 + "ms"); });
  });
  if (reduce) return;
  /* 2. Floating colour orbs in page heroes + parallax */
  var hero = document.querySelector(".page-hero");
  if (hero) {
    var o = document.createElement("div");
    o.className = "mv-orbs"; o.setAttribute("aria-hidden", "true");
    o.innerHTML = "<i></i><i></i><i></i>";
    hero.insertBefore(o, hero.firstChild);
    var tick = false;
    addEventListener("scroll", function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () { tick = false; o.style.setProperty("--py", Math.min(scrollY, 600) * 0.25 + "px"); });
    }, { passive: true });
  }
  /* 3. Click ripple on buttons */
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".btn,.btn-lite,.pc-btn,.as-chip");
    if (!b) return;
    var r = b.getBoundingClientRect(), s = document.createElement("span");
    s.className = "mv-rip"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
    if (getComputedStyle(b).position === "static") b.style.position = "relative";
    b.appendChild(s); setTimeout(function () { s.remove(); }, 750);
  });
  /* 4. Count-up for plain numeric stats */
  var nums = [].filter.call(document.querySelectorAll('[class*="stat"] b,[class*="stat"] strong,[class*="stat"] em'), function (el) {
    return !el.hasAttribute("data-count") && el.children.length === 0 && /^\D*\d[\d,]*(\.\d+)?\D*$/.test(el.textContent.trim());
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var el = e.target, m = el.textContent.trim().match(/^(\D*)(\d[\d,]*(?:\.\d+)?)(\D*)$/);
      var raw = m[2], target = parseFloat(raw.replace(/,/g, "")), dec = (raw.split(".")[1] || "").length, comma = raw.indexOf(",") > -1, t0 = performance.now();
      (function step(t) {
        var k = Math.min(1, (t - t0) / 1400), v = target * (1 - Math.pow(1 - k, 3));
        var s = v.toFixed(dec); if (comma) s = Number(s).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
        el.textContent = m[1] + s + m[3];
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.6 });
  nums.forEach(function (el) { io.observe(el); });
})();
