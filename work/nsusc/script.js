/* NSU SC case study: renders project-data.js and runs the demos.
 * No framework, no build step, no tracking. Everything is built with DOM calls (no HTML strings
 * with inline styles), so the page runs under a strict Content-Security-Policy. */
(function () {
  "use strict";

  var D = window.CASE_STUDY;
  var doc = document;
  var root = doc.documentElement;
  if (!D) return;

  /* Environment ------------------------------------------------------------------------ */
  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var fineMQ = window.matchMedia("(hover: hover) and (pointer: fine)");
  var reduce = reduceMQ.matches;
  root.classList.toggle("js-motion", !reduce);
  reduceMQ.addEventListener("change", function (e) {
    reduce = e.matches;
    root.classList.toggle("js-motion", !reduce);
    doc.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  });

  /* DOM helpers ------------------------------------------------------------------------ */
  var SVG = "http://www.w3.org/2000/svg";
  function h(tag, props) {
    var el = doc.createElement(tag);
    setProps(el, props);
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function s(tag, props) {
    var el = doc.createElementNS(SVG, tag);
    setProps(el, props);
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function setProps(el, props) {
    if (!props) return;
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") el.setAttribute("class", v);
      else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    });
  }
  function add(el, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { add(el, k); }); return; }
    el.appendChild(typeof kid === "string" || typeof kid === "number" ? doc.createTextNode(String(kid)) : kid);
  }

  var ICON = {
    arrow: ["M7 17 17 7", "M8 7h9v9"],
    chevron: ["m6 9 6 6 6-6"],
    sun: ["M12 4V2", "M12 22v-2", "m4.93 4.93 1.41 1.41", "m17.66 17.66 1.41 1.41", "M2 12h2", "M20 12h2", "m6.34 17.66-1.41 1.41", "m19.07 4.93-1.41 1.41", "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"],
    moon: ["M20.98 13.5A9 9 0 1 1 10.5 3.02 7 7 0 0 0 20.98 13.5Z"],
    play: ["M7 4.5v15l12-7.5-12-7.5Z"],
    pause: ["M8 5v14", "M16 5v14"],
  };
  function icon(name) {
    var svg = s("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", focusable: "false" });
    ICON[name].forEach(function (d) { svg.appendChild(s("path", { d: d })); });
    return svg;
  }

  /* Visible "to confirm" tags: counted for the draft banner. ----------------------------- */
  var confirmCount = 0;
  function confirmTag(what) {
    if (!what) return null;
    confirmCount++;
    return h("span", { class: "confirm" }, h("span", { class: "sr-only", text: "Not confirmed yet: " }), "To confirm · " + what);
  }

  /* Reveal on scroll: once, and never when motion is reduced. ---------------------------- */
  var revealIO = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); revealIO.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" })
    : null;
  function reveal(el) {
    el.classList.add("reveal");
    if (reduce || !revealIO) el.classList.add("is-in");
    else revealIO.observe(el);
    return el;
  }
  function onceVisible(el, cb, threshold) {
    if (!("IntersectionObserver" in window)) { cb(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); cb(); }
    }, { threshold: threshold || 0.25 });
    io.observe(el);
  }

  /* Theme -------------------------------------------------------------------------------- */
  var THEME_KEY = "nsusc-cs-theme";
  var themeListeners = [];
  function theme() { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
  function setTheme(t, save) {
    root.setAttribute("data-theme", t);
    root.style.colorScheme = t;
    if (save) { try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* storage blocked: still switches */ } }
    themeListeners.forEach(function (fn) { fn(t); });
  }
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (err) { /* ignore */ }
    if (!saved) setTheme(e.matches ? "dark" : "light", false);
  });

  /* Top bar: brand, contents, theme toggle. ---------------------------------------------- */
  function renderTopbar() {
    var bar = doc.getElementById("topbar");
    var list = h("ol");
    D.sections.forEach(function (sec) {
      var label = [h("span", { class: "contents__num", text: sec.num }), h("span", { class: "contents__label", text: sec.nav })];
      list.appendChild(h("li", null, sec.ready
        ? h("a", { href: "#" + sec.id }, label)
        : h("span", { class: "pending" }, label, h("span", { class: "contents__note", text: "Next build" }))));
    });
    var panel = h("div", { class: "contents", id: "contents", hidden: true },
      h("nav", { class: "wrap", "aria-label": "Programme contents" },
        h("div", { class: "contents__head" }, h("h2", { text: "Programme" }), h("p", { class: "mono", text: D.sections.length + " pages" })),
        list));
    var btn = h("button", { class: "contents-btn", type: "button", "aria-expanded": "false", "aria-controls": "contents" },
      h("span", { class: "mono", text: "Contents" }), icon("chevron"));
    function open(v) {
      btn.setAttribute("aria-expanded", String(v));
      panel.hidden = !v;
      if (v) { var first = panel.querySelector("a"); if (first) first.focus(); }
    }
    btn.addEventListener("click", function () { open(btn.getAttribute("aria-expanded") !== "true"); });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) open(false); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { open(false); btn.focus(); }
    });
    doc.addEventListener("click", function (e) {
      if (!panel.hidden && !bar.contains(e.target)) open(false);
    });

    var tbtn = h("button", { class: "icon-btn", type: "button" });
    function syncToggle(t) {
      tbtn.textContent = "";
      tbtn.appendChild(icon(t === "dark" ? "sun" : "moon"));
      tbtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
    tbtn.addEventListener("click", function () { setTheme(theme() === "dark" ? "light" : "dark", true); });
    themeListeners.push(syncToggle);
    syncToggle(theme());

    bar.appendChild(h("div", { class: "wrap topbar__in" },
      h("a", { class: "brand", href: "#cover" },
        h("img", { src: "assets/icons/club-mark.webp", width: "30", height: "30", alt: "" }),
        h("b", { text: "NSU SC" }), h("span", { class: "mono", text: "Case study" })),
      h("div", { class: "topbar__tools" }, btn, tbtn)));
    bar.appendChild(panel);
  }

  /* Programme page opener ------------------------------------------------------------------ */
  function pageHead(sec, deck, aside) {
    return reveal(h("header", { class: "page-head" },
      h("p", { class: "page-head__num", "aria-hidden": "true", text: sec.num }),
      h("div", null,
        h("p", { class: "page-head__kicker mono", text: "Page " + sec.num + (sec.kicker ? " · " + sec.kicker : "") }),
        h("h2", { id: "h-" + sec.id, text: sec.title })),
      deck ? h("p", { class: "page-head__deck", text: deck }) : null,
      aside ? h("div", { class: "page-head__aside" }, aside) : null));
  }
  function section(sec, cls) {
    return h("section", { class: "page " + (cls || ""), id: sec.id, "aria-labelledby": "h-" + sec.id });
  }

  /* 01 COVER -------------------------------------------------------------------------------- */
  function renderCover(sec) {
    var c = D.cover;
    var el = h("section", { class: "cover", id: sec.id, "aria-labelledby": "h-" + sec.id });
    var wrap = h("div", { class: "wrap" });
    el.appendChild(wrap);

    wrap.appendChild(h("div", { class: "masthead mono" },
      h("ul", { "aria-label": "About this case study" }, c.masthead.map(function (m) { return h("li", { text: m }); })),
      h("p", null, "Built by " + D.meta.author)));
    wrap.appendChild(h("p", { class: "cover__kicker", text: c.kicker }));
    wrap.appendChild(h("h1", { class: "wordmark", id: "h-" + sec.id }, c.wordmark, h("span", { class: "sr-only", text: c.srTitle })));
    var rule = h("div", { class: "cover__rule", "aria-hidden": "true" });
    wrap.appendChild(rule);
    requestAnimationFrame(function () { requestAnimationFrame(function () { rule.classList.add("is-in"); }); });

    // Text column: line, team sheet, buttons.
    var sheet = h("dl", { class: "sheet" }, c.sheet.map(function (row) {
      return h("div", null,
        h("dt", { class: "mono", text: row.label }),
        h("dd", null,
          row.stamp === "live" ? [h("span", { class: "stamp stamp--live", text: "Live" }), h("br")] : null,
          row.value));
    }));
    var actions = h("div", { class: "cover__actions" });
    if (D.links.live) {
      var live = h("a", { class: "btn btn--solid magnetic", href: D.links.live, rel: "noopener" }, "Visit nsusc.org", icon("arrow"));
      actions.appendChild(live);
    }
    if (D.links.portfolio) actions.appendChild(h("a", { class: "btn", href: D.links.portfolio }, "Back to portfolio"));
    if (D.links.source) actions.appendChild(h("a", { class: "btn", href: D.links.source, rel: "noopener" }, "Source code", icon("arrow")));

    var text = h("div", { class: "cover__text" },
      h("p", { class: "cover__line" }, c.line, c.lineConfirm ? confirmTag(c.lineConfirm) : null),
      sheet, actions);

    // Device stage: desktop + phone, following this page's theme.
    var st = c.stage;
    var dImg = h("img", {
      width: String(st.desktop.width), height: String(st.desktop.height), alt: st.desktop.alt,
      sizes: "(min-width: 1280px) 680px, (min-width: 1000px) 54vw, 92vw",
      fetchpriority: "high", decoding: "async",
    });
    var pImg = h("img", {
      width: String(st.phone.width), height: String(st.phone.height), alt: st.phone.alt,
      sizes: "(min-width: 1000px) 190px, 26vw", decoding: "async",
    });
    function themeImages(t) {
      dImg.setAttribute("srcset", st.desktop.srcset.map(function (x) { return x.src.replace("{theme}", t) + " " + x.w + "w"; }).join(", "));
      dImg.setAttribute("src", st.desktop.srcset[st.desktop.srcset.length - 1].src.replace("{theme}", t));
      pImg.setAttribute("src", st.phone.src.replace("{theme}", t));
    }
    themeImages(theme());
    themeListeners.push(themeImages);

    var tilt = h("div", { class: "stage__tilt" },
      h("div", { class: "stage__devices" },
        h("div", { class: "browser" },
          h("div", { class: "browser__bar", "aria-hidden": "true" },
            h("span", null, h("i"), h("i"), h("i")),
            h("span", { class: "browser__url", text: st.desktop.url })),
          dImg),
        h("div", { class: "phone" }, pImg)));
    var stage = h("figure", { class: "stage" }, tilt, h("figcaption", { class: "mono", text: st.caption }));
    tiltOnMouse(stage, tilt);

    wrap.appendChild(h("div", { class: "cover__body" }, reveal(text), stage));

    // Film plate.
    var f = c.film;
    var video = h("video", {
      muted: true, playsinline: true, preload: "none", poster: f.poster,
      width: String(f.width), height: String(f.height), "aria-label": f.label,
    }, f.sources.map(function (x) { return h("source", { src: x.src, type: x.type }); }));
    video.muted = true;
    var ctrl = h("button", { class: "film__ctrl", type: "button" });
    var plays = 0;
    var userPaused = false;
    function syncCtrl() {
      var playing = !video.paused && !video.ended;
      ctrl.textContent = "";
      ctrl.appendChild(icon(playing ? "pause" : "play"));
      ctrl.appendChild(doc.createTextNode(playing ? "Pause loop" : "Play loop"));
    }
    function play() { var p = video.play(); if (p && p.catch) p.catch(function () { syncCtrl(); }); }
    video.addEventListener("play", syncCtrl);
    video.addEventListener("pause", syncCtrl);
    video.addEventListener("ended", function () {
      plays++;
      if (plays < f.plays) { video.currentTime = 0; play(); }
      else { plays = 0; syncCtrl(); }
    });
    ctrl.addEventListener("click", function () {
      if (video.paused || video.ended) { userPaused = false; if (video.ended) video.currentTime = 0; play(); }
      else { userPaused = true; video.pause(); }
    });
    syncCtrl();
    if (!reduce && "IntersectionObserver" in window) {
      var started = false;
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && !started && !userPaused && !reduce) { started = true; play(); }
          else if (!e.isIntersecting && !video.paused) video.pause();
        });
      }, { threshold: 0.5 }).observe(video);
    }

    var filmText = h("div", { class: "film__text" },
      h("p", { class: "mono", text: f.title }),
      h("h2", { class: "film__title" }, h("span", { text: f.name })),
      h("p", { text: f.note }),
      f.full ? h("a", { class: "btn btn--small", href: f.full }, "Watch the full film", icon("arrow")) : (f.fullConfirm ? h("p", null, confirmTag(f.fullConfirm)) : null),
      h("p", { class: "caption-sample", text: "Muted · no sound needed" }));
    wrap.appendChild(reveal(h("div", { class: "film" }, h("div", { class: "film__frame" }, video, ctrl), filmText)));
    return el;
  }

  function tiltOnMouse(zone, target) {
    zone.addEventListener("pointermove", function (e) {
      if (reduce || !fineMQ.matches || e.pointerType !== "mouse") return;
      var r = zone.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      target.style.transform = "perspective(1400px) rotateY(" + (x * 5).toFixed(2) + "deg) rotateX(" + (-y * 4).toFixed(2) + "deg)";
    });
    zone.addEventListener("pointerleave", function () { target.style.transform = ""; });
  }
  function magnetic() {
    doc.querySelectorAll(".magnetic").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        if (reduce || !fineMQ.matches || e.pointerType !== "mouse") return;
        var r = b.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width / 2) / r.width;
        var dy = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = "translate(" + (dx * 8).toFixed(1) + "px," + (dy * 6).toFixed(1) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* 03 SCOREBOARD ---------------------------------------------------------------------------- */
  function renderScoreboard(sec) {
    var sb = D.scoreboard;
    var el = section(sec);
    var wrap = h("div", { class: "wrap" });
    el.appendChild(wrap);
    wrap.appendChild(pageHead(sec, sb.deck));

    var drums = [];
    var grid = h("ul", { class: "board__grid" });
    sb.cells.forEach(function (cell) {
      var num = h("div", { class: "cell__num", "aria-hidden": "true" });
      cell.value.forEach(function (v, gi) {
        if (gi > 0) num.appendChild(h("span", { class: "cell__joiner", text: cell.joiner || "" }));
        v.toLocaleString("en-GB").split("").forEach(function (ch) {
          if (!/\d/.test(ch)) { num.appendChild(h("span", { class: "cell__sep", text: ch })); return; }
          var reel = h("span", { class: "digit__reel" });
          for (var i = 0; i <= 9; i++) reel.appendChild(h("span", { text: String(i) }));
          num.appendChild(h("span", { class: "digit" }, reel));
          drums.push({ reel: reel, to: Number(ch) });
        });
      });
      var spoken = (cell.prefix ? cell.prefix + " " : "") + cell.value.map(function (v) { return v.toLocaleString("en-GB"); }).join(" " + (cell.joiner || "") + " ");
      grid.appendChild(h("li", { class: "cell" },
        h("div", null, cell.prefix ? h("span", { class: "cell__prefix", "aria-hidden": "true", text: cell.prefix }) : null, num),
        h("div", { class: "cell__text" },
          h("p", { class: "cell__label" }, h("span", { class: "sr-only", text: spoken + " " }), cell.label),
          h("p", { class: "cell__detail", text: cell.detail }),
          h("p", { class: "cell__asof" }, cell.asOf, cell.measured ? h("span", { class: "caption-measured", text: "Measured locally" }) : null))));
    });

    var method = h("dl", { class: "method" }, sb.method.items.map(function (m) {
      return h("div", null, h("dt", { text: m[0] }), h("dd", { text: m[1] }));
    }));
    var board = h("div", { class: "board", "data-theme": "dark" },
      h("div", { class: "board__head mono" }, h("b", { text: sb.boardTitle }), h("span", { text: sb.boardStatus })),
      grid,
      h("div", { class: "board__foot" },
        h("details", { class: "disclose" }, h("summary", { text: sb.method.summary }), h("div", { class: "disclose__body" }, method))));
    wrap.appendChild(board);

    // Roll each drum from its previous value (0 on first view) to the counted value.
    function settle(animate) {
      drums.forEach(function (d, i) {
        d.reel.style.setProperty("--delay", animate ? (i % 6) * 40 + "ms" : "0ms");
        d.reel.style.setProperty("--d", String(d.to));
      });
    }
    if (reduce) settle(false);
    else onceVisible(board, function () { settle(!reduce); }, 0.3);
    return el;
  }

  /* 11 ARCHITECTURE -------------------------------------------------------------------------- */
  function renderArchitecture(sec) {
    var A = D.architecture;
    var el = section(sec);
    var wrap = h("div", { class: "wrap" });
    el.appendChild(wrap);
    wrap.appendChild(pageHead(sec, A.deck, [h("span", { class: "stamp stamp--live", text: "Live" }), h("span", { class: "mono", text: A.status })]));

    var byId = {};
    A.nodes.forEach(function (n) { byId[n.id] = n; });
    var linksOf = function (id) { return A.links.filter(function (l) { return l.from === id || l.to === id; }); };

    var map = h("div", { class: "map", role: "group", "aria-label": "Architecture map: " + A.nodes.length + " parts. Select a part for its details." });
    var pitch = s("svg", { class: "map__pitch", "aria-hidden": "true", focusable: "false" });
    var linkSvg = s("svg", { class: "map__links", "aria-hidden": "true", focusable: "false" });
    var defs = s("defs");
    linkSvg.appendChild(defs);
    map.appendChild(pitch);
    var zoneEls = A.zones.map(function (z) {
      var ze = h("div", { class: "zone" }, h("span", { text: z.label }));
      map.appendChild(ze);
      return { el: ze, z: z };
    });
    map.appendChild(linkSvg);

    var paths = A.links.map(function (l, i) {
      var grad = s("linearGradient", { id: "lg-" + i, gradientUnits: "userSpaceOnUse" },
        s("stop", { offset: "0", "stop-color": "#3fcfca" }),
        s("stop", { offset: "0.55", "stop-color": "#04a49f" }),
        s("stop", { offset: "1", class: "lg-end" }));
      defs.appendChild(grad);
      var c = s("path", { class: "case" });
      var p = s("path", { "data-from": l.from, "data-to": l.to });
      linkSvg.appendChild(c);
      linkSvg.appendChild(p);
      return { el: p, casing: c, grad: grad, link: l, i: i };
    });

    var nodeEls = {};
    A.nodes.forEach(function (n) {
      var b = h("button", { class: "node", type: "button", "aria-pressed": "false", "data-id": n.id },
        h("span", { class: "node__token", "aria-hidden": "true", text: String(n.n) }),
        h("span", { class: "node__text" },
          h("span", { class: "node__name" }, h("span", { class: "sr-only", text: n.n + ". " }), n.name),
          h("span", { class: "node__where", text: n.where })));
      nodeEls[n.id] = b;
      map.appendChild(b);
    });

    var detail = h("div", { class: "detail", "aria-live": "polite", "aria-atomic": "true" });
    var arch = h("div", { class: "arch" }, map, detail);
    wrap.appendChild(arch);

    // Text alternative: every link, and every part's job.
    var t1 = h("table", { class: "data" },
      h("caption", { class: "sr-only", text: "Links in the architecture map" }),
      h("thead", null, h("tr", null, h("th", { scope: "col", text: "From" }), h("th", { scope: "col", text: "To" }), h("th", { scope: "col", text: "What passes" }))),
      h("tbody", null, A.links.map(function (l) {
        return h("tr", null, h("td", { text: byId[l.from].name }), h("td", { text: byId[l.to].name }), h("td", { text: l.label }));
      })));
    var t2 = h("table", { class: "data" },
      h("caption", { class: "sr-only", text: "Parts and what each is responsible for" }),
      h("thead", null, h("tr", null, h("th", { scope: "col", text: "Part" }), h("th", { scope: "col", text: "Runs on" }), h("th", { scope: "col", text: "Responsible for" }))),
      h("tbody", null, A.nodes.map(function (n) {
        return h("tr", null, h("th", { scope: "row", text: n.n + ". " + n.name }), h("td", { text: n.where }), h("td", { text: n.does.join(" ") }));
      })));
    wrap.appendChild(h("details", { class: "disclose arch__table" },
      h("summary", { text: A.tableSummary }),
      h("div", { class: "disclose__body" }, h("div", { class: "table-wrap" }, t1), h("div", { class: "table-wrap" }, t2))));

    /* State */
    var selected = A.defaultNode;
    var preview = null;

    function highlight() {
      var id = preview || selected;
      var near = {};
      linksOf(id).forEach(function (l) { near[l.from] = true; near[l.to] = true; });
      map.classList.toggle("has-focus", !!id);
      Object.keys(nodeEls).forEach(function (k) {
        nodeEls[k].classList.toggle("is-on", k === id);
        nodeEls[k].classList.toggle("is-near", k !== id && !!near[k]);
        nodeEls[k].setAttribute("aria-pressed", String(k === selected));
      });
      paths.forEach(function (p) {
        var on = p.link.from === id || p.link.to === id;
        p.el.classList.toggle("is-on", on);
        p.casing.classList.toggle("is-on", on);
        p.el.style.stroke = on ? "url(#lg-" + p.i + ")" : "";
      });
    }

    function renderDetail() {
      var n = byId[selected];
      detail.textContent = "";
      detail.appendChild(h("div", { class: "detail__top" },
        h("span", { class: "detail__num", "aria-hidden": "true", text: String(n.n) }),
        h("div", null, h("h3", { text: n.name }), h("p", { class: "detail__where mono", text: n.where }))));
      detail.appendChild(h("h4", { text: "Responsible for" }));
      detail.appendChild(h("ul", null, n.does.map(function (d) { return h("li", { text: d }); })));
      detail.appendChild(h("h4", { text: "Links" }));
      detail.appendChild(h("ul", { class: "detail__links" }, linksOf(n.id).map(function (l) {
        var out = l.from === n.id;
        var other = byId[out ? l.to : l.from];
        return h("li", null, h("button", {
          type: "button",
          onclick: function () { select(other.id); nodeEls[other.id].focus(); },
        },
          h("span", { class: "arrow", "aria-hidden": "true", text: out ? "\u2192" : "\u2190" }),
          h("span", null, h("b", null, h("span", { class: "sr-only", text: out ? "To " : "From " }), other.name), h("small", { text: l.label }))));
      })));
    }

    function select(id) { selected = id; preview = null; highlight(); renderDetail(); }

    Object.keys(nodeEls).forEach(function (id) {
      var b = nodeEls[id];
      b.addEventListener("click", function () { select(id); });
      b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { preview = id; highlight(); } });
      b.addEventListener("pointerleave", function () { preview = null; highlight(); });
      b.addEventListener("focus", function () { preview = id; highlight(); });
      b.addEventListener("blur", function () { preview = null; highlight(); });
    });

    /* Layout: wide (desktop) or tall (phone), measured from the real token positions. */
    var drawn = false;
    function layout() {
      var wide = map.clientWidth >= 600;
      var key = wide ? "wide" : "tall";
      map.setAttribute("data-layout", key);
      A.nodes.forEach(function (n) {
        nodeEls[n.id].style.left = n[key][0] + "%";
        nodeEls[n.id].style.top = n[key][1] + "%";
      });
      zoneEls.forEach(function (z) { z.el.style.top = z.z[key] + "%"; z.el.style.height = "auto"; });

      var mr = map.getBoundingClientRect();
      var W = mr.width, H = mr.height;
      linkSvg.setAttribute("viewBox", "0 0 " + W + " " + H);
      pitch.setAttribute("viewBox", "0 0 " + W + " " + H);
      drawPitch(W, H, wide);

      function centre(id) {
        var r = nodeEls[id].querySelector(".node__token").getBoundingClientRect();
        return [r.left - mr.left + r.width / 2, r.top - mr.top + r.height / 2];
      }
      paths.forEach(function (p) {
        var a = centre(p.link.from), b = centre(p.link.to);
        var d = "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " L" + b[0].toFixed(1) + " " + b[1].toFixed(1);
        p.el.setAttribute("d", d);
        p.casing.setAttribute("d", d);
        ["x1", "y1", "x2", "y2"].forEach(function (k, i) { p.grad.setAttribute(k, (i < 2 ? a : b)[i % 2].toFixed(1)); });
        if (!drawn && !reduce) {
          var len = p.el.getTotalLength();
          p.el.style.strokeDasharray = len + " " + len;
          p.el.style.strokeDashoffset = String(len);
        }
      });
    }
    function drawPitch(W, H, wide) {
      pitch.textContent = "";
      var m = 14;
      pitch.appendChild(s("rect", { x: m, y: m, width: W - 2 * m, height: H - 2 * m, rx: 2 }));
      var r = Math.min(W, H) * 0.12;
      if (wide) {
        pitch.appendChild(s("line", { x1: W / 2, y1: m, x2: W / 2, y2: H - m }));
        pitch.appendChild(s("circle", { cx: W / 2, cy: H / 2, r: r }));
        var bw = W * 0.12, bh = H * 0.46;
        pitch.appendChild(s("rect", { x: m, y: (H - bh) / 2, width: bw, height: bh }));
        pitch.appendChild(s("rect", { x: W - m - bw, y: (H - bh) / 2, width: bw, height: bh }));
      } else {
        pitch.appendChild(s("line", { x1: m, y1: H / 2, x2: W - m, y2: H / 2 }));
        pitch.appendChild(s("circle", { cx: W / 2, cy: H / 2, r: r }));
        var bw2 = W * 0.5, bh2 = H * 0.09;
        pitch.appendChild(s("rect", { x: (W - bw2) / 2, y: m, width: bw2, height: bh2 }));
        pitch.appendChild(s("rect", { x: (W - bw2) / 2, y: H - m - bh2, width: bw2, height: bh2 }));
      }
    }
    function drawIn() {
      if (drawn) return;
      drawn = true;
      setTimeout(function () { map.classList.add("is-drawn"); }, reduce ? 0 : 360 + paths.length * 60);
      if (reduce) { paths.forEach(function (p) { p.el.style.strokeDasharray = ""; p.el.style.strokeDashoffset = ""; }); return; }
      paths.forEach(function (p) {
        p.el.getBoundingClientRect();
        p.el.classList.add("draw");
        p.el.style.transitionDelay = (p.i * 60) + "ms";
        p.el.style.strokeDashoffset = "0";
        p.el.addEventListener("transitionend", function done(e) {
          if (e.propertyName !== "stroke-dashoffset") return;
          p.el.removeEventListener("transitionend", done);
          p.el.style.strokeDasharray = "";
          p.el.style.strokeDashoffset = "";
          p.el.style.transitionDelay = "";
        });
      });
    }

    select(selected);
    requestAnimationFrame(function () {
      layout();
      if (reduce) drawIn(); else onceVisible(map, drawIn, 0.3);
    });
    if ("ResizeObserver" in window) {
      var raf = 0;
      new ResizeObserver(function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(layout); }).observe(map);
    } else window.addEventListener("resize", layout);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(layout);
    return el;
  }

  /* Shared section helpers -------------------------------------------------------------------- */
  function pageWrap(sec, deck, aside, cls) {
    var el = section(sec, cls);
    var wrap = h("div", { class: "wrap" });
    el.appendChild(wrap);
    wrap.appendChild(pageHead(sec, deck, aside));
    return { el: el, wrap: wrap };
  }
  function sampleCaption(text) {
    return h("p", { class: "sample-cap" }, h("span", { class: "caption-sample", text: text }));
  }
  function revealClass(el) {
    if (reduce || !revealIO) { el.classList.add("is-in"); return el; }
    onceVisible(el, function () { el.classList.add("is-in"); }, 0.2);
    return el;
  }
  // WAI-ARIA tabs: arrow keys, Home and End move and select; Tab leaves the list.
  function tabKeys(list, buttons, select) {
    list.addEventListener("keydown", function (e) {
      var i = buttons.indexOf(doc.activeElement);
      if (i < 0) return;
      var n = buttons.length, j = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % n;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + n) % n;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = n - 1;
      if (j === null) return;
      e.preventDefault();
      buttons[j].focus();
      select(j);
    });
  }
  function seg(label, items, current, onPick) {
    var group = h("div", { class: "seg", role: "group", "aria-label": label });
    var btns = items.map(function (it) {
      var b = h("button", { type: "button", "aria-pressed": String(it.id === current) , text: it.label });
      b.addEventListener("click", function () {
        btns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        onPick(it.id);
      });
      group.appendChild(b);
      return b;
    });
    group.setPressed = function (id) { btns.forEach(function (x, i) { x.setAttribute("aria-pressed", String(items[i].id === id)); }); };
    return group;
  }

  /* 02 AT A GLANCE ---------------------------------------------------------------------------- */
  function renderGlance(sec) {
    var G = D.glance;
    var p = pageWrap(sec, G.deck);
    p.wrap.appendChild(reveal(h("dl", { class: "spec" }, G.rows.map(function (r) {
      return h("div", null, h("dt", { class: "mono", text: r.label }),
        h("dd", null,
          r.stamp === "live" ? h("span", { class: "stamp stamp--live", text: "Live" }) : null,
          r.chips ? h("ul", { class: "chips", "aria-label": r.label }, r.chips.map(function (c) { return h("li", { text: c }); })) : r.value,
          r.confirm ? [" ", confirmTag(r.confirm)] : null));
    }))));
    return p.el;
  }

  /* 04 THE PROBLEM ---------------------------------------------------------------------------- */
  function renderProblem(sec) {
    var P = D.problem;
    var p = pageWrap(sec, P.deck);
    p.wrap.appendChild(h("ol", { class: "constraints" }, P.items.map(function (it, i) {
      return reveal(h("li", { class: "constraint" },
        h("span", { class: "constraint__n", "aria-hidden": "true", text: String(i + 1).padStart(2, "0") }),
        h("div", null, h("h3", { text: it.title }), h("p", { text: it.text })),
        h("p", { class: "margin-note" }, h("b", { text: "Why it matters" }), h("span", { text: it.note }))));
    })));
    return p.el;
  }

  /* 05 THE DECISION --------------------------------------------------------------------------- */
  function renderDecision(sec) {
    var X = D.decision;
    var p = pageWrap(sec, X.deck);
    var VERDICT = { chosen: "Chosen", evaluated: "Evaluated", rejected: "Rejected" };
    p.wrap.appendChild(reveal(h("div", null, h("p", { class: "verdict-quote", text: X.problem }), h("p", { text: X.answer }))));
    p.wrap.appendChild(reveal(h("table", { class: "verdicts" },
      h("caption", { class: "sr-only", text: "Options weighed for the backend" }),
      h("thead", null, h("tr", null, ["Part", "Option", "Why", "Verdict"].map(function (t) { return h("th", { scope: "col", text: t }); }))),
      h("tbody", null, X.rows.map(function (r) {
        return h("tr", null, h("td", { text: r.part }), h("td", { text: r.choice }), h("td", { text: r.why }),
          h("td", null, h("span", { class: "verdict verdict--" + r.verdict, text: VERDICT[r.verdict] })));
      })))));
    return p.el;
  }

  /* 06 PUBLIC SITE TOUR ----------------------------------------------------------------------- */
  function renderTour(sec) {
    var T = D.tour;
    var p = pageWrap(sec, T.deck);
    var state = { page: 0, device: "desktop" };
    var list = h("div", { class: "tabs", role: "tablist", "aria-label": "Public pages" });
    var panel = h("div", { class: "tour__panel", role: "tabpanel", id: "tour-panel", tabindex: "0" });
    var tabs = T.pages.map(function (pg, i) {
      var b = h("button", { type: "button", role: "tab", id: "tour-tab-" + i, "aria-controls": "tour-panel", "aria-selected": String(i === 0), tabindex: i === 0 ? "0" : "-1", text: pg.label });
      b.addEventListener("click", function () { pick(i); });
      list.appendChild(b);
      return b;
    });
    tabKeys(list, tabs, pick);

    var img = h("img", { loading: "lazy", decoding: "async" });
    var frame = h("div", { class: "tour__frame" }, img);
    var title = h("h3");
    var route = h("p", { class: "tour__route mono" });
    var text = h("p", { class: "lede" });
    var sub = h("p", { class: "lede-sub" });
    var devSeg = seg("Device", T.devices, state.device, function (id) { state.device = id; draw(); });
    var notes = h("div", { class: "tour__notes" }, title, route, text, sub, h("div", { class: "controls" }, devSeg),
      h("p", { class: "caption-measured", text: T.captured }));
    panel.appendChild(frame);
    panel.appendChild(notes);

    function pick(i) {
      state.page = i;
      tabs.forEach(function (b, j) {
        b.setAttribute("aria-selected", String(j === i));
        b.setAttribute("tabindex", j === i ? "0" : "-1");
      });
      panel.setAttribute("aria-labelledby", "tour-tab-" + i);
      draw();
    }
    function draw() {
      var pg = T.pages[state.page];
      var dev = T.devices.filter(function (d) { return d.id === state.device; })[0];
      var t = theme();
      var base = "assets/screenshots/" + pg.key + "-";
      if (dev.id === "desktop") {
        img.setAttribute("srcset", base + "834-" + t + ".webp 834w, " + base + "1440-" + t + ".webp 1440w");
        img.setAttribute("sizes", "(min-width: 1280px) 860px, (min-width: 1000px) 62vw, 92vw");
      } else {
        img.removeAttribute("srcset");
        img.removeAttribute("sizes");
      }
      img.setAttribute("src", base + dev.w + "-" + t + ".webp");
      img.setAttribute("width", String(dev.w));
      img.setAttribute("height", String(dev.h));
      img.setAttribute("alt", "The " + pg.label + " page (" + pg.route + ") on a " + dev.label.toLowerCase() + ", " + t + " theme. " + pg.text);
      frame.setAttribute("data-device", dev.id);
      title.textContent = pg.label;
      route.textContent = "nsusc.org" + (pg.route === "/" ? "" : pg.route);
      text.textContent = pg.text;
      sub.textContent = pg.sub || "";
      sub.hidden = !pg.sub;
    }
    themeListeners.push(draw);
    pick(0);
    p.wrap.appendChild(list);
    p.wrap.appendChild(panel);
    return p.el;
  }

  /* 07 TEAM PAGES, HANDS ON ------------------------------------------------------------------- */
  function renderHandsOn(sec) {
    var X = D.handsOn;
    var p = pageWrap(sec, X.deck, [h("span", { class: "caption-sample", text: X.caption })]);
    p.wrap.appendChild(orbitDemo(X.orbit, X.caption));
    p.wrap.appendChild(formationDemo(X.formation, X.caption));
    p.wrap.appendChild(photoDemo(X.photo, X.caption));
    return p.el;
  }

  var SAMPLE_SIZE = { football: 18, cricket: 16, volleyball: 12, basketball: 12, handball: 14, badminton: 8, "table-tennis": 6, chess: 6, carrom: 6 };
  function orbitDemo(O, caption) {
    var current = 0, squad = O.sports[0].squads[0];
    var stage = h("div", { class: "demo__stage" });
    var orbit = h("div", { class: "orbit", role: "group", "aria-label": "Nine sports. Use the arrow keys to move round the ring." },
      h("div", { class: "orbit__ring", "aria-hidden": "true" }));
    var coreName = h("b");
    var coreSub = h("span", { class: "mono" });
    orbit.appendChild(h("div", { class: "orbit__core", "aria-hidden": "true" }, h("div", null, coreName, coreSub)));
    var btns = O.sports.map(function (sp, i) {
      var a = (-90 + i * (360 / O.sports.length)) * Math.PI / 180;
      var b = h("button", { class: "sport", type: "button", "aria-pressed": "false" }, sp.abbr, h("span", { class: "sr-only", text: " " + sp.name }));
      b.style.left = (50 + 42 * Math.cos(a)).toFixed(2) + "%";
      b.style.top = (50 + 42 * Math.sin(a)).toFixed(2) + "%";
      b.addEventListener("click", function () { pick(i); });
      orbit.appendChild(b);
      return b;
    });
    orbit.addEventListener("keydown", function (e) {
      var i = btns.indexOf(doc.activeElement);
      if (i < 0) return;
      var j = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % btns.length : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + btns.length) % btns.length : null;
      if (j === null) return;
      e.preventDefault();
      btns[j].focus();
      pick(j);
    });
    stage.appendChild(orbit);

    var head = h("h4");
    var segWrap = h("div");
    var listEl = h("ol");
    var count = h("p", { class: "mono" });
    var panel = h("div", { class: "squad", "aria-live": "polite" }, h("div", { class: "squad__head" }, head, count), h("div", { class: "controls" }, segWrap), listEl);

    function pick(i) {
      current = i;
      var sp = O.sports[i];
      if (sp.squads.indexOf(squad) < 0) squad = sp.squads[0];
      btns.forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === i)); });
      coreName.textContent = sp.name;
      coreSub.textContent = (i * 40) + "\u00b0 on the ring";
      segWrap.textContent = "";
      segWrap.appendChild(seg("Squad", sp.squads.map(function (q) { return { id: q, label: q }; }), squad, function (q) { squad = q; drawSquad(); }));
      drawSquad();
    }
    function drawSquad() {
      var sp = O.sports[current];
      var n = SAMPLE_SIZE[sp.id] || 8;
      head.textContent = sp.name + " \u00b7 " + squad;
      count.textContent = n + " sample players";
      listEl.textContent = "";
      for (var k = 1; k <= Math.min(n, 8); k++) {
        listEl.appendChild(h("li", null, h("b", { text: String(k) }), h("span", { text: k === 1 ? "Sample captain" : "Sample player" })));
      }
      if (n > 8) listEl.appendChild(h("li", null, h("b", { text: "+" }), h("span", { text: (n - 8) + " more" })));
    }
    pick(0);
    return h("div", { class: "block" },
      h("div", { class: "demo" },
        h("div", null, h("h3", { class: "sub", text: O.title }), h("p", { class: "lede", text: O.text }), h("p", { class: "lede", text: O.note }), panel, sampleCaption(caption)),
        stage));
  }

  function rowSizes(n) {
    var rows = Math.max(1, Math.ceil(n / 5));
    var base = Math.floor(n / rows);
    var out = [];
    for (var r = 0; r < rows; r++) out.push(base + (r < n % rows ? 1 : 0));
    return out;
  }
  function formationDemo(F, caption) {
    var stage = h("div", { class: "demo__stage formation", role: "img" });
    var lines = s("svg", { class: "formation__lines", viewBox: "0 0 300 400", preserveAspectRatio: "none", "aria-hidden": "true" },
      s("rect", { x: 10, y: 10, width: 280, height: 380 }),
      s("line", { x1: 10, y1: 200, x2: 290, y2: 200 }),
      s("circle", { cx: 150, cy: 200, r: 36 }),
      s("rect", { x: 80, y: 330, width: 140, height: 60 }),
      s("rect", { x: 80, y: 10, width: 140, height: 60 }));
    stage.appendChild(lines);
    var players = [];
    for (var i = 1; i <= 11; i++) {
      var pos = h("span", { class: "player__pos" });
      var el = h("div", { class: "player" + (i === 1 ? " player--gk" : ""), "aria-hidden": "true" }, h("span", { class: "player__shirt", text: String(i) }), pos);
      players.push({ el: el, pos: pos });
      stage.appendChild(el);
    }
    var said = h("p", { class: "sr-only", "aria-live": "polite" });
    var NAMES = { GK: "goalkeeper", DEF: "defenders", MID: "midfielders", FWD: "forwards", DM: "defensive midfielders", AM: "attacking midfielders" };
    function place(id) {
      var shape = F.shapes.filter(function (x) { return x.id === id; })[0];
      var names = shape.lines.length === 5 ? F.lineNames5 : F.lineNames;
      // Rows counted from the goal at the bottom; a line of more than 5 wraps into even rows.
      var rows = [];
      shape.lines.forEach(function (n, li) { rowSizes(n).forEach(function (size) { rows.push({ size: size, name: names[li] }); }); });
      var k = 0;
      rows.forEach(function (row, r) {
        var y = 88 - r * (76 / (rows.length - 1));
        for (var j = 0; j < row.size; j++) {
          var pl = players[k++];
          pl.el.style.left = ((j + 1) / (row.size + 1) * 100).toFixed(2) + "%";
          pl.el.style.top = y.toFixed(2) + "%";
          pl.pos.textContent = row.name;
        }
      });
      var desc = shape.label + ": " + shape.lines.map(function (n, li) { return n + " " + (n === 1 && li === 0 ? "goalkeeper" : NAMES[names[li]]); }).join(", ") + ".";
      stage.setAttribute("aria-label", "Formation board, " + desc);
      said.textContent = desc;
    }
    place(F.shapes[0].id);
    return h("div", { class: "block" },
      h("div", { class: "demo" },
        h("div", null, h("h3", { class: "sub", text: F.title }), h("p", { class: "lede", text: F.text }),
          h("div", { class: "controls" }, seg("Formation", F.shapes, F.shapes[0].id, place)),
          h("p", { class: "formation__legend mono" }, h("span", { text: "Goal at the bottom" }), h("span", { text: "11 sample players" })),
          said, sampleCaption(caption)),
        stage));
  }

  // The squad photo's rows, as in lib/team-sheet.ts (wide screens).
  function photoRowCounts(n) {
    if (n <= 0) return [];
    var rows = n <= 7 ? 1 : n <= 14 ? 2 : 3;
    if (rows === 1) return [n];
    if (rows === 2) return [Math.ceil(n / 2), Math.floor(n / 2)];
    var front = Math.floor(n / 3) + 1;
    var middle = Math.ceil((n - front) / 2);
    return [front, middle, n - front - middle];
  }
  function photoLayout(n) {
    var counts = photoRowCounts(n);
    var rows = [];
    counts.forEach(function (count, r) {
      var xs = [];
      for (var i = 0; i < count; i++) xs.push(i - (count - 1) / 2);
      if (r > 0) {
        var ahead = rows[r - 1];
        var frac = function (v) { return ((v % 1) + 1) % 1; };
        if (Math.abs(frac(xs[0]) - frac(ahead[0])) < 0.01) {
          var lean = ahead[0] + ahead[ahead.length - 1] > 0 ? 0.5 : -0.5;
          xs = xs.map(function (x) { return x + lean; });
        }
      }
      rows.push(xs);
    });
    var all = [].concat.apply([], rows);
    var min = Math.min.apply(null, all), max = Math.max.apply(null, all), mid = (min + max) / 2;
    return { counts: counts, rows: rows.map(function (xs) { return xs.map(function (x) { return x - mid; }); }), span: max - min + 1 };
  }
  function photoDemo(P, caption) {
    var stageIn = h("div", { class: "photo__stage" });
    var stage = h("div", { class: "demo__stage photo", role: "img" }, stageIn);
    var rowsText = h("p", { class: "photo__rows mono", "aria-live": "polite" });
    var SIL = "M50 6a21 21 0 1 1 0 42a21 21 0 1 1 0-42Z M10 112c0-28 18-50 40-50s40 22 40 50Z";
    var TONE = ["var(--ink)", "color-mix(in srgb, var(--ink) 74%, var(--pitch))", "color-mix(in srgb, var(--ink) 52%, var(--pitch))"];
    function draw(n) {
      n = Number(n);
      var L = photoLayout(n);
      stageIn.textContent = "";
      var slot = Math.min(100 / (L.span + 0.6), 13);
      /* Rows step up by about half a figure; the group sits centred in a fixed-height stage
         (sized for three rows), so switching squad size never makes the page jump. */
      var fig = slot * 1.05 * 1.12, step = fig * 0.53, H = 34;
      var need = (L.rows.length - 1) * step + fig * P.heads[L.rows.length - 1];
      var base = Math.max(1.5, (H - need) / 2);
      var num = 1;
      L.rows.slice().reverse().forEach(function (xs, rr) {
        var r = L.rows.length - 1 - rr;
        xs.forEach(function (x) {
          var w = slot * 1.05 * P.heads[r];
          var svg = s("svg", { viewBox: "0 0 100 112", "aria-hidden": "true" }, s("path", { d: SIL }));
          var el = h("div", { class: "head" }, svg);
          el.style.left = (50 + x * slot).toFixed(2) + "%";
          el.style.bottom = (base + r * step).toFixed(2) + "cqw";
          el.style.zIndex = String(10 - r);
          el.style.setProperty("--w", "calc(" + w.toFixed(2) + "cqw)");
          el.style.setProperty("--sil", TONE[r]);
          stageIn.appendChild(el);
          num++;
        });
      });
      var parts = L.counts.map(function (c, r) { return P.rowNames[L.counts.length === 1 ? 0 : r] + " " + c; });
      rowsText.textContent = "";
      rowsText.appendChild(h("span", null, h("b", { text: n + " players" })));
      L.counts.forEach(function (c, r) {
        rowsText.appendChild(h("span", { text: P.rowNames[r] + " row: " + c + " \u00b7 head " + Math.round(P.heads[r] * 100) + "%" }));
      });
      stage.setAttribute("aria-label", "Squad photo for " + n + " players: " + parts.join(", ") + ". Each row stands half a slot off the row in front.");
    }
    draw(P.sizes[1]);
    return h("div", { class: "block" },
      h("h3", { class: "sub", text: P.title }),
      h("p", { class: "lede", text: P.text }),
      h("div", { class: "controls" }, seg("Squad size", P.sizes.map(function (n) { return { id: String(n), label: n + " players" }; }), String(P.sizes[1]), draw)),
      stage, rowsText, sampleCaption(caption));
  }

  /* 08 THE CONTROL ROOM ----------------------------------------------------------------------- */
  function renderControlRoom(sec) {
    var C = D.controlRoom;
    var p = pageWrap(sec, C.deck, [h("span", { class: "caption-sample", text: C.caption })]);
    var rail = h("ul", { class: "rail", "aria-label": "Control Room areas" });
    var main = h("div", { class: "replica__main", "aria-live": "polite" });
    var btns = C.areas.map(function (a, i) {
      var b = h("button", { type: "button", "aria-current": String(i === 0) }, h("b", { text: a.metaphor }), h("span", { text: a.name }));
      b.addEventListener("click", function () { pick(i); });
      rail.appendChild(h("li", null, b));
      return b;
    });
    function pick(i) {
      var a = C.areas[i];
      btns.forEach(function (b, j) { b.setAttribute("aria-current", String(j === i)); });
      main.textContent = "";
      main.appendChild(h("h3", { text: a.metaphor }));
      main.appendChild(h("p", { class: "mono", text: a.name }));
      main.appendChild(h("p", { text: a.help }));
      main.appendChild(h("ul", { class: "replica__list" }, a.sample.map(function (x) { return h("li", null, h("span", { text: x })); })));
    }
    pick(0);
    p.wrap.appendChild(reveal(h("div", { class: "replica" },
      h("div", { class: "replica__bar mono" }, h("b", { text: "Control Room" }), h("span", { text: "Replica · sample data" })),
      h("div", { class: "replica__body" }, rail, main))));
    p.wrap.appendChild(h("div", { class: "block" },
      h("h3", { class: "sub sub--gap", text: "Also in the Control Room" }),
      h("dl", { class: "also" }, C.also.map(function (a) { return h("div", null, h("dt", { text: a.name }), h("dd", { text: a.help })); })),
      h("ul", { class: "toolstrip", "aria-label": "Editing tools" }, C.tools.map(function (t) { return h("li", null, h("b", { text: t.name }), h("span", { text: t.does })); }))));
    return p.el;
  }

  /* 09 WHO CAN DO WHAT ------------------------------------------------------------------------ */
  function renderPermissions(sec) {
    var P = D.permissions;
    var p = pageWrap(sec, P.deck, [h("span", { class: "caption-sample", text: P.caption })]);
    var perms = {};
    var superAdmin = false;
    var scope = {};
    var inputs = {};
    var ACT = { view: "View", edit: "Edit", publish: "Publish", delete: "Delete" };

    var tbody = h("tbody");
    P.sections.forEach(function (sct) {
      var tr = h("tr", null, h("th", { scope: "row", text: sct.label }));
      P.actions.forEach(function (a) {
        if (sct.applies.indexOf(a) < 0) {
          tr.appendChild(h("td", { class: "na" }, h("span", { "aria-hidden": "true", text: "\u2014" }), h("span", { class: "sr-only", text: ACT[a] + " doesn't apply to " + sct.label })));
          return;
        }
        var input = h("input", { type: "checkbox", "aria-label": sct.label + ": " + ACT[a] });
        input.addEventListener("change", function () { toggle(sct.id, a, input.checked); });
        inputs[sct.id + ":" + a] = input;
        tr.appendChild(h("td", null, h("label", null, input)));
      });
      tbody.appendChild(tr);
    });
    var table = h("table", { class: "matrix" },
      h("caption", { class: "sr-only", text: "Permissions of a sample admin: 14 sections by 4 actions" }),
      h("thead", null, h("tr", null, h("th", { scope: "col", text: "Section" }), P.actions.map(function (a) { return h("th", { scope: "col", text: ACT[a] }); }))),
      tbody);

    function toggle(sid, a, on) {
      var set = perms[sid] || (perms[sid] = {});
      if (on) { set[a] = true; set.view = true; }
      else if (a === "view") { perms[sid] = {}; }
      else delete set[a];
      presetSeg.setPressed(null);
      sync();
    }
    function load(id) {
      var pr = P.presets.filter(function (x) { return x.id === id; })[0];
      perms = {};
      Object.keys(pr.perms).forEach(function (k) { perms[k] = {}; pr.perms[k].forEach(function (a) { perms[k][a] = true; }); });
      sync();
    }
    var superBox = h("input", { type: "checkbox" });
    superBox.addEventListener("change", function () { superAdmin = superBox.checked; sync(); });
    var scopeBoxes = P.scopes.map(function (name) {
      var box = h("input", { type: "checkbox" });
      box.addEventListener("change", function () { scope[name] = box.checked; sync(); });
      return h("label", null, box, name);
    });
    var presetSeg = seg("Presets from the real admin", P.presets.map(function (x) { return { id: x.id, label: x.label }; }), P.start, load);

    var canList = h("ul");
    var cantList = h("ul");
    var cans = h("div", { class: "cans", "aria-live": "polite" },
      h("div", { class: "can" }, h("h4", { text: "This admin can" }), canList),
      h("div", { class: "cant" }, h("h4", { text: "This admin can't" }), cantList));

    function has(sid, a) { return superAdmin || !!(perms[sid] && perms[sid][a]); }
    function sync() {
      Object.keys(inputs).forEach(function (k) {
        var parts = k.split(":");
        inputs[k].checked = has(parts[0], parts[1]);
        inputs[k].disabled = superAdmin;
      });
      var scoped = P.scopes.filter(function (n) { return scope[n]; });
      canList.textContent = "";
      cantList.textContent = "";
      var none = [];
      if (superAdmin) {
        canList.appendChild(h("li", { text: "Everything in all 14 sections." }));
        canList.appendChild(h("li", { text: "Manage the admin team, with a fresh authenticator code (15 minutes)." }));
        cantList.appendChild(h("li", { text: "Nothing is held back from a Super Admin." }));
        return;
      }
      P.sections.forEach(function (sct) {
        var got = sct.applies.filter(function (a) { return has(sct.id, a); });
        if (!got.length) { none.push(sct.label); return; }
        var note = sct.id === "teams" ? (scoped.length ? " (" + scoped.join(", ") + " only)" : " (every squad)") : "";
        canList.appendChild(h("li", { text: sct.label + ": " + got.map(function (a) { return ACT[a].toLowerCase(); }).join(", ") + note }));
        var missing = sct.applies.filter(function (a) { return !has(sct.id, a); });
        if (missing.length) cantList.appendChild(h("li", { text: sct.label + ": no " + missing.map(function (a) { return ACT[a].toLowerCase(); }).join(" or ") }));
      });
      if (!canList.childNodes.length) canList.appendChild(h("li", { text: "Nothing yet: tick a cell or pick a preset." }));
      if (none.length) cantList.insertBefore(h("li", { text: "No access to " + none.join(", ") + "." }), cantList.firstChild);
      cantList.appendChild(h("li", { text: "Manage other admins (Super Admin only)." }));
    }
    load(P.start);

    p.wrap.appendChild(h("div", { class: "perm" },
      h("div", null,
        h("div", { class: "controls" }, presetSeg),
        h("div", { class: "matrix-wrap" }, table),
        sampleCaption(P.caption)),
      h("div", { class: "perm__side" },
        h("label", { class: "switch" }, superBox, "Super Admin"),
        h("div", null, h("p", { class: "mono", text: "Narrow Teams to squads (none ticked = every squad)" }), h("div", { class: "scope" }, scopeBoxes)),
        cans)));
    p.wrap.appendChild(h("div", { class: "block" }, h("h3", { class: "sub sub--gap", text: "The real rules" }), h("ul", { class: "rule-list" }, P.rules.map(function (r) { return h("li", { text: r }); }))));
    return p.el;
  }

  /* 10 LAUNCH NIGHT --------------------------------------------------------------------------- */
  function renderLaunch(sec) {
    var L = D.launch;
    var p = pageWrap(sec, L.deck, [h("span", { class: "caption-sample", text: L.caption })]);
    var st = { mode: "idle", left: L.sampleCountdown, checked: false, cover: false, codeAt: 0, final: 0 };
    var timer = 0;

    var stateName = h("b");
    var stateTag = h("span", { class: "mono" });
    var note = h("p", { class: "console__note" });
    var said = h("p", { class: "sr-only", "aria-live": "assertive" });
    var bPre = h("button", { class: "btn btn--small", type: "button", text: "Run pre-flight" });
    var bReh = h("button", { class: "btn btn--small", type: "button", text: "Rehearse on stage screens" });
    var bStart = h("button", { class: "btn btn--small btn--solid", type: "button", text: "Start the countdown" });
    var bCover = h("button", { class: "btn btn--small", type: "button", text: "Lift the cover" });
    var bAbort = h("button", { class: "btn btn--small btn--abort", type: "button", text: "ABORT" });
    var bReset = h("button", { class: "btn btn--small", type: "button", text: "Reset to countdown" });
    var codeInput = h("input", { type: "text", inputmode: "numeric", autocomplete: "off", maxlength: "6", pattern: "[0-9]{6}", "aria-label": "Sample authenticator code, any 6 digits", placeholder: "6 digits" });
    codeInput.className = "code-input";
    var codeForm = h("form", { class: "code-form", hidden: true }, h("label", { class: "mono", text: "Sample code (any 6 digits)" }), codeInput, h("button", { class: "btn btn--small btn--solid", type: "submit", text: "Confirm" }));

    var R = 64, C = 2 * Math.PI * R;
    var ring = s("circle", { class: "fill", cx: 74, cy: 74, r: R, "stroke-dasharray": C.toFixed(1), "stroke-dashoffset": C.toFixed(1) });
    var go = h("button", { class: "golive", type: "button", "aria-describedby": "golive-help" },
      s("svg", { viewBox: "0 0 148 148", "aria-hidden": "true" }, s("circle", { class: "track", cx: 74, cy: 74, r: R }), ring),
      h("span", null, "GO", h("br"), "LIVE", h("small", { text: "Hold 2 s" })));
    var goHelp = h("p", { id: "golive-help", text: "Press and hold for 2 seconds (keyboard: hold Space). Let go early to cancel." });

    var scrTop = h("span");
    var scrBig = h("p", { class: "big" });
    var scrSmall = h("p", { class: "small" });
    var screen = h("div", { class: "screen", "aria-label": "Stage screen (mock)", role: "group" },
      h("div", { class: "screen__top mono" }, h("b", { text: "Stage screen · Linked" }), scrTop),
      h("div", { class: "screen__main" }, scrBig, scrSmall),
      h("p", { class: "screen__foot mono", text: "NSU Games & Sports Club · Sample" }));

    var stepEls = L.steps.map(function (sp) { return h("li", null, h("div", null, h("b", { text: sp.title }), h("p", { text: sp.text }))); });
    var STEP_OF = { idle: "preflight", checked: "rehearse", rehearsal: "rehearse", countdown: "countdown", standby: "standby", final: "go", live: "go", abort: "abort" };

    function setMode(m, msg) { st.mode = m; if (msg) said.textContent = msg; render(); }
    function clear() { clearInterval(timer); timer = 0; }
    function tick(fn, ms) { clear(); timer = setInterval(fn, ms); }

    bPre.addEventListener("click", function () { st.checked = true; setMode("checked", "Pre-flight passed."); });
    bReh.addEventListener("click", function () {
      var n = 3; st.reh = n; setMode("rehearsal", "Rehearsal on the stage screens.");
      tick(function () { n--; st.reh = n; if (n <= 0) { clear(); setMode("checked", "Rehearsal over. Visitors saw nothing."); } else render(); }, 1000);
    });
    function startCountdown() {
      st.left = L.sampleCountdown; setMode("countdown", "Countdown started.");
      tick(function () { st.left--; if (st.left <= 0) { clear(); setMode("standby", "Zero. Stand by."); } else render(); }, 1000);
    }
    bStart.addEventListener("click", startCountdown);
    bReset.addEventListener("click", function () { st.cover = false; startCountdown(); });
    bCover.addEventListener("click", function () {
      if (st.cover) { st.cover = false; render(); return; }
      codeForm.hidden = false; codeInput.value = ""; codeInput.focus();
    });
    codeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!/^\d{6}$/.test(codeInput.value)) { note.textContent = "Enter any 6 digits for the sample."; codeInput.focus(); return; }
      codeForm.hidden = true; st.cover = true; st.codeAt = Date.now();
      said.textContent = "Cover lifted. The code is fresh for 15 minutes.";
      render(); go.focus();
    });
    bAbort.addEventListener("click", function () {
      clear(); st.cover = false; setMode("abort", "Aborted. Hold on.");
      setTimeout(function () { if (st.mode === "abort") setMode("standby", "Back to the countdown. GO LIVE is ready again after the cover is lifted."); }, 1500);
    });
    function launch() {
      st.final = L.finalCount; setMode("final", "Going live. All screens count down together.");
      tick(function () { st.final--; if (st.final <= 0) { clear(); setMode("live", "The site is live (sample)."); } else render(); }, reduce ? 600 : 1000);
    }

    // Press and hold, 2 seconds: pointer or Space/Enter. Letting go early cancels.
    var holdStart = 0, raf = 0;
    function canGo() { return st.cover && (st.mode === "countdown" || st.mode === "standby"); }
    function holdBegin(e) {
      if (!canGo() || holdStart) return;
      if (e && e.preventDefault) e.preventDefault();
      holdStart = performance.now();
      var step = function (t) {
        if (!holdStart) return;
        var f = Math.min(1, (t - holdStart) / L.holdMs);
        ring.setAttribute("stroke-dashoffset", (C * (1 - f)).toFixed(1));
        go.querySelector("small").textContent = f < 1 ? "Holding " + ((t - holdStart) / 1000).toFixed(1) + " s" : "Go";
        if (f >= 1) { holdEnd(true); return; }
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    function holdEnd(done) {
      cancelAnimationFrame(raf);
      holdStart = 0;
      ring.setAttribute("stroke-dashoffset", C.toFixed(1));
      go.querySelector("small").textContent = "Hold 2 s";
      if (done === true) launch();
    }
    go.addEventListener("pointerdown", function (e) { go.setPointerCapture && go.setPointerCapture(e.pointerId); holdBegin(e); });
    go.addEventListener("pointerup", function () { holdEnd(false); });
    go.addEventListener("pointercancel", function () { holdEnd(false); });
    go.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && !e.repeat) holdBegin(e); else if (e.key === " " || e.key === "Enter") e.preventDefault(); });
    go.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); holdEnd(false); } });
    go.addEventListener("blur", function () { holdEnd(false); });
    go.addEventListener("contextmenu", function (e) { e.preventDefault(); });

    function mmss(n) { return "00:" + String(n).padStart(2, "0"); }
    function render() {
      var m = st.mode;
      var LABEL = { idle: "Not started", checked: "Ready", rehearsal: "Rehearsal", countdown: "Countdown up", standby: "Stand by", final: "Going live", live: "Site is live", abort: "Aborted" };
      stateName.textContent = LABEL[m];
      stateTag.textContent = st.cover ? "Cover lifted · code fresh" : "Cover closed";
      bPre.disabled = m !== "idle";
      bReh.disabled = !(m === "checked");
      bStart.disabled = !(m === "checked");
      bCover.disabled = !(m === "countdown" || m === "standby");
      bCover.textContent = st.cover ? "Close the cover" : "Lift the cover";
      go.disabled = !canGo();
      bAbort.disabled = !(m === "final" || m === "live");
      bReset.disabled = m !== "live";
      var NOTE = {
        idle: "Launch Control is Super Admin only. Run the pre-flight checks first.",
        checked: "Pre-flight passed (sample). Rehearse on the stage screens, or start the countdown.",
        rehearsal: "Rehearsal: only the stage screens show it.",
        countdown: "Every public page shows the countdown. Search engines are told not to index.",
        standby: "Zero. Every screen waits. Lift the cover, then hold GO LIVE.",
        final: "All linked screens count down together.",
        live: "Live (sample). ABORT returns the screens to the countdown; Reset allows another go.",
        abort: "Hold on\u2026 every screen goes back to the countdown.",
      };
      note.textContent = NOTE[m];
      scrTop.textContent = m === "rehearsal" ? "Rehearsal" : m === "live" ? "Live" : "Countdown";
      if (m === "idle" || m === "checked") { scrBig.textContent = "NSU SC"; scrSmall.textContent = "Waiting for the countdown"; }
      else if (m === "rehearsal") { scrBig.textContent = String(st.reh); scrSmall.textContent = "Rehearsal · visitors never see this"; }
      else if (m === "countdown") { scrBig.textContent = mmss(st.left); scrSmall.textContent = "Launch night · sample countdown"; }
      else if (m === "standby") { scrBig.textContent = "Stand by"; scrSmall.textContent = "Waiting for GO LIVE"; }
      else if (m === "final") { scrBig.textContent = String(st.final); scrSmall.textContent = "All screens together"; }
      else if (m === "live") { scrBig.textContent = "Live"; scrSmall.textContent = "nsusc.org · sample"; }
      else if (m === "abort") { scrBig.textContent = "Hold on\u2026"; scrSmall.textContent = "Back to the countdown"; }
      var cur = STEP_OF[m];
      if (m === "standby" && st.cover) cur = "cover";
      if (m === "countdown" && st.cover) cur = "cover";
      L.steps.forEach(function (sp, i) { if (sp.id === cur) stepEls[i].setAttribute("aria-current", "step"); else stepEls[i].removeAttribute("aria-current"); });
    }
    render();

    p.wrap.appendChild(h("div", { class: "launch" },
      h("div", { class: "console" },
        h("div", { class: "console__state" }, h("span", null, h("span", { class: "mono", text: "Launch Control · " }), stateName), stateTag),
        h("div", { class: "console__buttons" }, bPre, bReh, bStart),
        h("div", { class: "console__buttons" }, bCover, codeForm),
        h("div", { class: "golive-wrap" }, go, goHelp),
        h("div", { class: "console__buttons" }, bAbort, bReset),
        note, said),
      screen));
    p.wrap.appendChild(h("ol", { class: "steps", "aria-label": "The real running order" }, stepEls));
    return p.el;
  }

  /* 12 REQUEST LIFECYCLE ---------------------------------------------------------------------- */
  function renderLifecycle(sec) {
    var X = D.lifecycle;
    var p = pageWrap(sec, X.deck);
    var lane = {};
    X.lanes.forEach(function (l, i) { lane[l.id] = i; });
    var cur = 0;
    var N = X.lanes.length;

    var ROW = 58, TOP = 24, H = TOP + X.steps.length * ROW + 10;
    var svg = s("svg", { role: "img", "aria-label": "Sequence diagram: the seven steps listed below." });
    var groups = [];
    // Drawn at the real pixel width, so the labels keep their size on every screen.
    function build(W) {
      svg.textContent = "";
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      svg.setAttribute("height", String(H));
      var cx = function (i) { return (i + 0.5) * (W / N); };
      X.lanes.forEach(function (l, i) { svg.appendChild(s("line", { class: "life", x1: cx(i), y1: 0, x2: cx(i), y2: H })); });
      groups = X.steps.map(function (sp, i) {
        var y = TOP + i * ROW + 30;
        var a = cx(lane[sp.from]), b = cx(lane[sp.to]);
        var g = s("g");
        if (a === b) {
          g.appendChild(s("path", { class: "arrow", d: "M" + a + " " + (y - 12) + " h44 v24 h-36" }));
          g.appendChild(s("path", { class: "head-mark", d: "M" + (a + 2) + " " + (y + 12) + " l10 -6 v12 Z" }));
          g.appendChild(s("text", { class: "lbl", x: a + 52, y: y + 4 }, sp.label));
        } else {
          g.appendChild(s("path", { class: "arrow", d: "M" + a + " " + y + " H" + (b - 10) }));
          g.appendChild(s("path", { class: "head-mark", d: "M" + b + " " + y + " l-12 -7 v14 Z" }));
          g.appendChild(s("text", { class: "lbl", x: (a + b) / 2, y: y - 9, "text-anchor": "middle" }, sp.label));
        }
        g.appendChild(s("text", { class: "num", x: 8, y: y + 5 }, String(i + 1)));
        g.addEventListener("click", function () { go(i); });
        svg.appendChild(g);
        return g;
      });
    }
    var rowsBox = h("div", { class: "seq__rows" }, svg);
    var seq = h("div", { class: "seq", tabindex: "0", role: "region", "aria-label": "Sequence diagram, scrolls sideways on small screens" },
      h("div", { class: "seq__grid" },
        X.lanes.map(function (l) { return h("div", { class: "seq__lane", text: l.label }); }),
        rowsBox));

    var num = h("p", { class: "mono" });
    var title = h("h3");
    var text = h("p");
    var stepBox = h("div", { class: "lc__step", "aria-live": "polite" }, num, title, text);
    var prev = h("button", { class: "btn btn--small", type: "button", text: "Previous" });
    var next = h("button", { class: "btn btn--small btn--solid", type: "button", text: "Next" });
    prev.addEventListener("click", function () { go(cur - 1); });
    next.addEventListener("click", function () { go(cur + 1); });

    // The guard's code, with simple colouring (DOM nodes, no HTML strings).
    var KW = /\b(export|async|function|const|await|if|throw|new|return)\b/;
    var codeLines = X.code.map(function (line) {
      var span = h("span");
      line.split(/("(?:[^"\\]|\\.)*")/).forEach(function (part) {
        if (/^"/.test(part)) { span.appendChild(h("i", { class: "s", text: part })); return; }
        part.split(/\b(export|async|function|const|await|if|throw|new|return)\b/).forEach(function (w) {
          if (!w) return;
          if (KW.test(w) && w.match(KW)[0] === w) span.appendChild(h("i", { class: "k", text: w }));
          else span.appendChild(doc.createTextNode(w));
        });
      });
      return span;
    });
    var code = h("div", { class: "code" },
      h("p", { class: "code__head", text: "// " + X.codeTitle }),
      h("pre", { tabindex: "0", "aria-label": "Code: requireAdmin from lib/admin/guard.ts" }, h("code", null, codeLines.map(function (l) { return [l]; }))),
      h("p", { class: "code__note", text: X.codeNote }));

    function go(i) {
      cur = Math.max(0, Math.min(X.steps.length - 1, i));
      var sp = X.steps[cur];
      groups.forEach(function (g, j) {
        g.setAttribute("class", j === cur ? "is-on" : j < cur ? "is-done" : "is-todo");
      });
      num.textContent = "Step " + (cur + 1) + " of " + X.steps.length + " · " + X.lanes[lane[sp.from]].label + (sp.from !== sp.to ? " \u2192 " + X.lanes[lane[sp.to]].label : "");
      title.textContent = sp.title;
      text.textContent = sp.text;
      prev.disabled = cur === 0;
      next.disabled = cur === X.steps.length - 1;
      codeLines.forEach(function (l, k) { l.classList.toggle("is-on", !!sp.code && k + 1 >= sp.code[0] && k + 1 <= sp.code[1]); });
    }
    var box = h("div", { class: "lifecycle", role: "group", "aria-label": "Request lifecycle, use the arrow keys to step" }, seq,
      h("div", { class: "lc" }, h("div", null, stepBox, h("div", { class: "controls" }, prev, next)), code));
    box.addEventListener("keydown", function (e) {
      if (e.target.tagName === "INPUT") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(cur + 1); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(cur - 1); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "End") { e.preventDefault(); go(X.steps.length - 1); }
    });
    function relayout() { build(Math.max(560, rowsBox.clientWidth || 560)); go(cur); }
    build(760);
    go(0);
    requestAnimationFrame(relayout);
    if ("ResizeObserver" in window) new ResizeObserver(function () { requestAnimationFrame(relayout); }).observe(rowsBox);
    p.wrap.appendChild(box);
    p.wrap.appendChild(h("ol", { class: "sr-only" }, X.steps.map(function (sp, i) { return h("li", { text: (i + 1) + ". " + sp.title + ". " + sp.text }); })));
    return p.el;
  }

  /* 13 DATA MODEL ----------------------------------------------------------------------------- */
  function renderDataModel(sec) {
    var M = D.dataModel;
    var p = pageWrap(sec, M.deck);
    var cards = {};
    var rels = M.rels;
    var erd = h("div", { class: "erd" });
    var svg = s("svg", { class: "erd__svg", "aria-hidden": "true", focusable: "false" });
    erd.appendChild(svg);
    var detail = h("p", { class: "sr-only", "aria-live": "polite" });

    function linksText(name) {
      var out = [];
      rels.forEach(function (r) {
        if (r.from === name) out.push("\u2192 " + r.to + (r.kind === "ref" ? " (by id)" : ""));
        if (r.to === name) out.push("\u2190 " + r.from + (r.kind === "ref" ? " (by id)" : ""));
      });
      return out;
    }
    var groups = h("div", { class: "erd__groups" }, M.groups.map(function (g) {
      return h("section", { class: "erd__group", "aria-label": g.label }, h("h3", { text: g.label }),
        h("ul", null, g.tables.map(function (name) {
          var t = M.tables[name] || { cols: [] };
          var links = linksText(name);
          var b = h("button", { class: "tbl", type: "button", "data-name": name },
            h("span", { class: "tbl__name" }, h("span", { text: name }), t.note ? h("small", { text: t.note }) : null),
            t.cols.length ? h("span", { class: "tbl__cols" }, t.cols.map(function (c) { return h("span", { text: c }); })) : null,
            links.length ? h("span", { class: "tbl__links" }, links.map(function (l) { return h("span", { text: l }); })) : null);
          cards[name] = b;
          b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") focus(name); });
          b.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") focus(null); });
          b.addEventListener("focus", function () { focus(name); });
          b.addEventListener("blur", function () { focus(null); });
          b.addEventListener("click", function () { focus(name); });
          return h("li", null, b);
        })));
    }));
    erd.appendChild(groups);

    function focus(name) {
      erd.classList.toggle("has-focus", !!name);
      Object.keys(cards).forEach(function (k) { cards[k].classList.remove("is-on", "is-near"); });
      svg.textContent = "";
      if (!name) { detail.textContent = ""; return; }
      cards[name].classList.add("is-on");
      var er = erd.getBoundingClientRect();
      svg.setAttribute("viewBox", "0 0 " + er.width + " " + er.height);
      var mine = rels.filter(function (r) { return r.from === name || r.to === name; });
      mine.forEach(function (r) {
        var other = r.from === name ? r.to : r.from;
        cards[other].classList.add("is-near");
        var a = cards[r.from].getBoundingClientRect(), b = cards[r.to].getBoundingClientRect();
        var ax, bx, ay = a.top - er.top + Math.min(18, a.height / 2), by = b.top - er.top + Math.min(18, b.height / 2);
        if (Math.abs(a.left - b.left) < 8) { ax = a.left - er.left; bx = b.left - er.left; var bend = Math.min(ax, bx) - 18; svg.appendChild(s("path", { class: (r.kind === "ref" ? "ref " : "") + "is-on", d: "M" + ax + " " + ay + " C" + bend + " " + ay + " " + bend + " " + by + " " + bx + " " + by })); return; }
        if (a.left < b.left) { ax = a.right - er.left; bx = b.left - er.left; } else { ax = a.left - er.left; bx = b.right - er.left; }
        var mx = (ax + bx) / 2;
        svg.appendChild(s("path", { class: (r.kind === "ref" ? "ref " : "") + "is-on", d: "M" + ax + " " + ay + " C" + mx + " " + ay + " " + mx + " " + by + " " + bx + " " + by }));
      });
      detail.textContent = name + ": " + (mine.length ? linksText(name).join(", ").replace(/\u2192/g, "links to").replace(/\u2190/g, "linked from") : "no relations") + ".";
    }

    p.wrap.appendChild(h("p", { class: "erd__legend mono" }, M.legend.map(function (l) { return h("span", null, h("i", { class: l.kind, "aria-hidden": "true" }), l.label); })));
    p.wrap.appendChild(erd);
    p.wrap.appendChild(detail);
    p.wrap.appendChild(h("p", { class: "erd__note", text: M.privateNote }));
    p.wrap.appendChild(h("details", { class: "disclose" }, h("summary", { text: M.tableSummary }),
      h("div", { class: "disclose__body table-wrap" }, h("table", { class: "data" },
        h("caption", { class: "sr-only", text: "Relations between tables" }),
        h("thead", null, h("tr", null, ["Table", "Column", "Points to", "Kind"].map(function (t) { return h("th", { scope: "col", text: t }); }))),
        h("tbody", null, rels.map(function (r) {
          return h("tr", null, h("td", { text: r.from }), h("td", { text: r.col }), h("td", { text: r.to }), h("td", { text: r.kind === "fk" ? "Foreign key" : "By id, no foreign key" }));
        }))))));
    window.addEventListener("resize", function () { focus(null); });
    return p.el;
  }

  /* 14 SECURITY ------------------------------------------------------------------------------- */
  function renderSecurity(sec) {
    var X = D.security;
    var p = pageWrap(sec, X.deck);
    var cur = 0;
    var radii = [190, 145, 100, 56];
    var svg = s("svg", { viewBox: "0 0 400 400", "aria-hidden": "true", focusable: "false" });
    var circles = X.rings.map(function (r, i) {
      var c = s("circle", { cx: 200, cy: 200, r: radii[i] });
      c.addEventListener("click", function () { pick(i); });
      svg.appendChild(c);
      return c;
    });
    var labels = X.rings.map(function (r, i) {
      var y = i < 3 ? 200 - (radii[i] + radii[i + 1]) / 2 + 5 : 205;
      var t = s("text", { x: 200, y: y, "text-anchor": "middle" }, r.label);
      svg.appendChild(t);
      return t;
    });
    var title = h("h3");
    var list = h("ul");
    var panel = h("div", { class: "sec__panel", "aria-live": "polite" }, title, list);
    var ringSeg = seg("Rings, outside in", X.rings.map(function (r, i) { return { id: String(i), label: r.label }; }), "0", function (id) { pick(Number(id)); });
    function pick(i) {
      cur = i;
      ringSeg.setPressed(String(i));
      circles.forEach(function (c, j) { c.classList.toggle("is-on", j === i); });
      labels.forEach(function (t, j) { t.classList.toggle("is-on", j === i); });
      var r = X.rings[i];
      title.textContent = r.label;
      list.textContent = "";
      r.items.forEach(function (it) {
        list.appendChild(h("li", null,
          it.planned ? h("span", { class: "stamp stamp--planned", text: "Planned" }) : null,
          h("span", { text: it.text }),
          it.confirm ? confirmTag(it.confirm) : null));
      });
    }
    pick(0);
    p.wrap.appendChild(h("p", { class: "audit-line" }, h("span", { class: "stamp stamp--live", text: "Fixed" }), X.audit));
    p.wrap.appendChild(h("div", { class: "sec" }, h("div", null, h("div", { class: "rings" }, svg), h("div", { class: "controls" }, ringSeg)), panel));
    return p.el;
  }

  /* 15 BACKUPS -------------------------------------------------------------------------------- */
  function renderBackups(sec) {
    var B = D.backups;
    var p = pageWrap(sec, B.deck);
    var state = { week: 0, weekly: [], monthly: [], made: 0, lastMonth: null };
    var start = new Date(2026, 11, 6); // a Sunday; only used to know when a new month begins
    function slots(n) { var ul = h("ul", { class: "slots slots--" + n }); var out = []; for (var i = 0; i < n; i++) { var li = h("li", { class: "slot" }); out.push(li); ul.appendChild(li); } return { ul: ul, els: out }; }
    var wk = slots(B.weekly), mo = slots(B.monthly);
    var cMade = h("dd", { text: "0" }), cW = h("dd", { text: "0/" + B.weekly }), cM = h("dd", { text: "0/" + B.monthly });
    var log = h("p", { class: "bk__log", "aria-live": "polite" });
    var bOne = h("button", { class: "btn btn--small btn--solid", type: "button", text: "Run next Sunday" });
    var bMany = h("button", { class: "btn btn--small", type: "button", text: "Run 20 weeks" });
    var bReset = h("button", { class: "btn btn--small", type: "button", text: "Reset" });
    var auto = 0;
    function run(quiet) {
      state.week++;
      state.made++;
      var d = new Date(start.getTime() + (state.week - 1) * 7 * 864e5);
      var mKey = d.getFullYear() * 12 + d.getMonth();
      var msg = ["Week " + state.week + ": weekly backup made"];
      state.weekly.push(state.week);
      if (state.weekly.length > B.weekly) msg.push("week " + state.weekly.shift() + " rotated out");
      if (mKey !== state.lastMonth) {
        state.lastMonth = mKey;
        state.monthly.push({ m: state.monthly.length ? state.monthly[state.monthly.length - 1].m + 1 : 1, w: state.week });
        msg.push("also kept as month " + state.monthly[state.monthly.length - 1].m);
        if (state.monthly.length > B.monthly) msg.push("month " + state.monthly.shift().m + " rotated out");
      }
      draw();
      if (!quiet) log.textContent = msg.join("; ") + ".";
    }
    function draw() {
      wk.els.forEach(function (el, i) {
        var w = state.weekly[i];
        el.textContent = w ? "W" + w : "";
        el.className = "slot" + (w ? " is-full" : "") + (w && w === state.week ? " is-new" : "");
      });
      mo.els.forEach(function (el, i) {
        var m = state.monthly[i];
        el.textContent = m ? "M" + m.m : "";
        el.className = "slot" + (m ? " is-full" : "") + (m && m.w === state.week ? " is-new" : "");
      });
      cMade.textContent = String(state.made);
      cW.textContent = state.weekly.length + "/" + B.weekly;
      cM.textContent = state.monthly.length + "/" + B.monthly;
    }
    bOne.addEventListener("click", function () { run(false); });
    bMany.addEventListener("click", function () {
      clearInterval(auto);
      if (reduce) { for (var i = 0; i < 20; i++) run(true); log.textContent = "Ran 20 weeks: week " + state.week + " is the newest backup."; return; }
      var left = 20;
      bMany.disabled = true;
      auto = setInterval(function () { run(true); left--; if (left <= 0) { clearInterval(auto); bMany.disabled = false; log.textContent = "Ran 20 weeks: week " + state.week + " is the newest backup."; } }, 220);
    });
    bReset.addEventListener("click", function () { clearInterval(auto); bMany.disabled = false; state = { week: 0, weekly: [], monthly: [], made: 0, lastMonth: null }; draw(); log.textContent = "Reset."; });
    draw();
    p.wrap.appendChild(h("div", { class: "bk" },
      h("div", null,
        h("div", { class: "shelf" }, h("div", { class: "shelf__head" }, h("b", { text: "Weekly" }), h("span", { class: "mono", text: "last " + B.weekly + " kept" })), wk.ul),
        h("div", { class: "shelf" }, h("div", { class: "shelf__head" }, h("b", { text: "Monthly" }), h("span", { class: "mono", text: "last " + B.monthly + " kept" })), mo.ul),
        h("div", { class: "controls" }, bOne, bMany, bReset),
        log,
        h("dl", { class: "bk__counters" },
          h("div", null, h("dt", { class: "mono", text: "Made" }), cMade),
          h("div", null, h("dt", { class: "mono", text: "Weekly kept" }), cW),
          h("div", null, h("dt", { class: "mono", text: "Monthly kept" }), cM)),
        sampleCaption(B.caption)),
      h("dl", { class: "spec" }, B.facts.map(function (f) { return h("div", null, h("dt", { class: "mono", text: f.k }), h("dd", { text: f.v })); }))));
    return p.el;
  }

  /* 16 PERFORMANCE ---------------------------------------------------------------------------- */
  function barChart(c, method) {
    var max = Math.max.apply(null, c.rows.map(function (r) { return Math.max(r.before, r.after); }));
    var bars = h("ul", { class: "bars" }, c.rows.map(function (r) {
      var a = h("div", { class: "bar", "aria-hidden": "true" }), b = h("div", { class: "bar", "aria-hidden": "true" });
      a.style.setProperty("--w", (r.before / max * 100).toFixed(1) + "%");
      b.style.setProperty("--w", (r.after / max * 100).toFixed(1) + "%");
      return h("li", null,
        h("div", { class: "bar-row__label" }, h("span", { text: r.label }), h("span", { class: "mono", text: r.before + " \u2192 " + r.after + " " + c.unit })),
        a, b,
        r.worse ? h("p", { class: "bar-row__worse", text: r.worse }) : null);
    }));
    revealClass(bars);
    return h("figure", { class: "chart" },
      h("h3", { text: c.title }),
      h("p", { class: "chart__legend mono" }, h("span", null, h("i", { class: "key-before" }), "Before"), h("span", null, h("i", { class: "key-after" }), "After")),
      bars,
      h("figcaption", { class: "chart__method", text: method }));
  }
  function renderPerformance(sec) {
    var X = D.performance;
    var p = pageWrap(sec, X.deck);
    p.wrap.appendChild(h("div", { class: "charts" }, barChart(X.lcp, X.method), barChart(X.photos, X.method)));
    p.wrap.appendChild(h("dl", { class: "other" }, X.other.map(function (o) { return h("div", null, h("dt", { text: o.k }), h("dd", { text: o.v })); })));
    p.wrap.appendChild(h("p", { class: "chart__method", text: X.method }));
    p.wrap.appendChild(h("div", { class: "block" },
      h("h3", { class: "sub", text: X.lighthouse.title }),
      h("ul", { class: "lh" }, X.lighthouse.rows.map(function (r) { return h("li", null, h("b", { text: String(r.score) }), h("span", { text: r.label })); })),
      h("p", { class: "chart__method", text: X.lighthouse.method })));
    p.wrap.appendChild(h("div", { class: "block" }, h("h3", { class: "sub", text: "How" }), h("ol", { class: "techniques" }, X.techniques.map(function (t) { return h("li", { text: t }); }))));
    return p.el;
  }

  /* 17 RESPONSIVE AND ACCESSIBLE --------------------------------------------------------------- */
  function renderResponsive(sec) {
    var X = D.responsive;
    var p = pageWrap(sec, X.deck);
    var max = Math.log(2560 / 300);
    var strip = h("ol", { class: "widths", "aria-label": "The 19 widths tested in Chromium" }, X.widths.map(function (w) {
      var li = h("li", null, h("i", { "aria-hidden": "true" }), h("span", { text: String(w) }));
      li.style.setProperty("--h", (4 + Math.log(w / 300) / max * 66).toFixed(1) + "%");
      return li;
    }));
    revealClass(strip);
    p.wrap.appendChild(h("figure", { class: "widths-fig" }, strip,
      h("figcaption", { class: "ruler__ends mono" }, h("span", { text: "Bar height: screen width, 320 to 2560 px" }), h("span", { text: X.asOf }))));
    p.wrap.appendChild(h("table", { class: "engines" },
      h("caption", { class: "sr-only", text: "Pages with sideways scroll, by browser engine" }),
      h("thead", null, h("tr", null, ["Engine", "Widths", "Page loads", "Pages with sideways scroll"].map(function (t) { return h("th", { scope: "col", text: t }); }))),
      h("tbody", null, X.engines.map(function (e) { return h("tr", null, h("td", { text: e.name }), h("td", { text: e.widths }), h("td", { text: e.loads || "\u2014" }), h("td", { text: String(e.result) })); }))));
    p.wrap.appendChild(h("div", { class: "block split" },
      h("div", null, h("h3", { class: "sub", text: "Checked on every pull request" }), h("ul", { class: "tick-list" }, X.ci.map(function (c) { return h("li", { text: c }); }))),
      h("div", null, h("h3", { class: "sub", text: "Also" }), h("ul", { class: "tick-list" }, X.also.map(function (c) { return h("li", { text: c }); })),
        h("p", { class: "not-claimed" }, X.honest, " ", confirmTag(X.honestConfirm)))));
    return p.el;
  }

  /* 18 QUALITY AND CI ------------------------------------------------------------------------- */
  function renderQuality(sec) {
    var X = D.quality;
    var p = pageWrap(sec, X.deck);
    p.wrap.appendChild(h("ol", { class: "pipes" }, X.workflows.map(function (w) {
      var steps = h("ol", { class: "pipe__steps" }, w.steps.map(function (st, i) {
        var li = h("li", null, h("span", { text: st }));
        li.style.transitionDelay = (i * 60) + "ms";
        return li;
      }));
      revealClass(steps);
      return h("li", { class: "pipe" }, h("div", { class: "pipe__name" }, h("b", { text: w.name + ".yml" }), h("span", { class: "mono", text: w.when })), steps);
    })));
    p.wrap.appendChild(h("p", { class: "lede", text: X.dependabot }));
    return p.el;
  }

  /* 19 PROCESS -------------------------------------------------------------------------------- */
  function renderProcess(sec) {
    var X = D.process;
    var p = pageWrap(sec, X.deck);
    var max = Math.max.apply(null, X.commits.rows.map(function (r) { return r.n; }));
    var months = h("div", { class: "months", "aria-hidden": "true" }, X.commits.rows.map(function (r, i) {
      var bar = h("i");
      bar.style.setProperty("--h", (r.n / max * 82).toFixed(1) + "%");
      bar.style.transitionDelay = (i * 60) + "ms";
      return h("div", { class: "month" + (r.n > 50 ? " is-peak" : "") }, h("b", { text: String(r.n) }), bar);
    }));
    revealClass(months);
    p.wrap.appendChild(h("figure", { class: "chart" },
      h("h3", { text: X.commits.title }),
      months,
      h("div", { class: "months__labels mono", "aria-hidden": "true" }, X.commits.rows.map(function (r) { return h("span", { text: r.m + (r.note ? "*" : "") }); })),
      h("p", { class: "sr-only", text: X.commits.rows.map(function (r) { return r.m + ": " + r.n + (r.note ? " (" + r.note + ")" : ""); }).join(", ") + "." }),
      h("figcaption", { class: "chart__method", text: X.commits.asOf + " · * Dec counted to 18 Dec" })));
    p.wrap.appendChild(h("ol", { class: "timeline" }, X.timeline.map(function (t) {
      return reveal(h("li", null, h("b", { text: t.when }), h("p", null, t.text, t.confirm ? [" ", confirmTag(t.confirm)] : null)));
    })));
    return p.el;
  }

  /* 20 HARD PROBLEMS · 21 ROLE · 22 OUTCOMES -------------------------------------------------- */
  function renderHardProblems(sec) {
    var X = D.hardProblems;
    var p = pageWrap(sec, X.deck);
    p.wrap.appendChild(h("ol", { class: "hp" }, X.items.map(function (it) {
      return reveal(h("li", null,
        h("div", { class: "hp__title" }, h("h3", { text: it.title })),
        h("dl", { class: "pdr" },
          h("div", null, h("dt", { class: "mono", text: "Problem" }), h("dd", { text: it.problem })),
          h("div", null, h("dt", { class: "mono", text: "Decision" }), h("dd", { text: it.decision })),
          h("div", null, h("dt", { class: "mono", text: "Result" }), h("dd", { text: it.result })))));
    })));
    return p.el;
  }
  function renderRole(sec) {
    var X = D.role;
    var p = pageWrap(sec, X.deck);
    p.wrap.appendChild(reveal(h("dl", { class: "spec" }, X.areas.map(function (a) { return h("div", null, h("dt", { class: "mono", text: a.k }), h("dd", { text: a.v })); }))));
    p.wrap.appendChild(reveal(h("div", { class: "ai-note" }, h("p", { class: "mono", text: "How it was built" }), h("p", { text: X.ai }), h("p", null, confirmTag(X.aiConfirm)))));
    return p.el;
  }
  function renderOutcomes(sec) {
    var X = D.outcomes;
    var p = pageWrap(sec, X.deck);
    p.wrap.appendChild(h("ul", { class: "outcomes" }, X.items.map(function (t) { return reveal(h("li", { text: t })); })));
    p.wrap.appendChild(h("p", { class: "not-claimed", text: X.notClaimed }));
    return p.el;
  }

  /* 23 GALLERY -------------------------------------------------------------------------------- */
  function renderGallery(sec) {
    var X = D.gallery;
    var p = pageWrap(sec, X.deck);
    var cur = 0, opener = null;
    var big = null;
    var cap = h("p");
    var count = h("span", { class: "mono" });
    var bPrev = h("button", { class: "lb-btn", type: "button", text: "Previous" });
    var bNext = h("button", { class: "lb-btn", type: "button", text: "Next" });
    var bClose = h("button", { class: "lb-btn", type: "button", text: "Close" });
    var fig = h("figure", { class: "lightbox__fig" });
    var dlg = h("dialog", { class: "lightbox", "aria-label": "Screenshot viewer" },
      h("div", { class: "lightbox__in" },
        h("div", { class: "lightbox__top" }, count, bClose),
        fig,
        h("div", { class: "lightbox__bottom" }, bPrev, cap, bNext)));
    function dims(name) { var w = Number(name.split("-")[1]); return w === 390 ? [390, 844] : w === 834 ? [834, 1112] : [1440, 900]; }
    function show(i) {
      cur = (i + X.items.length) % X.items.length;
      var it = X.items[cur], d = dims(it.src);
      if (!big) { big = h("img", { decoding: "async" }); fig.appendChild(big); }
      big.setAttribute("src", "assets/screenshots/" + it.src + ".webp");
      big.setAttribute("width", String(d[0]));
      big.setAttribute("height", String(d[1]));
      big.setAttribute("alt", it.alt);
      cap.textContent = it.alt;
      count.textContent = (cur + 1) + " / " + X.items.length;
    }
    bPrev.addEventListener("click", function () { show(cur - 1); });
    bNext.addEventListener("click", function () { show(cur + 1); });
    bClose.addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(cur - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); show(cur + 1); }
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { if (opener) opener.focus(); });
    var sx = null;
    fig.addEventListener("pointerdown", function (e) { sx = e.clientX; });
    fig.addEventListener("pointerup", function (e) { if (sx === null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); });
    var grid = h("ul", { class: "gallery" }, X.items.map(function (it, i) {
      var d = dims(it.src), wide = d[0] !== 390;
      var b = h("button", { type: "button", "aria-label": "Open larger: " + it.alt },
        h("img", { src: "assets/screenshots/thumbs/" + it.src + ".webp", alt: "", width: wide ? "720" : "390", height: wide ? "450" : "600", loading: "lazy", decoding: "async" }));
      b.addEventListener("click", function () { opener = b; show(i); dlg.showModal(); bNext.focus(); });
      return h("li", { class: wide ? "is-wide" : "" }, b);
    }));
    p.wrap.appendChild(grid);
    p.wrap.appendChild(dlg);
    return p.el;
  }

  /* 24 CLOSING -------------------------------------------------------------------------------- */
  function renderClosing(sec) {
    var X = D.closing;
    var el = section(sec, "closing");
    var actions = h("div", { class: "cover__actions" });
    if (D.links.live) actions.appendChild(h("a", { class: "btn btn--solid", href: D.links.live, rel: "noopener" }, "Visit nsusc.org", icon("arrow")));
    if (D.links.portfolio) actions.appendChild(h("a", { class: "btn", href: D.links.portfolio }, "Back to portfolio"));
    if (D.links.next && D.links.next.url) actions.appendChild(h("a", { class: "btn", href: D.links.next.url }, "Next: " + D.links.next.title, icon("arrow")));
    actions.appendChild(h("a", { class: "btn", href: "#cover" }, "Back to the cover"));
    el.appendChild(h("div", { class: "wrap" },
      h("p", { class: "page-head__kicker mono", text: "Page " + sec.num + " · " + sec.kicker }),
      h("h2", { class: "closing__line", id: "h-" + sec.id, text: X.line }),
      reveal(h("div", { class: "cover__rule", "aria-hidden": "true" })),
      h("p", { class: "closing__sub", text: X.sub }),
      actions));
    return el;
  }

  /* Draft banner + footer -------------------------------------------------------------------- */
  function renderDraft(main) {
    if (!confirmCount && D.sections.every(function (x) { return x.ready; })) return;
    var ready = D.sections.filter(function (x) { return x.ready; }).length;
    var bar = h("div", { class: "draft", role: "note" },
      h("div", { class: "wrap" },
        h("span", { text: "Draft for review" }),
        ready < D.sections.length ? h("span", { text: "· " + ready + " of " + D.sections.length + " pages built" }) : null,
        h("span", { text: "· " + confirmCount + " items marked to confirm" })));
    main.insertBefore(bar, main.firstChild);
  }
  function renderFooter() {
    var f = doc.getElementById("footer");
    f.appendChild(h("div", { class: "wrap" },
      h("p", null, D.meta.author + " · NSU SC website case study · " + D.meta.year),
      D.links.source ? h("p", null, h("a", { href: D.links.source, text: "Source code" })) : null));
  }

  /* Boot -------------------------------------------------------------------------------------- */
  var RENDER = {
    cover: renderCover, glance: renderGlance, scoreboard: renderScoreboard, problem: renderProblem, decision: renderDecision,
    tour: renderTour, "hands-on": renderHandsOn, "control-room": renderControlRoom, permissions: renderPermissions,
    launch: renderLaunch, architecture: renderArchitecture, lifecycle: renderLifecycle, "data-model": renderDataModel,
    security: renderSecurity, backups: renderBackups, performance: renderPerformance, responsive: renderResponsive,
    quality: renderQuality, process: renderProcess, "hard-problems": renderHardProblems, role: renderRole,
    outcomes: renderOutcomes, gallery: renderGallery, closing: renderClosing,
  };
  renderTopbar();
  var main = doc.getElementById("main");
  D.sections.forEach(function (sec) {
    if (!sec.ready || !RENDER[sec.id]) return;
    main.appendChild(RENDER[sec.id](sec));
  });
  renderFooter();
  renderDraft(main);
  magnetic();
  doc.title = D.meta.title;
})();
