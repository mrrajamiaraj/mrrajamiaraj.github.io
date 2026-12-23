/*
 * Master Patient Tracker: case-study renderer and demonstrations.
 * Reads window.PROJECT (project-data.js) and renders every section.
 * All demonstrations run on a synthetic dataset generated in this page.
 * Nothing here contacts the real application.
 */
(() => {
  'use strict';
  const P = window.PROJECT;
  if (!P) return;

  /* ================= helpers ================= */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n, w = 2) => String(n).padStart(w, '0');
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDate = (d) => (d ? `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}` : 'No date');
  const monthLabel = (m) => { const [y, mo] = m.split('-').map(Number); return `${MON[mo - 1]} ${y}`; };
  const addMonths = (m, k) => { const [y, mo] = m.split('-').map(Number); const d = new Date(y, mo - 1 + k, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
  const thumb = (src) => src.replace('assets/screenshots/', 'assets/screenshots/thumbs/');
  const plural = (n, w) => `${n.toLocaleString('en-GB')} ${w}${n === 1 ? '' : 's'}`;

  const I = {
    table: 'M3 5h18v14H3zM3 10h18M9 10v9', layers: 'M12 3 2 8l10 5 10-5-10-5ZM2 13l10 5 10-5M2 17.5l10 5 10-5',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM21 21l-4.3-4.3', disc: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
    bars: 'M6 20v-8M12 20V5M18 20v-5M3 20h18', rank: 'M4 6h12M4 12h16M4 18h8',
    folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z', eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    key: 'M7.5 11.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM10.4 12.6 20 3M16 7l3 3M18.5 4.5l2 2', lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
    shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3 2',
    check: 'M5 12.5l4.5 4.5L19 7.5', x: 'M6 6l12 12M18 6 6 18', ext: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
    refresh: 'M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4',
    db: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3ZM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    cloud: 'M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18Z', code: 'M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0', file: 'M6 3h8l4 4v14H6zM14 3v4h4', zap: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
    alert: 'M12 3 2 20h20L12 3ZM12 10v4M12 17h.01', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 11v6M12 7.5h.01',
    arrowRight: 'M5 12h14M13 6l6 6-6 6', arrowDown: 'M12 5v14M6 13l6 6 6-6', arrowUp: 'M12 19V5M6 11l6-6 6 6', play: 'M7 4l13 8-13 8Z', pause: 'M7 4h3v16H7zM14 4h3v16h-3z',
    prev: 'm15 18-6-6 6-6', next: 'm9 18 6-6-6-6', keyboard: 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10',
    monitor: 'M3 4h18v12H3zM8 20h8M12 16v4', tablet: 'M6 3h12v18H6zM11 18h2', phone: 'M8 3h8v18H8zM11 18h2',
    git: 'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 9a9 9 0 0 1-9 9', gauge: 'M12 14l4-4M3.5 17a9 9 0 1 1 17 0',
    calendar: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4', sort: 'M8 9l4-4 4 4M8 15l4 4 4-4', trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    layout: 'M3 4h18v16H3zM9 4v16', type: 'M5 6V4h14v2M12 4v16M9 20h6', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  };
  const ico = (n, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n] || I.info}"/></svg>`;

  const toastEl = $('#toast');
  let toastT;
  function toast(msg, ms = 2800) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), ms);
  }

  /* ================= synthetic dataset ================= */
  function rng(seed) {   // mulberry32, the same generator the project's test harness uses
    return () => {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function generate(cfg) {
    const r = rng(cfg.seed);
    const ref = new Date(cfg.referenceDate + 'T12:00:00');
    const total = cfg.types.reduce((a, [, w]) => a + w, 0);
    const pick = () => { let x = r() * total; for (const [t, w] of cfg.types) { x -= w; if (x <= 0) return t; } return cfg.types[0][0]; };
    const rows = [];
    for (let i = 0; i < cfg.count; i++) {
      const caseType = pick();
      const daysBack = Math.floor(Math.pow(r(), 1.15) * cfg.months * 30.4);
      const d = new Date(ref); d.setDate(d.getDate() - daysBack);
      const undated = i % 130 === 129;
      const recent = daysBack < 45;
      const cd = recent ? r() < 0.45 : r() < 0.9;
      const cdOffline = cd && r() < 0.07;
      rows.push({
        caseType, cd, cdOffline,
        _d: undated ? null : d,
        age: r() < 0.96 ? 34 + Math.floor(r() * 50) : null,
        admId: r() < 0.94 ? `SYN-${String(d.getFullYear()).slice(2)}-${pad(Math.floor(r() * 99999), 5)}` : '',
        hasFile: r() < 0.9, hasCd: cd && !cdOffline && r() < 0.85,
      });
    }
    rows.sort((a, b) => (a._d ? a._d.getTime() : 0) - (b._d ? b._d.getTime() : 0));
    const per = {};
    rows.forEach((x, i) => {
      per[x.caseType] = (per[x.caseType] || 0) + 1;
      x.id = i + 1;
      x.caseNo = `Case ${per[x.caseType]}`;
      x.name = `Demo Patient ${pad(i + 1, 4)}`;
      x._t = x._d ? x._d.getTime() : null;
      x._m = x._d ? `${x._d.getFullYear()}-${pad(x._d.getMonth() + 1)}` : '';
      x.file = x.hasFile ? 'case' : '';
      x.cdFile = x.hasCd ? 'cd' : '';
      x._s = [x.name, x.caseNo, x.admId, x.caseType].join(' ').toLowerCase();
    });
    return rows;
  }
  const DATA = generate(P.register);
  const ORIGINAL_CD = new Map(DATA.map((r) => [r.id, r.cd]));
  const TYPES = P.register.types.map(([t]) => t);
  const REF_MONTH = P.register.referenceDate.slice(0, 7);

  function stats(rows = DATA) {
    const n = rows.length, received = rows.filter((r) => r.cd).length;
    return { n, received, pending: n - received, pct: n ? Math.round((received / n) * 100) : 0, undated: rows.filter((r) => !r._m).length };
  }
  function monthSeries(count) {
    const months = [];
    for (let i = count - 1; i >= 0; i--) months.push(addMonths(REF_MONTH, -i));
    const by = new Map(months.map((m) => [m, { m, n: 0, received: 0 }]));
    for (const r of DATA) { const e = by.get(r._m); if (e) { e.n++; if (r.cd) e.received++; } }
    return months.map((m) => { const e = by.get(m); return { ...e, pending: e.n - e.received }; });
  }
  function typeSeries() {
    const by = new Map(TYPES.map((t) => [t, { t, n: 0, received: 0 }]));
    for (const r of DATA) { const e = by.get(r.caseType); e.n++; if (r.cd) e.received++; }
    return [...by.values()].map((e) => ({ ...e, pending: e.n - e.received })).filter((e) => e.n).sort((a, b) => b.n - a.n || a.t.localeCompare(b.t));
  }
  function niceTicks(max, target = 4) {
    if (max <= 0) return { max: 4, ticks: [0, 1, 2, 3, 4] };
    const raw = max / target, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((s) => s * mag).find((s) => s >= raw && Number.isInteger(s)) || Math.ceil(raw);
    const top = Math.ceil(max / step) * step, ticks = [];
    for (let v = 0; v <= top + 1e-9; v += step) ticks.push(Math.round(v));
    return { max: top, ticks };
  }

  /* ================= section renderers ================= */
  const S = {};
  const sectionIndex = {};
  P.sections.forEach((s, i) => { sectionIndex[s.id] = i + 1; });
  const head = (id, lead) => {
    const s = P.sections.find((x) => x.id === id);
    return `<div class="sec-head reveal"><span class="sec-num">${pad(sectionIndex[id])} · ${esc(s.nav)}</span><h2 id="h-${id}">${esc(s.title)}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
  };

  function hero() {
    const h = P.hero;
    const ring = h.floating.find((f) => f.kind === 'ring'), stat = h.floating.find((f) => f.kind === 'stat');
    return `
    <section class="hero" id="top" aria-labelledby="heroTitle">
      <div class="hero-art"><img src="assets/illustrations/vessel-trace.svg" alt="" width="1600" height="1000"></div>
      <div class="wrap">
        <div class="hero-grid">
          <div class="intro">
            <span class="hero-eyebrow">${esc(h.eyebrow)}</span>
            <p class="hero-title">${esc(h.title)}</p>
            <h1 id="heroTitle">${esc(h.headline[0])} <span class="l2">${esc(h.headline[1])}</span></h1>
            <p class="hero-desc">${esc(h.description)}</p>
            <div class="hero-cta">
              <a class="btn btn-hero" href="#register">${ico('table')}<span>Explore the case register</span></a>
              <a class="btn btn-hero-ghost" href="${esc(P.links.live)}" target="_blank" rel="noopener noreferrer"><span>View live application</span>${ico('ext')}</a>
            </div>
            <p class="hero-access">${ico('lock', '')}<span>The live app requires an authorized Viewer or Admin key.</span></p>
          </div>
          <div class="hero-visual">
            <div class="mock">
              <div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">${ico('lock', '')}${esc(P.links.liveLabel)}</span></div>
              <img src="${esc(thumb(h.image.src))}" srcset="${esc(thumb(h.image.src))} 800w, ${esc(h.image.src)} 2160w" sizes="(max-width: 1100px) 92vw, 700px" alt="${esc(h.image.alt)}" width="2160" height="1350" fetchpriority="high">
            </div>
            ${ring ? `<div class="float float-ring" aria-hidden="true"><svg viewBox="0 0 64 64"><circle class="trk" cx="32" cy="32" r="26"/><circle class="val" cx="32" cy="32" r="26" data-pct="${ring.value}"/></svg><div><b>${ring.value}%</b><small>${esc(ring.label)} · ${esc(ring.sub)}</small></div></div>` : ''}
            ${stat ? `<div class="float float-stat" aria-hidden="true"><b>${esc(stat.value)}</b><small>${esc(stat.label)}</small></div>` : ''}
            <span class="float-label">Synthetic test data</span>
          </div>
        </div>
        <dl class="hero-facts">${h.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>
      </div>
      <a class="scroll-cue" href="#overview" aria-label="Scroll to overview"><i></i><span>Scroll</span></a>
    </section>`;
  }

  S.overview = () => {
    const o = P.overview;
    return `${head('overview')}
    <div class="split">
      <div class="reveal">
        <p class="overview-lead">${o.lead}</p>
        <div class="prose" style="margin-top:24px">${o.paragraphs.map((p) => `<p>${p}</p>`).join('')}</div>
        <div class="users">${o.users.map((u, i) => `<div class="user"><span class="ico-tile">${ico(i ? 'key' : 'eye')}</span><div><b class="h4">${esc(u.title)}</b><p>${esc(u.text)}</p></div></div>`).join('')}</div>
      </div>
      <dl class="meta-table reveal reveal-d1">${o.table.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div>`;
  };

  S.problem = () => {
    const p = P.problem;
    const rots = [-2, 1.5, -1, 2, -1.5, .5];
    const hubN = p.after.items.length;
    const hubPos = p.after.items.map((_, i) => { const a = (i / hubN) * Math.PI * 2 - Math.PI / 2; return [50 + Math.cos(a) * 38, 50 + Math.sin(a) * 40]; });
    return `${head('problem', esc(p.intro))}
    <div class="grid-3 prob-grid">${p.challenges.map((c, i) => `<article class="card card-hover prob reveal reveal-d${i % 3}"><span class="idx">${pad(i + 1)}</span><h3 class="h4">${esc(c.title)}</h3><p>${esc(c.text)}</p></article>`).join('')}</div>
    <div class="ba reveal">
      <div class="ba-panel before">
        <p class="kicker">${esc(p.before.title)}</p><p class="ba-cap">${esc(p.before.caption)}</p>
        <div class="sheet-tabs">${p.before.items.map((t, i) => `<span class="sheet-tab" style="--r:${rots[i % rots.length]}deg">${esc(t)}</span>`).join('')}</div>
        <div class="sheet-rows" aria-hidden="true">${[86, 62, 74, 40, 68].map((w) => `<i style="--w:${w}%"></i>`).join('')}</div>
        <div class="ba-notes">${p.before.notes.map((n) => `<span class="ba-note">${esc(n)}</span>`).join('')}</div>
      </div>
      <div class="ba-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${I.arrowRight}"/></svg></div>
      <div class="ba-panel after">
        <p class="kicker">${esc(p.after.title)}</p><p class="ba-cap">${esc(p.after.caption)}</p>
        <div class="hub" aria-hidden="true">
          <svg>${hubPos.map(([x, y]) => `<line x1="50%" y1="50%" x2="${x}%" y2="${y}%"/>`).join('')}</svg>
          <div class="hub-core"><img src="assets/icons/app-mark.svg" alt=""></div>
          ${p.after.items.map((t, i) => `<span class="hub-node" style="left:${hubPos[i][0]}%;top:${hubPos[i][1]}%">${esc(t)}</span>`).join('')}
        </div>
        <ul class="sr-only">${p.after.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="ba-notes">${p.after.notes.map((n) => `<span class="ba-note">${esc(n)}</span>`).join('')}</div>
      </div>
    </div>
    <p class="small muted reveal" style="margin-top:16px">${esc(p.disclaimer)}</p>`;
  };

  S.solution = () => `${head('solution', 'Each capability is small on its own. The value is that they share one data model, so a filter, a chart and a folder link always describe the same cases. Select a capability to see how it works.')}
    <div class="mods">
      <div class="mod-grid reveal" role="group" aria-label="Capabilities">${P.modules.map((m, i) => `<button type="button" class="mod" data-mod="${m.id}" aria-pressed="${i === 0}"><span class="ico-tile">${ico(m.icon)}</span><b>${esc(m.name)}</b><span class="role-tag ${m.role}">${m.role === 'both' ? 'All' : m.role}</span></button>`).join('')}</div>
      <div class="mod-detail reveal reveal-d1" id="modDetail" aria-live="polite"></div>
    </div>`;

  S.register = () => {
    const r = P.register;
    return `${head('register', 'The register is the heart of the app: one row per case, with search, three filters, removable chips and a live count. This is a working replica of its behaviour. Try a search, filter for pending CDs, or open a case.')}
    <div class="frame reveal" id="regDemo">
      <div class="frame-bar"><span class="frame-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="frame-title">Cases register · demo</span><span class="synthetic">${esc(r.label)}</span></div>
      <div class="frame-body">
        <div class="reg-tools">
          <label class="field" id="qBox"><span class="sr-only">Search cases</span>${ico('search')}<input id="q" type="search" placeholder="Search patient, case no., admission ID or type" autocomplete="off" spellcheck="false"><kbd class="hide-sm" aria-hidden="true">/</kbd></label>
          <label class="select" id="typeBox"><span class="sr-only">Case type</span><select id="fType"></select></label>
          <div class="seg" role="group" aria-label="CD status" id="fCd">
            <button type="button" data-cd="all" aria-pressed="true">All</button>
            <button type="button" data-cd="received" class="recv" aria-pressed="false">${ico('check', '')}Received</button>
            <button type="button" data-cd="pending" class="pend" aria-pressed="false">${ico('clock', '')}Pending</button>
          </div>
          <label class="select" id="monthBox"><span class="sr-only">Month</span><select id="fMonth"></select></label>
        </div>
        <div class="reg-sub">
          <span class="reg-title">Case register</span>
          <span class="reg-count" id="regCount" aria-live="polite"></span>
          <span id="chips" style="display:contents"></span>
          <div class="reg-right">
            <button type="button" class="sync" id="syncPill" title="Sync without clearing filters"><i></i><span id="syncText"></span></button>
            <button type="button" class="btn btn-sm" id="refreshBtn" title="Sync and clear filters">${ico('refresh', 'ico')}<span>Refresh</span></button>
          </div>
        </div>
        <div class="table-wrap reg-table-wrap"><table class="reg-table"><caption class="sr-only">Synthetic case register. Select a row to open the case.</caption><thead><tr id="regHead"></tr></thead><tbody id="regBody"></tbody></table></div>
        <div class="reg-cards" id="regCards"></div>
        <div class="reg-more" id="regMore"></div>
      </div>
    </div>
    <div class="demo-foot reveal">
      <span>${esc(r.note)}</span>
      <span class="keys hide-sm"><span><kbd>/</kbd> search</span><span><kbd>P</kbd> pending only</span><span><kbd>↑</kbd><kbd>↓</kbd> rows</span><span><kbd>Enter</kbd> open</span></span>
      <button type="button" class="btn btn-sm btn-ghost" id="regReset">${ico('refresh')}<span>Reset demo</span></button>
    </div>
    <div class="grid-3" style="margin-top:56px">
      ${[['Record structure', 'Case type, case no., patient, age, admission ID, procedure date and CD status, plus two folder links and a note. Age, date and links are validated by the database.'],
         ['Search that forgives', 'One field across name, case no., admission ID, type and note. Matches are highlighted, and Esc clears the search.'],
         ['Filters you can read', 'Every active filter becomes a removable chip, and the count always says how many of all cases match.']]
        .map(([t, d], i) => `<div class="card reveal reveal-d${i}"><h3 class="h4">${t}</h3><p>${d}</p></div>`).join('')}
    </div>`;
  };

  S.procedures = () => {
    const p = P.procedures;
    return `${head('procedures', esc(p.intro))}
    <div class="split">
      <div class="reveal">
        <div style="display:flex;align-items:baseline;gap:16px;flex-wrap:wrap"><span class="big-num">${p.liveCount}</span><span class="muted">${esc(p.liveCountNote)}</span></div>
        <div class="stack" style="margin-top:28px">${p.points.map((x) => `<div><h3 class="h4">${esc(x.title)}</h3><p class="muted" style="margin-top:4px">${x.text}</p></div>`).join('')}</div>
      </div>
      <div class="reveal reveal-d1">
        <p class="small muted" style="margin-bottom:12px">${esc(p.demoNote)}</p>
        <div class="type-list" id="typeList" role="group" aria-label="Case types"></div>
        <div class="card type-panel" id="typePanel" style="margin-top:16px" aria-live="polite"></div>
      </div>
    </div>`;
  };

  S.files = () => {
    const f = P.files;
    return `${head('files', esc(f.intro))}
    <ol class="flow reveal" id="flow" aria-label="Case to files workflow">${f.workflow.map((s, i) => `<li class="flow-step"><span class="flow-dot">${pad(i + 1)}</span><h3>${esc(s.title)}</h3><p>${s.text}</p><span class="flow-who">${esc(s.who)}</span></li>`).join('')}</ol>
    <div class="split-even" style="margin-top:72px">
      <div class="reveal">
        <p class="kicker" style="margin-bottom:14px">Demo · CD tracking</p>
        <div class="card">
          <div class="cov"><div class="ring" id="covRing"><svg viewBox="0 0 120 120"><circle class="trk" cx="60" cy="60" r="50"/><circle class="val" cx="60" cy="60" r="50"/></svg><b id="covPct"></b></div>
            <div><p class="h4" id="covPending"></p><p class="muted small" id="covSub"></p><div class="legend" style="margin-top:10px"><span><i></i>Received</span><span><i class="p"></i>Pending</span></div></div></div>
          <div class="cd-list" id="cdList"></div>
          <div class="demo-foot" style="margin-top:14px"><span>Toggling a CD here updates the register, procedure and analytics demos too.</span><button type="button" class="btn btn-xs btn-ghost" id="cdReset">${ico('refresh')}<span>Reset</span></button></div>
        </div>
      </div>
      <div class="reveal reveal-d1">
        <p class="kicker" style="margin-bottom:14px">Demo · Case to folder relationship</p>
        <div class="card">
          <div class="seg" role="group" aria-label="Folder state" id="folderState" style="flex-wrap:wrap">${f.folderDemo.states.map((s, i) => `<button type="button" data-st="${s.id}" aria-pressed="${i === 0}">${esc(s.label)}</button>`).join('')}</div>
          <div class="tree" id="tree" style="margin-top:14px"></div>
          <div class="row-mock" id="rowMock"></div>
          <p class="status-line" id="folderLine" aria-live="polite"></p>
        </div>
      </div>
    </div>
    <div class="split-even" style="margin-top:48px">
      <div class="reveal"><h3 class="h3" style="margin-bottom:18px">Rules the automation follows</h3><ul class="check-list">${f.rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>
      <div class="reveal reveal-d1" style="align-self:end"><div class="callout warn">${ico('info')}<p>${esc(f.caveat)}</p></div></div>
    </div>`;
  };

  S.analytics = () => {
    const a = P.analytics;
    return `${head('analytics', esc(a.intro))}
    <div class="reveal" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px"><span class="synthetic">${esc(a.sampleLabel)}</span><span class="small muted">Select a bar or a type to open it in the register demo.</span></div>
    <div class="tiles reveal" id="tiles"></div>
    <div class="chart-card reveal">
      <div class="chart-head"><div><h3 class="h4">Cases by month</h3><p>Split by CD status</p></div>
        <div class="tools"><div class="seg" role="group" aria-label="Range" id="range"><button type="button" data-n="6" aria-pressed="false">6 mo</button><button type="button" data-n="12" aria-pressed="true">12 mo</button><button type="button" data-n="24" aria-pressed="false">24 mo</button></div>
        <button type="button" class="btn btn-sm" id="monthTableBtn" aria-pressed="false">${ico('table')}<span>Table</span></button></div></div>
      <div class="legend"><span><i></i>CD received</span><span><i class="p"></i>CD pending</span><span><i class="line" style="background:var(--text-3)"></i>Monthly average</span></div>
      <div class="chart-box" id="monthChart" tabindex="0" role="group" aria-label="Cases by month. Use left and right arrow keys to move between months, Enter to open a month in the register."></div>
      <div id="monthTable" hidden></div>
      <p class="sr-only" id="monthLive" aria-live="polite"></p>
      <div class="chart-foot" id="monthFoot"></div>
    </div>
    <div class="chart-card reveal">
      <div class="chart-head"><div><h3 class="h4">Cases by type</h3><p>All records, most frequent first</p></div><button type="button" class="btn btn-sm" id="typeTableBtn" aria-pressed="false">${ico('table')}<span>Table</span></button></div>
      <div class="legend"><span><i></i>CD received</span><span><i class="p"></i>CD pending</span></div>
      <div class="rank" id="rank"></div>
      <div id="typeTable" hidden></div>
      <div class="chart-foot" id="typeFoot"></div>
    </div>
    <div class="split" style="margin-top:56px;align-items:center">
      <figure class="shot-figure reveal"><img src="${esc(a.actual.src)}" alt="${esc(a.actual.alt)}" width="2160" height="1350" loading="lazy" decoding="async" data-zoom="${esc(a.actual.src)}" data-title="Analytics"><figcaption>${esc(a.actual.caption)}</figcaption></figure>
      <div class="reveal reveal-d1"><h3 class="h3" style="margin-bottom:18px">In the application</h3><ul class="check-list">${a.features.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </div>`;
  };

  S.access = () => {
    const a = P.access;
    return `${head('access', esc(a.intro))}
    <div class="role-cards">${a.roles.map((r, i) => `<article class="role-card ${r.id} reveal reveal-d${i}"><header><span class="ico-tile">${ico(r.id === 'admin' ? 'key' : 'eye')}</span><div><h3 class="h3">${esc(r.name)}</h3><span class="muted small">${esc(r.tag)}</span></div></header>
      <ul class="check-list">${r.can.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>${r.cannot.length ? `<ul class="check-list x-list">${r.cannot.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}</article>`).join('')}</div>
    <h3 class="h3 reveal" style="margin:64px 0 8px">Demo · Follow a request</h3>
    <p class="muted reveal" style="margin-bottom:20px">A conceptual walk-through of how the role is checked. It simulates the documented behaviour and never contacts the real system.</p>
    <div class="sim reveal">
      <div class="sim-controls">
        <div><span class="kicker" style="display:block;margin-bottom:8px">Signed in as</span><div class="seg" role="group" aria-label="Role" id="simRole"><button type="button" data-role="viewer" aria-pressed="true">${ico('eye', '')}Viewer</button><button type="button" data-role="admin" aria-pressed="false">${ico('key', '')}Admin</button></div></div>
        <div><span class="kicker" style="display:block;margin-bottom:8px">Action</span><div class="sim-actions" id="simAction" role="group" aria-label="Action">
          ${[['list', 'table', 'Read the register'], ['setCd', 'disc', 'Mark a CD received'], ['delete', 'trash', 'Delete a case'], ['changeKey', 'key', 'Change an access key']].map(([k, i, l], n) => `<button type="button" data-act="${k}" aria-pressed="${n === 0}">${ico(i)}${l}</button>`).join('')}
        </div></div>
      </div>
      <div class="sim-path"><div class="hops" id="hops" aria-live="polite"></div><p class="verdict" id="verdict"></p></div>
    </div>
    <div class="grid-auto" style="margin-top:20px">${a.enforcement.map((e, i) => `<div class="card card-tight reveal reveal-d${i % 3}"><h3 class="h4">${esc(e.title)}</h3><p>${esc(e.text)}</p></div>`).join('')}</div>
    <div class="compare reveal" style="margin-top:56px">
      <div class="compare-tabs"><span class="kicker">Same case, two roles</span><div class="seg" role="group" aria-label="Screenshot role" id="cmp">${a.shots.map((s, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${esc(s.label)}</button>`).join('')}</div></div>
      <img id="cmpImg" src="${esc(a.shots[0].src)}" alt="${esc(a.shots[0].alt)}" width="2160" height="1350" loading="lazy" decoding="async">
    </div>`;
  };

  S.design = () => {
    const d = P.design;
    return `${head('design', esc(d.intro))}
    <div class="grid-auto">${d.principles.map((p, i) => `<div class="card reveal reveal-d${i % 3}"><h3 class="h4">${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}</div>
    <div class="split-even" style="margin-top:56px">
      <div class="reveal"><p class="kicker" style="margin-bottom:14px">Colour tokens · light / dark</p>
        <div class="swatches">${d.palette.map((c) => `<div class="sw"><div class="sw-chips"><i style="background:${c.light}"></i><i style="background:${c.dark}"></i></div><div class="sw-meta"><b>${esc(c.name)}</b><code>${esc(c.token)}</code><div class="sw-hex"><span>${c.light}</span><span>${c.dark}</span></div></div></div>`).join('')}</div></div>
      <div class="reveal reveal-d1"><p class="kicker" style="margin-bottom:14px">Typography & tokens</p>
        <div class="specimen"><div class="aa">Aa</div><p class="h4" style="margin-top:10px">${esc(d.type.family)}</p><p class="muted small" style="margin-top:6px">${esc(d.type.detail)}</p><p class="nums">0123456789 · SYN-26-04812</p></div>
        <table class="tok-table" style="margin-top:16px">${d.tokens.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table></div>
    </div>
    <div class="preview reveal" style="margin-top:40px">
      <div class="preview-bar"><span class="kicker">Live components, rebuilt from the app's tokens</span><div class="seg" role="group" aria-label="Preview theme" id="pvTheme"><button type="button" data-pv="light" aria-pressed="true">Light</button><button type="button" data-pv="dark" aria-pressed="false">Dark</button></div></div>
      <div class="preview-body" id="pvBody" data-pv="light">
        <div class="row"><span class="kicker">Status</span><span class="pill ok">${ico('check', '')}Received</span><span class="pill warn">${ico('clock', '')}Pending</span><span class="pill off">${ico('disc', '')}Offline CD</span><span class="pill fail">${ico('alert', '')}Folders failed · Retry</span></div>
        <div class="row"><span class="kicker">Case type & folders</span><span class="type-chip">Primary PCI</span><span class="type-chip">Stent ISR after DCB</span><button type="button" class="folder-btn" data-demo-link>${ico('folder', '')}Case files</button><button type="button" class="folder-btn" data-demo-link>${ico('disc', '')}CD folder</button><span class="folder-none dash">No folder linked</span></div>
        <div class="row"><span class="kicker">Controls</span><button type="button" class="btn btn-primary btn-sm">${ico('check')}<span>Add case</span></button><button type="button" class="btn btn-sm">Edit case</button><button type="button" class="btn btn-sm btn-ghost">Cancel</button>
          <div class="seg" role="group" aria-label="Example segmented control" id="pvSeg"><button type="button" aria-pressed="true">All</button><button type="button" class="recv" aria-pressed="false">${ico('check', '')}Received</button><button type="button" class="pend" aria-pressed="false">${ico('clock', '')}Pending</button></div></div>
        <div class="row"><span class="kicker">Search & tile</span><label class="field" style="flex:1;min-width:220px"><span class="sr-only">Example search</span>${ico('search')}<input type="search" placeholder="Search name, case no., admission ID"><kbd aria-hidden="true">/</kbd></label>
          <div class="mini-tile"><div class="ring"><svg viewBox="0 0 64 64"><circle class="trk" cx="32" cy="32" r="26"/><circle class="val" cx="32" cy="32" r="26" style="stroke-dasharray:${(0.84 * 2 * Math.PI * 26).toFixed(1)} 999"/></svg><b>84%</b></div><div><strong>66</strong><small>CDs pending · 354 of 420 received</small></div></div></div>
      </div>
    </div>`;
  };

  S.drive = () => {
    const d = P.drive;
    return `${head('drive', esc(d.intro))}
    <div class="seq reveal" id="seq">
      <div class="seq-grid" id="seqGrid">
        ${d.actors.map((a, i) => `<div class="seq-actor">${esc(a)}<small>${['client', 'postgres', 'edge · deno', 'webhook', 'storage'][i] || ''}</small></div>`).join('')}
        ${d.actors.map((_, i) => `<span class="seq-life" style="left:${(i + .5) * (100 / d.actors.length)}%" aria-hidden="true"></span>`).join('')}
        ${d.steps.map((s, i) => {
          const a = Math.min(s.from, s.to), b = Math.max(s.from, s.to), span = b - a + 1;
          return `<button type="button" class="seq-row" data-step="${i}" aria-label="Step ${i + 1}: ${esc(s.title)}"><span class="seq-arrow ${s.to > s.from ? 'fwd' : 'back'}" style="grid-column:${a + 1} / ${b + 2};margin-inline:calc(100% / ${span * 2})"><span><i>${i + 1}</i>${esc(s.title)}</span><b>${i + 1}</b></span></button>`;
        }).join('')}
      </div>
      <div class="seq-detail"><div aria-live="polite"><p class="kicker" id="seqK"></p><h3 id="seqT"></h3><p id="seqP"></p></div>
        <div class="seq-ctrl"><button type="button" class="icon-btn" id="seqPrev" aria-label="Previous step"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="${I.prev}"/></svg></button><button type="button" class="btn btn-sm btn-primary" id="seqPlay"><span>Play</span></button><button type="button" class="icon-btn" id="seqNext" aria-label="Next step"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="${I.next}"/></svg></button></div></div>
    </div>`;
  };

  S.architecture = () => {
    const a = P.architecture;
    const W = 200, H = 88, nodes = Object.fromEntries(a.nodes.map((n) => [n.id, n]));
    const edgePath = (e) => {
      if (e.path) return e.path;
      const f = nodes[e.from], t = nodes[e.to];
      if (f.y === t.y) return f.x < t.x ? `M${f.x + W} ${f.y + H / 2} H${t.x}` : `M${f.x} ${f.y + H / 2} H${t.x + W}`;
      return f.y < t.y ? `M${f.x + W / 2} ${f.y + H} V${t.y}` : `M${f.x + W / 2} ${f.y} V${t.y + H}`;
    };
    const labelPos = (e) => {
      if (e.labelAt) return e.labelAt;
      const f = nodes[e.from], t = nodes[e.to];
      if (f.y === t.y) return [(Math.max(f.x, t.x) + Math.min(f.x, t.x) + W) / 2, f.y + H / 2 - 9, 'middle'];
      return [f.x + W / 2 + 8, (Math.min(f.y, t.y) + H + Math.max(f.y, t.y)) / 2 + 4, 'start'];
    };
    const edges = a.edges.map((e, i) => {
      const [lx, ly, anchor] = labelPos(e);
      return `<g class="edge${e.dashed ? ' dashed' : ''}" data-from="${e.from}" data-to="${e.to}"><path id="edge${i}" d="${edgePath(e)}" marker-end="url(#arrow)"/>${e.label ? `<text x="${lx}" y="${ly}" text-anchor="${anchor || 'middle'}">${esc(e.label)}</text>` : ''}</g>`;
    }).join('');
    const nodeSvg = a.nodes.map((n) => `<g class="node${n.dashed ? ' dashed' : ''}" data-node="${n.id}" transform="translate(${n.x} ${n.y})" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(n.label)}: ${esc(n.sub)}">
      <rect width="${W}" height="${H}" rx="12"/><text class="lyr" x="16" y="24">${esc(n.layer)}</text><text class="lbl" x="16" y="50">${esc(n.label)}</text><text class="sub" x="16" y="70">${esc(n.sub)}</text></g>`).join('');
    return `${head('architecture', esc(a.intro))}
    <div class="arch reveal">
      <div class="arch-canvas"><svg class="arch-svg" viewBox="0 0 1100 600" role="group" aria-label="Architecture diagram. Select a component to see its responsibilities.">
        <defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" style="fill:var(--border-strong)"/></marker></defs>
        ${edges}<g id="flowDots"></g>${nodeSvg}</svg></div>
      <div class="arch-list" role="group" aria-label="Components">${a.nodes.map((n) => `<button type="button" data-node="${n.id}" aria-pressed="false"><span class="lyr">${esc(n.layer)}</span><b>${esc(n.label)}</b><small>${esc(n.sub)}</small></button>`).join('')}</div>
      <div class="arch-panel" id="archPanel" aria-live="polite"></div>
    </div>
    <div class="split-even" style="margin-top:48px">
      <div class="reveal"><h3 class="h3" style="margin-bottom:6px">Loaded only when needed</h3><p class="muted" style="margin-bottom:16px">Measured by the project's build check. Viewers never download admin code.</p>
        <table class="load-table"><thead><tr><th>Bundle</th><th>Size</th><th>When</th></tr></thead><tbody>${a.loading.map(([n, s, w]) => `<tr><td>${esc(n)}<div class="load-bar" style="width:${Math.round(parseFloat(s) / 28.8 * 100)}%"></div></td><td>${esc(s)}</td><td>${esc(w)}</td></tr>`).join('')}</tbody></table></div>
      <div class="reveal reveal-d1"><h3 class="h3" style="margin-bottom:16px">Deployment</h3><ul class="check-list">
        <li>Vercel builds nothing: it serves the repository's static files from <code>main</code>.</li>
        <li>Security headers live in <code>vercel.json</code> next to the code they protect.</li>
        <li>Database changes ship as ordered SQL migrations, replayed by the local harness exactly as in production.</li>
        <li>The Edge Function and the Apps Script webhook share a secret held in Supabase and Google, never in the browser.</li></ul></div>
    </div>`;
  };

  S.database = () => {
    const d = P.database;
    return `${head('database', esc(d.intro))}
    <div class="er reveal">${d.entities.map((e) => `<div class="ent ${e.kind}${e.name === 'cases' ? ' ent-tall' : ''}"><div class="ent-h"><b>${esc(e.name)}</b><small>${esc(e.note)}</small></div><ul>${e.cols.map(([c, t, k]) => `<li><code>${esc(c)}${k === 'pk' ? '<span class="pk">PK</span>' : ''}</code><span class="${k && k !== 'pk' ? 'fk' : ''}">${esc(k && k !== 'pk' ? k : t)}</span></li>`).join('')}</ul></div>`).join('')}</div>
    <div class="split-even" style="margin-top:40px">
      <div class="reveal"><h3 class="h3" style="margin-bottom:16px">Relationships</h3><ul class="check-list">${d.relations.map((r) => `<li>${r}</li>`).join('')}</ul></div>
      <div class="reveal reveal-d1"><div class="callout info">${ico('info')}<p>Column names and constraints are taken from the production schema's metadata. No rows were read to produce this page.</p></div></div>
    </div>`;
  };

  S.security = () => {
    const s = P.security, icons = ['key', 'clock', 'shield', 'db', 'layers', 'lock', 'refresh', 'code', 'file'];
    return `${head('security', esc(s.intro))}
    <div class="sec-grid">${s.controls.map((c, i) => `<div class="card card-hover reveal reveal-d${i % 3}"><span class="ico-tile">${ico(icons[i % icons.length])}</span><h3 class="h4">${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join('')}</div>
    <div class="split-even" style="margin-top:40px">
      <div class="never reveal"><h3 class="h3" style="margin-bottom:18px">What this case study never shows</h3><ul class="check-list">${s.never.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="reveal reveal-d1" style="align-self:center"><div class="callout warn">${ico('alert')}<p>${esc(s.disclaimer)}</p></div></div>
    </div>`;
  };

  S.session = () => {
    const s = P.session;
    return `${head('session', esc(s.intro))}
    <div class="split-even">
      <div class="reveal">
        <p class="kicker" style="margin-bottom:14px">Demo · Idle session lock</p>
        <div class="lockdemo" id="lockDemo">
          <div class="ld-bar"><span class="pill ok" style="height:24px">${ico('eye', '')}Viewer</span><span class="grow"></span><span class="num small" id="ldLeft"></span><button type="button" class="btn btn-xs" id="ldLock">${ico('lock')}<span>Lock</span></button></div>
          <div class="ld-meter" id="ldMeter"><i></i></div>
          <div class="ld-body" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<div class="ld-line"><span>Case ${12 - i}</span><i style="width:${[70, 55, 82, 64, 48, 76][i]}%"></i><span class="pill ${i % 3 ? 'ok' : 'warn'}" style="height:22px;font-size:12px">${i % 3 ? 'Received' : 'Pending'}</span><span class="muted">${18 - i} Nov</span></div>`).join('')}</div>
          <div class="ld-toast" id="ldToast" role="status"><span>No activity: the register locks in <b id="ldWarnS"></b> to protect patient data.</span><button type="button" class="btn btn-xs" id="ldStay">Stay signed in</button></div>
          <div class="ld-lock" id="ldLocked"><div><span class="ico-tile">${ico('lock')}</span><h3 class="h4">Locked after 15 minutes without activity</h3><p>The session is ended on the server, and the tab's storage and history are cleared.</p><button type="button" class="btn btn-sm btn-primary" id="ldAgain">Sign in again (demo)</button></div></div>
        </div>
        <p class="small muted" style="margin-top:10px">${esc(s.lockDemo.scaleNote)} In the app any click, key, scroll or touch counts as activity.</p>
      </div>
      <div class="reveal reveal-d1">
        <p class="kicker" style="margin-bottom:14px">Keyboard shortcuts in the app</p>
        <div class="kbd-grid">${s.shortcuts.map(([k, l]) => `<div class="kbd-row"><span class="keys">${k.split(' ').map((x) => `<kbd>${esc(x)}</kbd>`).join('')}</span><span>${esc(l)}</span></div>`).join('')}</div>
      </div>
    </div>
    <div class="grid-auto" style="margin-top:40px">${s.behaviours.map((b, i) => `<div class="card reveal reveal-d${i % 3}"><h3 class="h4">${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`).join('')}</div>`;
  };

  S.responsive = () => {
    const r = P.responsive;
    return `${head('responsive', esc(r.intro))}
    <div class="devices">
      <div class="dev-controls reveal">
        <div class="seg" role="group" aria-label="Device" id="devSeg">${r.devices.map((d, i) => `<button type="button" data-d="${d.id}" aria-pressed="${i === 0}">${ico(d.id === 'desktop' ? 'monitor' : d.id, '')}${esc(d.label)}</button>`).join('')}</div>
        <div class="seg" role="group" aria-label="Theme" id="devTheme"><button type="button" data-t="light" aria-pressed="true">Light</button><button type="button" data-t="dark" aria-pressed="false">Dark</button></div>
        <ul class="check-list" style="margin-top:12px">${r.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
      <div class="reveal reveal-d1"><div class="dev-stage"><div class="dev" id="dev" data-d="desktop"><img id="devImg" src="${esc(r.devices[0].light)}" alt="" width="2160" height="1350" loading="lazy" decoding="async"></div></div><p class="dev-cap" id="devCap"></p></div>
    </div>`;
  };

  S.process = () => `${head('process', 'Taken from the repository history. Fourteen commits over about six weeks, from a spreadsheet-backed tool to a hardened system.')}
    <ol class="tl" id="tl"><span class="tl-fill" id="tlFill" aria-hidden="true"></span>${P.timeline.map((t) => `<li><time>${esc(t.date)}</time><div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></li>`).join('')}</ol>`;

  S.challenges = () => `${head('challenges', 'Seven decisions that shaped the system, each traced from the problem to the verified result.')}
    <div class="chal">${P.challenges.map((c, i) => `<details class="reveal"${i === 0 ? ' open' : ''}><summary><span class="idx">${pad(i + 1)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.problem)}</p></div><span class="plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span></summary>
      <div class="chal-body"><div><span class="kicker">Problem</span><p>${c.problem}</p></div><div><span class="kicker">Investigation</span><p>${c.investigation}</p></div><div><span class="kicker">Engineering decision</span><p>${c.decision}</p></div><div><span class="kicker">Implementation</span><p>${c.implementation}</p></div><div class="res"><span class="kicker">Verified result</span><p>${c.result}</p></div></div></details>`).join('')}</div>`;

  S.quality = () => {
    const q = P.quality;
    return `${head('quality', esc(q.intro))}
    <div class="metrics">${q.metrics.map((m, i) => `<div class="metric reveal reveal-d${i % 3}"><b>${esc(m.value)}</b><span>${esc(m.label)}</span><small>${esc(m.sub)}</small></div>`).join('')}</div>
    <div class="split-even" style="margin-top:48px">
      <div class="reveal"><h3 class="h3" style="margin-bottom:16px">Automated checks</h3><ul class="check-list">${q.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
      <div class="reveal reveal-d1"><h3 class="h3" style="margin-bottom:6px">Register performance</h3><p class="muted small" style="margin-bottom:10px">The repository's perf probe, 5,000 synthetic cases, Chromium, local machine.</p>
        <table class="perf-table">${q.perf.map(([a, b, c]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('')}</table>
        <div class="callout" style="margin-top:18px">${ico('info')}<p>${esc(q.lighthouse)}</p></div></div>
    </div>`;
  };

  // Thumbnail sizes follow the capture widths: desktop 16:10, full-page analytics, tablet, phone.
  const thumbSize = (src) => (/-390/.test(src) ? [480, 1039] : /-full/.test(src) ? [800, 1272] : /-820/.test(src) ? [800, 1151] : [800, 500]);
  S.gallery = () => `${head('gallery', esc(P.gallerySyntheticNote))}
    <div class="gal">${P.gallery.map((g, i) => `<figure class="reveal${g.tall ? ' tall' : ''}"><button type="button" data-gal="${i}" aria-label="Open screenshot: ${esc(g.title)}"><img src="${esc(thumb(g.src))}" alt="${esc(g.title)}: ${esc(g.caption)}" loading="lazy" decoding="async" width="${thumbSize(g.src)[0]}" height="${thumbSize(g.src)[1]}"></button><figcaption><b>${esc(g.title)}</b>${esc(g.caption)}</figcaption></figure>`).join('')}</div>`;

  S.contribution = () => {
    const c = P.contribution, icons = ['user', 'layout', 'db', 'zap', 'shield', 'gauge'];
    return `${head('contribution', esc(c.intro))}
    <div class="contrib">${c.areas.map((a, i) => `<div class="card reveal reveal-d${i % 3}"><span class="ico-tile">${ico(icons[i % icons.length])}</span><h3 class="h4">${esc(a.title)}</h3><ul>${a.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
    <p class="small muted reveal" style="margin-top:24px;max-width:60em">${esc(c.thirdParty)}</p>`;
  };

  S.outcomes = () => {
    const o = P.outcomes;
    return `${head('outcomes')}
    <div class="grid-3">${o.items.map((x, i) => `<div class="card card-hover reveal reveal-d${i % 3}"><span class="idx">${pad(i + 1)}</span><h3 class="h4" style="margin-top:12px">${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('')}</div>
    <div class="callout reveal" style="margin-top:24px">${ico('info')}<p>${esc(o.scopeNote)}</p></div>`;
  };

  function closing() {
    const L = P.links;
    return `<section class="closing" aria-labelledby="closingTitle"><div class="wrap">
      <span class="hero-eyebrow">Master Patient Tracker</span>
      <h2 id="closingTitle" style="margin-top:20px">${esc(P.closing.title)}</h2>
      <p>${esc(P.closing.text)}</p>
      <div class="hero-cta">
        <a class="btn btn-hero" href="${esc(L.live)}" target="_blank" rel="noopener noreferrer"><span>View live application</span>${ico('ext')}</a>
        <a class="btn btn-hero-ghost" href="#register">${ico('table')}<span>Explore case register</span></a>
        <a class="btn btn-hero-ghost" href="#architecture">${ico('layers')}<span>Explore architecture</span></a>
        <a class="btn btn-hero-ghost" href="#gallery">${ico('grid')}<span>View project gallery</span></a>
      </div>
      <nav class="closing-nav" aria-label="Portfolio">
        <a href="${esc(L.portfolio.url)}"><small>← Portfolio</small><b>${esc(L.portfolio.label)}</b></a>
        ${L.next ? `<a href="${esc(L.next.url)}" style="text-align:right"><small>Next project →</small><b>${esc(L.next.title)}</b></a>` : ''}
      </nav>
    </div></section>`;
  }


  /* ================= build page ================= */
  // The hero is rendered at once; everything below it is built in the next task,
  // so the first paint isn't held up by the demonstrations.
  const main = $('#content');
  // index.html may carry a prerendered copy of the hero (tools/prerender.mjs). Keep it
  // only if it was generated from the current project data; otherwise render afresh.
  const heroHtml = hero();
  const heroHash = (() => { let h = 0x811c9dc5; for (let i = 0; i < heroHtml.length; i++) { h ^= heroHtml.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); })();
  const preHero = $('#top');
  if (!preHero || preHero.dataset.h !== heroHash) { if (preHero) preHero.remove(); main.insertAdjacentHTML('afterbegin', heroHtml); }
  window.__mptHero = { html: heroHtml, hash: heroHash };   // read by tools/prerender.mjs
  $$('[data-bind]').forEach((el) => { el.textContent = el.dataset.bind.split('.').reduce((o, k) => o?.[k], P) ?? ''; });
  const liveTop = $('#liveTop'); liveTop.href = P.links.live; liveTop.title = 'Opens the live application (authorized access only)';
  const pl = $('#portfolioLink'); pl.href = P.links.portfolio.url; pl.textContent = P.links.portfolio.label;
  document.title = P.meta.title;
  requestAnimationFrame(() => setTimeout(boot, 0));

  function boot() {
    const sectionsHtml = P.sections.map((s, i) => `<section class="sec${i % 2 ? ' alt' : ''}" id="${s.id}" aria-labelledby="h-${s.id}" data-nav="${esc(s.nav)}"><div class="wrap">${S[s.id] ? S[s.id]() : ''}</div></section>`).join('');
    main.insertAdjacentHTML('beforeend', sectionsHtml + closing());
    $('#footer').innerHTML = `<div class="wrap"><span>${esc(P.hero.title)} · Case study · ${esc(P.meta.year)}</span><span>Facts verified ${esc(P.meta.lastVerified)} · All patient data on this page is synthetic · ${esc(P.links.sourceNote)}</span></div>`;

    /* ================= theme ================= */
    const themeBtn = $('#themeBtn');
    const effectiveTheme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const syncThemeBtn = () => { const d = effectiveTheme() === 'dark'; themeBtn.setAttribute('aria-label', d ? 'Switch to light theme' : 'Switch to dark theme'); };
    themeBtn.addEventListener('click', () => {
      const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('mpt-cs-theme', next); } catch (e) { /* storage may be unavailable */ }
      syncThemeBtn();
    });
    syncThemeBtn();

    /* ================= topbar, rail, progress, reveal ================= */
    const topbar = $('#topbar'), bar = $('#progressBar'), rail = $('#rail'), chapter = $('#chapter');
    rail.innerHTML = `<ol>${P.sections.map((s) => `<li><a href="#${s.id}" data-rail="${s.id}"><span>${esc(s.nav)}</span></a></li>`).join('')}</ol>`;
    const heroEl = $('#top');
    let ticking = false;
    function onScroll() {
      ticking = false;
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      const pastHero = y > heroEl.offsetHeight - 80;
      topbar.classList.toggle('solid', pastHero);
      rail.classList.toggle('show', pastHero);
      timelineFill();
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

    const secObs = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) {
        const id = e.target.id;
        chapter.textContent = `${pad(sectionIndex[id])} · ${e.target.dataset.nav}`;
        $$('[data-rail]', rail).forEach((a) => a.setAttribute('aria-current', String(a.dataset.rail === id)));
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > .sec').forEach((s) => secObs.observe(s));

    const revObs = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    $$('.reveal, .flow').forEach((el) => revObs.observe(el));

    // hero ring
    requestAnimationFrame(() => {
      const v = $('.float-ring .val');
      if (v) { const c = 2 * Math.PI * 26; v.style.strokeDasharray = `${(v.dataset.pct / 100) * c} ${c}`; }
    });

    /* ================= solution explorer ================= */
    function showModule(id) {
      const m = P.modules.find((x) => x.id === id);
      $$('.mod').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mod === id)));
      const viewer = m.role !== 'admin', admin = true;
      $('#modDetail').innerHTML = `<span class="kicker">Capability ${pad(P.modules.indexOf(m) + 1)} of ${P.modules.length}</span><h3>${esc(m.name)}</h3><p>${m.text}</p><p class="how"><b>How it works</b>${m.how}</p>
        <div class="mod-roles"><span class="${viewer ? 'on' : ''}">${ico(viewer ? 'check' : 'x', 'ico')}Viewer</span><span class="${admin ? 'on' : ''}">${ico('check', 'ico')}Admin</span></div>`;
    }
    $$('.mod').forEach((b) => b.addEventListener('click', () => showModule(b.dataset.mod)));
    showModule(P.modules[0].id);

    /* ================= register demo ================= */
    const reg = { f: { q: '', type: 'all', cd: 'all', month: 'all' }, sort: { key: 'date', dir: 'desc' }, limit: 10, synced: new Date(), view: [] };
    const COLS = [['type', 'Type'], ['caseNo', 'Case no.'], ['name', 'Patient'], ['age', 'Age', 'r'], ['admId', 'Adm. ID'], ['date', 'Date'], ['cd', 'CD'], [null, 'Case files'], [null, 'CD folder']];
    const SORT = {
      type: (r) => r.caseType.toLowerCase(), caseNo: (r) => parseInt(r.caseNo.replace(/\D/g, ''), 10) || 0, name: (r) => r.name,
      age: (r) => (r.age == null ? -1 : r.age), admId: (r) => r.admId, date: (r) => r._t ?? 0, cd: (r) => (r.cd ? 1 : 0),
    };
    const qInput = $('#q'), fType = $('#fType'), fMonth = $('#fMonth');

    function regOptions() {
      const counts = {}; DATA.forEach((r) => { counts[r.caseType] = (counts[r.caseType] || 0) + 1; });
      fType.innerHTML = `<option value="all">All case types</option>` + TYPES.filter((t) => counts[t]).map((t) => `<option value="${esc(t)}">${esc(t)} (${counts[t]})</option>`).join('');
      const months = [...new Set(DATA.map((r) => r._m).filter(Boolean))].sort().reverse();
      const mc = {}; DATA.forEach((r) => { mc[r._m || 'undated'] = (mc[r._m || 'undated'] || 0) + 1; });
      fMonth.innerHTML = `<option value="all">All months</option>` + months.map((m) => `<option value="${m}">${monthLabel(m)} (${mc[m]})</option>`).join('') + (mc.undated ? `<option value="undated">No date (${mc.undated})</option>` : '');
      $('#regHead').innerHTML = COLS.map(([k, l, cls]) => k ? `<th class="${cls || ''}" scope="col"><button type="button" data-sort="${k}">${l}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I.sort}"/></svg></button></th>` : `<th scope="col">${l}</th>`).join('');
    }
    function filtered() {
      const f = reg.f, q = f.q.trim().toLowerCase();
      const rows = DATA.filter((r) => {
        if (f.type !== 'all' && r.caseType !== f.type) return false;
        if (f.cd === 'received' && !r.cd) return false;
        if (f.cd === 'pending' && r.cd) return false;
        if (f.month === 'undated') { if (r._m) return false; } else if (f.month !== 'all' && r._m !== f.month) return false;
        if (q && !r._s.includes(q)) return false;
        return true;
      });
      const get = SORT[reg.sort.key], dir = reg.sort.dir === 'asc' ? 1 : -1;
      return rows.sort((a, b) => { const x = get(a), y = get(b); return x < y ? -dir : x > y ? dir : (b._t ?? 0) - (a._t ?? 0) || a.id - b.id; });
    }
    const hl = (text) => {
      const q = reg.f.q.trim(); const s = esc(text);
      if (!q) return s;
      const i = text.toLowerCase().indexOf(q.toLowerCase());
      return i < 0 ? s : `${esc(text.slice(0, i))}<mark>${esc(text.slice(i, i + q.length))}</mark>${esc(text.slice(i + q.length))}`;
    };
    const cdPill = (r) => r.cd ? `<span class="pill ok">${ico('check', '')}Received</span>` : `<span class="pill warn">${ico('clock', '')}Pending</span>`;
    const folderCell = (r, kind) => {
      if (kind === 'file') return r.file ? `<button type="button" class="folder-btn" data-demo-link="file">${ico('folder', '')}Case files</button>` : '<span class="folder-none">—</span>';
      if (r.cdOffline) return `<span class="pill off" title="Physical CD, no CD folder">${ico('disc', '')}Offline CD</span>`;
      return r.cdFile ? `<button type="button" class="folder-btn" data-demo-link="cd">${ico('disc', '')}CD folder</button>` : '<span class="folder-none">—</span>';
    };
    const cardFolders = (r) => {
      const parts = [r.file && folderCell(r, 'file'), (r.cdFile || r.cdOffline) && folderCell(r, 'cd')].filter(Boolean);
      return parts.length ? parts.join('') : '<span class="folder-none dash">No folder linked</span>';
    };
    function renderRegister() {
      const rows = filtered(); reg.view = rows;
      const shown = rows.slice(0, reg.limit), f = reg.f;
      $('#regBody').innerHTML = shown.map((r) => `<tr tabindex="0" data-id="${r.id}" aria-label="Open ${esc(r.name)}, ${esc(r.caseType)} ${esc(r.caseNo)}">
        <td><span class="type-chip">${esc(r.caseType)}</span></td><td class="mono">${hl(r.caseNo)}</td><td class="pt">${hl(r.name)}</td><td class="r">${r.age ?? '–'}</td>
        <td class="mono">${r.admId ? hl(r.admId) : '–'}</td><td class="mono">${fmtDate(r._d)}</td><td>${cdPill(r)}</td><td>${folderCell(r, 'file')}</td><td>${folderCell(r, 'cd')}</td></tr>`).join('');
      $('#regCards').innerHTML = shown.map((r) => `<div class="rc" data-id="${r.id}" tabindex="0" role="button" aria-label="Open ${esc(r.name)}">
        <div class="rc-top"><span class="type-chip">${esc(r.caseType)}</span><span>${fmtDate(r._d)}</span></div>
        <div class="rc-mid"><b>${hl(r.name)}</b>${cdPill(r)}</div>
        <div class="rc-meta"><span>${hl(r.caseNo)}</span><span>${r.age ?? '–'} yrs</span><span>${r.admId ? 'Adm. ' + hl(r.admId) : 'No adm. ID'}</span></div>
        <div class="cd-row">${cardFolders(r)}</div></div>`).join('');
      if (!rows.length) {
        const empty = `<div class="empty"><b>No cases match</b>Try removing a filter, or <button type="button" class="btn btn-xs" data-clear-all>clear all filters</button></div>`;
        $('#regBody').innerHTML = `<tr><td colspan="9">${empty}</td></tr>`; $('#regCards').innerHTML = empty;
      }
      const any = f.q.trim() || f.type !== 'all' || f.cd !== 'all' || f.month !== 'all';
      $('#regCount').innerHTML = any ? `<b>${rows.length}</b> of ${DATA.length} cases match` : `<b>${DATA.length}</b> cases · all records`;
      const chips = [];
      if (f.q.trim()) chips.push(['q', 'Search', f.q.trim(), '']);
      if (f.type !== 'all') chips.push(['type', 'Type', f.type, '']);
      if (f.cd !== 'all') chips.push(['cd', 'CD', f.cd === 'pending' ? 'Pending' : 'Received', f.cd === 'pending' ? 'warn' : 'ok']);
      if (f.month !== 'all') chips.push(['month', 'Month', f.month === 'undated' ? 'No date' : monthLabel(f.month), '']);
      $('#chips').innerHTML = chips.map(([k, l, v, c]) => `<span class="chip-x ${c}">${l} <b>${esc(v)}</b><button type="button" data-unset="${k}" aria-label="Remove ${l.toLowerCase()} filter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I.x}"/></svg></button></span>`).join('') + (chips.length > 1 ? `<button type="button" class="btn btn-xs btn-ghost" data-clear-all>Reset all</button>` : '');
      $('#regMore').innerHTML = rows.length > reg.limit ? `<span>Showing ${shown.length} of ${rows.length}</span><button type="button" class="btn btn-sm" id="moreBtn">Show ${Math.min(10, rows.length - reg.limit)} more</button>` : rows.length ? `<span>Showing all ${rows.length}</span>` : '';
      qInput.value !== f.q && (qInput.value = f.q);
      fType.value = f.type; fMonth.value = f.month;
      $('#qBox').classList.toggle('set', !!f.q.trim());
      $('#typeBox').classList.toggle('set', f.type !== 'all');
      $('#monthBox').classList.toggle('set', f.month !== 'all');
      $$('#fCd button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cd === f.cd)));
      $$('#regHead [data-sort]').forEach((b) => {
        const on = b.dataset.sort === reg.sort.key;
        b.classList.toggle('sorted', on);
        b.querySelector('path').setAttribute('d', on ? (reg.sort.dir === 'asc' ? I.arrowUp : I.arrowDown) : I.sort);
        b.closest('th').setAttribute('aria-sort', on ? (reg.sort.dir === 'asc' ? 'ascending' : 'descending') : 'none');
      });
      $('#syncText').textContent = `Synced ${pad(reg.synced.getHours())}:${pad(reg.synced.getMinutes())}`;
    }
    function setFilters(patch, { scroll = false } = {}) {
      Object.assign(reg.f, patch); reg.limit = 10; renderRegister();
      if (scroll) { $('#register').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); }
    }
    let qT;
    qInput.addEventListener('input', () => { clearTimeout(qT); qT = setTimeout(() => setFilters({ q: qInput.value }), 90); });
    qInput.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (reg.f.q) { e.preventDefault(); setFilters({ q: '' }); } else qInput.blur(); } });
    fType.addEventListener('change', () => setFilters({ type: fType.value }));
    fMonth.addEventListener('change', () => setFilters({ month: fMonth.value }));
    $('#fCd').addEventListener('click', (e) => { const b = e.target.closest('[data-cd]'); if (b) setFilters({ cd: b.dataset.cd }); });
    $('#regHead').addEventListener('click', (e) => {
      const b = e.target.closest('[data-sort]'); if (!b) return;
      const k = b.dataset.sort;
      reg.sort = reg.sort.key === k ? { key: k, dir: reg.sort.dir === 'asc' ? 'desc' : 'asc' } : { key: k, dir: k === 'date' || k === 'cd' ? 'desc' : 'asc' };
      renderRegister();
    });
    function sync(clear) {
      const pill = $('#syncPill'), btn = $('#refreshBtn');
      pill.classList.add('busy'); btn.querySelector('svg').classList.add('spin'); $('#syncText').textContent = 'Syncing…';
      setTimeout(() => {
        reg.synced = new Date(); pill.classList.remove('busy'); btn.querySelector('svg').classList.remove('spin');
        if (clear) { reg.f = { q: '', type: 'all', cd: 'all', month: 'all' }; reg.limit = 10; }
        renderRegister();
        toast(clear ? 'Synced and cleared filters (demo: no data leaves this page)' : 'Synced, filters kept (demo)');
      }, reduced() ? 50 : 650);
    }
    $('#refreshBtn').addEventListener('click', () => sync(true));
    $('#syncPill').addEventListener('click', () => sync(false));
    $('#regReset').addEventListener('click', () => {
      reg.f = { q: '', type: 'all', cd: 'all', month: 'all' }; reg.sort = { key: 'date', dir: 'desc' }; reg.limit = 10;
      renderRegister(); toast('Register demo reset');
    });
    $('#regDemo').addEventListener('click', (e) => {
      if (e.target.closest('[data-demo-link]')) return;   // handled globally
      const un = e.target.closest('[data-unset]');
      if (un) { const k = un.dataset.unset; setFilters({ [k]: k === 'q' ? '' : 'all' }); return; }
      if (e.target.closest('[data-clear-all]')) { setFilters({ q: '', type: 'all', cd: 'all', month: 'all' }); return; }
      if (e.target.closest('#moreBtn')) { reg.limit += 10; renderRegister(); return; }
      const row = e.target.closest('[data-id]');
      if (row) openCase(+row.dataset.id);
    });
    $('#regDemo').addEventListener('keydown', (e) => {
      const row = e.target.closest('tr[data-id], .rc[data-id]'); if (!row || e.target !== row) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCase(+row.dataset.id); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const sib = e.key === 'ArrowDown' ? row.nextElementSibling : row.previousElementSibling;
        if (sib && sib.dataset.id) sib.focus();
      }
    });

    // case dialog
    const dlg = $('#caseDialog');
    let dlgId = null;
    function openCase(id) {
      const list = reg.view.length ? reg.view : DATA;
      const i = list.findIndex((r) => r.id === id);
      const r = list[i] || DATA.find((x) => x.id === id);
      dlgId = id;
      const folder = (kind) => {
        if (kind === 'file') return r.file ? `<button type="button" class="cd-folder" data-demo-link="file">${ico('folder', '')}Case files${ico('ext', 'ext')}</button>` : `<div class="cd-folder none">${ico('folder', '')}No case-files folder linked</div>`;
        if (r.cdOffline) return `<div class="cd-folder none">${ico('disc', '')}Offline CD: a physical CD, no CD folder</div>`;
        return r.cdFile ? `<button type="button" class="cd-folder" data-demo-link="cd">${ico('disc', '')}CD folder${ico('ext', 'ext')}</button>` : `<div class="cd-folder none">${ico('disc', '')}No CD folder linked</div>`;
      };
      dlg.innerHTML = `<div class="cd-head"><button type="button" class="icon-btn" data-nav="-1" aria-label="Previous case (K)" ${i <= 0 ? 'disabled' : ''}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="${I.arrowUp}"/></svg></button><button type="button" class="icon-btn" data-nav="1" aria-label="Next case (J)" ${i < 0 || i >= list.length - 1 ? 'disabled' : ''}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="${I.arrowDown}"/></svg></button><span>${i >= 0 ? `${i + 1} of ${list.length} matches` : ''}</span><button type="button" class="icon-btn" data-close aria-label="Close"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="${I.x}"/></svg></button></div>
        <div class="cd-body">
          <div><div class="cd-row"><span class="type-chip">${esc(r.caseType)}</span><span class="muted small">${esc(r.caseNo)}</span></div><h3 id="cdTitle">${esc(r.name)}</h3><div class="cd-row" style="margin-top:10px">${cdPill(r)}<span class="synthetic">Synthetic record</span></div></div>
          <div><p class="kicker" style="margin-bottom:10px">Folders</p><div class="cd-folders">${folder('file')}${folder('cd')}</div></div>
          <dl class="cd-details"><div><dt>Procedure date</dt><dd>${fmtDate(r._d)}</dd></div><div><dt>Age</dt><dd>${r.age != null ? r.age + ' years' : '–'}</dd></div><div><dt>Admission ID</dt><dd>${esc(r.admId || '–')}</dd></div></dl>
          <p class="cd-note">${ico('info')}<span>Viewer view. In the real app, Admins also see Mark CD received, Edit case and Delete here. <kbd>J</kbd> <kbd>K</kbd> step through matches.</span></p>
        </div>`;
      if (!dlg.open) dlg.showModal();
      ($('[data-close]', dlg)).focus();
    }
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-close]')) { dlg.close(); return; }
      const nav = e.target.closest('[data-nav]'); if (nav) stepCase(+nav.dataset.nav);
    });
    dlg.addEventListener('keydown', (e) => { const k = e.key.toLowerCase(); if (k === 'j') stepCase(1); if (k === 'k') stepCase(-1); });
    dlg.addEventListener('close', () => { const row = $(`#regBody tr[data-id="${dlgId}"]`) || $(`#regCards [data-id="${dlgId}"]`); if (row && row.offsetParent) row.focus(); });
    function stepCase(d) {
      const list = reg.view; const i = list.findIndex((r) => r.id === dlgId); const n = list[i + d];
      if (n) openCase(n.id);
    }

    // demo links never navigate
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-demo-link]'); if (!b) return;
      e.stopPropagation();
      toast(b.dataset.demoLink === 'cd' ? 'Demo: in the app this opens the case’s CD folder in Google Drive, in a new tab.' : 'Demo: in the app this opens the case’s FILE folder in Google Drive, in a new tab.');
    }, true);

    // keyboard: / and P while the register is on screen
    let regVisible = false;
    new IntersectionObserver((en) => { regVisible = en[0].isIntersecting; }, { threshold: 0.15 }).observe($('#regDemo'));
    document.addEventListener('keydown', (e) => {
      if (!regVisible || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      if (e.key === '/') { e.preventDefault(); qInput.focus(); qInput.select(); }
      else if (e.key.toLowerCase() === 'p') { e.preventDefault(); setFilters({ cd: reg.f.cd === 'pending' ? 'all' : 'pending' }); toast(reg.f.cd === 'pending' ? 'Showing pending CDs' : 'Showing all CD statuses', 1600); }
    });

    /* ================= procedures explorer ================= */
    let selType = null;
    function renderTypes() {
      const ts = typeSeries();
      if (!selType || !ts.find((t) => t.t === selType)) selType = ts[0].t;
      $('#typeList').innerHTML = ts.map((t) => `<button type="button" class="type-btn" data-type="${esc(t.t)}" aria-pressed="${t.t === selType}">${esc(t.t)}<span>${t.n}</span></button>`).join('');
      const t = ts.find((x) => x.t === selType), total = DATA.length;
      const recent = DATA.filter((r) => r.caseType === t.t && r._t).sort((a, b) => b._t - a._t).slice(0, 3);
      $('#typePanel').innerHTML = `<span class="kicker">Case type · rank ${ts.indexOf(t) + 1} of ${ts.length}</span><h3>${esc(t.t)}</h3>
        <div class="kpis"><div class="kpi"><b>${t.n}</b><small>cases</small></div><div class="kpi"><b>${Math.round((t.n / total) * 100)}%</b><small>of all cases</small></div><div class="kpi"><b style="color:var(--warn)">${t.pending}</b><small>CD pending</small></div></div>
        <div class="split-bar" role="img" aria-label="${t.received} received, ${t.pending} pending"><i class="r" style="width:${(t.received / t.n) * 100}%"></i><i class="p" style="width:${(t.pending / t.n) * 100}%"></i></div>
        <div class="legend"><span><i></i>${t.received} received</span><span><i class="p"></i>${t.pending} pending</span></div>
        <div class="mini-list">${recent.map((r) => `<div><span>${esc(r.caseNo)} · ${esc(r.name)}</span><span>${fmtDate(r._d)}</span></div>`).join('')}</div>
        <button type="button" class="btn btn-sm" style="margin-top:16px" id="typeOpen">${ico('table')}<span>Show these ${t.n} cases in the register</span></button>`;
    }
    $('#typeList').addEventListener('click', (e) => { const b = e.target.closest('[data-type]'); if (b) { selType = b.dataset.type; renderTypes(); } });
    $('#typePanel').addEventListener('click', (e) => { if (e.target.closest('#typeOpen')) setFilters({ type: selType, q: '', cd: 'all', month: 'all' }, { scroll: true }); });

    /* ================= CD tracking demo ================= */
    const cdSample = DATA.filter((r) => r._t).sort((a, b) => b._t - a._t).slice(0, 6).map((r) => r.id);
    function renderCov() {
      const s = stats(), c = 2 * Math.PI * 50;
      $('#covRing .val').style.strokeDasharray = `${(s.received / s.n) * c} ${c}`;
      $('#covPct').textContent = `${s.pct}%`;
      $('#covPending').innerHTML = `<span style="color:var(--warn)">${s.pending}</span> CDs pending`;
      $('#covSub').textContent = `${s.received} of ${s.n} received across the synthetic register`;
      $('#cdList').innerHTML = cdSample.map((id) => {
        const r = DATA.find((x) => x.id === id);
        return `<div class="cd-item"><div><b>${esc(r.name)}</b><small>${esc(r.caseType)} · ${esc(r.caseNo)} · ${fmtDate(r._d)}</small></div>${cdPill(r)}<button type="button" class="btn btn-xs" data-cd-toggle="${r.id}" aria-label="Mark ${esc(r.name)} as ${r.cd ? 'pending' : 'received'}">${r.cd ? 'Mark pending' : 'Mark received'}</button></div>`;
      }).join('');
    }
    function refreshAll() { renderCov(); renderRegister(); renderTypes(); renderAnalytics(); }
    $('#cdList').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cd-toggle]'); if (!b) return;
      const r = DATA.find((x) => x.id === +b.dataset.cdToggle); r.cd = !r.cd;
      if (!r.cd) r.cdFile = '';
      refreshAll();
      const again = $(`[data-cd-toggle="${r.id}"]`); if (again) again.focus();
      toast(`${r.name}: CD ${r.cd ? 'received' : 'pending'} (demo only)`, 1800);
    });
    $('#cdReset').addEventListener('click', () => { DATA.forEach((r) => { r.cd = ORIGINAL_CD.get(r.id); r.cdFile = r.hasCd ? 'cd' : ''; }); refreshAll(); toast('CD statuses reset'); });

    /* ================= folder relationship demo ================= */
    const FD = P.files.folderDemo;
    const fIco = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
    function renderFolder(st) {
      $$('#folderState button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.st === st)));
      const wait = st === 'pending', fail = st === 'failed', off = st === 'offline';
      const cls = (base) => (wait || fail ? 'f wait' : `f ${base}`);
      $('#tree').innerHTML = `<ul><li><span class="f">${fIco('folder')}${esc(FD.root)}</span><ul><li><span class="f">${fIco('folder')}${esc(FD.caseType)}</span><span class="tag">case type</span><ul>
        <li><span class="${cls('hl')}">${fIco('folder')}${esc(FD.caseFolder)}</span><span class="tag">${wait ? 'creating…' : fail ? 'not created yet' : 'case folder'}</span><ul>
          <li><span class="${cls('hl')}">${fIco('file')}FILE</span><span class="tag">→ Case files</span></li>
          <li><span class="${off ? 'f ghost' : cls('hl')}">${fIco('disc')}CD</span><span class="tag">${off ? 'not created: physical CD' : '→ CD folder'}</span></li>
        </ul></li></ul></li></ul></li></ul>`;
      const btns = wait ? `<span class="pill off"><svg class="spin" viewBox="0 0 24 24" aria-hidden="true"><path d="${I.refresh}"/></svg>Creating folders…</span>`
        : fail ? `<button type="button" class="pill fail" id="retryBtn">${ico('alert', '')}Folders failed · Retry</button>`
        : `<button type="button" class="folder-btn" data-demo-link="file">${ico('folder', '')}Case files</button>${off ? `<span class="pill off">${ico('disc', '')}Offline CD</span>` : `<button type="button" class="folder-btn" data-demo-link="cd">${ico('disc', '')}CD folder</button>`}`;
      $('#rowMock').innerHTML = `<span class="type-chip">${esc(FD.caseType)}</span><span class="pt">Case 12 · Demo Patient</span>${btns}`;
      $('#folderLine').textContent = FD.states.find((s) => s.id === st).desc;
    }
    $('#folderState').addEventListener('click', (e) => { const b = e.target.closest('[data-st]'); if (b) renderFolder(b.dataset.st); });
    $('#rowMock').addEventListener('click', (e) => {
      if (!e.target.closest('#retryBtn')) return;
      renderFolder('pending'); $('#folderLine').textContent = 'Retrying: the same lease rules apply, so nothing is duplicated.';
      setTimeout(() => renderFolder('ok'), reduced() ? 300 : 1600);
    });

    /* ================= analytics ================= */
    const an = { n: 12, active: -1, table: false, typeTable: false };
    function renderTiles() {
      const s = stats(), last12 = monthSeries(12), busiest = last12.reduce((a, b) => (b.n > a.n ? b : a), last12[0]);
      const avg = last12.reduce((a, b) => a + b.n, 0) / 12, c = 2 * Math.PI * 26;
      $('#tiles').innerHTML = `
        <div class="tile"><span class="kicker">${ico('layers')}Cases recorded</span><b>${s.n}</b><small>${s.undated} with no date</small></div>
        <div class="tile"><span class="kicker">${ico('calendar')}Busiest month</span><b>${monthLabel(busiest.m)}</b><small>${busiest.n} cases · last 12 months</small></div>
        <div class="tile"><span class="kicker">${ico('bars')}Monthly average</span><b>${avg.toFixed(1)}</b><small>cases per month · last 12 months</small></div>
        <div class="tile" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><span class="kicker">${ico('disc')}CD coverage</span><b>${s.pct}%</b><small>${s.pending} pending</small></div>
          <div class="ring" style="width:60px;height:60px;flex:none"><svg viewBox="0 0 64 64"><circle class="trk" cx="32" cy="32" r="26" style="stroke-width:8"/><circle class="val" cx="32" cy="32" r="26" style="stroke-width:8;stroke-dasharray:${(s.received / s.n) * c} ${c}"/></svg></div></div>`;
    }
    function roundTop(x, y, w, h, r) {
      r = Math.min(r, h, w / 2);
      return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`;
    }
    function renderMonthChart() {
      const box = $('#monthChart'), series = monthSeries(an.n);
      const W = Math.max(300, box.clientWidth || 800), H = W < 560 ? 230 : 290;
      const m = { l: 34, r: 8, t: 26, b: 38 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
      const { max, ticks } = niceTicks(Math.max(...series.map((s) => s.n), 1));
      const band = iw / series.length, bw = Math.min(46, band * 0.64), y = (v) => m.t + ih - (v / max) * ih;
      const avg = series.reduce((a, b) => a + b.n, 0) / series.length;
      const maxI = series.reduce((bi, s, i) => (s.n > series[bi].n ? i : bi), 0), lastI = series.length - 1;
      const every = series.length > 12 ? (W < 560 ? 4 : 3) : W < 560 && series.length > 6 ? 2 : 1;
      let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><defs><pattern id="hatchPend" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" style="fill:var(--c-pend)"/><rect width="2.2" height="6" style="fill:var(--hatch)"/></pattern></defs>`;
      s += `<g class="grid">${ticks.map((t) => `<line x1="${m.l}" x2="${W - m.r}" y1="${y(t)}" y2="${y(t)}"/>`).join('')}</g>`;
      s += `<g class="ax">${ticks.map((t) => `<text x="${m.l - 8}" y="${y(t) + 4}" text-anchor="end">${t}</text>`).join('')}</g>`;
      series.forEach((d, i) => {
        const x = m.l + band * i + (band - bw) / 2, hr = (d.received / max) * ih, hp = (d.pending / max) * ih, gap = d.received && d.pending ? 2 : 0;
        const yr = m.t + ih - hr, yp = yr - gap - hp;
        s += `<g class="col${i === an.active ? ' on' : ''}" data-i="${i}">`;
        if (d.received) s += d.pending ? `<rect class="r" x="${x}" y="${yr}" width="${bw}" height="${hr}"/>` : `<path class="r" d="${roundTop(x, yr, bw, hr, 4)}"/>`;
        if (d.pending) s += `<path class="p" d="${roundTop(x, yp, bw, hp, 4)}"/>`;
        if (i === maxI || i === lastI) s += `<text class="tot" x="${x + bw / 2}" y="${y(d.n) - 7}" text-anchor="middle">${d.n}</text>`;
        s += `</g>`;
        const [yy, mm] = d.m.split('-');
        if (i % every === 0 || i === lastI) s += `<g class="xl"><text x="${x + bw / 2}" y="${H - m.b + 16}" text-anchor="middle">${MON[+mm - 1]}</text>${mm === '01' || i === 0 ? `<text x="${x + bw / 2}" y="${H - m.b + 30}" text-anchor="middle">${yy}</text>` : ''}</g>`;
      });
      s += `<line class="base" x1="${m.l}" x2="${W - m.r}" y1="${m.t + ih}" y2="${m.t + ih}"/>`;
      s += `<line class="avg" x1="${m.l}" x2="${W - m.r}" y1="${y(avg)}" y2="${y(avg)}"/><text class="avg-l" x="${W - m.r}" y="${y(avg) - 6}" text-anchor="end">avg ${avg.toFixed(1)}</text>`;
      s += series.map((_, i) => `<rect class="hit" data-i="${i}" x="${m.l + band * i}" y="${m.t}" width="${band}" height="${ih}"/>`).join('');
      s += `</svg><div class="tip" id="tip"></div>`;
      box.innerHTML = s;
      box.classList.toggle('hovering', an.active >= 0);
      box._geo = { m, band, bw, y, series, W };
      const total = series.reduce((a, b) => a + b.n, 0), st = stats();
      $('#monthFoot').innerHTML = `<span>${ico('check')} Showing ${total} cases, ${monthLabel(series[0].m)} – ${monthLabel(series[lastI].m)}. All records: ${st.n} = ${st.n - st.undated} dated + ${st.undated} with no date.</span><button type="button" class="btn btn-xs btn-ghost" id="openUndated">Open the ${st.undated} undated</button>`;
      $('#monthTable').innerHTML = `<div class="data-table-wrap"><table class="data-table"><caption class="sr-only">Cases by month, synthetic data</caption><thead><tr><th scope="col">Month</th><th scope="col">Cases</th><th scope="col">CD received</th><th scope="col">CD pending</th></tr></thead><tbody>${series.slice().reverse().map((d) => `<tr><td>${monthLabel(d.m)}</td><td>${d.n}</td><td>${d.received}</td><td>${d.pending}</td></tr>`).join('')}</tbody></table></div>`;
      if (an.active >= 0) showTip(an.active);
    }
    function showTip(i) {
      const box = $('#monthChart'), g = box._geo, d = g.series[i], tip = $('#tip');
      if (!d || !tip) return;
      tip.innerHTML = `<b>${monthLabel(d.m)}</b><div><span><i></i>CD received</span><span>${d.received}</span></div><div><span><i class="p"></i>CD pending</span><span>${d.pending}</span></div><div style="margin-top:4px;color:var(--text)"><span>Total</span><b style="margin:0">${d.n}</b></div><em>Select to open in the register</em>`;
      const scale = box.clientWidth / g.W, cx = (g.m.l + g.band * i + g.band / 2) * scale;
      const left = Math.min(Math.max(8, cx - 90), box.clientWidth - 188);
      tip.style.left = `${left}px`; tip.style.top = `${Math.max(0, g.y(d.n) * scale - 120)}px`;
      tip.classList.add('show');
      $$('.col', box).forEach((c) => c.classList.toggle('on', +c.dataset.i === i));
      box.classList.add('hovering');
      $('#monthLive').textContent = `${monthLabel(d.m)}: ${d.n} cases, ${d.received} received, ${d.pending} pending`;
    }
    function hideTip() {
      const box = $('#monthChart'); an.active = -1;
      const t = $('#tip'); if (t) t.classList.remove('show');
      box.classList.remove('hovering'); $$('.col', box).forEach((c) => c.classList.remove('on'));
    }
    const openMonth = (i) => { const d = $('#monthChart')._geo.series[i]; if (d) setFilters({ month: d.m, type: 'all', cd: 'all', q: '' }, { scroll: true }); };
    const mc = $('#monthChart');
    mc.addEventListener('pointermove', (e) => { const h = e.target.closest('[data-i]'); if (h) { an.active = +h.dataset.i; showTip(an.active); } });
    mc.addEventListener('pointerleave', hideTip);
    mc.addEventListener('click', (e) => { const h = e.target.closest('[data-i]'); if (h) openMonth(+h.dataset.i); });
    mc.addEventListener('keydown', (e) => {
      const n = mc._geo.series.length;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); an.active = an.active < 0 ? n - 1 : Math.max(0, Math.min(n - 1, an.active + (e.key === 'ArrowRight' ? 1 : -1))); showTip(an.active); }
      if (e.key === 'Enter' && an.active >= 0) openMonth(an.active);
      if (e.key === 'Escape') hideTip();
    });
    mc.addEventListener('blur', hideTip);
    $('#range').addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (!b) return; an.n = +b.dataset.n; an.active = -1; $$('#range button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderMonthChart(); });
    $('#monthTableBtn').addEventListener('click', (e) => { an.table = !an.table; e.currentTarget.setAttribute('aria-pressed', String(an.table)); $('#monthTable').hidden = !an.table; mc.hidden = an.table; });
    $('#monthFoot').addEventListener('click', (e) => { if (e.target.closest('#openUndated')) setFilters({ month: 'undated', type: 'all', cd: 'all', q: '' }, { scroll: true }); });
    function renderRank() {
      const ts = typeSeries(), max = ts[0].n, total = DATA.length;
      $('#rank').innerHTML = ts.map((t, i) => `<button type="button" class="rank-row" data-type="${esc(t.t)}" aria-label="${esc(t.t)}: ${t.n} cases, ${t.pending} pending. Open in the register."><span class="n">${i + 1}</span><span class="t">${esc(t.t)}</span><span class="bar" style="width:${(t.n / max) * 100}%"><i class="r" style="flex:${t.received}"></i>${t.pending ? `<i class="p" style="flex:${t.pending}"></i>` : ''}</span><span class="c">${t.n}</span><span class="s">${Math.round((t.n / total) * 100)}%</span><span class="pd">${t.pending ? `${t.pending} pending` : ''}</span></button>`).join('');
      $('#typeFoot').innerHTML = `<span>${ico('check')} ${ts.length} types · ${ts.reduce((a, b) => a + b.n, 0)} cases, matching all records.</span>`;
      $('#typeTable').innerHTML = `<div class="data-table-wrap"><table class="data-table"><caption class="sr-only">Cases by type, synthetic data</caption><thead><tr><th scope="col">Case type</th><th scope="col">Cases</th><th scope="col">Share</th><th scope="col">CD received</th><th scope="col">CD pending</th></tr></thead><tbody>${ts.map((t) => `<tr><td>${esc(t.t)}</td><td>${t.n}</td><td>${Math.round((t.n / total) * 100)}%</td><td>${t.received}</td><td>${t.pending}</td></tr>`).join('')}</tbody></table></div>`;
    }
    $('#rank').addEventListener('click', (e) => { const b = e.target.closest('[data-type]'); if (b) setFilters({ type: b.dataset.type, q: '', cd: 'all', month: 'all' }, { scroll: true }); });
    $('#typeTableBtn').addEventListener('click', (e) => { an.typeTable = !an.typeTable; e.currentTarget.setAttribute('aria-pressed', String(an.typeTable)); $('#typeTable').hidden = !an.typeTable; $('#rank').hidden = an.typeTable; });
    function renderAnalytics() { renderTiles(); renderMonthChart(); renderRank(); }
    let rzT; new ResizeObserver(() => { clearTimeout(rzT); rzT = setTimeout(renderMonthChart, 80); }).observe(mc);

    /* ================= access simulation ================= */
    const sim = { role: 'viewer', act: 'list' };
    let simTimers = [];
    function renderSim() {
      simTimers.forEach(clearTimeout); simTimers = [];
      const write = sim.act !== 'list', allowed = !write || sim.role === 'admin';
      const label = { list: 'read the register', setCd: 'mark a CD received', delete: 'delete a case', changeKey: 'change an access key' }[sim.act];
      const hops = [
        { i: 'layout', t: 'In the page', p: write && sim.role === 'viewer' ? 'The control is never rendered for Viewers. Suppose someone crafts the request by hand anyway…' : `The ${sim.role === 'admin' ? 'Admin' : 'Viewer'} interface offers this action.` },
        { i: 'code', t: 'Request', p: `POST to the single API function with the action "${sim.act}" and the session token. Never the key.` },
        { i: 'db', t: 'Session check', p: 'The token’s hash must match a live, unexpired, unrevoked session. That session carries the role.' },
        { i: allowed ? 'check' : 'x', t: 'Role check', p: allowed ? (write ? 'Role is Admin: the write is allowed.' + (sim.act === 'changeKey' ? ' Changing a key also re-checks the current admin key.' : '') : 'Reading is allowed for both roles.') : 'Role is Viewer and the action writes: refused before any data is touched.', cls: allowed ? 'good' : 'bad' },
      ];
      $('#hops').innerHTML = hops.map((h) => `<div class="hop ${h.cls || ''}"><span class="ico-tile">${ico(h.i)}</span><div><b>${h.t}</b><p>${h.p}</p></div></div>`).join('');
      const verdict = allowed ? (sim.act === 'list' ? '{ "ok": true, "role": "' + sim.role + '", "records": [ … ] }' : '{ "ok": true, … }') : '{ "ok": false, "error": "forbidden" }';
      $('#verdict').textContent = `${sim.role === 'admin' ? 'Admin' : 'Viewer'} tries to ${label} → ${verdict}`;
      const items = $$('#hops .hop');
      if (reduced()) items.forEach((h) => h.classList.add('on'));
      else items.forEach((h, i) => simTimers.push(setTimeout(() => h.classList.add('on'), 120 + i * 260)));
    }
    $('#simRole').addEventListener('click', (e) => { const b = e.target.closest('[data-role]'); if (!b) return; sim.role = b.dataset.role; $$('#simRole button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderSim(); });
    $('#simAction').addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (!b) return; sim.act = b.dataset.act; $$('#simAction button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderSim(); });
    $('#cmp').addEventListener('click', (e) => {
      const b = e.target.closest('[data-i]'); if (!b) return; const s = P.access.shots[+b.dataset.i], img = $('#cmpImg');
      $$('#cmp button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      img.style.opacity = '.3'; img.onload = () => { img.style.opacity = '1'; }; img.src = s.src; img.alt = s.alt;
    });
    $('#cmpImg').style.transition = 'opacity .25s';

    /* ================= design preview ================= */
    $('#pvTheme').addEventListener('click', (e) => { const b = e.target.closest('[data-pv]'); if (!b) return; $('#pvBody').dataset.pv = b.dataset.pv; $$('#pvTheme button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
    $('#pvSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) $$('#pvSeg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
    $('#pvBody').addEventListener('click', (e) => { if (e.target.closest('.btn')) toast('Component preview: buttons are illustrative here.', 1600); });

    /* ================= drive sequence ================= */
    const seq = { i: 0, playing: false, t: 0 };
    function renderSeq() {
      const st = P.drive.steps[seq.i];
      $$('.seq-row').forEach((r, i) => { r.classList.toggle('on', i === seq.i); r.classList.toggle('done', i < seq.i); r.setAttribute('aria-current', String(i === seq.i)); });
      $('#seqK').textContent = `Step ${seq.i + 1} of ${P.drive.steps.length} · ${P.drive.actors[st.from]} → ${P.drive.actors[st.to]}`;
      $('#seqT').textContent = st.title; $('#seqP').innerHTML = st.text;
      $('#seqPrev').disabled = seq.i === 0; $('#seqNext').disabled = seq.i === P.drive.steps.length - 1;
    }
    function stopSeq() { seq.playing = false; clearTimeout(seq.t); $('#seqPlay span').textContent = 'Play'; }
    function tickSeq() {
      if (!seq.playing) return;
      if (seq.i >= P.drive.steps.length - 1) { stopSeq(); return; }
      seq.i++; renderSeq(); seq.t = setTimeout(tickSeq, 2200);
    }
    $('#seqPlay').addEventListener('click', () => {
      if (seq.playing) { stopSeq(); return; }
      if (seq.i >= P.drive.steps.length - 1) seq.i = 0;
      seq.playing = true; $('#seqPlay span').textContent = 'Pause'; renderSeq(); seq.t = setTimeout(tickSeq, 2200);
    });
    $('#seqPrev').addEventListener('click', () => { stopSeq(); seq.i = Math.max(0, seq.i - 1); renderSeq(); });
    $('#seqNext').addEventListener('click', () => { stopSeq(); seq.i = Math.min(P.drive.steps.length - 1, seq.i + 1); renderSeq(); });
    $('#seqGrid').addEventListener('click', (e) => { const r = e.target.closest('[data-step]'); if (r) { stopSeq(); seq.i = +r.dataset.step; renderSeq(); } });

    /* ================= architecture ================= */
    function selectNode(id) {
      const n = P.architecture.nodes.find((x) => x.id === id);
      $$('.arch-svg .node').forEach((g) => { const on = g.dataset.node === id; g.classList.toggle('on', on); g.setAttribute('aria-pressed', String(on)); });
      $$('.arch-list button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.node === id)));
      const linked = new Set([id]);
      $$('.arch-svg .edge').forEach((e) => { const on = e.dataset.from === id || e.dataset.to === id; e.classList.toggle('on', on); e.classList.toggle('dim', !on); if (on) { linked.add(e.dataset.from); linked.add(e.dataset.to); } });
      $$('.arch-svg .node').forEach((g) => g.classList.toggle('dim', !linked.has(g.dataset.node)));
      $('#archPanel').innerHTML = `<div><span class="kicker">${esc(n.layer)}</span><h3>${esc(n.label)}</h3><p class="sub">${esc(n.sub)}</p></div><ul>${n.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;
      const dots = $('#flowDots');
      if (dots) dots.innerHTML = reduced() ? '' : $$('.arch-svg .edge.on path').map((p) => `<circle class="flowdot" r="3.5"><animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#${p.id}"/></animateMotion></circle>`).join('');
    }
    $$('.arch-svg .node').forEach((g) => {
      g.addEventListener('click', () => selectNode(g.dataset.node));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectNode(g.dataset.node); } });
    });
    $$('.arch-list button').forEach((b) => b.addEventListener('click', () => {
      selectNode(b.dataset.node);
      $('#archPanel').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'nearest' });
    }));
    selectNode('api');

    /* ================= session lock demo ================= */
    const LD = { total: P.session.lockDemo.seconds, warn: P.session.lockDemo.warnAt, left: P.session.lockDemo.seconds, locked: false, visible: false };
    function renderLock() {
      $('#ldLeft').textContent = LD.locked ? 'Locked' : `Locks in 0:${pad(Math.ceil(LD.left))}`;
      const m = $('#ldMeter'); m.classList.toggle('warn', LD.left <= LD.warn);
      $('i', m).style.transform = `scaleX(${LD.left / LD.total})`;
      const warnNow = !LD.locked && LD.left <= LD.warn;
      $('#ldToast').classList.toggle('show', warnNow);
      $('#ldWarnS').textContent = `${Math.ceil(LD.left)} s`;
      $('#ldLocked').classList.toggle('show', LD.locked);
    }
    function lockNow() { LD.locked = true; LD.left = 0; renderLock(); $('#ldAgain').focus({ preventScroll: true }); }
    setInterval(() => {
      if (!LD.visible || LD.locked || document.hidden) return;
      LD.left = Math.max(0, LD.left - 0.25);
      if (LD.left <= 0) lockNow(); else renderLock();
    }, 250);
    new IntersectionObserver((en) => { LD.visible = en[0].isIntersecting; }, { threshold: 0.4 }).observe($('#lockDemo'));
    $('#ldStay').addEventListener('click', () => { LD.left = LD.total; renderLock(); toast('Activity recorded: idle timer reset', 1600); });
    $('#ldLock').addEventListener('click', lockNow);
    $('#ldAgain').addEventListener('click', () => { LD.locked = false; LD.left = LD.total; renderLock(); });
    renderLock();

    /* ================= device switcher ================= */
    const dv = { d: 'desktop', t: 'light' };
    function renderDevice() {
      const d = P.responsive.devices.find((x) => x.id === dv.d), img = $('#devImg'), src = d[dv.t];
      $('#dev').dataset.d = dv.d;
      if (img.getAttribute('src') !== src) { img.style.opacity = '0'; img.onload = () => { img.style.opacity = '1'; }; img.src = src; }
      img.alt = `Case register on a ${d.label.toLowerCase()} (${d.width}), ${dv.t} theme, synthetic data`;
      $('#devCap').textContent = `Cases · ${d.width} · ${dv.t} theme · real UI, synthetic data`;
    }
    $('#devSeg').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (!b) return; dv.d = b.dataset.d; $$('#devSeg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderDevice(); });
    $('#devTheme').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; dv.t = b.dataset.t; $$('#devTheme button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderDevice(); });
    renderDevice();

    /* ================= timeline progress ================= */
    const tl = $('#tl'), tlFill = $('#tlFill');
    function timelineFill() {
      if (!tl) return;
      const r = tl.getBoundingClientRect(), mid = innerHeight * 0.6;
      const h = Math.max(0, Math.min(r.height - 12, mid - r.top));
      tlFill.style.height = `${h}px`;
      $$('li', tl).forEach((li) => li.classList.toggle('lit', li.getBoundingClientRect().top + 8 < mid));
    }

    /* ================= gallery + lightbox ================= */
    const lb = $('#lightbox'), lbImg = $('#lbImg'), lbStage = $('#lbStage');
    let lbList = P.gallery, lbI = 0, lbReturn = null;
    function lbShow(i) {
      lbI = (i + lbList.length) % lbList.length; const g = lbList[lbI];
      lbStage.classList.remove('zoom'); $('#lbZoom').setAttribute('aria-label', 'Zoom in');
      lbImg.style.opacity = '0'; lbImg.onload = () => { lbImg.style.opacity = '1'; };
      lbImg.src = g.src; lbImg.alt = `${g.title}: ${g.caption}`;
      $('#lbTitle').textContent = `${g.title}${lbList.length > 1 ? ` · ${lbI + 1} / ${lbList.length}` : ''}`;
      $('#lbCaption').textContent = g.caption || '';
      $('#lbPrev').hidden = $('#lbNext').hidden = lbList.length < 2;
      [lbI + 1, lbI - 1].forEach((k) => { const n = lbList[(k + lbList.length) % lbList.length]; if (n) { const im = new Image(); im.src = n.src; } });
    }
    function lbOpen(list, i) { lbReturn = document.activeElement; lbList = list; lb.showModal(); lbShow(i); $('#lbClose').focus(); }
    function zoom() { const z = lbStage.classList.toggle('zoom'); $('#lbZoom').setAttribute('aria-label', z ? 'Zoom out' : 'Zoom in'); }
    $$('[data-gal]').forEach((b) => b.addEventListener('click', () => lbOpen(P.gallery, +b.dataset.gal)));
    document.addEventListener('click', (e) => { const im = e.target.closest('img[data-zoom]'); if (im) lbOpen([{ src: im.dataset.zoom, title: im.dataset.title || '', caption: im.alt }], 0); });
    $('#cmpImg').addEventListener('click', () => { const i = +($('#cmp [aria-pressed="true"]').dataset.i); const s = P.access.shots[i]; lbOpen([{ src: s.src, title: `${s.label} case panel`, caption: s.alt }], 0); });
    $('#cmpImg').style.cursor = 'zoom-in';
    $('#lbPrev').addEventListener('click', () => lbShow(lbI - 1));
    $('#lbNext').addEventListener('click', () => lbShow(lbI + 1));
    $('#lbClose').addEventListener('click', () => lb.close());
    $('#lbZoom').addEventListener('click', zoom);
    lbImg.addEventListener('click', zoom);
    lb.addEventListener('close', () => { if (lbReturn && lbReturn.focus) lbReturn.focus(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(lbI + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(lbI - 1); }
      else if (e.key.toLowerCase() === 'z') zoom();
    });
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target === lbStage) lb.close(); });
    let tx = null, ty = null;
    lbStage.addEventListener('touchstart', (e) => { if (e.touches.length === 1) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
    lbStage.addEventListener('touchend', (e) => {
      if (tx == null || lbStage.classList.contains('zoom')) { tx = null; return; }
      const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) lbShow(lbI + (dx < 0 ? 1 : -1));
    });

    /* ================= first render ================= */
    regOptions();
    renderRegister();
    renderTypes();
    renderCov();
    renderFolder('ok');
    renderAnalytics();
    renderSim();
    renderSeq();
    onScroll();

    // Sections arrive after load, so honour a #section link here.
    if (location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView(); }
  }
})();
