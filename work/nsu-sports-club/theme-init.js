/* Runs in <head>, before first paint (no inline script, so a strict CSP holds).
 * 1. Theme: the saved choice wins; otherwise the system setting. script.js keeps it in step.
 * 2. Fonts: over http(s), preload the two faces seen first. Opened from disk (file://),
 *    Chrome refuses font files, so load the same fonts embedded as data: URIs instead. */
(function () {
  var d = document, root = d.documentElement, t = null;
  try { t = localStorage.getItem("nsusc-cs-theme"); } catch (e) {}
  if (t !== "light" && t !== "dark") {
    t = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  root.setAttribute("data-theme", t);
  root.style.colorScheme = t;

  var head = d.head;
  if (location.protocol === "file:") {
    var l = d.createElement("link");
    l.rel = "stylesheet";
    l.href = "assets/fonts/fonts-inline.css";
    head.appendChild(l);
  } else {
    ["barlowcondensed-800", "barlow-400"].forEach(function (f) {
      var p = d.createElement("link");
      p.rel = "preload"; p.as = "font"; p.type = "font/woff2"; p.crossOrigin = "anonymous";
      p.href = "assets/fonts/" + f + ".woff2";
      head.appendChild(p);
    });
  }
})();
