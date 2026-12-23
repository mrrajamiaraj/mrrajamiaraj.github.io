/* RMR Finance case study: renders project-data.js into the page and runs the interactive demos.
   Every demo is local and synthetic: no network requests, no real data. Money is handled in integer paisa,
   the same way the app does it, so totals never drift. */
(() => {
  "use strict";
  const P = window.PROJECT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const NS = "http://www.w3.org/2000/svg";
  const svg = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (parent) parent.appendChild(e); return e; };

  // ---- money (integer paisa, like lib/money.ts) ---------------------------------------------------------------
  const toP = (n) => Math.round(Number(n) * 100);
  const fromP = (p) => p / 100;
  const taka = (n, dec = false) => {
    const v = Math.abs(n);
    const s = dec && Math.round(v * 100) % 100 ? v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Math.round(v).toLocaleString("en-IN");
    return (n < 0 ? "−" : "") + "৳" + s;
  };
  /** splitInstallments from the app: floor per month to the paisa, the last absorbs the remainder. */
  const splitInstallments = (amount, parts) => {
    const total = toP(amount);
    if (!Number.isInteger(parts) || parts < 1 || !Number.isFinite(total) || total <= 0) return [];
    const per = Math.floor(total / parts);
    return Array.from({ length: parts }, (_, i) => fromP(i === parts - 1 ? total - per * (parts - 1) : per));
  };

  // ---- text and links ------------------------------------------------------------------------------------------
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), P);
  $$("[data-text]").forEach((el) => { const v = get(el.dataset.text); if (v != null) el.textContent = v; });
  $$('[data-href="live"]').forEach((a) => (a.href = P.meta.liveUrl));
  $$('[data-href="portfolio"]').forEach((a) => (a.href = P.meta.portfolioUrl));
  // "Next project" stays hidden until a real link is configured in project-data.js.
  $$('[data-href="next"]').forEach((a) => { if (!P.meta.nextProject?.url || P.meta.nextProject.url === "#") return a.remove(); a.href = P.meta.nextProject.url; a.textContent = `${P.meta.nextProject.title} →`; });

  // ---- overview -------------------------------------------------------------------------------------------------
  const facts = [
    ["Project", `${P.meta.title} (${P.meta.appName})`], ["Category", P.meta.category], ["Role", P.meta.role], ["Year", `${P.meta.year} · started ${P.meta.started}`],
    ["Type", P.meta.type], ["Hosting", P.meta.hosting], ["Status", P.meta.status], ["Live", `<a href="${esc(P.meta.liveUrl)}" target="_blank" rel="noopener">${esc(P.meta.liveUrl.replace("https://", ""))}</a> (private)`],
  ];
  $("#facts").innerHTML = facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${k === "Live" ? v : esc(v)}</dd></div>`).join("");
  $("#stats").innerHTML = P.stats.map((s) => `<div class="stat reveal"><b data-count="${s.value}">${s.value}</b><span>${esc(s.label)}</span><small>${esc(s.note)}</small></div>`).join("");
  $("#problems").innerHTML = P.problems.map((p) => `<article class="reveal"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></article>`).join("");

  // ---- module map --------------------------------------------------------------------------------------------------
  (() => {
    const pos = { account: [130, 90], cards: [130, 270], research: [130, 450], people: [450, 175], emi: [450, 370], auth: [770, 90], repay: [770, 270], insights: [770, 450] };
    const map = $("#modmap");
    const W = 200, H = 64;
    const fl = P.flows.map(([a, b, label]) => {
      const [x1, y1] = pos[a], [x2, y2] = pos[b];
      const sx = x1 + Math.sign(x2 - x1) * (x1 === x2 ? 0 : W / 2), sy = y1 + (x1 === x2 ? Math.sign(y2 - y1) * H / 2 : 0);
      const ex = x2 - Math.sign(x2 - x1) * (x1 === x2 ? 0 : W / 2), ey = y2 - (x1 === x2 ? Math.sign(y2 - y1) * H / 2 : 0);
      const mx = (sx + ex) / 2, my = (sy + ey) / 2 + (a === "repay" ? 40 : -20);
      const path = svg("path", { class: "fl", d: `M${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}` }, map);
      const t = svg("text", { class: "fl-l", x: (sx + 2 * mx + ex) / 4, y: (sy + 2 * my + ey) / 4 - 4 }, map);
      t.textContent = label;
      return { a, b, path, t };
    });
    const nodes = P.modules.map((m) => {
      const [x, y] = pos[m.id];
      const g = svg("g", { class: "mn", tabindex: 0, role: "button", "aria-label": `${m.name}: ${m.text}`, "data-id": m.id }, map);
      svg("rect", { x: x - W / 2, y: y - H / 2, width: W, height: H, rx: 14 }, g);
      svg("text", { x, y: y - 3 }, g).textContent = m.name;
      svg("text", { x, y: y + 17, class: "r" }, g).textContent = m.route;
      return g;
    });
    const panel = $("#modpanel");
    const pick = (id) => {
      const m = P.modules.find((x) => x.id === id);
      nodes.forEach((g) => g.classList.toggle("on", g.dataset.id === id));
      const rel = fl.filter((f) => f.a === id || f.b === id);
      fl.forEach((f) => { const on = rel.includes(f); f.path.classList.toggle("on", on); f.t.classList.toggle("on", on); });
      const name = (k) => P.modules.find((x) => x.id === k).name;
      panel.innerHTML = `<p class="kicker">Module</p><h3>${esc(m.name)}</h3><p><code>${esc(m.route)}</code></p><p>${esc(m.text)}</p>${rel.length ? `<ul>${rel.map((f) => `<li>${f.a === id ? `→ ${esc(name(f.b))}` : `← ${esc(name(f.a))}`}: ${esc(f.t.textContent)}</li>`).join("")}</ul>` : "<p class='fine'>Gates every module: who may open and change what.</p>"}`;
    };
    nodes.forEach((g) => { g.addEventListener("click", () => pick(g.dataset.id)); g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(g.dataset.id); } }); });
    pick("people");
  })();

  // ---- account: four kinds -------------------------------------------------------------------------------------------
  (() => {
    const colors = { jade: "#0E5A48", brass: "#875709", coral: "#A1352A", blue: "#2F5583" };
    const list = $("#kinds");
    list.innerHTML = P.numberKinds.map((k, i) => `<li tabindex="0" data-i="${i}" style="--c:${colors[k.color]}"><div><b>${esc(k.kind)}</b><span>${esc(k.text)}</span></div></li>`).join("");
    const pins = $$(".pin");
    const set = (i) => { $$("li", list).forEach((li) => li.classList.toggle("on", +li.dataset.i === i)); pins.forEach((p) => p.setAttribute("aria-pressed", String(+p.dataset.pin === i))); };
    pins.forEach((p) => p.addEventListener("click", () => set(+p.dataset.pin)));
    $$("li", list).forEach((li) => { li.addEventListener("click", () => set(+li.dataset.i)); li.addEventListener("keydown", (e) => { if (e.key === "Enter") set(+li.dataset.i); }); li.addEventListener("mouseenter", () => set(+li.dataset.i)); });
    set(0);
  })();

  // ---- credit card demo ----------------------------------------------------------------------------------------------
  (() => {
    const LIMIT = toP(60000);
    let s;
    const reset = () => { s = { mine: toP(12000), others: toP(8000) }; $("#ccLog").innerHTML = ""; render(); };
    const log = (t, w) => { const li = document.createElement("li"); li.textContent = t; if (w) li.className = "w"; $("#ccLog").prepend(li); };
    const render = () => {
      const owed = s.mine + s.others, avail = Math.max(LIMIT - owed, 0), pct = Math.min(Math.round((owed / LIMIT) * 1000) / 10, 100);
      $("#ccOwed").textContent = taka(fromP(owed)); $("#ccAvail").textContent = taka(fromP(avail));
      $("#ccOthers").textContent = taka(fromP(s.others)); $("#ccMine").textContent = taka(fromP(owed - s.others));
      $("#gPct").textContent = `${pct}%`;
      const arc = $("#gArc"); arc.style.strokeDashoffset = String(100 - pct); arc.style.stroke = pct >= 80 ? "var(--coral)" : "var(--jade)";
    };
    $$("[data-cc]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.cc;
      if (k === "reset") return reset();
      if (k === "me") { if (s.mine + s.others + toP(4000) > LIMIT) return log("Over the limit: the app would show a warning; the demo stops here.", true); s.mine += toP(4000); log("Your purchase ৳4,000: owed ↑, available ↓, your share ↑. Not a receivable."); }
      if (k === "other") { if (s.mine + s.others + toP(6000) > LIMIT) return log("Over the limit: the app would show a warning; the demo stops here.", true); s.others += toP(6000); log("Purchase for Nadia ৳6,000: owed ↑, available ↓, and Nadia now owes you ৳6,000 (a receivable)."); }
      if (k === "repay") { const r = Math.min(toP(3000), s.others); if (!r) return log("Nobody owes anything on this card.", true); s.others -= r; log(`Nadia repays ${taka(fromP(r))}, put toward the card bill: owed ↓, available ↑, others owe ↓.`); }
      render();
    }));
    const cc = $("#cc");
    if (!reduce) cc.addEventListener("pointermove", (e) => {
      const r = cc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      cc.style.setProperty("--ry", `${(x - 0.5) * 18}deg`); cc.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
      cc.style.setProperty("--mx", `${x * 100}%`); cc.style.setProperty("--my", `${y * 100}%`);
    });
    cc.addEventListener("pointerleave", () => { cc.style.removeProperty("--rx"); cc.style.removeProperty("--ry"); });
    reset();
  })();

  // ---- EMI calculator -----------------------------------------------------------------------------------------------
  (() => {
    let months = 6;
    const seg = $("#emiMonths");
    seg.innerHTML = P.emi.months.map((m) => `<button type="button" aria-pressed="${m === months}" data-m="${m}">${m}</button>`).join("");
    $("#emiRule").textContent = P.emi.rule;
    $("#emiCharges").textContent = P.emi.charges;
    const paid = $("#emiPaid");
    const run = () => {
      const amt = Math.max(Number($("#emiAmount").value) || 0, 0);
      paid.max = String(months); if (+paid.value > months) paid.value = String(months);
      $("#emiPaidOut").textContent = paid.value;
      const parts = splitInstallments(amt, months);
      const [y, m] = ($("#emiStart").value || "2026-12").split("-").map(Number);
      const done = +paid.value;
      $("#emiEach").textContent = parts.length ? taka(parts[0], true) : "—";
      $("#emiLast").textContent = parts.length ? taka(parts.at(-1), true) : "—";
      $("#emiTotal").textContent = parts.length ? taka(fromP(parts.reduce((s, p) => s + toP(p), 0)), true) : "—";
      $("#emiLeft").textContent = parts.length ? taka(fromP(parts.slice(done).reduce((s, p) => s + toP(p), 0)), true) : "—";
      $("#emiTimeline").innerHTML = parts.map((p, i) => {
        const d = new Date(Date.UTC(y, m - 1 + i, 1));
        const lab = d.toLocaleString("en-GB", { month: "short", year: "2-digit", timeZone: "UTC" });
        return `<li style="--i:${i}" class="${i < done ? "paid" : i === done ? "next" : ""}"><small>${i + 1} · ${lab}</small><b>${taka(p, true)}</b></li>`;
      }).join("");
    };
    seg.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; months = +b.dataset.m; $$("button", seg).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); run(); });
    ["#emiAmount", "#emiStart", "#emiPaid"].forEach((s) => $(s).addEventListener("input", run));
    run();
  })();

  // ---- debtor flow --------------------------------------------------------------------------------------------------
  (() => {
    const steps = [
      { label: "Loan recorded", do: (s) => { s.borrowed += toP(10000); s.hist.push(["Took a loan · bank transfer", "+৳10,000"]); } },
      { label: "Card purchase for her", do: (s) => { s.borrowed += toP(2500); s.hist.push(["Used your Amex · groceries", "+৳2,500"]); } },
      { label: "Partial repayment", do: (s) => { s.repaid += toP(4000); s.hist.push(["Paid back · bKash · clears the earliest due first", "−৳4,000"]); } },
      { label: "Another repayment", do: (s) => { s.repaid += toP(6000); s.hist.push(["Paid back · bank transfer · added to City Bank", "−৳6,000"]); } },
      { label: "Fully repaid", do: (s) => { s.repaid += toP(2500); s.hist.push(["Paid back · cash", "−৳2,500"]); } },
    ];
    let i, s;
    const ol = $("#debtorSteps");
    ol.innerHTML = steps.map((x) => `<li>${esc(x.label)}</li>`).join("");
    const render = () => {
      const owes = s.borrowed - s.repaid;
      const st = !s.borrowed ? ["—", ""] : owes <= 0 ? ["Repaid", "repaid"] : s.repaid > 0 ? ["Part repaid", "part"] : ["Owes", "owes"];
      $("#pcStatus").textContent = st[0]; $("#pcStatus").className = `pill ${st[1]}`;
      $("#pcOwed").textContent = taka(fromP(owes));
      $("#pcBar").style.width = s.borrowed ? `${(s.repaid / s.borrowed) * 100}%` : "0";
      $("#pcSub").textContent = `Borrowed ${taka(fromP(s.borrowed))} · repaid ${taka(fromP(s.repaid))}${s.borrowed ? ` · ${Math.round((s.repaid / s.borrowed) * 100)}%` : ""}`;
      $("#pcHist").innerHTML = s.hist.slice().reverse().map(([a, b]) => `<li><span>${esc(a)}</span><span>${esc(b)}</span></li>`).join("");
      $$("li", ol).forEach((li, k) => { li.className = k < i - 1 ? "done" : k === i - 1 ? "cur" : ""; });
      $("#debtNext").disabled = i >= steps.length;
      $("#debtNext").textContent = i >= steps.length ? "Done" : `Next: ${steps[i].label} →`;
    };
    const reset = () => { i = 0; s = { borrowed: 0, repaid: 0, hist: [] }; render(); };
    $("#debtNext").addEventListener("click", () => { if (i < steps.length) { steps[i].do(s); i++; render(); } });
    $("#debtReset").addEventListener("click", reset);
    reset();
    $("#statuses").innerHTML = P.statuses.map((x) => `<div><dt>${esc(x.name)}<small>shown as “${esc(x.ui)}”</small></dt><dd>${esc(x.text)}</dd></div>`).join("");
  })();

  $("#rules").innerHTML = P.rules.map((r) => `<li><b>${esc(r.title)}</b><span>${esc(r.text)}</span></li>`).join("");
  $("#researchFeatures").innerHTML = P.research.features.map((f) => `<li>${esc(f)}</li>`).join("");

  // ---- settlement (editable) -----------------------------------------------------------------------------------------
  (() => {
    const total = toP(20000);
    const team = [{ name: "Karim", gave: 4000, paid: 1500, c: "#C2574A" }, { name: "Hasan", gave: 2000, paid: 2500, c: "#5B80B0" }, { name: "Dr. Alam", gave: 5000, paid: 0, c: "#A87D2E" }];
    const body = $("#settleBody");
    const render = () => {
      const teamP = team.reduce((s, m) => s + toP(m.gave) + toP(m.paid), 0);
      const lead = total - teamP;
      body.innerHTML = `<tr class="lead"><td>Rahim (lead)</td><td>—</td><td>—</td><td>${taka(fromP(total))} − ${taka(fromP(teamP))} = <b>${taka(fromP(lead))}</b></td></tr>` +
        team.map((m, k) => `<tr><td>${esc(m.name)}</td><td><input type="number" min="0" step="100" inputmode="decimal" aria-label="${esc(m.name)} gave directly" data-k="${k}" data-f="gave" value="${m.gave}"></td><td><input type="number" min="0" step="100" inputmode="decimal" aria-label="${esc(m.name)} expenses paid" data-k="${k}" data-f="paid" value="${m.paid}"></td><td>${taka(fromP(toP(m.gave) + toP(m.paid)))}</td></tr>`).join("");
      $("#settleTotal").textContent = `${taka(fromP(lead + teamP))} = total expenses`;
      const parts = [{ v: Math.max(lead, 0), c: "#3F9A75" }, ...team.map((m) => ({ v: toP(m.gave) + toP(m.paid), c: m.c }))];
      $("#settleBar").innerHTML = parts.map((p) => `<span style="flex-grow:${p.v};background:${p.c}"></span>`).join("");
    };
    body.addEventListener("change", (e) => { const t = e.target; if (t.dataset.k == null) return; team[+t.dataset.k][t.dataset.f] = Math.max(Number(t.value) || 0, 0); render(); t.blur(); });
    render();
  })();

  // ---- sample charts -------------------------------------------------------------------------------------------------
  (() => {
    const all = [
      ["Dec", 8000, 2000], ["Jan", 6000, 5000], ["Feb", 12000, 4000], ["Mar", 4000, 7000], ["Apr", 9000, 6000], ["May", 5000, 8000],
      ["Jun", 15000, 6000], ["Jul", 7000, 9000], ["Aug", 10000, 8000], ["Sep", 6000, 11000], ["Oct", 14000, 7000], ["Nov", 9000, 10000],
    ];
    const el = $("#flowChart");
    const draw = (n) => {
      const data = all.slice(-n);
      let run = 0; const owed = data.map(([, l, p]) => (run += l - p, Math.max(run, 0)));
      el.innerHTML = "";
      const W = 560, H = 230, L = 10, B = 200, max = Math.max(...data.flatMap(([, l, p]) => [l, p]), ...owed) * 1.1;
      const cw = (W - L) / n, y = (v) => B - (v / max) * (B - 10);
      [0.25, 0.5, 0.75].forEach((g) => svg("line", { class: "gl", x1: L, x2: W, y1: y(max * g), y2: y(max * g) }, el));
      data.forEach(([m, l, p], i) => {
        const x = L + i * cw, bw = Math.min(cw * 0.3, 18);
        const col = svg("rect", { class: "col", x, y: 0, width: cw, height: B + 24, tabindex: 0, role: "button", "aria-label": `${m}: lent ${taka(l)}, paid back ${taka(p)}, owed at month end ${taka(owed[i])}` }, el);
        svg("rect", { class: "b-lent bar-a", x: x + cw / 2 - bw - 1, y: y(l), width: bw, height: B - y(l), rx: 3, style: `animation-delay:${i * 40}ms` }, el);
        svg("rect", { class: "b-paid bar-a", x: x + cw / 2 + 1, y: y(p), width: bw, height: B - y(p), rx: 3, style: `animation-delay:${i * 40 + 60}ms` }, el);
        svg("text", { class: "ax", x: x + cw / 2, y: B + 18 }, el).textContent = m;
        const show = () => { $$(".col", el).forEach((c) => c.classList.toggle("on", c === col)); $("#flowRead").textContent = `${m}: lent ${taka(l)} · paid back ${taka(p)} · owed at month end ${taka(owed[i])}`; };
        col.addEventListener("mouseenter", show); col.addEventListener("focus", show); col.addEventListener("click", show);
      });
      svg("path", { class: "ln", d: owed.map((v, i) => `${i ? "L" : "M"}${L + i * cw + cw / 2} ${y(v)}`).join(" ") }, el);
      owed.forEach((v, i) => svg("circle", { cx: L + i * cw + cw / 2, cy: y(v), r: 3.5, fill: "#2F5583" }, el));
    };
    $$(".chart-tabs button").forEach((b) => b.addEventListener("click", () => { $$(".chart-tabs button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(+b.dataset.range); }));
    draw(6);
    const aging = [["Over 60 days late", 1200, "#8E2A20"], ["31–60 days late", 2400, "#B8452F"], ["1–30 days late", 5200, "#D9774F"], ["Due within 7 days", 6100, "#C79A3A"], ["Due later", 14800, "#3F9A75"], ["No due date", 900, "#8A8F98"]];
    $("#agingBar").innerHTML = aging.map(([, v, c]) => `<span style="flex-grow:${v};background:${c}"></span>`).join("");
    $("#agingLegend").innerHTML = aging.map(([l, v, c]) => `<li><span><i style="background:${c}"></i>${l}</span><b>${taka(v)}</b></li>`).join("");
    const util = [["Card A", 41000, 60000], ["Card B", 46500, 50000]];
    $("#util").innerHTML = util.map(([n, o, l]) => { const p = Math.round((o / l) * 100); return `<div class="util-row"><small><span>${n} · ${taka(o)} of ${taka(l)}</span><b>${p}%${p >= 80 ? " · high" : ""}</b></small><div class="track"><span data-w="${p}" style="background:${p >= 80 ? "#D9774F" : "#1F7A60"}"></span></div></div>`; }).join("");
  })();

  // ---- workflow demos ------------------------------------------------------------------------------------------------
  (() => {
    const board = $("#demoBoard"), actions = $("#demoActions"), logEl = $("#demoLog"), desc = $("#demoDesc");
    const tile = (id, label, value, note, cls = "", dot = "") => `<div class="tile ${cls}" data-t="${id}"><small>${dot ? `<i class="k k-${dot}"></i>` : ""}${esc(label)}</small><b>${value}</b>${note ? `<p>${note}</p>` : ""}</div>`;
    const flash = (ids) => ids.forEach((id) => { const t = $(`[data-t="${id}"]`, board); if (t) { t.classList.remove("flash"); void t.offsetWidth; t.classList.add("flash"); setTimeout(() => t.classList.remove("flash"), 900); } });
    const log = (t, w) => { const li = document.createElement("li"); li.textContent = t; if (w) li.className = "w"; logEl.prepend(li); };
    const demos = {
      lend: {
        desc: "Arif borrows from your bank account. Watch where the money goes: cash goes down, money owed to you goes up, and the projection doesn't move.",
        init: () => ({ cash: toP(50000), owed: 0 }),
        view: (s) => tile("cash", "Cash in bank · asset", taka(fromP(s.cash)), "the balance you keep up to date", "", "jade") + tile("owed", "Owed to you · receivable", taka(fromP(s.owed)), "not cash until repaid", "", "brass") + tile("proj", "Bank if loans repaid · projection", taka(fromP(s.cash + s.owed)), "cash + bank-loan receivables", "wide", "blue"),
        acts: [
          ["Lend ৳5,000 to Arif from City Bank", (s) => { if (s.cash < toP(5000)) return log("The balance can't go below ৳0 (a database CHECK constraint).", true); s.cash -= toP(5000); s.owed += toP(5000); log("Loan recorded and the bank balance lowered in one database transaction."); return ["cash", "owed"]; }],
          ["Record an older loan, don't touch the bank", (s) => { s.owed += toP(2000); log("A past loan can be recorded without changing today's balance: receivable +৳2,000 only."); return ["owed", "proj"]; }],
        ],
      },
      repay: {
        desc: "Arif owes ৳7,000. A repayment reduces what he owes; only a repayment you choose to add reaches the bank.",
        init: () => ({ cash: toP(45000), owed: toP(7000), paid: 0 }),
        view: (s) => tile("owed", "Arif owes", taka(fromP(s.owed)), s.owed <= 0 ? "Repaid" : s.paid ? "Part repaid" : "Owes", "", "brass") + tile("cash", "Cash in bank", taka(fromP(s.cash)), "changes only when ticked", "", "jade") + tile("prog", "Paid back", `${Math.round((s.paid / (s.paid + s.owed || 1)) * 100)}%`, `${taka(fromP(s.paid))} of ${taka(fromP(s.paid + s.owed))}`, "wide"),
        acts: [
          ["৳2,000 by bank transfer, add to City Bank", (s) => pay(s, 2000, true, "Bank transfer")],
          ["৳1,500 in cash, not added to the bank", (s) => pay(s, 1500, false, "Cash")],
          ["৳3,500 by bKash, not added", (s) => pay(s, 3500, false, "bKash")],
        ],
      },
      card: {
        desc: "A ৳9,000 purchase on your card for Nadia. The card bill rises, and so does what Nadia owes you. Your own share stays the same.",
        init: () => ({ limit: toP(60000), mine: toP(10000), others: 0 }),
        view: (s) => { const owed = s.mine + s.others; return tile("owed", "Owed on card · liability", taka(fromP(owed)), `${Math.round((owed / s.limit) * 100)}% of the limit used`, "", "coral") + tile("avail", "Available to spend", taka(fromP(Math.max(s.limit - owed, 0))), "limit − owed", "", "") + tile("others", "Nadia owes you · receivable", taka(fromP(s.others)), "a separate receivable", "", "brass") + tile("mine", "Your own share", taka(fromP(s.mine)), "owed − others owe", "", ""); },
        acts: [
          ["Card purchase ৳9,000 for Nadia", (s) => { s.others += toP(9000); log("Card use saved and the card balance raised in one transaction; Nadia's receivable +৳9,000."); return ["owed", "avail", "others"]; }],
          ["Nadia repays ৳4,000 toward the card", (s) => { const r = Math.min(toP(4000), s.others); if (!r) { log("Nadia doesn't owe anything on this card.", true); return []; } s.others -= r; log(`Nadia repays ${taka(fromP(r))}: put toward the card bill, so owed ↓ and available ↑.`); return ["owed", "avail", "others"]; }],
        ],
      },
      emi: {
        desc: "An ৳18,000 phone bought on the card for Nadia over 6 months. One purchase becomes six future dues.",
        init: () => ({ parts: splitInstallments(18000, 6), paid: 0 }),
        view: (s) => tile("next", "Next installment", s.paid < 6 ? taka(s.parts[s.paid], true) : "—", s.paid < 6 ? `installment ${s.paid + 1} of 6` : "plan complete", "", "brass") + tile("left", "EMI still to come", taka(fromP(s.parts.slice(s.paid).reduce((a, p) => a + toP(p), 0))), "unpaid installments", "", "") + `<div class="tile wide" data-t="sched"><small>Schedule</small><div class="mini-emi">${s.parts.map((p, i) => `<span class="${i < s.paid ? "paid" : ""}">${i + 1}. ${taka(p, true)}</span>`).join("")}</div></div>`,
        acts: [
          ["Nadia pays the next installment", (s) => { if (s.paid >= 6) { log("All six installments are paid.", true); return []; } log(`Installment ${s.paid + 1} paid: the repayment clears the earliest-due installment first.`); s.paid++; return ["next", "left", "sched"]; }],
          ["Settle early (pay what's left)", (s) => { if (s.paid >= 6) { log("Nothing left to settle.", true); return []; } const left = s.parts.slice(s.paid).reduce((a, p) => a + toP(p), 0); log(`One repayment of ${taka(fromP(left), true)} clears every remaining installment, earliest first.`); s.paid = 6; return ["next", "left", "sched"]; }],
        ],
      },
      overview: {
        desc: "Separate records feed one summary, as four kinds of number shown side by side. Try adding them up to see why the app never does.",
        init: () => ({ cash: toP(48000), bankRecv: toP(6000), cardRecv: toP(9000), cards: toP(31000), avail: toP(79000), sum: false }),
        view: (s) => tile("cash", "Cash · asset", taka(fromP(s.cash)), "", "", "jade") + tile("recv", "Owed to you · receivable", taka(fromP(s.bankRecv + s.cardRecv)), `bank loans ${taka(fromP(s.bankRecv))} · cards ${taka(fromP(s.cardRecv))}`, "", "brass") + tile("debt", "You owe on cards · liability", taka(fromP(s.cards)), "", "", "coral") + tile("proj", "Bank if loans repaid · projection", taka(fromP(s.cash + s.bankRecv)), "card receivables excluded: they pay the cards", "", "blue") +
          (s.sum ? tile("wrong", "✗ A naive “total”", `<s>${taka(fromP(s.cash + s.bankRecv + s.cardRecv + s.avail))}</s>`, "cash + receivables + available credit: money you don't have. RMR Finance never shows this sum.", "wide") : ""),
        acts: [
          ["Add everything together", (s) => { s.sum = !s.sum; log(s.sum ? "That sum mixes cash, IOUs and borrowing power. The app keeps them apart." : "Hidden again.", s.sum); return ["wrong"]; }],
          ["Someone repays ৳3,000 of a bank loan, added to the bank", (s) => { if (s.bankRecv < toP(3000)) { log("No bank loan left to repay.", true); return []; } s.bankRecv -= toP(3000); s.cash += toP(3000); log("Cash ↑, receivable ↓, projection unchanged: the money was always expected."); return ["cash", "recv"]; }],
        ],
      },
    };
    function pay(s, amt, intoBank, via) {
      const a = toP(amt);
      if (s.owed <= 0) { log("Arif has repaid everything.", true); return []; }
      if (a > s.owed) { log(`Arif owes only ${taka(fromP(s.owed))}. This demo won't record more than is owed.`, true); return []; }
      s.owed -= a; s.paid += a; if (intoBank) s.cash += a;
      log(`${taka(amt)} via ${via}${intoBank ? ", added to City Bank" : ", bank balance unchanged"}.`);
      return intoBank ? ["owed", "cash", "prog"] : ["owed", "prog"];
    }
    let cur, state;
    const render = () => { board.innerHTML = demos[cur].view(state); };
    const open = (k) => {
      cur = k; state = demos[k].init(); logEl.innerHTML = "";
      desc.textContent = demos[k].desc;
      actions.innerHTML = demos[k].acts.map(([l], i) => `<button class="btn btn-sm" data-a="${i}">${esc(l)}</button>`).join("") + `<button class="btn btn-sm btn-ghost" data-a="reset">Reset</button>`;
      $$(".demo-tabs [role=tab]").forEach((t) => { const on = t.dataset.demo === k; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; if (on) $("#p-demo").setAttribute("aria-labelledby", t.id); });
      render();
    };
    actions.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.a === "reset") return open(cur);
      const changed = demos[cur].acts[+b.dataset.a][1](state) || [];
      render(); flash(changed);
    });
    const tabs = $$(".demo-tabs [role=tab]");
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => open(t.dataset.demo));
      t.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); open(n.dataset.demo); });
    });
    open("lend");
  })();

  // ---- design system ---------------------------------------------------------------------------------------------------
  (() => {
    const light = [["page", "#F4F4F1"], ["surface", "#FFFFFF"], ["ink", "#14161A"], ["brand", "#0E5A48"], ["brand-2", "#16705A"], ["owed", "#875709"], ["owed-bar", "#B8862E"], ["bad", "#A1352A"], ["info", "#2F5583"]];
    const dark = [["page", "#0A0D13"], ["surface", "#11161F"], ["ink", "#E7EBF1"], ["brand", "#1F7A64"], ["brand-2", "#5CC4A2"], ["owed", "#E8B264"], ["owed-bar", "#C08D3E"], ["bad", "#F28B7A"], ["info", "#92B5E8"]];
    const sw = (arr) => arr.map(([n, h]) => `<li><i style="background:${h}"></i><span>${n}<br>${h}</span></li>`).join("");
    $("#swLight").innerHTML = sw(light); $("#swDark").innerHTML = sw(dark);
    const comps = {
      Buttons: `<div class="x-row"><button class="x-btn x-primary" type="button">↗ Record repayment</button><button class="x-btn x-secondary" type="button">+ Add loan</button><button class="x-btn x-danger" type="button">Delete</button></div><p class="note">primary · secondary · danger; min 44 px tall on touch screens</p>`,
      "Money figure": `<div class="x-figure"><small>Owed to you</small><b>৳1,32,980</b><span>13 people · ৳30,550 overdue</span></div><p class="note">Tabular digits; brass means money owed to you</p>`,
      "Status badges": `<div class="x-row"><span class="x-badge x-owes"><i></i>Owes</span><span class="x-badge x-owes"><i></i>Part repaid</span><span class="x-badge x-late"><i></i>Overdue</span><span class="x-badge x-good"><i></i>Repaid</span><span class="x-badge x-info"><i></i>Projection</span></div><p class="note">Always a word as well as a colour</p>`,
      Input: `<label class="x-input">Amount (৳)<input inputmode="decimal" value="2,000" aria-label="Sample amount input"></label><p class="note">Decimal keypad on phones; amounts validated to the paisa on the server</p>`,
      "Bottom sheet": `<div class="x-sheet"><div class="grab"></div><b>Record a repayment</b><p style="color:#6B727B;font-size:13px;margin:4px 0 0">Drag down to close · stays above the keyboard</p><button class="x-btn x-primary" type="button">Save repayment</button></div>`,
      "Table → cards": `<table class="x-table"><thead><tr><th>Date</th><th>Facility</th><th>Amount</th></tr></thead><tbody><tr><td>Nov 12</td><td>Clinic A</td><td>৳1,250</td></tr><tr><td>Nov 9</td><td>Lab D</td><td>৳640</td></tr></tbody></table><p class="note">Below 640 px each row becomes a two-column card</p>`,
      "Tab bar": `<div class="x-nav"><span class="on"><i>⌂</i>Home</span><span><i>☺</i>People</span><span><i>▭</i>Amex</span><span><i>▭</i>Visa</span><span><i>⚗</i>Research</span></div><p class="note">Hides on scroll down; tap the current tab to scroll to top</p>`,
      "Filter chips": `<div class="x-chips"><span class="on">All 13</span><span>Owe you 13</span><span>Overdue 1</span><span>Due in 7 days 6</span><span>Repaid</span></div><p class="note">One swipeable row on phones</p>`,
    };
    const tabs = $("#dsTabs"), stage = $("#dsStage");
    tabs.innerHTML = Object.keys(comps).map((k, i) => `<button role="tab" aria-selected="${i === 0}" data-k="${esc(k)}">${esc(k)}</button>`).join("");
    const show = (k) => { stage.innerHTML = `<div>${comps[k]}</div>`; $$("button", tabs).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.k === k))); };
    tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.k); });
    show("Buttons");
    $("#decisions").innerHTML = [
      ["Meaning before colour", "Jade = what you have, brass = owed to you, coral = what you owe or late, blue = projection. Every status is also written as a word."],
      ["Numbers that line up", "Tabular digits everywhere money appears, so columns of amounts compare at a glance. The serif is never used for numbers."],
      ["Contrast is a test", "An automated test fails the build if any text/background pair drops below WCAG AA in either theme."],
    ].map(([t, d]) => `<li class="reveal"><b>${t}</b>${d}</li>`).join("");
  })();

  // ---- device switcher -------------------------------------------------------------------------------------------------
  (() => {
    const devices = [["desktop", "Desktop"], ["laptop", "Laptop"], ["tablet", "Tablet"], ["phone", "Phone"]];
    let dev = innerWidth < 640 ? "phone" : "laptop", scr = "account";
    const devSeg = $("#devSeg"), scrSeg = $("#scrSeg"), stage = $("#devStage");
    devSeg.innerHTML = devices.map(([k, l]) => `<button type="button" aria-pressed="${k === dev}" data-d="${k}">${l}</button>`).join("");
    scrSeg.innerHTML = P.devices.screens.map((s) => `<button type="button" aria-pressed="${s.id === scr}" data-s="${s.id}">${esc(s.label)}</button>`).join("");
    const frame = () => {
      const src = P.devices.src(dev, scr);
      const label = P.devices.screens.find((s) => s.id === scr).label;
      const alt = `${label} on a ${dev}, real capture with fictional values`;
      const img = `<img src="${src}" alt="${esc(alt)}" loading="lazy">`;
      const cap = `<figcaption>${esc(label)} · ${dev === "phone" ? "390 px" : dev === "tablet" ? "834 px" : "1440 px"} capture</figcaption>`;
      return dev === "desktop" ? `<figure class="dev dev-desktop"><div class="mon">${img}</div><div class="stand"></div><div class="foot"></div>${cap}</figure>`
        : dev === "laptop" ? `<figure class="dev dev-laptop"><div class="laptop-screen">${img}</div><div class="laptop-base"></div>${cap}</figure>`
        : `<figure class="dev dev-${dev}"><div class="scroller">${img}</div>${cap}</figure>`;
    };
    const render = () => {
      const old = $(".dev", stage);
      if (old && !reduce) { old.classList.add("swap"); setTimeout(() => (stage.innerHTML = frame()), 220); } else stage.innerHTML = frame();
    };
    devSeg.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; dev = b.dataset.d; $$("button", devSeg).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); render(); });
    scrSeg.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; scr = b.dataset.s; $$("button", scrSeg).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); render(); });
    stage.innerHTML = frame();
  })();

  // ---- architecture -----------------------------------------------------------------------------------------------------
  (() => {
    const el = $("#archSvg"); el.setAttribute("viewBox", "0 0 1140 330");
    const W = 170, H = 60;
    svg("rect", { class: "zone", x: 260, y: 30, width: 650, height: 290, rx: 18 }, el);
    svg("text", { class: "zl", x: 276, y: 52 }, el).textContent = "VERCEL · bom1 (Mumbai)";
    svg("rect", { class: "zone", x: 920, y: 30, width: 210, height: 290, rx: 18 }, el);
    svg("text", { class: "zl", x: 936, y: 52 }, el).textContent = "SUPABASE · ap-south-1";
    const c = Object.fromEntries(P.architecture.map((n) => [n.id, [n.x + W / 2, n.y + H / 2]]));
    const links = P.archLinks.map(([a, b]) => { const [x1, y1] = c[a], [x2, y2] = c[b]; return { a, b, el: svg("path", { class: "al", d: `M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}` }, el) }; });
    const nodes = P.architecture.map((n) => {
      const g = svg("g", { class: "an", tabindex: 0, role: "button", "aria-label": n.label, "data-id": n.id }, el);
      svg("rect", { x: n.x, y: n.y, width: W, height: H, rx: 14 }, g);
      svg("text", { x: n.x + W / 2, y: n.y + H / 2 + 5 }, g).textContent = n.label;
      return g;
    });
    const panel = $("#archPanel");
    const pick = (id) => {
      const n = P.architecture.find((x) => x.id === id);
      nodes.forEach((g) => g.classList.toggle("on", g.dataset.id === id));
      links.forEach((l) => l.el.classList.toggle("on", l.a === id || l.b === id));
      panel.innerHTML = `<p class="kicker">Component</p><h3>${esc(n.label)}</h3><p>${esc(n.text)}</p>`;
    };
    nodes.forEach((g) => { g.addEventListener("click", () => pick(g.dataset.id)); g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(g.dataset.id); } }); });
    pick("proxy");
    $("#stack").innerHTML = P.stack.map((s) => `<div class="reveal"><h3>${esc(s.group)}</h3><ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");
  })();

  // ---- ERD --------------------------------------------------------------------------------------------------------------
  (() => {
    const el = $("#erd");
    const W = 220, HD = 34, FH = 22;
    const box = Object.fromEntries(P.entities.map((e) => [e.id, { ...e, h: HD + e.fields.length * FH + 12 }]));
    svg("rect", { x: 1060, y: 86, width: 260, height: 410, rx: 18, fill: "none", stroke: "rgba(232,178,100,.35)", "stroke-dasharray": "4 6" }, el);
    svg("text", { class: "zl", x: 1076, y: 108 }, el).textContent = "SEPARATE LEDGER";
    const rels = P.relations.map(([a, b]) => {
      const A = box[a], B = box[b];
      let d;
      if (b === "debtor_summary") d = `M${A.x + W / 2} ${A.y + A.h} L${B.x + W / 2} ${B.y}`;
      else { const x1 = A.x + W, y1 = A.y + A.h / 2, x2 = B.x, y2 = B.y + B.h / 2; d = `M${x1} ${y1} C ${x1 + 80} ${y1}, ${x2 - 80} ${y2}, ${x2} ${y2}`; }
      return { a, b, el: svg("path", { class: "rel", d }, el) };
    });
    const groups = Object.values(box).map((e) => {
      const g = svg("g", { class: `en${e.view ? " view" : ""}${e.separate ? " sep" : ""}`, tabindex: 0, "data-id": e.id, "aria-label": `${e.id}${e.view ? " (view)" : ""}: ${e.fields.join(", ")}` }, el);
      svg("rect", { class: "box", x: e.x, y: e.y, width: W, height: e.h, rx: 12 }, g);
      svg("rect", { class: "hd", x: e.x + 1, y: e.y + 1, width: W - 2, height: HD - 2, rx: 11 }, g);
      svg("text", { x: e.x + 14, y: e.y + 22 }, g).textContent = e.id + (e.view ? "  (view)" : "");
      e.fields.forEach((f, i) => { svg("text", { class: "f", x: e.x + 14, y: e.y + HD + 16 + i * FH }, g).textContent = f; });
      return g;
    });
    const hl = (id) => { groups.forEach((g) => g.classList.toggle("hl", g.dataset.id === id)); rels.forEach((r) => r.el.classList.toggle("hl", r.a === id || r.b === id)); };
    groups.forEach((g) => { ["mouseenter", "focus"].forEach((ev) => g.addEventListener(ev, () => hl(g.dataset.id))); ["mouseleave", "blur"].forEach((ev) => g.addEventListener(ev, () => hl(null))); });
    $("#constraints").innerHTML = [
      ["Foreign keys", "Loans, card uses and repayments must point at a real person, and deleting a person who still has any is refused. A deleted card removes its uses; a deleted account leaves its loans with no account."],
      ["CHECK constraints", "Amounts > 0; balances and the debit tally ≥ 0; card slot 1 or 2; last four digits are four numbers; payment methods from a fixed list; an EMI row must have its months and first due date."],
      ["Unique rules", "One card per slot per owner; one person per name per owner (case-insensitive), so 'Arif' and 'arif' can't become two people."],
    ].map(([t, d]) => `<article class="reveal"><h3>${t}</h3><p>${d}</p></article>`).join("");
  })();

  // ---- security, challenges, timeline, quality, contribution, outcomes ----------------------------------------------------
  $("#secGrid").innerHTML = P.security.map((s) => `<article class="sec reveal ${s.status}"><h3>${esc(s.title)}<span class="badge ${s.status}">${s.status}</span></h3><p>${esc(s.text)}</p></article>`).join("");
  $("#challenges").innerHTML = P.challenges.map((c, i) => `<details class="acc reveal"${i === 0 ? " open" : ""}><summary><span class="n">${String(i + 1).padStart(2, "0")}</span>${esc(c.title)}</summary><div class="body"><div><h4>Problem</h4><p>${esc(c.problem)}</p></div><div><h4>Decision</h4><p>${esc(c.decision)}</p></div><div><h4>Result</h4><p>${esc(c.result)}</p></div></div></details>`).join("");
  $("#timeline").innerHTML = P.timeline.map((t) => `<li class="reveal"><time>${esc(t.date)}</time><div><b>${esc(t.title)}</b><p>${esc(t.text)}</p></div></li>`).join("");
  $("#quality").innerHTML = P.quality.map((q) => `<div class="q reveal${/not measured/i.test(q.value) ? " unmeasured" : ""}"><small>${esc(q.label)}</small><b>${esc(q.value)}</b><p>${esc(q.note)}</p></div>`).join("");
  $("#contrib").innerHTML = P.contributions.map((c) => `<li>${esc(c)}</li>`).join("");
  $("#outcomes").innerHTML = P.outcomes.map((c) => `<li>${esc(c)}</li>`).join("");

  // ---- gallery + lightbox -----------------------------------------------------------------------------------------------
  (() => {
    const G = P.gallery;
    $("#galleryGrid").innerHTML = G.map((g, i) => `<li class="reveal ${i === 1 ? "big" : ""} ${g.tall ? "tall" : ""}"><button type="button" data-i="${i}" aria-label="Open screenshot: ${esc(g.caption)}"><img src="${g.src}" alt="${esc(g.caption)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async"><span class="cap">${esc(g.caption)}</span></button></li>`).join("");
    const lb = $("#lightbox"), img = $("#lbImg"), cap = $("#lbCap");
    let i = 0, opener = null;
    const show = (n) => { i = (n + G.length) % G.length; img.classList.remove("zoom"); img.src = G[i].src; img.alt = G[i].caption; cap.textContent = `${i + 1} / ${G.length} · ${G[i].caption} · real interface, fictional values`; };
    const open = (n, btn) => { opener = btn; show(n); if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", ""); document.body.style.overflow = "hidden"; };
    const close = () => { lb.close?.(); lb.removeAttribute("open"); document.body.style.overflow = ""; opener?.focus(); };
    $("#galleryGrid").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) open(+b.dataset.i, b); });
    lb.addEventListener("click", (e) => { const a = e.target.closest("[data-lb]")?.dataset.lb; if (a === "close") close(); else if (a === "prev") show(i - 1); else if (a === "next") show(i + 1); else if (e.target === lb) close(); });
    lb.addEventListener("close", () => { document.body.style.overflow = ""; });
    lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
    img.addEventListener("click", () => img.classList.toggle("zoom"));
    let sx = null;
    lb.addEventListener("touchstart", (e) => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    lb.addEventListener("touchend", (e) => { if (sx == null || img.classList.contains("zoom")) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) show(i + (dx < 0 ? 1 : -1)); sx = null; });
  })();

  // ---- scroll effects: reveal, count-up, progress, section nav, timeline line ----------------------------------------------
  const countUp = (el) => { const to = +el.dataset.count; if (reduce) return; const t0 = performance.now(); const tick = (now) => { const k = Math.min((now - t0) / 1200, 1); el.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    if (e.target.classList.contains("in")) return; // already shown by the scroll fallback
    e.target.classList.add("in");
    $$("[data-count]", e.target).forEach(countUp);
    $$(".track span", e.target).forEach((s) => (s.style.width = s.dataset.w + "%"));
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$(".reveal, .chart").forEach((el) => io.observe(el));
  let pending = $$(".reveal, .chart");

  const bar = $(".progress span"), tl = $("#timeline");
  const links = $$(".sectionnav a"), targets = links.map((a) => $(a.getAttribute("href")));
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement;
      bar.style.setProperty("--p", String(h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1)));
      const r = tl.getBoundingClientRect();
      tl.style.setProperty("--tl", String(Math.min(Math.max((innerHeight * 0.8 - r.top) / r.height, 0), 1)));
      // Fallback for fast flings and anchor jumps: anything already above the bottom of the screen is shown.
      for (const el of pending) if (el.getBoundingClientRect().top < innerHeight) { el.classList.add("in"); $$("[data-count]", el).forEach(countUp); $$(".track span", el).forEach((s) => (s.style.width = s.dataset.w + "%")); }
      pending = pending.filter((el) => !el.classList.contains("in"));
      let cur = -1; targets.forEach((t, k) => { if (t && t.getBoundingClientRect().top < innerHeight * 0.35) cur = k; });
      links.forEach((a, k) => a.setAttribute("aria-current", String(k === cur)));
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
