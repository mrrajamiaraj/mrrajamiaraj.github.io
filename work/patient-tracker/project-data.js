/*
 * Master Patient Tracker: case-study content.
 * ------------------------------------------------------------------
 * Every project-specific fact lives here. script.js only renders it, so the
 * same page can present another project by swapping this file.
 *
 * Verification notes (kept out of the rendered page):
 *  - Facts were checked on 25 Nov 2026 against the repository at commit d2ccbf0,
 *    the live site's public static files (byte-identical to that commit), and the
 *    production database's schema metadata (no patient rows were read).
 *  - Screenshots come from the real application code running in the repository's
 *    local harness with invented records (tools/capture-screenshots.mjs).
 *  - Measurements come from the repository's own test suite and perf probe,
 *    run on 25 Nov 2026 against synthetic data.
 *
 * Strings may contain a small amount of trusted inline HTML (<code>, <strong>, <em>).
 */
window.PROJECT = {
  meta: {
    title: "Master Patient Tracker | Healthcare Technology Case Study",
    description: "Case study: a secure, role-based cath lab case register with CD tracking, Google Drive folder automation and operational analytics. Vanilla JS, Supabase Postgres, Vercel.",
    year: "2026",
    lastVerified: "25 Nov 2026",
  },

  // Page structure: order, navigation labels and headings. Each id has a renderer in script.js.
  sections: [
    { id: "overview", nav: "Overview", title: "A cath lab register, built around how the lab works" },
    { id: "problem", nav: "Problem", title: "From scattered tabs to one source of truth" },
    { id: "solution", nav: "Solution", title: "Ten capabilities, one register" },
    { id: "register", nav: "Case register", title: "The case register, hands on" },
    { id: "procedures", nav: "Procedures", title: "Procedure categories that stay clean" },
    { id: "files", nav: "CD & files", title: "CD status and the files behind every case" },
    { id: "analytics", nav: "Analytics", title: "Operational analytics with traceable numbers" },
    { id: "access", nav: "Access", title: "Viewer and Admin, enforced by the database" },
    { id: "design", nav: "Design system", title: "A calm clinical instrument" },
    { id: "drive", nav: "Drive pipeline", title: "How a case gets its folders" },
    { id: "architecture", nav: "Architecture", title: "Small surface, clear boundaries" },
    { id: "database", nav: "Data model", title: "Seven tables, one way in" },
    { id: "security", nav: "Security", title: "Patient privacy, designed in" },
    { id: "session", nav: "Sessions", title: "Session lock, sync and shortcuts" },
    { id: "responsive", nav: "Responsive", title: "From a phone in the lab to a desktop review" },
    { id: "process", nav: "Process", title: "Development timeline" },
    { id: "challenges", nav: "Challenges", title: "Engineering challenges and decisions" },
    { id: "quality", nav: "Quality", title: "Measured, not claimed" },
    { id: "gallery", nav: "Gallery", title: "Project gallery" },
    { id: "contribution", nav: "My role", title: "What I built" },
    { id: "outcomes", nav: "Outcomes", title: "Outcomes" },
  ],

  links: {
    live: "https://drmirjamal.vercel.app/",
    liveLabel: "drmirjamal.vercel.app",
    portfolio: { label: "Back to portfolio", url: "https://mrrajamiaraj.github.io/#projects" },
    next: { title: "Blossom Square Hotel", url: "../blossom-square/" },
    sourceNote: "Source code is in a private repository (patient-data project).",
  },

  hero: {
    eyebrow: "Healthcare technology · Case study",
    title: "Master Patient Tracker",
    headline: ["Clinical data.", "Organized with precision."],
    description: "A secure, role-based register for a cardiology cath lab team. Every procedure case, its CD status and its Google Drive folders live in one searchable place, with monthly and per-procedure analytics.",
    facts: [
      { k: "Category", v: "Clinical operations software" },
      { k: "Role", v: "Design, full-stack engineering, deployment" },
      { k: "Stack", v: "Vanilla JS · Supabase Postgres · Vercel" },
      { k: "Status", v: "In production" },
    ],
    image: { src: "assets/screenshots/cases-light-1440.jpg", alt: "The Master Patient Tracker case register with CD coverage, case volume and case-type summary tiles above a sortable table of synthetic cases." },
    floating: [
      { kind: "ring", value: 84, label: "CD coverage", sub: "354 of 420 received" },
      { kind: "stat", value: "66", label: "CDs pending", tone: "warn" },
    ],
    syntheticNote: "All screens show invented records from the project's test harness.",
  },

  overview: {
    lead: "Master Patient Tracker is the working register of a cath lab: one row per procedure case, the patient reference, the case type, whether the procedure CD has come back, and links to the case's folders in Google Drive.",
    paragraphs: [
      "It started as a Google Sheet with one tab per procedure type, read through an Apps Script web app. It is now a static web app backed by a private Postgres schema, with server-side sessions, an audit-driven security model and automatic Drive folder creation.",
      "Staff check it between cases on a phone and review it on a desktop monitor. The questions it answers, in order of urgency: <strong>which CDs are still pending</strong>, <strong>how busy the lab has been</strong>, and <strong>where a given case's files are</strong>.",
      "Two roles share the same interface. Viewers search, filter, read analytics and open folders. Admins also add, edit and delete cases, mark CDs received, export CSV and rotate access keys. The database enforces every write; the page only decides which controls to show.",
    ],
    users: [
      { title: "Cath lab staff (Viewer)", text: "Look up a case by name, case number or admission ID, open its files, and see which CDs are outstanding." },
      { title: "Register maintainers (Admin)", text: "Record new cases, keep CD status current, fix entries, export backups and manage access." },
    ],
    table: [
      ["Project", "Master Patient Tracker"],
      ["Category", "Healthcare technology"],
      ["Domain", "Cath lab operations"],
      ["Application type", "Case register and operational dashboard"],
      ["Live URL", "drmirjamal.vercel.app (authorized access only)"],
      ["Role", "Sole developer: product design, front end, database, security, automation, testing, deployment"],
      ["Technology", "HTML, CSS, vanilla JavaScript (ES modules), PostgreSQL / PL/pgSQL on Supabase, Deno Edge Function, Google Apps Script, Vercel"],
      ["Timeline", "Oct – Nov 2026 · 14 commits"],
      ["Status", "In production, deployed from main on Vercel"],
    ],
  },

  problem: {
    intro: "A cath lab produces a steady stream of cases, and each one has loose ends: a CD that has to come back from the imaging system, files that need a home, a procedure category that will matter later for review. The first version of this tool already lived in a spreadsheet. These are the problems it had to grow out of.",
    challenges: [
      { title: "Records split by procedure type", text: "One spreadsheet tab per procedure type meant every search, count or month view had to be stitched together across tabs." },
      { title: "Pending CDs were easy to lose", text: "A CD flag in a sheet row gives no overview: nothing says how many are outstanding or which has waited longest." },
      { title: "Folder links by hand", text: "Each case's Drive folders were created and pasted manually, so names drifted and some cases had no link at all." },
      { title: "No operational view", text: "Monthly volume and the procedure mix had to be counted by hand, and counts from different tabs could disagree." },
      { title: "One key per role, checked loosely", text: "Shared keys travelled with every request and were never rate-limited, while the data is patient-identifiable." },
      { title: "Two very different screens", text: "The same register must work on a phone between procedures and on a desktop during review." },
    ],
    before: {
      title: "Before",
      caption: "Spreadsheet tab per procedure type, links pasted by hand",
      items: ["Primary PCI tab", "LM tab", "DCB tab", "Rota tab", "CTO tab", "… one tab per type"],
      notes: ["Counts per tab", "CD flag per row", "Folder links pasted manually"],
    },
    after: {
      title: "After",
      caption: "One register, one API, folders created automatically",
      items: ["Case register", "CD tracking", "Analytics", "Drive folders", "Viewer / Admin"],
      notes: ["One table, one case type column", "Every number derived from one module", "Folders created on save"],
    },
    disclaimer: "The 'before' state is taken from the project's first version: its Apps Script read every case-type tab of a Google Sheet as one case type.",
  },

  modules: [
    { id: "register", name: "Case register", icon: "table", role: "both", text: "One row per case with type, case no., patient, age, admission ID, date and CD status. Sortable columns on desktop, cards on phones, progressive loading for large registers.", how: "Search, filters and sort run in the browser over the synced data, so results repaint in tens of milliseconds." },
    { id: "types", name: "Procedure categories", icon: "layers", role: "both", text: "Case types are an ordered list stored in the database. Names are unique regardless of capitals, and a new type is created only when an admin explicitly chooses '+ New case type'.", how: "Typos can't quietly create a second 'Primary PCI'." },
    { id: "search", name: "Search", icon: "search", role: "both", text: "One field searches patient name, case no., admission ID, case type and note. Press / from anywhere to jump to it.", how: "Each record carries a pre-built lowercase search string, so typing doesn't re-scan every field." },
    { id: "cd", name: "CD status tracking", icon: "disc", role: "both", text: "Received or pending for every case, a coverage ring, the count outstanding, and the case that has waited longest. P toggles 'pending only'; phones get a Pending tab with a badge.", how: "Admins toggle CD status in one tap with an optimistic update. Cases with a physical CD can be marked 'Offline CD'." },
    { id: "monthly", name: "Monthly analytics", icon: "bars", role: "both", text: "Cases per month split by CD status over 12 months, 24 months or all time, with the monthly average. Selecting a month opens the register filtered to it.", how: "Empty months are drawn as zero, so the time axis is honest." },
    { id: "typeStats", name: "Procedure-type analytics", icon: "rank", role: "both", text: "Case types ranked by volume with their share and pending count. Selecting a type opens exactly those cases.", how: "Every chart has a table view, and totals are reconciled against all records on screen." },
    { id: "files", name: "Case files", icon: "folder", role: "both", text: "Each case links to its FILE folder in Google Drive. The case panel shows both folders, the details and the note.", how: "Links are validated as https URLs by the database." },
    { id: "cdFiles", name: "CD folder", icon: "disc", role: "both", text: "A separate CD folder link per case, created automatically unless the CD is physical ('Offline CD').", how: "The two links live in separate columns, so a case can have files before its CD arrives." },
    { id: "viewer", name: "Viewer access", icon: "eye", role: "viewer", text: "Read-only: register, analytics, search, filters, folder links, refresh, theme, shortcuts and session lock.", how: "Edit controls are never rendered for Viewers, and the database refuses every write from a Viewer session." },
    { id: "admin", name: "Admin access", icon: "key", role: "admin", text: "Everything a Viewer has, plus add / edit / delete with undo, CD toggle, CSV export, key rotation, Drive retry and a backfill for missing folders.", how: "Admin code is a separate module that only loads for Admin sessions." },
  ],

  register: {
    // Synthetic dataset for the interactive demos. Generated in the browser from a fixed seed.
    referenceDate: "2026-11-20",
    months: 24,
    count: 260,
    seed: 11,
    types: [
      ["Primary PCI", 22], ["LM", 14], ["DCB", 12], ["Others PCI", 10], ["Rota", 9], ["CTO", 8],
      ["Mini crush", 7], ["Bifurcation", 6], ["DK crush", 6], ["Hybrid", 5], ["Stent ISR after DCB", 4],
      ["Acute stent thrombosis", 3], ["Complication", 2], ["Anomalous origin", 1],
    ],
    columns: ["Type", "Case no.", "Patient", "Age", "Adm. ID", "Date", "CD", "Case files", "CD folder"],
    label: "Interactive demonstration using synthetic patient data.",
    note: "Runs entirely in this page. It never contacts the real application, and every name, ID and date is generated.",
  },

  procedures: {
    intro: "Procedure type is the first thing staff filter by, and the dimension the analytics are built on. Types are data, not code: an ordered list the admins maintain, so the register adapts to how the lab actually classifies its work.",
    liveCount: 17,
    liveCountNote: "case types configured in production (verified 25 Nov 2026)",
    demoNote: "The explorer below uses a representative synthetic set of 14 types.",
    points: [
      { title: "Stored as an ordered list", text: "<code>tracker.case_types</code> holds each name and its display position. Filters, the form and the analytics all follow that order." },
      { title: "Unique regardless of capitals", text: "A case-insensitive unique index means 'lm' and 'LM' can't coexist." },
      { title: "Created only on purpose", text: "The API rejects an unknown type unless the admin picked '+ New case type'. A typo fails loudly instead of splitting the data." },
      { title: "Drive mirrors it", text: "Each type is also a Drive folder, and changing a case's type moves its folder under the new type." },
    ],
  },

  files: {
    intro: "Every case has two kinds of files: the case documents and the CD contents. The register doesn't store files. It stores links to two Drive folders per case and keeps them in step with the record.",
    workflow: [
      { title: "Case recorded", text: "An admin adds the case. It is saved to the database first, always.", who: "Admin" },
      { title: "Folders created", text: "Drive creates <code>Case type / CASE no NAME / FILE</code> and <code>/ CD</code>. Existing folders are reused, never duplicated.", who: "Automatic" },
      { title: "Links stored", text: "The two folder links land on the case. While Drive works, the row shows 'Creating folders…'.", who: "Automatic" },
      { title: "CD status updated", text: "When the CD comes back, an admin marks it received. Pending CDs stay visible until then.", who: "Admin" },
      { title: "Files accessible", text: "Anyone signed in opens the Case files or CD folder straight from the row or case panel.", who: "Viewer & Admin" },
    ],
    rules: [
      "The case is saved before Drive is called. A Drive failure never blocks or undoes a save; admins get 'Folders failed · Retry'.",
      "A link pasted by hand is never overwritten. If both are pasted, no folders are created.",
      "Renaming a case or changing its type renames or moves its folder. Deleting a case never deletes folders.",
      "A case number matches its own folder exactly: CASE 1 never matches CASE 10.",
      "'CD link needed' off means a physical CD: only FILE is created, and the case shows 'Offline CD'.",
      "A backfill creates folders for older cases with no links, one at a time with a progress bar.",
    ],
    caveat: "The app does not upload, sync, transfer or process files or DICOM images. Access to the folders is governed by Google Drive's own sharing settings.",
    folderDemo: {
      root: "Research root",
      caseType: "LM",
      caseFolder: "CASE 12 DEMO PATIENT",
      states: [
        { id: "ok", label: "Folders ready", desc: "Both folders exist and both buttons open them." },
        { id: "pending", label: "Creating folders…", desc: "Saved; Drive is working. Buttons appear when the links arrive." },
        { id: "failed", label: "Folders failed", desc: "Drive didn't answer. The case is safe; admins see Retry." },
        { id: "offline", label: "Offline CD", desc: "Physical CD: only the FILE folder is created." },
      ],
    },
  },

  analytics: {
    intro: "The analytics view answers 'how busy have we been?' without leaving the register. Every number comes from one data module that also feeds the register, so a chart and a filtered list can never disagree.",
    features: [
      "Monthly volume split by CD received and pending: 12 months, 24 months or everything",
      "Case types ranked by volume, with share of all cases and pending count",
      "Summary tiles: busiest month, monthly average, mean age, CD coverage",
      "'At a glance': this month against last, oldest pending CDs, quick filters",
      "Selecting a month or type opens the register filtered to exactly that bar",
      "A table view for every chart; undated cases counted and reconciled",
    ],
    sampleLabel: "Sample visualization · synthetic data generated in this page",
    actual: { src: "assets/screenshots/analytics-light-1440.jpg", alt: "The real analytics view: summary tiles for busiest month, monthly average, mean age and CD coverage, above the at-a-glance panel.", caption: "Actual application analytics, running on the project's synthetic test dataset" },
  },

  access: {
    intro: "The register holds patient-identifiable data, so access has two layers: a role chosen at sign-in, and a database that checks that role on every request. Hiding a button is a convenience. The database refusing the write is the control.",
    roles: [
      {
        id: "viewer", name: "Viewer", tag: "Read-only",
        can: ["Case register, search and all filters", "Monthly and procedure-type analytics", "Case files and CD folder links", "Refresh, dark mode, keyboard shortcuts", "Lock the session"],
        cannot: ["Add, edit or delete cases", "Change CD status", "Export CSV", "Change access keys"],
      },
      {
        id: "admin", name: "Admin", tag: "Read & write",
        can: ["Everything a Viewer can do", "Add, edit and delete cases (soft delete with undo)", "Mark CD received or pending", "Create a new case type from the form", "Export the register as CSV", "Retry or backfill Drive folders", "Rotate the Viewer and Admin keys"],
        cannot: [],
      },
    ],
    enforcement: [
      { title: "Chosen at sign-in", text: "The sign-in screen asks Viewer or Admin, then the key. A key for the other role is refused." },
      { title: "Checked by the database", text: "Every request goes through one function that resolves the session's role and refuses writes from Viewer sessions." },
      { title: "Never rendered", text: "Viewers don't receive the edit controls at all, and the admin module isn't downloaded for them." },
      { title: "Least data for Drive", text: "Viewers see each case's folder links and folder status, never Drive folder IDs or error codes. Folder IDs leave the database only for the folder function." },
    ],
    shots: [
      { src: "assets/screenshots/drawer-viewer-light-1440.jpg", label: "Viewer", alt: "Case panel as a Viewer: folders, details and note with no edit controls." },
      { src: "assets/screenshots/drawer-admin-light-1440.jpg", label: "Admin", alt: "Case panel as an Admin: the same panel with Mark CD received, Edit case and Delete." },
    ],
  },

  design: {
    intro: "The interface is a calm clinical instrument: one focal point per screen, colour only where it carries meaning, and density from alignment and tabular numbers rather than boxes.",
    principles: [
      { title: "Colour is meaning", text: "Navy is ink. Teal means CD received. Amber means pending or needs attention. Red is errors and destructive actions. Everything else is neutral." },
      { title: "One focal point", text: "Cases: the CD coverage tile. Analytics: the month chart. Case panel: the patient and their CD status. Sign-in: the key field." },
      { title: "Same product for both roles", text: "Viewer and Admin see the same layout. Edit controls are absent for Viewers, not disabled." },
      { title: "Quiet motion", text: "120, 200 and 320 ms with one ease-out. Motion explains a change, nothing loops, and all of it switches off under reduced motion." },
    ],
    palette: [
      { name: "Navy (ink)", token: "--navy", light: "#0b2545", dark: "#e3ebf5" },
      { name: "CD received", token: "--ok", light: "#00705f", dark: "#4fd1bd" },
      { name: "CD pending", token: "--warn", light: "#8a5300", dark: "#f0b75a" },
      { name: "Danger", token: "--danger", light: "#b42318", dark: "#ff8f85" },
      { name: "Link", token: "--link", light: "#1d5fc4", dark: "#8dbbf7" },
      { name: "Surface", token: "--raised", light: "#ffffff", dark: "#0f1b2d" },
      { name: "Background", token: "--bg", light: "#f4f6f9", dark: "#08111e" },
      { name: "Border", token: "--border", light: "#e1e6ed", dark: "#1f3350" },
    ],
    type: { family: "Inter", detail: "One variable family with a metric-matched local fallback, so the font swap causes no layout shift. Tabular figures on every number." },
    tokens: [
      ["Space", "4 px grid: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64"],
      ["Type", "Fluid clamp() scale, 12 → 44 px"],
      ["Radius", "4 · 6 · 8 · 12 · 16 · pill"],
      ["Elevation", "Three levels: resting tile, popover, drawer"],
      ["Motion", "120 / 200 / 320 ms, one ease-out, one spring"],
    ],
  },

  drive: {
    intro: "Folder creation crosses three systems, and patient names must not leak, so each hop has one job and nothing trusts the browser for patient details.",
    actors: ["Admin browser", "Register database", "Folder function", "Apps Script", "Google Drive"],
    steps: [
      { from: 0, to: 1, title: "Save the case", text: "The case is saved through the normal API. Drive status starts as 'pending'." },
      { from: 0, to: 2, title: "Ask for folders", text: "The page calls the drive-folders Edge Function with the admin session token and the case id. No names are sent." },
      { from: 2, to: 1, title: "Begin: check and lease", text: "The database checks the admin session, loads the case from its own tables, and takes a short lease so two calls can't both create folders." },
      { from: 2, to: 3, title: "Signed request", text: "The function signs the payload with HMAC-SHA256 and posts it, with a 15-second timeout and two retries with backoff." },
      { from: 3, to: 4, title: "Create or reuse", text: "Apps Script finds or creates <code>Case type / CASE no NAME / {FILE, CD}</code>, matching existing names regardless of capitals or spacing." },
      { from: 2, to: 1, title: "Finish: store links", text: "Folder IDs and links are stored. Links pasted by hand are never overwritten. Errors are stored as short codes with no patient data." },
      { from: 1, to: 0, title: "Row updates", text: "On the next sync the row's Case files and CD folder buttons appear, or 'Folders failed · Retry' for admins." },
    ],
  },

  architecture: {
    intro: "A deliberately small architecture: static files with no build step, one database function as the entire API, and one serverless function for the part that has to talk to Google.",
    nodes: [
      { id: "vercel", label: "Vercel", sub: "Static hosting · headers", x: 20, y: 50, layer: "Hosting",
        points: ["Serves HTML, CSS and ES modules from the main branch", "Content-Security-Policy allows no inline or third-party scripts", "no-referrer, frame-deny, nosniff, permissions policy, noindex", "Development, database and test files are excluded from deployment"] },
      { id: "browser", label: "Browser app", sub: "Vanilla JS · ES modules", x: 20, y: 250, layer: "Client",
        points: ["No framework, no build step, no runtime dependencies", "Code-split: sign-in, register, charts and admin load separately", "One data module derives every filter, total and chart series", "Holds a session token, never the access key"] },
      { id: "rpc", label: "public.tracker_api", sub: "Supabase RPC endpoint", x: 310, y: 250, layer: "API",
        points: ["The only database object the site can call", "A thin pass-through with no privileges of its own", "The publishable client key alone can read nothing"] },
      { id: "api", label: "tracker.api", sub: "PL/pgSQL · business rules", x: 590, y: 250, layer: "API",
        points: ["Login, logout, list, add, update, set CD, delete, restore, change key", "Resolves the session's role on every call", "Validates links, ages, dates and note length", "Optimistic concurrency: refuses an edit if someone else changed the record", "Runs as a dedicated low-privilege owner role"] },
      { id: "db", label: "tracker schema", sub: "PostgreSQL tables", x: 870, y: 250, layer: "Data",
        points: ["Cases, case types, access keys, sessions, sign-in attempts and lockouts", "Not exposed by the REST API; row-level security on every table", "Soft delete keeps removed cases restorable"] },
      { id: "edge", label: "drive-folders", sub: "Edge Function · Deno", x: 310, y: 450, layer: "Automation",
        points: ["Accepts an admin session token and a case id only", "Builds the payload from the database, never the browser", "HMAC-SHA256 signed requests, timeout and retries", "Same core module runs in production and in local tests"] },
      { id: "gas", label: "Apps Script", sub: "Google webhook", x: 590, y: 450, layer: "Automation",
        points: ["Verifies the signature before doing anything", "Creates or reuses the case-type, case, FILE and CD folders", "Never deletes or trashes anything", "Returns short error codes only"] },
      { id: "drive", label: "Google Drive", sub: "Case & CD folders", x: 870, y: 450, layer: "Files",
        points: ["Holds the actual files; the register stores links", "Folder sharing is managed in Drive itself"] },
      { id: "dev", label: "Dev harness", sub: "PGlite · Playwright", x: 590, y: 50, layer: "Tooling", dashed: true,
        points: ["Runs the real schema and migrations in an in-process Postgres", "Seeded with invented cases; never contacts production", "Simulates outages, latency and Drive failures", "Serves the site with the production security headers"] },
    ],
    edges: [
      // Nodes are 200 × 88. Edges without a path are drawn straight between facing sides.
      { from: "vercel", to: "browser", label: "static files" },
      { from: "browser", to: "rpc", label: "RPC + token" },
      { from: "rpc", to: "api", label: "" },
      { from: "api", to: "db", label: "" },
      { from: "browser", to: "edge", label: "admin token + case id", path: "M120 338 V494 H310", labelAt: [215, 484, "middle"] },
      { from: "edge", to: "db", label: "begin / finish", path: "M410 450 V410 H970 V338", labelAt: [690, 402, "middle"] },
      { from: "edge", to: "gas", label: "signed POST" },
      { from: "gas", to: "drive", label: "" },
      { from: "browser", to: "drive", label: "user opens folder links", path: "M90 338 V572 H970 V538", labelAt: [530, 564, "middle"] },
      { from: "dev", to: "api", label: "same SQL, synthetic data", dashed: true, path: "M690 138 V250", labelAt: [698, 198, "start"] },
    ],
    loading: [
      ["Sign-in", "15.9 KB gzip", "Before the key is accepted"],
      ["Register", "28.8 KB gzip", "After sign-in"],
      ["Charts", "10.7 KB gzip", "First visit to analytics"],
      ["Admin tools", "9.3 KB gzip", "Admin sessions only"],
    ],
  },

  database: {
    intro: "Seven tables in a private schema. Patient data sits in one table, and the rest serve access control. Nothing is reachable through the REST API: every read and write goes through the API function, so the functions are the policy.",
    entities: [
      { name: "cases", kind: "core", note: "One row per procedure case", cols: [
        ["id", "bigint · identity", "pk"], ["case_type", "text", "→ case_types.name"], ["case_no", "text"], ["name", "text · not blank"],
        ["adm_id", "text"], ["age", "numeric · 0–150"], ["date", "date"], ["cd", "boolean"], ["cd_offline", "boolean"],
        ["file", "text · https only"], ["cd_file", "text · https only"], ["note", "text · ≤ 2000"],
        ["drive_status", "pending | ok | failed"], ["drive_*", "folder ids, lease, error code"], ["deleted_at", "soft delete"], ["created_at / updated_at", "timestamptz"] ] },
      { name: "case_types", kind: "core", note: "Ordered list of procedure types", cols: [
        ["id", "bigint · identity", "pk"], ["name", "text · 1–50 · unique (any case)"], ["position", "integer"] ] },
      { name: "access_keys", kind: "access", note: "One bcrypt hash per role", cols: [
        ["role", "admin | viewer", "pk"], ["key_hash", "bcrypt"], ["updated_at", "timestamptz"] ] },
      { name: "sessions", kind: "access", note: "Server-side sessions", cols: [
        ["token_hash", "bytea · unique"], ["role", "admin | viewer"], ["expires_at / last_seen", "timestamptz"], ["revoked_at", "timestamptz"] ] },
      { name: "login_attempts", kind: "access", note: "Sign-in outcomes for throttling", cols: [
        ["role", "text"], ["ip_hash", "peppered hash"], ["ok", "boolean"], ["at", "timestamptz"] ] },
      { name: "login_blocks", kind: "access", note: "Active lockouts", cols: [
        ["scope", "ip or role", "pk"], ["strikes", "integer"], ["blocked_until", "timestamptz"] ] },
      { name: "settings", kind: "access", note: "Internal configuration", cols: [["k", "text", "pk"], ["v", "text"]] },
    ],
    relations: [
      "<code>cases.case_type</code> → <code>case_types.name</code>: a logical link checked by the API with a case-insensitive match, not a foreign-key constraint.",
      "<code>sessions.role</code> → <code>access_keys.role</code>: changing a key revokes every session that used it.",
      "Drive columns are written only by the folder function's begin / finish calls, never by the general API.",
    ],
  },

  security: {
    intro: "This is a register of real patients, so security was treated as a feature with its own audit, against OWASP ASVS 4.0 Level 2, and a hardening phase that followed it.",
    controls: [
      { title: "Key exchanged once", text: "Sign-in sends the key once. The server checks it with bcrypt (cost 12) and returns a random session token; only the token's hash is stored, and the tab never keeps the key." },
      { title: "Sessions expire", text: "Server sessions end after a fixed lifetime or a period with no requests, and the page locks itself after 15 idle minutes with a one-minute warning." },
      { title: "Guessing is throttled", text: "Repeated wrong keys pause sign-in from that address with growing lockouts, and a role-wide cool-down limits guessing spread across many addresses. Admins see recent failed attempts when they sign in." },
      { title: "Role enforced in the database", text: "One function is the whole API. It resolves the role on every request and refuses writes from Viewer sessions." },
      { title: "Walled off", text: "Privileged code runs as a dedicated owner role that can touch the register's schema and nothing else in the database project." },
      { title: "Lock ends it everywhere", text: "Lock, idle lock and key rotation end the session on the server and clear the tab's storage and history." },
      { title: "Soft delete and undo", text: "Deleting a case hides it from the register but keeps it recoverable. Optimistic checks stop two people overwriting each other's edits." },
      { title: "Hardened delivery", text: "Strict Content-Security-Policy with no inline or third-party scripts, no-referrer, frame-deny, nosniff, and noindex. CSV exports neutralise spreadsheet formulas." },
      { title: "No patient data in logs", text: "Folder automation logs an action, a case id and a short error code. Patient names exist only inside the signed payload." },
    ],
    never: [
      "No patient data, keys or credentials in the code or this case study",
      "No screenshots of real records: every image uses invented test data",
      "No private Drive links or folder names",
      "No production access from development: the harness runs its own database",
    ],
    disclaimer: "Master Patient Tracker is a record-keeping and operational tracking tool. It does not diagnose, recommend treatment or support clinical decisions. No HIPAA or other regulatory certification is claimed.",
  },

  session: {
    intro: "Small interaction details decide whether staff trust a tool between procedures.",
    shortcuts: [
      ["/", "Search"], ["R", "Sync and clear filters"], ["P", "CD pending only"], ["A", "Switch view"],
      ["T", "Theme"], ["N", "New case (Admin)"], ["↑ ↓", "Move between rows"], ["J K", "Next / previous case"],
      ["Esc", "Close or clear"], ["?", "All shortcuts"],
    ],
    behaviours: [
      { title: "Background sync", text: "Re-syncs every 60 seconds, when the tab returns to view, and when the connection comes back. It pauses while a panel or dialog is open so nothing moves under the reader." },
      { title: "Stale, not blank", text: "A failed refresh keeps the last data with its timestamp and a retry, instead of an empty screen." },
      { title: "Back means back", text: "Closing a case with Back or Esc returns to the same filters, scroll position and row." },
      { title: "Theme before paint", text: "Light or dark follows the system until changed, is remembered, and is applied before the first paint, with no flash." },
    ],
    lockDemo: { seconds: 15, warnAt: 4, scaleNote: "Demo timing: 15 seconds stands in for the real 15 minutes." },
  },

  responsive: {
    intro: "Phones get a different register, not a squeezed one. The layout was checked at every width from 320 to 2560 pixels in both themes, with automated checks for sideways scrolling.",
    points: [
      "Table at 768 px and wider; cards below that, each with its folder buttons",
      "Filters move into a bottom sheet with an active-filter count",
      "A bottom tab bar with Cases, Pending (with a badge) and Analytics",
      "Summary tiles become a swipeable row",
      "16 px input text on touch screens to stop iOS zooming",
      "The case panel becomes a full-height sheet",
    ],
    devices: [
      { id: "desktop", label: "Desktop", width: "1440 px", light: "assets/screenshots/cases-light-1440.jpg", dark: "assets/screenshots/cases-dark-1440.jpg" },
      { id: "tablet", label: "Tablet", width: "820 px", light: "assets/screenshots/cases-light-820.jpg", dark: "assets/screenshots/cases-dark-820.jpg" },
      { id: "phone", label: "Phone", width: "390 px", light: "assets/screenshots/cases-light-390.jpg", dark: "assets/screenshots/cases-dark-390.jpg" },
    ],
  },

  timeline: [
    { date: "11 Oct 2026", title: "First version", text: "A single-page app over a Google Sheet, through an Apps Script web app that read each procedure-type tab as a case type. Viewer and Admin pages." },
    { date: "16 Oct 2026", title: "Moved to Postgres", text: "A private Supabase schema, one API function and bcrypt-hashed keys, while keeping the same request shape so the front end barely changed." },
    { date: "16 – 24 Oct 2026", title: "Iteration in use", text: "Interface refinements while the register was in daily use, then a home-screen manifest and icons." },
    { date: "24 Nov 2026", title: "Modular rewrite", text: "19 native ES modules with code splitting, Vercel security headers, and a local harness with unit and end-to-end tests on synthetic data. Analytics charts and a motion layer followed the same day." },
    { date: "24 Nov 2026", title: "Security audit", text: "A structured review against OWASP ASVS 4.0 Level 2, using code review and metadata-only checks against the live database. It set the next phase's priorities." },
    { date: "25 Nov 2026", title: "Hardening, redesign, Drive automation", text: "Server sessions, throttled sign-in, soft delete with undo, the redesigned interface, and automatic Drive folders through an Edge Function and Apps Script." },
    { date: "25 Nov 2026", title: "Offline CDs", text: "A 'CD link needed' switch for physical CDs: only the FILE folder is created, and the case is marked Offline CD." },
  ],

  challenges: [
    { title: "Organizing clinical case information", problem: "Cases were spread across one spreadsheet tab per procedure type, so every search and count had to be stitched together.", investigation: "The tabs shared the same columns. Only the tab name differed, and it was really a field.", decision: "One cases table with a case-type column, and one pure data module that derives every filter, total and chart series.", implementation: "<code>tracker.cases</code> plus <code>js/data.js</code>: normalize, filter, sort, stats, month and type series, CSV. The same file runs in the browser and in Node tests.", result: "The dashboard, the charts and the register come from the same functions, and totals are reconciled on screen." },
    { title: "Managing procedure categories", problem: "Free-text categories drift: 'LM', 'lm' and 'L M' become three types.", investigation: "Types change rarely, but new ones do appear, so a hard-coded list wasn't an option.", decision: "Types become an ordered table with case-insensitive uniqueness, and are created only on explicit request.", implementation: "<code>tracker.resolve_type</code> normalises whitespace, matches existing names regardless of capitals, and refuses unknown names unless '+ New case type' was chosen.", result: "17 production types stay clean, and filters and charts follow the order the team set." },
    { title: "Tracking CD availability", problem: "A CD flag per row says nothing about how many are outstanding or which is overdue.", investigation: "Staff need the pending list more often than any other view.", decision: "Make 'pending' the focal point: a coverage ring, the count, the longest-waiting case, a one-key filter and a phone tab with a badge.", implementation: "Derived from the same stats function. Admins toggle CD status optimistically; physical CDs get an explicit 'Offline CD' state.", result: "Pending CDs are one tap or one key away from anywhere in the app." },
    { title: "Linking external clinical files", problem: "Creating and pasting two Drive folder links per case by hand was slow and inconsistent.", investigation: "Drive work can fail or time out, and it handles patient names, so the browser must not be trusted to supply them.", decision: "Save first, create folders afterwards. The database builds the payload, and a signed webhook does the Drive work.", implementation: "An Edge Function calls <code>drive_begin</code> (session check, lease), posts an HMAC-signed payload to Apps Script with retries, then <code>drive_finish</code> stores the links. Pasted links win; there's a backfill for older cases.", result: "Folders appear automatically with consistent names. A Drive outage never loses a case, and a retry fixes it." },
    { title: "Providing different access modes", problem: "The first version sent the raw key with every request and had no rate limiting.", investigation: "The security audit rated shared bearer keys and unthrottled guessing as high-severity for patient data.", decision: "Exchange the key once for a server session, throttle failures, and enforce the role inside the database.", implementation: "Login returns a random token whose hash is stored. Sessions expire, lockouts are recorded per address and per role, and key rotation revokes sessions.", result: "Viewer writes are refused by the database, the tab never holds the key, and guessing is slowed to impractical rates." },
    { title: "Presenting operational analytics", problem: "Monthly charts that skip empty months, or that silently drop undated cases, mislead.", investigation: "Real registers have gaps and undated rows.", decision: "Honest axes and visible reconciliation.", implementation: "<code>monthSeries</code> fills empty months with zero and counts undated cases separately. Each chart has a table view and a 'showing N of M' line, and selecting a bar opens the matching register.", result: "Every figure can be traced to the exact cases behind it." },
    { title: "Making a clinical interface usable", problem: "One register has to work on a phone between procedures and on a desktop during review.", investigation: "The design audit found that phones needed different structure, not just smaller type.", decision: "Cards and a bottom sheet on phones, a table with keyboard control on desktop, and the same data underneath.", implementation: "Breakpoint-specific register rendering, a bottom tab bar, restorable scroll and filter state, shortcuts, reduced-motion support, and a contrast script that checks every text pair in both themes.", result: "Automated checks show no sideways scrolling from 320 to 2560 px, and the sign-in and case panel pass axe accessibility checks in both themes." },
  ],

  quality: {
    intro: "Measured with the project's own tooling on synthetic data, 25 Nov 2026.",
    metrics: [
      { value: "70 / 70", label: "unit tests pass", sub: "Data logic, API client, database rules, Drive automation (node:test)" },
      { value: "65 / 65", label: "end-to-end checks pass", sub: "Real browser against the real schema (Chromium)" },
      { value: "65 / 65", label: "same checks in WebKit", sub: "The Safari engine, run separately" },
      { value: "15.9 KB", label: "gzip JS before sign-in", sub: "Register, charts and admin code load later" },
      { value: "61–81 ms", label: "search to results painted", sub: "5,000 synthetic cases, measured per keystroke" },
      { value: "AA", label: "contrast on every text pair", sub: "Both themes, checked by script" },
    ],
    checks: [
      "Build check: no dev, test or backend files deployed; no secrets or service keys; no inline scripts; no console logging",
      "Contrast script: every text and chart colour pair in light and dark",
      "axe accessibility checks on sign-in and the case panel, light and dark",
      "Layout checks at 360, 768 and 1440 px in both themes: no sideways scroll",
      "Reduced motion: no animation, controls usable immediately",
      "Failure drills: API down, network errors, stale data, Drive webhook down or misconfigured",
    ],
    perf: [
      ["Sign-in to first rows", "393 ms", "5,000 cases, includes the local server"],
      ["Search keystroke → results painted", "61–81 ms", "five successive keystrokes"],
      ["Case-type filter → results painted", "66 ms", ""],
      ["Open analytics (charts load on demand)", "196 ms", ""],
      ["Rows in the DOM", "150", "progressive 'Show more' instead of 5,000 rows"],
    ],
    lighthouse: "Lighthouse was not run against the live app: it sits behind sign-in and holds real patient data.",
  },

  gallery: [
    { src: "assets/screenshots/cases-light-1440.jpg", title: "Case register", caption: "Summary tiles above the sortable register (desktop, light)." },
    { src: "assets/screenshots/filtered-light-1440.jpg", title: "Filtered register", caption: "Primary PCI with CD pending: removable chips and a live match count." },
    { src: "assets/screenshots/drawer-viewer-light-1440.jpg", title: "Case panel", caption: "Both folders, details and note. J / K step through matches." },
    { src: "assets/screenshots/analytics-light-1440-full.jpg", title: "Analytics", caption: "Monthly volume by CD status and case types ranked by volume.", tall: true },
    { src: "assets/screenshots/cases-dark-1440.jpg", title: "Dark mode", caption: "A designed dark theme with its own surfaces and chart steps." },
    { src: "assets/screenshots/drawer-admin-light-1440.jpg", title: "Admin case panel", caption: "CD toggle, edit and delete appear only for Admin sessions." },
    { src: "assets/screenshots/form-admin-light-1440.jpg", title: "New case form", caption: "Suggested case no., 'CD link needed', and folders created automatically." },
    { src: "assets/screenshots/shortcuts-light-1440.jpg", title: "Keyboard shortcuts", caption: "Every common action is one key away on desktop." },
    { src: "assets/screenshots/login-light-1440.jpg", title: "Sign-in", caption: "Choose Viewer or Admin, then the key." },
    { src: "assets/screenshots/locked-light-1440.jpg", title: "Session locked", caption: "Lock ends the session on the server and clears the tab." },
    { src: "assets/screenshots/filter-sheet-light-390.jpg", title: "Phone filters", caption: "Filters in a bottom sheet on phones." },
    { src: "assets/screenshots/analytics-dark-390.jpg", title: "Phone analytics", caption: "Analytics on a phone, dark theme." },
  ],
  gallerySyntheticNote: "Every screenshot shows invented records from the project's test harness. No real patient appears on this page.",

  contribution: {
    intro: "A one-person project: every commit in the repository history, from the first spreadsheet-backed version to the hardened production system.",
    areas: [
      { title: "Product & workflow design", items: ["Register structure around cath lab workflow", "CD pending as the focal metric", "Viewer / Admin responsibilities"] },
      { title: "Front end", items: ["19 vanilla ES modules, no framework", "Register, filters, case panel, forms", "SVG charts with table views", "Design tokens, light and dark themes, motion layer"] },
      { title: "Back end & data", items: ["PostgreSQL schema and migrations", "PL/pgSQL API with role enforcement", "Sessions, throttling, soft delete"] },
      { title: "Integration", items: ["Deno Edge Function with signed webhooks", "Google Apps Script Drive automation", "Backfill and retry flows"] },
      { title: "Security", items: ["Audit against OWASP ASVS 4.0 Level 2", "CSP and security headers", "Least-privilege database role"] },
      { title: "Quality & delivery", items: ["Local harness with in-process Postgres", "Unit, end-to-end, contrast and accessibility checks", "Vercel deployment"] },
    ],
    thirdParty: "Supabase (managed Postgres and Edge Functions), Vercel (hosting), Google Drive and Apps Script (file storage and automation), and the Inter typeface are third-party services and assets. Test tooling: PGlite, Playwright, axe-core.",
  },

  outcomes: {
    items: [
      { title: "Centralized register", text: "Every case type in one table, searchable by name, case no., admission ID, type or note." },
      { title: "CD visibility", text: "Pending CDs counted, ranked by wait and one tap away." },
      { title: "Organized files", text: "Two Drive folders per case, created and named consistently, without manual pasting." },
      { title: "Operational view", text: "Monthly volume and procedure mix with traceable numbers." },
      { title: "Controlled access", text: "Viewer and Admin separated by the database, with sessions, throttling and lock." },
      { title: "Maintainable system", text: "No build step, 70 unit tests, a full end-to-end suite and documentation in the repository." },
    ],
    scopeNote: "No patient volumes, clinical outcomes or efficiency gains are reported: the register's data is confidential and no before/after measurement was made.",
  },

  closing: {
    title: "Bringing structure, visibility and accessibility to clinical case management.",
    text: "The live application requires an authorized Viewer or Admin key. The source is private because the project handles patient data.",
  },
};
