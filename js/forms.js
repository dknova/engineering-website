/* footer year + admissions enquiry form (opens the visitor's email app; no server needed) */
(function () {
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  var form = document.getElementById("enquiry"),
    note = document.getElementById("formNote");
  if (!form || !note) return;
  var TO = "admissions@meridian.example"; /* change to your admissions address */

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements,
      ok = true;
    ["name", "email"].forEach(function (k) {
      var bad =
        !f[k].value.trim() ||
        (k === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f[k].value.trim()));
      f[k].setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad) ok = false;
    });
    if (!ok) {
      note.className = "form-note err";
      note.textContent = "Please enter your name and a valid email address.";
      return;
    }
    var body = [
      "Name: " + f.name.value.trim(),
      "Email: " + f.email.value.trim(),
      "Phone: " + f.phone.value.trim(),
      "Program: " + f.program.value,
      "Department: " + f.dept.value,
      "",
      f.message.value.trim(),
    ].join("\n");
    note.className = "form-note";
    note.textContent = "Opening your email app. Please press send to complete your enquiry.";
    location.href =
      "mailto:" + TO + "?subject=" + encodeURIComponent("Admissions enquiry: " + f.program.value) +
      "&body=" + encodeURIComponent(body);
  });
})();
