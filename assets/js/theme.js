// Light / dark theme toggle (choice is remembered per browser).
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("light-toggle");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();
