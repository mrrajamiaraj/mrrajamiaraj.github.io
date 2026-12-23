/*
 * Case study renderer — reusable for any project.
 * Reads window.PROJECT (assets/data/project.js) and builds every section.
 * No dependencies. Works from a web server or straight from the file system.
 */
(() => {
  "use strict";

  const P = window.PROJECT;
  if (!P) {
    document.getElementById("main").innerHTML = '<p class="noscript">Project data (assets/data/project.js) is missing.</p>';
    return;
  }

  /* ------------------------------------------------------------ helpers */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const pad = (n) => String(n).padStart(2, "0");
  const icon = {
    arrow: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>',
    out: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 13 13 7M8 7h5v5"/></svg>',
    check: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8"/></svg>',
    plus: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>',
    expand: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4h4v4M8 16H4v-4M16 4l-5 5M4 16l5-5"/></svg>',
  };

  // Apply the project's accent colours.
  if (P.theme) {
    document.documentElement.style.setProperty("--accent", P.theme.accent);
    document.documentElement.style.setProperty("--accent-deep", P.theme.accentDeep);
  }

  /* Image sets for the lightbox: name → [{src, caption}] */
  const sets = {};
  const fresh = (set) => delete sets[set];
  const register = (set, src, caption) => {
    (sets[set] ||= []).push({ src, caption });
    return sets[set].length - 1;
  };
  const shotButton = (set, src, caption, cls = "", alt = caption, extra = "") => {
    const i = register(set, src, caption);
    return `<button class="shot ${cls}" type="button" data-set="${esc(set)}" data-index="${i}" aria-label="Enlarge: ${esc(caption)}" ${extra}>
      <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">
      <span class="shot__zoom" aria-hidden="true">${icon.expand}</span>
    </button>`;
  };

  let sectionNo = 0;
  const head = (id, kicker, title, intro = "") => {
    sectionNo += 1;
    return `<header class="shead reveal">
      <p class="shead__kicker"><span class="shead__no">${pad(sectionNo)}</span><span>${esc(kicker)}</span></p>
      <h2 id="${id}" class="shead__title">${title}</h2>
      ${intro ? `<p class="shead__intro">${esc(intro)}</p>` : ""}
    </header>`;
  };
  const statusBadge = (s) =>
    ({
      live: '<span class="badge badge--live">Live</span>',
      ready: '<span class="badge badge--ready">Built · awaiting provider</span>',
      planned: '<span class="badge badge--planned">Planned</span>',
    })[s] || "";

  const browser = (inner, url = P.links.liveLabel) => `<div class="frame frame--browser">
      <div class="frame__bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(url)}</span></div>
      <div class="frame__screen">${inner}</div>
    </div>`;
  const phone = (inner) => `<div class="frame frame--phone"><div class="frame__screen">${inner}</div></div>`;
  const tablet = (inner) => `<div class="frame frame--tablet"><div class="frame__screen">${inner}</div></div>`;

  /* --------------------------------------------------------- static bits */
  document.title = `${P.name} — ${P.type} · Case study`;
  $$('[data-field="name"]').forEach((n) => (n.textContent = P.name));
  $$("[data-live-link]").forEach((a) => (a.href = P.links.live));
  if (P.links.portfolio) {
    $$("[data-portfolio-link]").forEach((a) => {
      a.href = P.links.portfolio;
      a.hidden = false;
    });
  }

  /* ---------------------------------------------------------------- hero */
  const letters = (word) =>
    [...word].map((ch, i) => `<span class="char" style="--i:${i}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
  const [first, ...rest] = P.name.toUpperCase().split(" ");
  $("#top").innerHTML = `
    <div class="hero__grid" aria-hidden="true"></div>
    <div class="hero__inner">
      <p class="hero__eyebrow"><span>Case study</span><span>${esc(P.category)}</span><span>${esc(P.year)}</span></p>
      <h1 id="hero-title" class="hero__title" aria-label="${esc(P.name)}">
        <span class="hero__line" aria-hidden="true">${letters(first)}</span>
        ${rest.length ? `<span class="hero__line hero__line--2" aria-hidden="true">${letters(rest.join(" "))}</span>` : ""}
      </h1>
      <p class="hero__tagline">${esc(P.tagline)}</p>
      <p class="hero__summary">${esc(P.summary)}</p>
      <dl class="hero__meta">
        <div><dt>Year</dt><dd>${esc(P.year)}</dd></div>
        <div><dt>Role</dt><dd>${esc(P.role)}</dd></div>
        <div><dt>Status</dt><dd><span class="dot"></span>${esc(P.status)}</dd></div>
        <div class="hero__meta-wide"><dt>Built with</dt><dd>${P.stackShort.map(esc).join(" · ")}</dd></div>
      </dl>
      <div class="hero__cta">
        <a class="btn btn--accent magnetic" href="${esc(P.links.live)}" target="_blank" rel="noopener"><span>View live project</span>${icon.out}</a>
        <a class="btn btn--ghost magnetic" href="#overview"><span>Explore the case study</span>${icon.arrow}</a>
      </div>
    </div>
    <div class="hero__stage" data-tilt>
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="hero__desktop">${browser(`<img src="${esc(P.hero.desktop)}" alt="${esc(P.hero.alt)}" fetchpriority="high">`)}</div>
      <div class="hero__phone">${phone(`<img src="${esc(P.hero.mobile)}" alt="" loading="lazy">`)}</div>
    </div>
    <a class="hero__scroll" href="#numbers"><span>Scroll to explore</span><i aria-hidden="true"></i></a>`;

  /* --------------------------------------------------------------- stats */
  $("#numbers").innerHTML = `<ul class="stats__list" role="list">
    ${P.stats
      .map(
        (s) => `<li class="stat reveal">
          <p class="stat__value"><span data-count="${s.value}">${reduceMotion ? s.value : 0}</span>${s.suffix ? `<small>${esc(s.suffix)}</small>` : ""}</p>
          <p class="stat__label">${esc(s.label)}</p>
          <p class="stat__note">${esc(s.note)}</p>
        </li>`,
      )
      .join("")}
  </ul>`;

  /* ------------------------------------------------------------ overview */
  const O = P.overview;
  $("#overview").innerHTML = `
    ${head("overview-title", "Overview", esc(O.heading))}
    <div class="overview__grid">
      <div class="overview__aside reveal">
        <p class="overview__big" aria-hidden="true">${esc(P.name.split(" ")[0])}</p>
        <dl class="meta">
          ${O.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
          <div><dt>Website</dt><dd><a href="${esc(P.links.live)}" target="_blank" rel="noopener">${esc(P.links.liveLabel)}</a></dd></div>
        </dl>
      </div>
      <div class="overview__text">
        ${O.paragraphs.map((p, i) => `<p class="reveal ${i === 0 ? "lede" : ""}">${esc(p)}</p>`).join("")}
        ${P.statusNote ? `<p class="note reveal">${esc(P.statusNote)}</p>` : ""}
      </div>
    </div>`;

  /* ----------------------------------------------------------- challenge */
  $("#challenge").innerHTML = `
    ${head("challenge-title", "The challenge", "What the platform had to get right")}
    <div class="challenge__list">
      ${P.challenges
        .map(
          (c, i) => `<article class="crow ${i % 2 ? "crow--flip" : ""}">
            <div class="crow__media reveal">${c.tall ? phone(shotButton("challenge", c.image, c.title, "", c.alt)) : browser(shotButton("challenge", c.image, c.title, "", c.alt))}</div>
            <div class="crow__text reveal">
              <p class="crow__no">${pad(i + 1)}</p>
              <h3>${esc(c.title)}</h3>
              <p>${esc(c.body)}</p>
            </div>
          </article>`,
        )
        .join("")}
    </div>`;

  /* -------------------------------------------------------------- design */
  const D = P.design;
  $("#design").innerHTML = `
    ${head("design-title", "Design philosophy", "Quiet luxury, built as a system", D.intro)}
    <div class="design__block">
      <h3 class="blocktitle reveal">Colour</h3>
      <ul class="palette" role="list">
        ${D.palette
          .map(
            (c) => `<li class="reveal"><button class="swatch" type="button" data-hex="${esc(c.hex)}" style="--sw:${esc(c.hex)}" aria-label="${esc(c.name)} ${esc(c.hex)} — copy">
              <span class="swatch__chip"></span>
              <span class="swatch__name">${esc(c.name)}</span>
              <span class="swatch__hex">${esc(c.hex)}</span>
              <span class="swatch__use">${esc(c.use)}</span>
            </button></li>`,
          )
          .join("")}
      </ul>
      <p class="hint" aria-live="polite" data-copy-status>Select a colour to copy its HEX code.</p>
    </div>
    <div class="design__block">
      <h3 class="blocktitle reveal">Typography</h3>
      <div class="type">
        ${D.fonts
          .map(
            (f) => `<figure class="type__card reveal" style="--ff:${esc(f.css)}">
              <p class="type__aa" aria-hidden="true">Aa</p>
              <figcaption><strong>${esc(f.family)}</strong><span>${esc(f.role)}</span></figcaption>
              <p class="type__sample">${esc(f.sample)}</p>
              <p class="type__glyphs" aria-hidden="true">ABCDEFGHIJKLM nopqrstuvwxyz 0123456789 ৳</p>
            </figure>`,
          )
          .join("")}
      </div>
    </div>
    <div class="design__block design__split">
      <div>
        <h3 class="blocktitle reveal">Principles</h3>
        <ol class="principles">
          ${D.principles.map(([t, d]) => `<li class="reveal"><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join("")}
        </ol>
      </div>
      <div>
        <h3 class="blocktitle reveal">Real components</h3>
        <ul class="comps" role="list">
          ${D.components
            .map((c) => {
              const i = register("components", c.image, c.name);
              return `<li class="reveal"><button class="comp" type="button" data-set="components" data-index="${i}" aria-label="Enlarge: ${esc(c.name)}">
                <span class="comp__img" role="img" aria-label="${esc(c.name)}, cropped from a live screenshot" style="background-image:url('${esc(c.image)}');background-position:${esc(c.pos)};background-size:${esc(c.size)}"></span>
                <span class="comp__name">${esc(c.name)}</span>
              </button></li>`;
            })
            .join("")}
        </ul>
      </div>
    </div>`;

  /* ------------------------------------------------------------- preview */
  const devices = [
    ["desktop", "Desktop"],
    ["tablet", "Tablet"],
    ["mobile", "Phone"],
  ];
  $("#preview").innerHTML = `
    ${head("preview-title", "The website", "Every screen, every size", "Real screenshots of the live site, captured in Chrome at desktop, tablet and phone sizes.")}
    <div class="pv reveal">
      <div class="pv__controls">
        <div class="tabs" role="tablist" aria-label="Page">
          ${P.previews.map((v, i) => `<button role="tab" type="button" class="tab" id="pv-page-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-page="${i}">${esc(v.label)}</button>`).join("")}
        </div>
        <div class="seg" role="radiogroup" aria-label="Device">
          ${devices.map(([k, l], i) => `<button type="button" role="radio" class="seg__btn" data-device="${k}" aria-checked="${i === 0}">${l}</button>`).join("")}
        </div>
      </div>
      <div class="pv__stage" data-pv-stage aria-live="polite"></div>
    </div>
    <div class="fullpage reveal">
      <div class="fullpage__text">
        <h3>Scroll the whole homepage</h3>
        <p>${esc(P.fullPage.label)}. Captured from the live site.</p>
      </div>
      ${browser(`<div class="fullpage__viewport" tabindex="0" aria-label="Full homepage screenshot; scrolls on hover or focus"><img src="${esc(P.fullPage.image)}" alt="The full Blossom Square homepage" loading="lazy"></div>`)}
    </div>`;

  const pvState = { page: 0, device: "desktop" };
  const renderPreview = () => {
    const v = P.previews[pvState.page];
    let device = pvState.device;
    $$(".seg__btn", $("#preview")).forEach((b) => {
      const has = !!v[b.dataset.device];
      b.disabled = !has;
      b.title = has ? "" : "Not captured for this page";
    });
    if (!v[device]) device = devices.map((d) => d[0]).find((d) => v[d]);
    $$(".seg__btn", $("#preview")).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.device === device)));
    const caption = `${v.label} — ${devices.find((d) => d[0] === device)[1]}`;
    fresh("preview");
    const btn = shotButton("preview", v[device], caption);
    const frame = device === "desktop" ? browser(btn) : device === "tablet" ? tablet(btn) : phone(btn);
    const stage = $("[data-pv-stage]");
    stage.dataset.device = device;
    stage.innerHTML = `<div class="pv__frame">${frame}</div><p class="pv__caption">${esc(caption)}</p>`;
  };
  renderPreview();

  /* ------------------------------------------------------------ features */
  $("#features").innerHTML = `
    ${head("features-title", "Features", "What I built, and how it works", "Each feature with its purpose for the hotel, the engineering behind it, and its status in production.")}
    <div class="tabs tabs--wide reveal" role="tablist" aria-label="Feature groups">
      ${P.features.map((g, i) => `<button role="tab" type="button" class="tab" id="fg-${i}" aria-controls="fp-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(g.group)} <small>${g.items.length}</small></button>`).join("")}
    </div>
    ${P.features
      .map(
        (g, gi) => `<div class="fx" role="tabpanel" id="fp-${gi}" aria-labelledby="fg-${gi}" ${gi ? "hidden" : ""}>
          <div class="fx__list" role="tablist" aria-orientation="vertical" aria-label="${esc(g.group)}">
            ${g.items
              .map(
                (f, i) => `<button role="tab" type="button" class="fx__item" id="f-${gi}-${i}" aria-controls="fd-${gi}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-feature="${i}">
                  <span class="fx__no">${pad(i + 1)}</span><span class="fx__name">${esc(f.name)}</span>${f.status !== "live" ? '<span class="fx__flag" aria-label="not live yet">◐</span>' : ""}
                </button>`,
              )
              .join("")}
          </div>
          <div class="fx__detail" id="fd-${gi}" role="tabpanel" aria-live="polite" data-group="${gi}"></div>
        </div>`,
      )
      .join("")}`;

  const renderFeature = (gi, i) => {
    const f = P.features[gi].items[i];
    const cap = f.name;
    fresh(`f${gi}`);
    $(`#fd-${gi}`).innerHTML = `
      <div class="fx__media">${f.image.includes("mobile") ? phone(shotButton(`f${gi}`, f.image, cap)) : browser(shotButton(`f${gi}`, f.image, cap))}</div>
      <div class="fx__body">
        <div class="fx__top"><h3>${esc(f.name)}</h3>${statusBadge(f.status)}</div>
        ${f.note ? `<p class="fx__note">${esc(f.note)}</p>` : ""}
        <dl class="fx__dl">
          <div><dt>Why it matters</dt><dd>${esc(f.purpose)}</dd></div>
          <div><dt>How it works</dt><dd>${esc(f.tech)}</dd></div>
        </dl>
        <ul class="chips" role="list">${f.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>`;
  };
  P.features.forEach((_, gi) => renderFeature(gi, 0));

  /* --------------------------------------------------------------- stack */
  $("#stack").innerHTML = `
    ${head("stack-title", "Technology", "The stack, and what each part does", "Only technologies that are actually in the codebase.")}
    <div class="stack__grid">
      ${P.stack
        .map(
          (g) => `<div class="stack__col reveal">
            <h3>${esc(g.group)}</h3>
            <ul role="list">
              ${g.items.map(([n, d]) => `<li class="tech" tabindex="0"><span class="tech__name">${esc(n)}</span><span class="tech__desc">${esc(d)}</span></li>`).join("")}
            </ul>
          </div>`,
        )
        .join("")}
    </div>`;

  /* -------------------------------------------------------- architecture */
  const A = P.architecture;
  const cols = { client: 0, app: 1, data: 2, ext: 3 };
  const colTitle = ["Clients", "Application", "Data & services", "External"];
  const byCol = [[], [], [], []];
  A.nodes.forEach((n) => byCol[cols[n.group]].push(n));
  const W = 1000;
  const H = 470;
  const NW = 190;
  const NH = 54;
  const pos = {};
  byCol.forEach((list, c) => {
    const x = 20 + c * ((W - 40 - NW) / 3);
    const gap = (H - 70 - list.length * NH) / (list.length + 1);
    list.forEach((n, r) => (pos[n.id] = { x, y: 60 + gap * (r + 1) + r * NH }));
  });
  const linkPath = ([a, b]) => {
    const p = pos[a];
    const q = pos[b];
    const sameCol = Math.abs(p.x - q.x) < 1;
    if (sameCol) {
      const x = p.x + NW;
      return `M${x} ${p.y + NH / 2} C${x + 40} ${p.y + NH / 2} ${x + 40} ${q.y + NH / 2} ${x} ${q.y + NH / 2}`;
    }
    const [l, r] = p.x < q.x ? [p, q] : [q, p];
    const x1 = l.x + NW;
    const y1 = l.y + NH / 2;
    const x2 = r.x;
    const y2 = r.y + NH / 2;
    const mx = (x1 + x2) / 2;
    return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
  };
  $("#architecture").innerHTML = `
    ${head("arch-title", "System architecture", "How the pieces fit together", "Select any part to see what it is responsible for. Private infrastructure details and credentials are deliberately left out.")}
    <div class="arch__wrap reveal">
      <svg class="arch__svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Architecture diagram">
        ${colTitle.map((t, c) => `<text class="arch__col" x="${20 + c * ((W - 40 - NW) / 3) + NW / 2}" y="28" text-anchor="middle">${t.toUpperCase()}</text>`).join("")}
        <g class="arch__links">
          ${A.links.map((l) => `<path class="arch__link" data-a="${l[0]}" data-b="${l[1]}" d="${linkPath(l)}"/>`).join("")}
        </g>
        ${A.nodes
          .map((n) => {
            const { x, y } = pos[n.id];
            return `<g class="arch__node arch__node--${n.group} ${n.pending ? "is-pending" : ""}" data-node="${n.id}" tabindex="0" role="button" aria-label="${esc(n.label)}${n.pending ? " (awaiting provider)" : ""}">
              <rect x="${x}" y="${y}" width="${NW}" height="${NH}" rx="10"/>
              <text x="${x + NW / 2}" y="${y + NH / 2 + 5}" text-anchor="middle">${esc(n.label)}</text>
            </g>`;
          })
          .join("")}
      </svg>
      <div class="arch__stack">
        ${colTitle
          .map(
            (t, c) => `<div class="arch__layer"><p>${t}</p><div>${byCol[c]
              .map((n) => `<button type="button" class="arch__chip arch__chip--${n.group} ${n.pending ? "is-pending" : ""}" data-node="${n.id}">${esc(n.label)}</button>`)
              .join("")}</div></div>`,
          )
          .join('<span class="arch__down" aria-hidden="true">↓</span>')}
      </div>
      <aside class="arch__panel" aria-live="polite" data-arch-panel></aside>
    </div>
    <p class="legend reveal"><span class="legend__solid"></span>Live <span class="legend__dash"></span>Built, waiting for provider account</p>`;

  const selectNode = (id) => {
    const n = A.nodes.find((x) => x.id === id);
    if (!n) return;
    $$("[data-node]", $("#architecture")).forEach((g) => g.classList.toggle("is-active", g.dataset.node === id));
    $$(".arch__link").forEach((l) => l.classList.toggle("is-active", l.dataset.a === id || l.dataset.b === id));
    const connected = A.links.filter((l) => l.includes(id)).map((l) => (l[0] === id ? l[1] : l[0]));
    $("[data-arch-panel]").innerHTML = `
      <p class="arch__kind">${esc(colTitle[cols[n.group]])}${n.pending ? " · awaiting provider" : ""}</p>
      <h3>${esc(n.label)}</h3>
      <p>${esc(n.text)}</p>
      ${connected.length ? `<p class="arch__conn">Connects to: ${connected.map((c) => esc(A.nodes.find((x) => x.id === c).label)).join(", ")}</p>` : ""}`;
  };
  selectNode("db");

  /* ------------------------------------------------------------- booking */
  const B = P.booking;
  $("#booking").innerHTML = `
    ${head("booking-title", "Booking engine", "From search to reservation", B.intro)}
    <div class="flow reveal">
      <ol class="flow__steps" role="tablist" aria-label="Booking steps">
        ${B.steps.map((s, i) => `<li role="presentation"><button role="tab" type="button" class="flow__step" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-step="${i}"><span>${pad(i + 1)}</span>${esc(s.title)}</button></li>`).join("")}
      </ol>
      <div class="flow__view" data-flow-view role="tabpanel" aria-live="polite"></div>
    </div>
    <div class="booking__split">
      <div class="quote reveal">
        <p class="quote__cap">${esc(B.pricing.caption)}</p>
        <ul role="list">
          ${B.pricing.lines.map(([l, v]) => `<li><span>${esc(l)}</span><span>${B.pricing.currency}${v.toLocaleString("en-US")}</span></li>`).join("")}
        </ul>
        <p class="quote__total"><span>Total</span><span>${B.pricing.currency}<b data-count="${B.pricing.total}" data-format="1">${reduceMotion ? B.pricing.total.toLocaleString("en-US") : 0}</b></span></p>
        <p class="quote__note">${esc(B.pricing.note)}</p>
      </div>
      <ul class="guarantees" role="list">
        ${B.guarantees.map(([t, d]) => `<li class="reveal"><span class="guarantees__icon">${icon.check}</span><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join("")}
      </ul>
    </div>`;

  const renderStep = (i) => {
    const s = B.steps[i];
    fresh("booking");
    $("[data-flow-view]").innerHTML = `
      <div class="flow__media">${s.image ? browser(shotButton("booking", s.image, `${s.title} — ${s.text}`)) : `<div class="flow__final"><p class="flow__ref">BSQ-•••••</p><p>Reservation confirmed</p></div>`}</div>
      <div class="flow__text"><p class="flow__count">Step ${i + 1} of ${B.steps.length}</p><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
        <div class="flow__nav">
          <button type="button" class="btn btn--small btn--ghost" data-flow-go="${i - 1}" ${i === 0 ? "disabled" : ""}>Previous</button>
          <button type="button" class="btn btn--small btn--accent" data-flow-go="${i + 1}" ${i === B.steps.length - 1 ? "disabled" : ""}>Next step</button>
        </div>
      </div>`;
  };
  renderStep(0);

  /* --------------------------------------------------------------- admin */
  const AD = P.admin;
  $("#admin").innerHTML = `
    ${head("admin-title", "Operations dashboard", "Running the hotel from one place", AD.intro)}
    <div class="tabs tabs--scroll reveal" role="tablist" aria-label="Dashboard views">
      ${AD.views.map((v, i) => `<button role="tab" type="button" class="tab" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-admin="${i}" aria-controls="admin-view">${esc(v.label)}</button>`).join("")}
    </div>
    <div class="admin__view reveal" id="admin-view" role="tabpanel" aria-live="polite" data-admin-view></div>`;
  const renderAdmin = (i) => {
    const v = AD.views[i];
    fresh("admin");
    const shot = shotButton("admin", v.image, `${v.label} — ${v.text}`);
    $("[data-admin-view]").innerHTML = `<div class="admin__frame ${v.mobile ? "is-mobile" : ""}">${v.mobile ? phone(shot) : browser(shot, P.links.liveLabel + "/admin")}</div><p class="admin__cap"><strong>${esc(v.label)}.</strong> ${esc(v.text)}</p>`;
  };
  renderAdmin(0);

  /* ------------------------------------------------------------- process */
  $("#process").innerHTML = `
    ${head("process-title", "Process", "From empty repository to production", "Dates come from the production migration history and release records.")}
    <ol class="timeline" data-timeline>
      <span class="timeline__fill" aria-hidden="true"></span>
      ${P.timeline.map((t) => `<li class="timeline__item reveal"><time>${esc(t.date)}</time><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></li>`).join("")}
    </ol>`;

  /* ----------------------------------------------------------- solutions */
  $("#solutions").innerHTML = `
    ${head("solutions-title", "Challenges & solutions", "Real problems, verified fixes", "Each one was found, fixed and re-tested during this project.")}
    <div class="acc">
      ${P.solutions
        .map(
          (s, i) => `<div class="acc__item reveal">
            <h3><button type="button" class="acc__btn" aria-expanded="${i === 0}" aria-controls="acc-${i}" id="accb-${i}">
              <span class="acc__no">${pad(i + 1)}</span><span class="acc__title">${esc(s.title)}</span><span class="acc__icon" aria-hidden="true">${icon.plus}</span>
            </button></h3>
            <div class="acc__panel" id="acc-${i}" role="region" aria-labelledby="accb-${i}" ${i === 0 ? "" : "hidden"}>
              <dl class="psar">
                <div><dt>Problem</dt><dd>${esc(s.problem)}</dd></div>
                <div><dt>Approach</dt><dd>${esc(s.approach)}</dd></div>
                <div><dt>Solution</dt><dd>${esc(s.solution)}</dd></div>
                <div class="psar__result"><dt>Verified result</dt><dd>${esc(s.result)}</dd></div>
              </dl>
            </div>
          </div>`,
        )
        .join("")}
    </div>`;

  /* ------------------------------------------------------------ security */
  const S = P.security;
  $("#security").innerHTML = `
    ${head("security-title", "Security & reliability", "Protection that lives in the data layer")}
    <div class="sec">
      <div class="sec__col reveal">
        <h3><span class="badge badge--live">Implemented</span></h3>
        <ul role="list" class="sec__list">${S.implemented.map((x) => `<li>${icon.check}<span>${esc(x)}</span></li>`).join("")}</ul>
      </div>
      <div class="sec__col sec__col--planned reveal">
        <h3><span class="badge badge--planned">Planned improvements</span></h3>
        <ul role="list" class="sec__list">${S.planned.map((x) => `<li><span class="sec__dash" aria-hidden="true"></span><span>${esc(x)}</span></li>`).join("")}</ul>
        <p class="note">${esc(S.disclaimer)}</p>
      </div>
    </div>`;

  /* --------------------------------------------------------- performance */
  const PF = P.performance;
  $("#performance").innerHTML = `
    ${head("perf-title", "Performance & accessibility", "Measured, not assumed", PF.method)}
    <ul class="metrics" role="list">
      ${PF.metrics
        .map(
          (m) => `<li class="metric reveal ${m.good ? "" : "metric--warn"}">
            <p class="metric__label">${esc(m.label)}</p>
            <p class="metric__vals"><span class="metric__before">${esc(m.before)}</span><span class="metric__arrow" aria-label="to">→</span><span class="metric__after">${esc(m.after)}</span></p>
            ${m.note ? `<p class="metric__note">${esc(m.note)}</p>` : ""}
          </li>`,
        )
        .join("")}
    </ul>
    <p class="pending reveal"><span class="badge badge--planned">Pending</span> ${esc(PF.lighthouse)}</p>
    <div class="a11y reveal">
      <h3 class="blocktitle">Accessibility & responsive work</h3>
      <ul role="list">${PF.accessibility.map((a) => `<li>${icon.check}<span>${esc(a)}</span></li>`).join("")}</ul>
    </div>`;

  /* ------------------------------------------------------------ outcome */
  const OC = P.outcomes;
  $("#outcome").innerHTML = `
    ${head("outcome-title", "Outcome", "What the hotel has now")}
    <ol class="outcomes">
      ${OC.delivered.map(([t, d], i) => `<li class="reveal"><span class="outcomes__no">${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}
    </ol>
    <p class="note reveal">${esc(OC.measuredNote)}</p>`;

  /* -------------------------------------------------------- contribution */
  $("#contribution").innerHTML = `
    ${head("contribution-title", "My contribution", P.author.name ? `What ${esc(P.author.name)} delivered` : "What I delivered")}
    <div class="contrib">
      <div class="contrib__role reveal">
        <p class="contrib__label">Role</p>
        <p class="contrib__value">${esc(P.role)}</p>
        ${P.author.process ? `<p class="contrib__process">${esc(P.author.process)}</p>` : ""}
      </div>
      <ul class="contrib__list" role="list">
        ${P.contributions.map(([t, d]) => `<li class="reveal"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}
      </ul>
    </div>`;

  /* ------------------------------------------------------------ gallery */
  $("#gallery").innerHTML = `
    ${head("gallery-title", "Gallery", "Selected screens")}
    <ul class="masonry" role="list">
      ${P.gallery
        .map(
          (g) => `<li class="masonry__item reveal ${g.tall ? "is-tall" : ""}">${shotButton("gallery", g.src, g.caption, "", g.caption, `style="aspect-ratio:${g.w}/${g.h}"`)}<p>${esc(g.caption)}</p></li>`,
        )
        .join("")}
    </ul>`;

  /* ------------------------------------------------------------- footer */
  const L = P.links;
  $("#footer").innerHTML = `
    <div class="footer__cta">
      <p class="footer__kicker">See it working</p>
      <a class="footer__big magnetic" href="${esc(L.live)}" target="_blank" rel="noopener">${esc(L.liveLabel)} ${icon.out}</a>
    </div>
    <div class="footer__row">
      ${L.portfolio ? `<a class="btn btn--ghost" href="${esc(L.portfolio)}">← Back to portfolio</a>` : ""}
      ${L.source ? `<a class="btn btn--ghost" href="${esc(L.source)}" target="_blank" rel="noopener">View source</a>` : ""}
      ${L.nextProject && L.nextProject.url ? `<a class="btn btn--ghost" href="${esc(L.nextProject.url)}">Next project: ${esc(L.nextProject.title)} →</a>` : ""}
      <a class="btn btn--ghost" href="#top">Back to top ↑</a>
    </div>
    <p class="footer__small">${esc(P.fullName)} · ${esc(P.year)}${P.author.name ? ` · Case study by ${esc(P.author.name)}` : ""}. Screenshots from the live site; dashboard views use the app's sample data with personal details masked.</p>`;

  /* =========================================================== behaviour */

  /* Section navigation */
  const navList = $("#section-nav");
  const navSections = $$("[data-nav]");
  navList.innerHTML = navSections.map((s) => `<li><a href="#${s.id}" data-nav-link="${s.id}">${esc(s.dataset.nav)}</a></li>`).join("");
  const menuBtn = $(".topbar__menu");
  const closeMenu = () => {
    menuBtn.setAttribute("aria-expanded", "false");
    navList.classList.remove("is-open");
  };
  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    navList.classList.toggle("is-open", open);
    if (open) $("a", navList)?.focus();
  });
  navList.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navList.classList.contains("is-open")) {
      closeMenu();
      menuBtn.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (navList.classList.contains("is-open") && !e.target.closest(".topbar__nav")) closeMenu();
  });

  const active = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          $$("[data-nav-link]").forEach((a) => {
            const on = a.dataset.navLink === en.target.id;
            a.classList.toggle("is-active", on);
            if (on) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  navSections.forEach((s) => active.observe(s));

  /* Reveal on scroll */
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* Counters */
  const countUp = (el) => {
    const target = Number(el.dataset.count);
    const fmt = el.dataset.format ? (n) => n.toLocaleString("en-US") : (n) => String(n);
    if (reduceMotion) return (el.textContent = fmt(target));
    const t0 = performance.now();
    const dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(Math.round(target * e));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const counters = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          countUp(en.target);
          counters.unobserve(en.target);
        }
      }),
    { threshold: 0.6 },
  );
  $$("[data-count]").forEach((el) => counters.observe(el));

  /* Progress bar, top bar and back-to-top */
  const bar = $(".progress span");
  const topbar = $("[data-topbar]");
  const toTop = $(".totop");
  let lastY = window.scrollY;
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    topbar.classList.toggle("is-solid", y > 40);
    topbar.classList.toggle("is-hidden", y > lastY && y > 400 && !navList.classList.contains("is-open"));
    toTop.hidden = y < innerHeight * 1.2;
    const tl = $("[data-timeline]");
    if (tl) {
      const r = tl.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      tl.style.setProperty("--fill", k.toFixed(3));
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    $("#hero-title").setAttribute("tabindex", "-1");
    $("#hero-title").focus({ preventScroll: true });
  });

  /* Hero tilt + magnetic buttons (fine pointers only, motion allowed) */
  if (finePointer && !reduceMotion) {
    const stage = $("[data-tilt]");
    const hero = $("#top");
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      stage.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      stage.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
      stage.style.setProperty("--px", `${(x * 24).toFixed(1)}px`);
    });
    hero.addEventListener("pointerleave", () => {
      stage.style.setProperty("--rx", "0deg");
      stage.style.setProperty("--ry", "0deg");
      stage.style.setProperty("--px", "0px");
    });
    $$(".magnetic").forEach((m) => {
      m.addEventListener("pointermove", (e) => {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1)}px)`;
      });
      m.addEventListener("pointerleave", () => (m.style.transform = ""));
    });
  }

  /* Generic tabs: arrow keys move between siblings, activation by click/Enter */
  const tabKeys = (list, onSelect, vertical = false) => {
    const tabs = $$('[role="tab"]', list).filter((t) => t.closest('[role="tablist"]') === list);
    const select = (t, focus) => {
      tabs.forEach((x) => {
        x.setAttribute("aria-selected", String(x === t));
        x.tabIndex = x === t ? 0 : -1;
      });
      if (focus) t.focus();
      onSelect(tabs.indexOf(t), t);
    };
    tabs.forEach((t) => t.addEventListener("click", () => select(t, false)));
    list.addEventListener("keydown", (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const next = vertical ? ["ArrowDown", "ArrowRight"] : ["ArrowRight", "ArrowDown"];
      const prev = vertical ? ["ArrowUp", "ArrowLeft"] : ["ArrowLeft", "ArrowUp"];
      let j = null;
      if (next.includes(e.key)) j = (i + 1) % tabs.length;
      if (prev.includes(e.key)) j = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") j = 0;
      if (e.key === "End") j = tabs.length - 1;
      if (j !== null) {
        e.preventDefault();
        select(tabs[j], true);
      }
    });
    return select;
  };

  // Preview: page tabs + device radio group
  tabKeys($('#preview [role="tablist"]'), (i) => {
    pvState.page = i;
    renderPreview();
  });
  $$(".seg__btn").forEach((b) =>
    b.addEventListener("click", () => {
      pvState.device = b.dataset.device;
      renderPreview();
    }),
  );
  $(".seg").addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const btns = $$(".seg__btn:not(:disabled)");
    const i = btns.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const n = btns[(i + (e.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length];
    n.focus();
    n.click();
  });

  // Features: groups and items
  const groupPanels = $$("#features .fx");
  tabKeys($('#features > [role="tablist"]'), (i) => groupPanels.forEach((p, j) => (p.hidden = i !== j)));
  groupPanels.forEach((panel, gi) => tabKeys($(".fx__list", panel), (i) => renderFeature(gi, i), true));

  // Booking flow
  const selectStep = tabKeys($(".flow__steps"), (i) => renderStep(i));
  $("#booking").addEventListener("click", (e) => {
    const go = e.target.closest("[data-flow-go]");
    if (!go || go.disabled) return;
    const steps = $$(".flow__step");
    selectStep(steps[Number(go.dataset.flowGo)], false);
  });

  // Admin views
  tabKeys($('#admin [role="tablist"]'), (i) => renderAdmin(i));

  // Architecture
  $("#architecture").addEventListener("click", (e) => {
    const n = e.target.closest("[data-node]");
    if (n) selectNode(n.dataset.node);
  });
  $("#architecture").addEventListener("keydown", (e) => {
    const n = e.target.closest("g[data-node]");
    if (n && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      selectNode(n.dataset.node);
    }
  });
  $$("g[data-node]").forEach((g) => {
    g.addEventListener("pointerenter", () => finePointer && selectNode(g.dataset.node));
    g.addEventListener("focus", () => selectNode(g.dataset.node));
  });

  // Accordions
  $$(".acc__btn").forEach((b) =>
    b.addEventListener("click", () => {
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      $("#" + b.getAttribute("aria-controls")).hidden = !open;
    }),
  );

  // Palette copy
  const copyStatus = $("[data-copy-status]");
  $$(".swatch").forEach((s) =>
    s.addEventListener("click", async () => {
      const hex = s.dataset.hex;
      try {
        await navigator.clipboard.writeText(hex);
        copyStatus.textContent = `Copied ${hex}`;
      } catch {
        copyStatus.textContent = `${hex} — copying isn't available here; select the code to copy it.`;
      }
      $$(".swatch").forEach((x) => x.classList.toggle("is-copied", x === s));
    }),
  );

  // Full-page scroll preview
  const fp = $(".fullpage__viewport");
  if (fp) {
    const img = $("img", fp);
    const go = (on) => {
      const dist = Math.max(0, img.offsetHeight - fp.clientHeight);
      img.style.transitionDuration = reduceMotion ? "0s" : `${Math.max(3, dist / 400)}s`;
      img.style.transform = on ? `translateY(-${dist}px)` : "translateY(0)";
    };
    fp.addEventListener("pointerenter", () => go(true));
    fp.addEventListener("pointerleave", () => go(false));
    fp.addEventListener("focus", () => go(true));
    fp.addEventListener("blur", () => go(false));
  }

  /* ------------------------------------------------------------ lightbox */
  const lb = $(".lightbox");
  const lbImg = $("img", lb);
  const lbCap = $("figcaption", lb);
  const lbCount = $(".lightbox__count", lb);
  let lbSet = [];
  let lbIndex = 0;
  let lbReturn = null;
  const showLb = (i) => {
    lbIndex = (i + lbSet.length) % lbSet.length;
    const item = lbSet[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCap.textContent = item.caption;
    lbCount.textContent = lbSet.length > 1 ? `${lbIndex + 1} / ${lbSet.length}` : "";
    $$(".lightbox__prev, .lightbox__next", lb).forEach((b) => (b.hidden = lbSet.length < 2));
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-set]");
    if (!b) return;
    lbSet = sets[b.dataset.set] || [];
    if (!lbSet.length) return;
    lbReturn = b;
    showLb(Number(b.dataset.index));
    if (typeof lb.showModal === "function") lb.showModal();
    else lb.setAttribute("open", "");
    document.documentElement.classList.add("lb-open");
  });
  const closeLb = () => {
    if (lb.open) lb.close();
  };
  lb.addEventListener("close", () => {
    document.documentElement.classList.remove("lb-open");
    lbReturn?.focus();
  });
  $(".lightbox__close", lb).addEventListener("click", closeLb);
  $(".lightbox__prev", lb).addEventListener("click", () => showLb(lbIndex - 1));
  $(".lightbox__next", lb).addEventListener("click", () => showLb(lbIndex + 1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLb();
  });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50 && lbSet.length > 1) showLb(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* Start the hero animation once fonts are ready (avoids a reflow jump). */
  const start = () => document.documentElement.classList.add("is-ready");
  if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]).then(start);
  else start();
})();
