/* NSU SC case study: ALL content lives here. script.js only renders it.
 *
 * Rules for editing:
 *  - Every number carries an "asOf" date. Sources for each claim are listed in README.md.
 *  - confirm: "..." marks a fact the owner has not confirmed yet. The page shows it as a
 *    visible "TO CONFIRM" tag until the value is resolved and the key is removed.
 *  - An empty link ("") hides its button.
 *  - ready: false keeps a section out of the page (it is listed in the contents as "next build").
 */
window.CASE_STUDY = {
  meta: {
    title: "NSU SC website: case study by MD Raja Mia Raj",
    author: "MD RAJA MIA RAJ",
    year: "2026",
  },

  links: {
    live: "https://nsusc.org",
    portfolio: "https://mrrajamiaraj.github.io/#projects",
    next: { title: "MediMatrix", url: "../medimatrix/" },
    source: "https://github.com/mrrajamiaraj/nsu-sc-website",
  },

  // Programme running order. Order, contents labels and headings all come from here.
  sections: [
    { id: "cover", num: "01", nav: "Cover", title: "NSU SC", ready: true },
    { id: "glance", num: "02", nav: "At a glance", kicker: "Team sheet", title: "At a glance", ready: true },
    { id: "scoreboard", num: "03", nav: "Scoreboard", kicker: "Proof", title: "Scoreboard", ready: true },
    { id: "problem", num: "04", nav: "The problem", kicker: "The brief", title: "The problem", ready: true },
    { id: "decision", num: "05", nav: "The decision", kicker: "Architecture decision", title: "No always-on server", ready: true },
    { id: "tour", num: "06", nav: "Public site tour", kicker: "Home ground", title: "The public site", ready: true },
    { id: "hands-on", num: "07", nav: "Team pages, hands on", kicker: "Try it", title: "Team pages, hands on", ready: true },
    { id: "control-room", num: "08", nav: "The Control Room", kicker: "Admin CMS", title: "The Control Room", ready: true },
    { id: "permissions", num: "09", nav: "Who can do what", kicker: "Permissions", title: "Who can do what", ready: true },
    { id: "launch", num: "10", nav: "Launch Night", kicker: "Kick-off", title: "Launch Night", ready: true },
    { id: "architecture", num: "11", nav: "Architecture", kicker: "How it fits together", title: "Architecture", ready: true },
    { id: "lifecycle", num: "12", nav: "Request lifecycle", kicker: "One request, step by step", title: "An admin edits a team", ready: true },
    { id: "data-model", num: "13", nav: "Data model", kicker: "Postgres", title: "Data model", ready: true },
    { id: "security", num: "14", nav: "Security", kicker: "Defence in depth", title: "Security", ready: true },
    { id: "backups", num: "15", nav: "Backups", kicker: "Never lose the club's data", title: "Backups", ready: true },
    { id: "performance", num: "16", nav: "Performance", kicker: "Speed pass", title: "Performance", ready: true },
    { id: "responsive", num: "17", nav: "Responsive and accessible", kicker: "Every width, every visitor", title: "Responsive and accessible", ready: true },
    { id: "quality", num: "18", nav: "Quality and CI", kicker: "Four workflows", title: "Quality and CI", ready: true },
    { id: "process", num: "19", nav: "Process", kicker: "The season", title: "Process", ready: true },
    { id: "hard-problems", num: "20", nav: "Hard problems", kicker: "Problem, decision, result", title: "Hard problems", ready: true },
    { id: "role", num: "21", nav: "My role", kicker: "Who did what", title: "My role", ready: true },
    { id: "outcomes", num: "22", nav: "Outcomes", kicker: "Delivered", title: "Outcomes", ready: true },
    { id: "gallery", num: "23", nav: "Gallery", kicker: "Public pages", title: "Gallery", ready: true },
    { id: "closing", num: "24", nav: "Full time", kicker: "Full time", title: "Full time", ready: true },
  ],

  // 01 COVER --------------------------------------------------------------------------
  cover: {
    masthead: ["Case study", "nsusc.org", "2026"],
    kicker: "NSU Games & Sports Club · North South University, Dhaka",
    wordmark: "NSU SC",
    srTitle: " website: a case study",
    line: "The club's home on the web, and the room it's run from.",
    sheet: [
      { label: "Category", value: "Club website and content platform (CMS)" },
      { label: "My role", value: "Design and full-stack development" },
      { label: "Year", value: "2026" },
      { label: "Status", stamp: "live", value: "Live at nsusc.org" },
    ],
    stage: {
      desktop: {
        url: "nsusc.org",
        // {theme} is replaced with "light" or "dark" to follow the page theme.
        srcset: [
          { src: "assets/screenshots/home-834-{theme}.webp", w: 834 },
          { src: "assets/screenshots/home-1440-{theme}.webp", w: 1440 },
        ],
        width: 1440,
        height: 900,
        alt: "The nsusc.org homepage on a desktop: the club name over a slanted wall of match photos, with Join the club and See what's on buttons.",
      },
      phone: {
        src: "assets/screenshots/home-390-{theme}.webp",
        width: 390,
        height: 844,
        alt: "The same homepage on a phone, with the menu button at the top and full-width buttons.",
      },
      caption: "The live homepage, captured at 1440 px and 390 px on 23 Dec 2026. It follows this page's theme.",
    },
    film: {
      title: "From the club film",
      name: "THE FULL 90",
      note: "The same pages switching from night to day, cut from the club film. A 7.5-second muted loop; it stops after three plays.",
      poster: "assets/video/loop-night-day-poster.webp",
      sources: [
        { src: "assets/video/loop-night-day.webm", type: "video/webm" },
        { src: "assets/video/loop-night-day.mp4", type: "video/mp4" },
      ],
      width: 960,
      height: 540,
      label: "Muted loop from the club film: four site pages flip from the dark theme to the light theme and back.",
      plays: 3,
      full: "", // link to the full film; the button stays hidden until it is set
    },
  },

  // 03 SCOREBOARD ---------------------------------------------------------------------
  scoreboard: {
    deck: "Counted from the repository and the test reports. Every number carries the date it was counted.",
    boardTitle: "Scoreboard",
    boardStatus: "Main branch · full time 18 Dec 2026",
    cells: [
      {
        value: [217],
        label: "Commits on main",
        detail: "29 Jul to 18 Dec 2026",
        asOf: "As of 18 Dec 2026",
      },
      {
        prefix: "About",
        value: [51600],
        label: "Lines of TypeScript",
        detail: "across 550 files",
        asOf: "As of 18 Dec 2026",
      },
      {
        value: [44],
        label: "SQL migrations",
        detail: "schema, RLS policies and functions, in order",
        asOf: "As of 18 Dec 2026",
      },
      {
        value: [52],
        label: "Admin pages",
        detail: "in the Control Room",
        asOf: "As of 18 Dec 2026",
      },
      {
        value: [0],
        label: "Pages with sideways scroll",
        detail: "at 19 widths, 320 to 2560 px",
        asOf: "As of 29 Nov 2026",
        measured: true,
      },
      {
        value: [8, 12],
        joiner: "+",
        label: "Encrypted backups kept",
        detail: "8 weekly + 12 monthly, made every week",
        asOf: "In place since 1 Dec 2026",
      },
    ],
    method: {
      summary: "How each number was counted",
      items: [
        ["Commits", "Every commit on the main branch, counted with git (first commit 29 Jul 2026, last 18 Dec 2026)."],
        ["TypeScript", "Physical lines (comments and blank lines included) in the .ts and .tsx files tracked by git."],
        ["Migrations", "Files in supabase/migrations."],
        ["Admin pages", "page.tsx files under app/admin, the Control Room's routes."],
        ["Sideways scroll", "The responsive report of 29 Nov 2026: every public page loaded in Chromium at 19 widths (266 page loads), on emulated devices."],
        ["Backups", "The backup workflow and docs/BACKUP-RESTORE.md: a run every Sunday, the last 8 weekly and 12 monthly kept."],
      ],
    },
  },

  // 11 ARCHITECTURE -------------------------------------------------------------------
  architecture: {
    deck: "Eight parts and no always-on server of my own. Select a part to see what it's responsible for; its links light up.",
    // Bands behind the map, like the thirds of a pitch: top edge in % for each layout.
    zones: [
      { id: "clients", label: "Clients", wide: 0, tall: 0 },
      { id: "edge", label: "Edge · Vercel hnd1", wide: 25, tall: 20 },
      { id: "services", label: "Managed services", wide: 54, tall: 41 },
      { id: "automation", label: "Automation", wide: 79, tall: 81 },
    ],
    // pos: centre of the node in % of the map, for the wide (desktop) and tall (phone) layouts.
    nodes: [
      {
        id: "visitor",
        n: 1,
        name: "Visitor browser",
        where: "Phones and laptops",
        wide: [24, 12],
        tall: [27, 7],
        does: [
          "Gets static public pages, refreshed on demand by tag when an admin publishes.",
          "The hero is painted from the server's HTML, so the first view doesn't wait for JavaScript.",
        ],
      },
      {
        id: "admin",
        n: 2,
        name: "Admin browser",
        where: "The Control Room",
        wide: [76, 12],
        tall: [73, 7],
        does: ["Runs the Control Room: the CMS the committee uses to edit the site without a developer."],
      },
      {
        id: "next",
        n: 3,
        name: "Next.js on Vercel",
        where: "Region hnd1",
        wide: [50, 40],
        tall: [50, 30],
        does: [
          "Middleware checks the session.",
          "Server Actions handle every admin form; each one checks access again.",
          "Route handlers for congratulations, claps, launch state, preview and calendar, CSP reports, and the admin session and confirm steps.",
        ],
      },
      {
        id: "auth",
        n: 4,
        name: "Supabase Auth",
        where: "Managed service",
        wide: [33, 66],
        tall: [17, 50],
        does: [
          "Password plus an authenticator-app code (TOTP, assurance level aal2) for admins.",
          "Public sign-ups are off: new admins request access or are invited.",
        ],
      },
      {
        id: "postgres",
        n: 5,
        name: "Postgres + RLS",
        where: "Supabase",
        wide: [58, 66],
        tall: [27, 70],
        does: [
          "Row-level security: anyone can read public rows, only admins can write.",
          "Members' contact details live in a separate, admin-only table.",
          "Server-side login lockout, the audit log, revisions and rate limits.",
        ],
      },
      {
        id: "r2",
        n: 6,
        name: "Cloudflare R2",
        where: "Object storage",
        wide: [85, 66],
        tall: [73, 70],
        does: [
          "Media is served from media.nsusc.org and written through the S3 API.",
          "Pre-made image sizes, cut with sharp, sit behind a custom next/image loader.",
          "A separate private bucket holds the backups.",
        ],
      },
      {
        id: "turnstile",
        n: 7,
        name: "Cloudflare Turnstile",
        where: "Bot check",
        wide: [10, 66],
        tall: [83, 50],
        does: ["Bot protection on the admin sign-in form."],
      },
      {
        id: "actions",
        n: 8,
        name: "GitHub Actions",
        where: "CI and schedules",
        wide: [71, 86],
        tall: [50, 89],
        does: ["Runs the CI checks on every pull request.", "Makes the weekly encrypted backup."],
      },
    ],
    links: [
      { from: "visitor", to: "next", label: "Public pages, static and refreshed by tag" },
      { from: "admin", to: "next", label: "Control Room pages and Server Actions" },
      { from: "next", to: "auth", label: "Sessions: password plus authenticator code" },
      { from: "next", to: "postgres", label: "Reads and writes under RLS" },
      { from: "next", to: "r2", label: "Photo uploads through the S3 API" },
      { from: "next", to: "turnstile", label: "Sign-in bot check" },
      { from: "actions", to: "postgres", label: "Weekly dump with a read-only role" },
      { from: "actions", to: "r2", label: "Encrypted backups to the private bucket" },
    ],
    defaultNode: "next",
    tableSummary: "Read the map as a table",
    status: "Every part shown is in production.",
  },
  // 02 AT A GLANCE ---------------------------------------------------------------------
  glance: {
    deck: "The project on one sheet, the way a programme lists the line-up.",
    rows: [
      { label: "Project", value: "NSU SC website and content platform" },
      { label: "Club", value: "NSU Games & Sports Club, North South University, Dhaka" },
      { label: "Type", value: "Public club website and a multi-admin CMS, the Control Room" },
      { label: "My role", value: "Design and full-stack development" },
      { label: "Stack", chips: ["Next.js 15.5", "React 19", "TypeScript", "Supabase", "Cloudflare R2", "Vercel"] },
      { label: "Timeline", value: "29 Jul – 18 Dec 2026, on the main branch" },
      { label: "Status", stamp: "live", value: "Live at nsusc.org; launched at the club AGM on 19 Dec 2026" },
      { label: "Users", value: "Visitors, members, alumni and sponsors; a rotating student committee of admins" },
    ],
  },

  // 04 THE PROBLEM ---------------------------------------------------------------------
  problem: {
    deck: "Six constraints shaped every decision. The notes in the margin say why each one mattered.",
    items: [
      {
        title: "A rotating committee",
        text: "The club is run by students, and the committee changes. Whoever runs it next year must be able to edit everything without a developer.",
        note: "If only a developer can change the site, it goes stale the year the committee changes.",
      },
      {
        title: "A near-zero budget",
        text: "The domain is the only fixed cost.",
        note: "Anything that needed a monthly bill was out, so every service had to fit that.",
      },
      {
        title: "A formal SRS anyway",
        text: "99.5% uptime, pages under 3 seconds, daily backups, admin login with inactivity timeout and lockout, full content management for events, teams, players and members, image storage, audit logging, and no WordPress or off-the-shelf CMS.",
        note: "A small budget didn't lower the bar. Every line of the SRS still had to hold.",
      },
      {
        title: "Members' personal data",
        text: "Phone numbers and emails must never reach public pages.",
        note: "One leaked number costs the club more trust than any feature earns.",
      },
      {
        title: "Phones first",
        text: "Visitors arrive mostly on phones, on Bangladeshi mobile networks.",
        note: "So speed is measured on a slowed-down phone, not on a laptop.",
      },
      {
        title: "Nine sports, many pages",
        text: "Many squads, many event series and seasons, each needing its own pages.",
        note: "Pages have to come from data the committee edits, not be made by hand one by one.",
      },
    ],
  },

  // 05 THE DECISION --------------------------------------------------------------------
  decision: {
    deck: "Why there is no always-on server of my own.",
    problem: "Free backend hosts sleep and take 30 to 60 seconds to wake up. A visitor waiting a minute fails the SRS's 3-second page and 99.5% uptime targets.",
    answer: "So the site runs on a Backend-as-a-Service plus edge hosting and object storage: nothing of mine has to stay awake.",
    rows: [
      { part: "Database, auth, realtime", choice: "Supabase", why: "Postgres, Auth and Realtime as one managed service.", verdict: "chosen" },
      { part: "Hosting", choice: "Vercel", why: "Edge hosting for the Next.js app.", verdict: "chosen" },
      { part: "Images and files", choice: "Cloudflare R2", why: "Object storage with no egress fees.", verdict: "chosen" },
      { part: "Database alternative", choice: "Neon", why: "Evaluated as a Postgres alternative.", verdict: "evaluated" },
      { part: "Document database", choice: "MongoDB", why: "Rejected: the club's data is relational (squads, players, seasons, panels).", verdict: "rejected" },
      { part: "Always-on server", choice: "Free backend host", why: "Rejected: sleeps, then a 30–60 second cold start.", verdict: "rejected" },
    ],
  },

  // 06 PUBLIC SITE TOUR ----------------------------------------------------------------
  tour: {
    deck: "Every public page, captured from the live site. Pick a page and a device; the screenshots follow this page's theme.",
    captured: "Captured from nsusc.org on 23 Dec 2026",
    devices: [
      { id: "desktop", label: "Desktop", w: 1440, h: 900 },
      { id: "tablet", label: "Tablet", w: 834, h: 1112 },
      { id: "phone", label: "Phone", w: 390, h: 844 },
    ],
    pages: [
      { key: "home", label: "Home", route: "/", text: "The club clock, the teams orbit and the latest results.", sub: "The hero is painted straight from the server's HTML." },
      { key: "about", label: "About", route: "/about", text: "The club reel: the club's history on film, with portraits of the panel.", sub: "With a sound toggle." },
      { key: "teams", label: "Teams", route: "/teams", text: "An orbit of nine sports, from football to chess and carrom.", sub: "Pick a sport and its squads open." },
      { key: "team", label: "Team page", route: "/teams/football-men", text: "A photo hero, a squad board scoreboard, the squad photo, a formation board, the dugout, officials and a line-up stage.", sub: "" },
      { key: "events", label: "Events", route: "/events", text: "A poster wall and a stadium calendar.", sub: "Series and seasons, each with its own pages." },
      { key: "season", label: "Season page", route: "/events/ncc/2026", text: "Laid out like a matchday programme, with Programme Notes.", sub: "One page per season of a series." },
      { key: "achievements", label: "Achievements", route: "/achievements", text: "A trophy cabinet with award tokens, sport chips and a year rail.", sub: "Visitors can press a button to send congratulations." },
      { key: "members", label: "Members", route: "/members", text: "A squad sheet and a panel album.", sub: "Contact details load only when a card is opened." },
      { key: "alumni", label: "Alumni", route: "/alumni", text: "A relay track through the class years.", sub: "" },
      { key: "blog", label: "Gazette", route: "/blog", text: "The club's blog, laid out as a gazette.", sub: "Readers can clap for an article." },
      { key: "contact", label: "Contact", route: "/contact", text: "The people to talk to, and a map.", sub: "" },
      { key: "404", label: "404", route: "/any-missing-page", text: "The designed \u201cOffside.\u201d page.", sub: "Even a wrong address gets a matchday page." },
    ],
  },

  // 07 TEAM PAGES, HANDS ON ------------------------------------------------------------
  handsOn: {
    deck: "Three components from the team pages, rebuilt here with invented players so you can try them.",
    caption: "Sample data · rebuilt to show how it works",
    orbit: {
      title: "The nine-sport orbit",
      text: "Nine sports sit on one ring, 40 degrees apart, outdoor sports first. Select a sport and its squad opens.",
      sports: [
        { id: "football", name: "Football", abbr: "FB", squads: ["Men", "Women"] },
        { id: "cricket", name: "Cricket", abbr: "CR", squads: ["Men", "Women"] },
        { id: "volleyball", name: "Volleyball", abbr: "VB", squads: ["Men", "Women"] },
        { id: "basketball", name: "Basketball", abbr: "BB", squads: ["Men", "Women"] },
        { id: "handball", name: "Handball", abbr: "HB", squads: ["Men", "Women"] },
        { id: "badminton", name: "Badminton", abbr: "BD", squads: ["Men", "Women"] },
        { id: "table-tennis", name: "Table tennis", abbr: "TT", squads: ["Men", "Women"] },
        { id: "chess", name: "Chess", abbr: "CH", squads: ["Open"] },
        { id: "carrom", name: "Carrom", abbr: "CA", squads: ["Open"] },
      ],
      note: "A squad named without Men or Women, like Chess, is the sport's open squad.",
    },
    formation: {
      title: "The formation board",
      text: "Each line of the team stands in its own row, counted from the goal at the bottom. A line holds up to five; more wrap into even rows, the larger first. Switch the shape and the players move into place.",
      shapes: [
        { id: "442", label: "4-4-2", lines: [1, 4, 4, 2] },
        { id: "433", label: "4-3-3", lines: [1, 4, 3, 3] },
        { id: "352", label: "3-5-2", lines: [1, 3, 5, 2] },
        { id: "4231", label: "4-2-3-1", lines: [1, 4, 2, 3, 1] },
      ],
      lineNames: ["GK", "DEF", "MID", "FWD"],
      lineNames5: ["GK", "DEF", "DM", "AM", "FWD"],
    },
    photo: {
      title: "The squad photo",
      text: "Rows by squad size, faces in the gaps, one head size per row. Up to 7 players stand in one row, 8 to 14 in two, 15 or more in three with the front row largest. Each row stands half a slot off the row in front, so every face shows between two heads.",
      sizes: [7, 11, 16],
      heads: [1, 0.92, 0.86],
      rowNames: ["Front", "Middle", "Back"],
    },
  },

  // 08 THE CONTROL ROOM ----------------------------------------------------------------
  controlRoom: {
    deck: "The admin is where the committee runs the club's site. Every area is named after something the club already knows.",
    caption: "Sample data · rebuilt replica, no real records",
    areas: [
      { id: "teams", name: "Teams & Players", metaphor: "The dressing room", help: "Squads, players and officials.", sample: ["Sample squad A · 18 players", "Sample squad B · 14 players", "Sample squad C · 8 players"] },
      { id: "members", name: "Members & Panels", metaphor: "The panel album", help: "The panel, members and panel terms.", sample: ["Sample panel · live", "Older sample panel · archived", "3 sample member cards"] },
      { id: "alumni", name: "Alumni & Class years", metaphor: "The relay", help: "Alumni and class years.", sample: ["Sample class year 1", "Sample class year 2", "Sample class year 3"] },
      { id: "gazette", name: "Gazette", metaphor: "The newsroom", help: "Stories on the blog. Without the publish right, stories stay drafts.", sample: ["Sample story · draft", "Sample story · live", "Sample story · live"] },
      { id: "registration", name: "Registration", metaphor: "The sign-up desk", help: "The join form and intake settings.", sample: ["Sample intake · open", "Sample form link · set", "Sample closing date · set"] },
      { id: "audit", name: "Audit log", metaphor: "The match log", help: "Who changed what.", sample: ["Sample admin edited a squad", "Sample admin published a story", "Sample admin added a season"] },
      { id: "site", name: "Home, About, Contact", metaphor: "The site pages", help: "Home, About and Contact texts, logo and navigation.", sample: ["Home · hero text", "About · club reel", "Contact · people"] },
    ],
    also: [
      { name: "Events & series", help: "Seasons, series, fixtures, results and galleries." },
      { name: "Achievements", help: "Trophies and titles." },
      { name: "Sponsors", help: "Sponsors and partners." },
      { name: "Bench", help: "Everything deleted in the last 30 days, ready to restore." },
      { name: "Backups", help: "Database backups." },
      { name: "Launch Control", help: "The launch-night countdown. Super Admin only." },
      { name: "Admins & access", help: "Who can do what. The Super Admin picks each admin's sections." },
    ],
    tools: [
      { name: "Tiptap", does: "rich-text editing" },
      { name: "dnd-kit", does: "drag-and-drop ordering" },
      { name: "zod", does: "validates every form" },
      { name: "sanitize-html", does: "cleans every rich text" },
    ],
  },

  // 09 WHO CAN DO WHAT -----------------------------------------------------------------
  permissions: {
    deck: "Each admin gets a list of actions per section. Toggle the cells for a sample admin and read what they can and can't do.",
    caption: "Sample data · the real rules, an invented admin",
    sections: [
      { id: "events", label: "Events", applies: ["view", "edit", "delete"] },
      { id: "registration", label: "Registration", applies: ["view", "edit"] },
      { id: "teams", label: "Teams", applies: ["view", "edit", "delete"] },
      { id: "members", label: "Members", applies: ["view", "edit", "publish", "delete"] },
      { id: "alumni", label: "Alumni", applies: ["view", "edit", "delete"] },
      { id: "achievements", label: "Achievements", applies: ["view", "edit", "delete"] },
      { id: "gazette", label: "Gazette", applies: ["view", "edit", "publish", "delete"] },
      { id: "partners", label: "Partners", applies: ["view", "edit", "delete"] },
      { id: "site", label: "Site pages", applies: ["view", "edit"] },
      { id: "media", label: "Photos", applies: ["view", "edit", "delete"] },
      { id: "contacts", label: "Contact details", applies: ["view", "edit"] },
      { id: "inbox", label: "Inbox", applies: ["view", "edit", "delete"] },
      { id: "backups", label: "Backups", applies: ["view", "edit"] },
      { id: "audit_log", label: "Audit log", applies: ["view"] },
    ],
    actions: ["view", "edit", "publish", "delete"],
    presets: [
      { id: "squad_manager", label: "Squad Manager", perms: { teams: ["view", "edit"], media: ["view", "edit"] } },
      { id: "gazette_writer", label: "Gazette Writer", perms: { gazette: ["view", "edit"], media: ["view", "edit"] } },
      { id: "events_manager", label: "Events Manager", perms: { events: ["view", "edit", "delete"], registration: ["view", "edit"], media: ["view", "edit", "delete"], achievements: ["view", "edit"] } },
      { id: "none", label: "Clear", perms: {} },
    ],
    start: "squad_manager",
    scopes: ["Sample squad A", "Sample squad B", "Sample squad C"],
    rules: [
      "A Super Admin has everything, including the admin team.",
      "Other admins get a list of actions per section, optionally narrowed to specific squads or event series.",
      "Any action on a section includes viewing it. Publish exists only where something can be held back: Gazette drafts, and making a panel the live one.",
      "New admins request access or are invited. The Super Admin picks the sections, not the applicant.",
      "Changes to other admins need an authenticator code entered within the last 15 minutes.",
      "The database enforces the same rules (private.has_permission, private.can_manage_team), and every Server Action checks again.",
    ],
  },

  // 10 LAUNCH NIGHT --------------------------------------------------------------------
  launch: {
    deck: "The site went live at the AGM behind a countdown. Try the real flow below with a short sample countdown.",
    caption: "Sample data · a 10-second rehearsal, nothing goes live",
    steps: [
      { id: "preflight", title: "Pre-flight", text: "Launch Control is Super Admin only. Pre-flight checks run first." },
      { id: "rehearse", title: "Rehearsal", text: "A rehearsal plays on the stage screens. Visitors never see it." },
      { id: "countdown", title: "Start the countdown", text: "The countdown goes in front of every public page within seconds. Search engines are told not to index while it's up, and a secret preview link lets admins see the real site behind it." },
      { id: "standby", title: "Zero: stand by", text: "At zero every screen shows \u201cStand by\u201d and waits. Nothing launches by itself unless \u201cLaunch by itself\u201d is on." },
      { id: "cover", title: "Lift the cover", text: "Lifting the cover needs a fresh authenticator code, valid for 15 minutes." },
      { id: "go", title: "GO LIVE", text: "Press and hold GO LIVE for 2 seconds. All linked screens count down together and open the site." },
      { id: "abort", title: "ABORT or reset", text: "ABORT returns every screen to the countdown. \u201cReset to countdown\u201d allows another go." },
    ],
    sampleCountdown: 10,
    finalCount: 5,
    holdMs: 2000,
  },

  // 12 REQUEST LIFECYCLE ---------------------------------------------------------------
  lifecycle: {
    deck: "What happens between an admin pressing Save on a team and the public page changing. Step through it with the buttons or the arrow keys.",
    lanes: [
      { id: "admin", label: "Admin browser" },
      { id: "action", label: "Server Action" },
      { id: "r2", label: "Cloudflare R2" },
      { id: "db", label: "Postgres + RLS" },
      { id: "page", label: "Public page" },
    ],
    steps: [
      { from: "admin", to: "action", label: "POST the form", title: "The admin submits the form", text: "A Server Action runs. Server Actions are plain POSTs that anyone can send, so the middleware alone is not enough.", code: null },
      { from: "action", to: "action", label: "requireAdmin(\"teams\")", title: "The guard runs first", text: "It checks for an active, unexpired admin who is past the authenticator step, with edit rights on this section and on this squad.", code: [2, 6] },
      { from: "action", to: "action", label: "zod + sanitize-html", title: "Validate and clean", text: "zod validates the input and sanitize-html cleans the rich text. Links must be https.", code: null },
      { from: "action", to: "r2", label: "photo, checked by content", title: "Photos are checked by content", text: "Each photo is checked by its magic bytes, not by its file label, and then stored in R2.", code: null },
      { from: "action", to: "db", label: "write under RLS", title: "The write runs under RLS", text: "The Supabase write runs under row-level security, and the database applies the same permission rules again.", code: null },
      { from: "action", to: "db", label: "audit_log", title: "An audit-log entry is written", text: "Who changed what, and when.", code: null },
      { from: "action", to: "page", label: "revalidate by tag", title: "The public page refreshes", text: "Tagged revalidation refreshes the public page that shows this team, and nothing else.", code: null },
    ],
    codeTitle: "lib/admin/guard.ts: first line of every admin Server Action",
    code: [
      "export async function requireAdmin(section?: Section, action: Action = \"edit\") {",
      "  const session = await getAdminSession();",
      "  if (session.gate === \"needs-mfa\") throw new AdminAccessError(\"Enter the code from your authenticator app first (Admin > sign in).\", \"ADMIN_NEEDS_MFA\");",
      "  if (session.gate !== \"ok\") throw new AdminAccessError(\"You don't have admin access.\");",
      "  if (section && !can(session.access, section, action)) throw new AdminAccessError(NO_ACCESS);",
      "  return session.supabase;",
      "}",
    ],
    codeNote: "Quoted from the repository. The squad check is a second guard, requireTeam, that calls this one first.",
  },

  // 13 DATA MODEL ----------------------------------------------------------------------
  dataModel: {
    deck: "The Postgres schema, drawn from the 44 migrations. Hover or focus a table to see what it links to.",
    legend: [
      { kind: "fk", label: "Foreign key" },
      { kind: "ref", label: "Reference by id, no foreign key" },
    ],
    groups: [
      { id: "sport", label: "Sport", tables: ["teams", "players", "team_staff"] },
      { id: "events", label: "Events", tables: ["event_series", "events"] },
      { id: "recognition", label: "Recognition", tables: ["achievements", "achievement_congrats"] },
      { id: "people", label: "People", tables: ["panels", "members", "contact_details", "alumni_class_years", "alumni"] },
      { id: "content", label: "Content", tables: ["site_content", "blog_posts", "sponsors", "revisions", "registration_settings"] },
      { id: "launch", label: "Launch", tables: ["site_launch", "site_launch_events"] },
      { id: "admin", label: "Admin and security", tables: ["admins", "admin_invites", "admin_requests", "admin_request_attempts", "admin_security", "rate_limits", "audit_log", "auth.users"] },
    ],
    tables: {
      teams: { cols: ["id"] },
      players: { cols: ["id", "team_id"] },
      team_staff: { cols: ["team_id", "member_id"] },
      event_series: { cols: ["id"] },
      events: { cols: ["id", "series_id"] },
      achievements: { cols: ["id", "team_id"] },
      achievement_congrats: { cols: ["achievement_id"] },
      panels: { cols: ["id"] },
      members: { cols: ["id", "panel_id"] },
      contact_details: { cols: ["person_type", "person_id"], note: "Admin-only" },
      alumni_class_years: { cols: ["id"] },
      alumni: { cols: ["id", "class_year_id"] },
      site_content: { cols: ["featured_event_id"] },
      blog_posts: { cols: ["id"] },
      sponsors: { cols: ["id"] },
      revisions: { cols: ["table_name", "row_key"] },
      registration_settings: { cols: ["id"] },
      site_launch: { cols: ["updated_by"] },
      site_launch_events: { cols: ["admin_id"] },
      admins: { cols: ["user_id", "member_id", "squad_ids", "series_ids"] },
      admin_invites: { cols: ["invited_by", "accepted_user_id"] },
      admin_requests: { cols: ["user_id", "member_id", "decided_by"] },
      admin_request_attempts: { cols: [] },
      admin_security: { cols: ["id"] },
      rate_limits: { cols: ["key"] },
      audit_log: { cols: ["admin_id"] },
      "auth.users": { cols: ["id"], note: "Supabase Auth" },
    },
    rels: [
      { from: "players", col: "team_id", to: "teams", kind: "fk" },
      { from: "team_staff", col: "team_id", to: "teams", kind: "fk" },
      { from: "team_staff", col: "member_id", to: "members", kind: "fk" },
      { from: "achievements", col: "team_id", to: "teams", kind: "fk" },
      { from: "achievement_congrats", col: "achievement_id", to: "achievements", kind: "fk" },
      { from: "events", col: "series_id", to: "event_series", kind: "fk" },
      { from: "site_content", col: "featured_event_id", to: "events", kind: "fk" },
      { from: "members", col: "panel_id", to: "panels", kind: "fk" },
      { from: "alumni", col: "class_year_id", to: "alumni_class_years", kind: "fk" },
      { from: "admins", col: "member_id", to: "members", kind: "fk" },
      { from: "admin_requests", col: "member_id", to: "members", kind: "fk" },
      { from: "admins", col: "user_id", to: "auth.users", kind: "fk" },
      { from: "admin_requests", col: "user_id", to: "auth.users", kind: "fk" },
      { from: "admin_invites", col: "invited_by", to: "auth.users", kind: "fk" },
      { from: "audit_log", col: "admin_id", to: "auth.users", kind: "fk" },
      { from: "site_launch", col: "updated_by", to: "auth.users", kind: "fk" },
      { from: "site_launch_events", col: "admin_id", to: "auth.users", kind: "fk" },
      { from: "contact_details", col: "person_id", to: "members", kind: "ref" },
      { from: "contact_details", col: "person_id", to: "alumni", kind: "ref" },
      { from: "contact_details", col: "person_id", to: "players", kind: "ref" },
      { from: "admins", col: "squad_ids", to: "teams", kind: "ref" },
      { from: "admins", col: "series_ids", to: "event_series", kind: "ref" },
    ],
    privateNote: "Plus a \u201cprivate\u201d schema for the permission helper functions (private.has_permission, private.can_manage_team), which the public API can't call directly.",
    tableSummary: "Read every relation as a table",
  },

  // 14 SECURITY ------------------------------------------------------------------------
  security: {
    deck: "Four rings, from the edge of the network to the data. Select a ring to see what guards it. This is the current state only.",
    audit: "A structured security audit ran from 30 Nov to 1 Dec 2026. Every finding was fixed and is covered by CI checks.",
    rings: [
      {
        id: "edge",
        label: "Edge",
        items: [
          { text: "An enforced Content-Security-Policy with a report endpoint." },
          { text: "COOP, HSTS with subdomains, frame-ancestors 'none', base-uri 'self' and object-src 'none'." },
          { text: "Cloudflare Turnstile on sign-in." },
          { text: "No public source maps." },
          { text: "HSTS preload.", planned: true },
        ],
      },
      {
        id: "app",
        label: "App",
        items: [
          { text: "A guard in every Server Action. A CI script fails the build if an action lacks it." },
          { text: "Uploads are checked by content, not by label." },
          { text: "CMS links accept https only." },
          { text: "Redirects after login can't leave the site." },
          { text: "Password-reset links use the site's own address." },
          { text: "No secrets in the client bundle; gitleaks scans the full git history." },
        ],
      },
      {
        id: "auth",
        label: "Auth",
        items: [
          { text: "An authenticator-app code (TOTP) is required for admin pages, actions and the image route." },
          { text: "Server-side lockout: 5 tries per IP per 10 minutes." },
          { text: "A generic \u201cwrong email or password\u201d message." },
          { text: "HttpOnly, Secure and SameSite cookies." },
          { text: "Leaked-password protection (needs a paid plan).", planned: true },
        ],
      },
      {
        id: "db",
        label: "Database",
        items: [
          { text: "Row-level security: admin-only writes, enforced in the database as well as in every Server Action." },
          { text: "Personal contact details live in a separate admin-only table and never appear in public HTML. A CI scan of the public pages checks it." },
          { text: "An audit log of who changed what." },
        ],
      },
    ],
  },

  // 15 BACKUPS -------------------------------------------------------------------------
  backups: {
    deck: "One encrypted copy of the database every week, with a rolling history. Run the weeks forward to see the retention rule.",
    caption: "Simulation of the retention rule · week numbers, not real dates",
    facts: [
      { k: "When", v: "Every Sunday at 02:30 Dhaka time, from GitHub Actions, with a read-only database role." },
      { k: "Encryption", v: "GPG, AES-256, uploaded to a private R2 bucket." },
      { k: "Kept", v: "The last 8 weekly and the last 12 monthly backups." },
      { k: "Manifest", v: "Row counts per table sit next to each backup: counts only, no data." },
      { k: "Contents", v: "The schema (tables, RLS policies, functions, triggers), the roles and the data." },
      { k: "Restore", v: "Written down step by step in docs/BACKUP-RESTORE.md." },
    ],
    weekly: 8,
    monthly: 12,
    weeksPerMonth: 4.33,
  },

  // 16 PERFORMANCE ---------------------------------------------------------------------
  performance: {
    deck: "A speed pass on 15 and 16 Dec 2026. Every chart says how it was measured, and the one page that got slower is shown as it is.",
    method: "Method: production build, 412 px phone, CPU slowed 4\u00d7, 200 KB/s. Measured locally, 15\u201316 Dec 2026.",
    lcp: {
      title: "Largest Contentful Paint",
      unit: "ms",
      rows: [
        { label: "/blog", before: 5672, after: 1080 },
        { label: "Blog post", before: 5400, after: 1120 },
        { label: "/about", before: 1472, after: 1276 },
        { label: "/alumni", before: 1048, after: 980 },
        { label: "/ (home)", before: 976, after: 1108, worse: "Slightly worse after the pass." },
      ],
    },
    photos: {
      title: "Photo weight per page",
      unit: "KB",
      rows: [
        { label: "/alumni", before: 1136, after: 653 },
        { label: "/about", before: 1137, after: 850 },
        { label: "/achievements", before: 836, after: 491 },
      ],
    },
    other: [
      { k: "/events main-thread freeze (long tasks)", v: "254 \u2192 about 65 ms" },
      { k: "Layout shift (CLS)", v: "0.005 or less on every page" },
    ],
    lighthouse: {
      title: "Live Lighthouse, mobile",
      method: "Single runs on the live site, 16 Dec 2026. One run each, shown as measured.",
      rows: [
        { label: "/", score: 80 },
        { label: "/events", score: 87 },
        { label: "/teams", score: 83 },
        { label: "/about", score: 76 },
        { label: "/members", score: 82 },
        { label: "/alumni", score: 80 },
      ],
    },
    techniques: [
      "Static public pages with tagged on-demand revalidation",
      "Above-the-fold content painted from the server's HTML",
      "Pre-made image sizes in R2 behind a custom next/image loader",
      "Two font families per page",
      "An 8.5 KB Bengali font subset",
      "The Gazette's serif loads later",
      "Prefetch on hover or touch only",
      "Animation features load lazily; loops wait for idle time",
      "One priority image per page",
      "Contact details fetched only when a card opens",
    ],
  },

  // 17 RESPONSIVE AND ACCESSIBLE --------------------------------------------------------
  responsive: {
    deck: "Every public page at every common width, checked by machine on every pull request.",
    asOf: "Responsive report, 29 Nov 2026 · measured locally",
    widths: [320, 360, 375, 390, 412, 414, 480, 600, 768, 820, 912, 1024, 1180, 1280, 1366, 1440, 1536, 1920, 2560],
    engines: [
      { name: "Chromium", widths: "19 widths", loads: "266 page loads", result: 0 },
      { name: "WebKit (Safari engine)", widths: "5 widths", loads: "", result: 0 },
      { name: "Firefox", widths: "5 widths", loads: "", result: 0 },
    ],
    ci: [
      "No clipped or overlapping text",
      "44 px tap targets on touch screens",
      "No serious or critical axe issues",
      "A visible focus on every Tab stop",
    ],
    also: [
      "A dark and light \u201csocket\u201d toggle, with AA contrast in both themes",
      "16 px inputs on phones, so iOS doesn't zoom in",
    ],
    honest: "Emulated devices only; the site has not been tested on real phones yet.",
  },

  // 18 QUALITY AND CI ------------------------------------------------------------------
  quality: {
    deck: "Four GitHub Actions workflows guard the main branch. Three run on pull requests; one runs every Sunday.",
    workflows: [
      { id: "security", name: "security", when: "Pull requests and pushes to main", steps: ["Typecheck", "Lint", "Unit tests: redirects, uploads, links, XSS, private fields", "Admin-guard check", "Database rules replayed on an in-memory Postgres (PGlite)", "npm audit", "gitleaks", "PII scan of public pages"] },
      { id: "responsive", name: "responsive", when: "Every pull request", steps: ["Playwright", "axe", "Report, traces and screenshot diffs"] },
      { id: "lighthouse", name: "lighthouse", when: "Every pull request", steps: ["Lighthouse CI"] },
      { id: "backup", name: "backup", when: "Sundays 02:30 Dhaka", steps: ["Read-only dump", "GPG encrypt", "Upload to private R2"] },
    ],
    dependabot: "Dependabot keeps the dependencies current.",
  },

  // 19 PROCESS -------------------------------------------------------------------------
  process: {
    deck: "From a written SRS in June to the AGM in December. 166 of the 217 commits landed in November and December.",
    commits: {
      title: "Commits on main, per month",
      asOf: "As of 18 Dec 2026",
      rows: [
        { m: "Jul", n: 11 },
        { m: "Aug", n: 8 },
        { m: "Sep", n: 13 },
        { m: "Oct", n: 19 },
        { m: "Nov", n: 84 },
        { m: "Dec", n: 82, note: "to 18 Dec" },
      ],
    },
    timeline: [
      { when: "Jun 2026", text: "The SRS and the tech-stack plan, written for a near-zero budget." },
      { when: "29 Jul – Oct", text: "Foundation and the first public site: Next.js 14, Supabase, Cloudflare R2, Vercel." },
      { when: "27–29 Nov", text: "A full audit and rebuild of the public site: homepage, events archive, directories; Members as a squad sheet, Alumni as a relay track, Events as a stadium calendar. Performance phases 0 to 8." },
      { when: "30 Nov", text: "Dark and light themes with AA contrast. The security audit begins (30 Nov – 1 Dec) and its fixes ship." },
      { when: "1 Dec", text: "Control Room phase 1: a new admin shell and the Backstage sections. Weekly encrypted backups. The 8.5 KB Bengali font." },
      { when: "8 Dec", text: "Multi-admin: access requests, invites and per-section permissions." },
      { when: "16 Dec", text: "Launch Night: the countdown and Launch Control. Next.js 15.5 and React 19. CSP enforced. The speed pass." },
      { when: "18 Dec", text: "Squad photo rows, the nine-sport orbit with chess and carrom, and the season page as a matchday programme." },
      { when: "19 Dec", text: "Launch at the AGM." },
    ],
  },

  // 20 HARD PROBLEMS -------------------------------------------------------------------
  hardProblems: {
    deck: "Seven problems that decided the shape of the project.",
    items: [
      { title: "Zero budget against the SRS", problem: "The SRS asks for 99.5% uptime and pages under 3 seconds; free servers sleep and cold-start for 30 to 60 seconds.", decision: "No always-on server: a Backend-as-a-Service plus edge hosting.", result: "Nothing of mine has to wake up; the domain stays the only fixed cost." },
      { title: "A committee that changes", problem: "Next year's committee must run the site without a developer.", decision: "Multi-admin with per-section and per-squad or series permissions, an audit log, and written handover docs: ADMIN-SETUP, BACKUP-RESTORE, LAUNCH-NIGHT.", result: "52 admin pages, access scoped to each admin, and a record of who changed what." },
      { title: "Server Actions are just POSTs", problem: "Anyone can send a POST to a Server Action; the middleware only checks for a session.", decision: "A guard as the first line of every action, RLS behind it, and a CI check that fails the build without the guard.", result: "Every admin write is checked twice, and a missing check can't ship." },
      { title: "Personal data on a public site", problem: "Members' phones and emails sit next to public profiles.", decision: "A separate admin-only contact table, contacts loaded on demand, and a CI scan for personal data on public pages.", result: "Contact details never appear in public HTML." },
      { title: "Fast on Bangladeshi mobile networks", problem: "Most visitors are on phones on slow networks.", decision: "A speed pass measured on a slowed phone: server-painted heroes, pre-made image sizes, fewer fonts.", result: "/blog LCP from 5672 to 1080 ms; the homepage got slightly slower, and that's on the record too." },
      { title: "Never losing the club's data", problem: "A student club can't afford to lose its history.", decision: "Encrypted weekly backups with a retention rule, and a written restore procedure.", result: "8 weekly and 12 monthly copies kept, each with a row-count manifest." },
      { title: "A launch that can't go wrong on stage", problem: "The site went live in front of the whole club.", decision: "Rehearsals, pre-flight checks, a press-and-hold GO LIVE behind a fresh code, ABORT and reset.", result: "Nothing launches by itself, and ABORT puts every screen back to the countdown." },
    ],
  },

  // 21 MY ROLE -------------------------------------------------------------------------
  role: {
    deck: "I worked across the whole project, from the SRS to launch night.",
    areas: [
      { k: "Product and SRS", v: "Wrote the SRS and the tech-stack plan for a near-zero budget." },
      { k: "UX and visual design", v: "The matchday metaphors, the dark and light themes, the motion." },
      { k: "Front end", v: "Every public page and the Control Room." },
      { k: "Database", v: "Schema, RLS, permission functions, 44 migrations." },
      { k: "Security", v: "The audit and the hardening." },
      { k: "Performance", v: "The speed pass and its rules for new code." },
      { k: "Testing and CI", v: "Four workflows, from unit tests to screenshot diffs." },
      { k: "Backups and operations", v: "Encrypted weekly backups and the restore procedure." },
      { k: "Launch night", v: "The countdown, Launch Control and the running order." },
    ],
    ai: "Built with AI-assisted engineering (Claude Code): I directed the product, made the design and engineering decisions, reviewed and tested every change, and owned releases.",
  },

  // 22 OUTCOMES ------------------------------------------------------------------------
  outcomes: {
    deck: "What the club has now.",
    items: [
      "A live club website for nine sports",
      "A CMS the committee runs without a developer",
      "Scoped multi-admin access",
      "An audit log",
      "Encrypted backups",
      "A launch-night system",
    ],
    notClaimed: "I don't claim visitor numbers or engagement here: none are measured on this page.",
  },

  // 23 GALLERY -------------------------------------------------------------------------
  gallery: {
    deck: "Public pages in both themes, on desktop and phone. Select one to see it larger; use the arrow keys or swipe to move through them.",
    items: [
      { src: "home-1440-dark", alt: "Homepage on desktop, dark theme." },
      { src: "teams-1440-light", alt: "Teams page on desktop, light theme: the orbit of nine sports." },
      { src: "team-390-dark", alt: "A team page on a phone, dark theme." },
      { src: "events-1440-dark", alt: "Events page on desktop, dark theme." },
      { src: "season-1440-light", alt: "A season page on desktop, light theme." },
      { src: "achievements-390-light", alt: "Achievements on a phone, light theme." },
      { src: "members-1440-light", alt: "Members page on desktop, light theme." },
      { src: "alumni-390-dark", alt: "Alumni on a phone, dark theme." },
      { src: "about-1440-dark", alt: "About page on desktop, dark theme." },
      { src: "blog-1440-light", alt: "The Gazette on desktop, light theme." },
      { src: "contact-390-light", alt: "Contact page on a phone, light theme." },
      { src: "404-1440-dark", alt: "The 404 page on desktop, dark theme." },
      { src: "home-390-light", alt: "Homepage on a phone, light theme." },
      { src: "teams-390-dark", alt: "Teams on a phone, dark theme." },
    ],
  },

  // 24 CLOSING -------------------------------------------------------------------------
  closing: {
    line: "One club. Every sport. Play for NSU.",
    sub: "NSU Games & Sports Club now has a home on the web, and a room it runs that home from.",
  },
};
