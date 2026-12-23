/*
 * RMR Finance case study: every project-specific word, number and image lives here.
 * To reuse the page for another project, replace this object; index.html and script.js stay the same.
 *
 * Accuracy rules (followed below; keep them when editing):
 *  - Features, numbers and dates come from the repository, its git history and the live database schema (Nov 2026).
 *  - "planned" means written in the repo but not applied to the live database. Never present it as live.
 *  - Screenshots show the real interface; every name, email, card number and amount on them was replaced with
 *    fictional values before capture (see README → "How the screenshots were made").
 */
window.PROJECT = {
  meta: {
    title: "RMR Finance",
    appName: "MRRMR",
    tagline: "Every Taka. Every Transaction. One Clear Picture.",
    statement: "Turning fragmented financial records into one intelligent, unified financial workspace.",
    description:
      "A private finance workspace that keeps a bank balance, two credit cards, money lent to people, card purchases made for others, EMI installments, repayments and a separate team research ledger in one place, with every figure computed to the paisa.",
    category: "FinTech · Personal finance management",
    type: "Full-stack web application (installable on phones)",
    role: "Product owner, designer and full-stack developer",
    builtWith: "Built with AI-assisted engineering (Claude Code) under the owner's direction and review",
    year: "2026",
    started: "13 Oct 2026",
    status: "In active use · deployed to production",
    hosting: "Vercel (Mumbai region) · Supabase Postgres (ap-south-1)",
    liveUrl: "https://mrrmr.vercel.app/account",
    liveNote: "The application is private: it requires an account, and a separate read-only viewer can open only the research ledger.",
    portfolioUrl: "https://mrrajamiaraj.github.io/#projects",
    nextProject: { title: "NSU SC website", url: "../nsusc/" },
    sourcePublic: false,                  // the repository is private, so no source button is shown
  },

  stats: [
    { value: 90, label: "commits", note: "13 Oct – 23 Nov 2026" },
    { value: 125, label: "TypeScript source files", note: "≈14,400 lines" },
    { value: 171, label: "automated tests", note: "26 test files, all passing" },
    { value: 14, label: "SQL migrations", note: "8 applied · 6 written for review" },
  ],

  stack: [
    { group: "Frontend", items: ["Next.js 16 (App Router, Server Components, Server Actions)", "React 19", "TypeScript", "Tailwind CSS 4", "Lucide icons", "Hand-built SVG charts"] },
    { group: "Backend & data", items: ["Supabase Postgres 17", "Row Level Security (RESTRICTIVE + owner policies)", "PL/pgSQL transactional functions", "Supabase Auth (email + TOTP MFA)", "pdf-lib (PDF statements)"] },
    { group: "Security & ops", items: ["Cloudflare Turnstile", "Upstash Redis rate limiting", "Per-request nonce CSP", "GitHub Actions CI + gitleaks", "Dependabot"] },
    { group: "Hosting", items: ["Vercel (functions in bom1, Mumbai)", "Supabase (ap-south-1, Mumbai)", "Installable web app manifest"] },
  ],

  problems: [
    { title: "Money in many places", text: "A bank balance, two credit card statements and notes about who borrowed what never lived in one view." },
    { title: "Lending to many people", text: "Several people borrow at once, some from the bank account, some by using a credit card. Who owes what, from which source?" },
    { title: "Card purchases for others", text: "A card bill mixes your own spending with purchases made for other people who must pay you back." },
    { title: "Installments", text: "An EMI purchase turns one amount into months of future dues that are easy to lose track of." },
    { title: "Unclear position", text: "Cash, money owed to you, money you owe and a hoped-for future balance are different things, but are easy to add together by mistake." },
    { title: "A team ledger", text: "A clinical research project's shared expenses and contributions needed their own settlement, kept apart from personal money." },
  ],

  modules: [
    { id: "account", name: "Bank account", route: "/account", text: "City Bank balance as last entered, a debit-card spending tally, and who borrowed from the account." },
    { id: "cards", name: "Credit cards", route: "/cards/1 · /cards/2", text: "Two cards: owed, available, limit used, pay-by date, others' purchases versus your own share." },
    { id: "people", name: "People & loans", route: "/debtors", text: "Every person who owes you, by source (bank account, Amex, Visa), with status and next due date." },
    { id: "repay", name: "Repayments", route: "/repayments", text: "What is still to collect and when, what came in and how, and data checks that flag oddities." },
    { id: "emi", name: "EMI plans", route: "on card purchases", text: "A card purchase paid in full by a date, or in 3 to 36 monthly installments." },
    { id: "research", name: "Research ledger", route: "/research", text: "Team expenses, contributions and settlement, kept completely separate from personal money." },
    { id: "insights", name: "Monthly insights", route: "Insights · By month", text: "Lent versus paid back by month, how late money is, month-by-month research flow." },
    { id: "auth", name: "Access control", route: "/login · /view", text: "Admin with authenticator-app MFA; a read-only viewer who sees only the research ledger." },
  ],

  // Directed flows between modules, for the "how it connects" map.
  flows: [
    ["account", "people", "Bank loans"], ["cards", "people", "Card purchases for others"], ["people", "repay", "What's owed"],
    ["repay", "account", "Optional credit to the bank"], ["repay", "cards", "Lowers the card balance"], ["cards", "emi", "EMI plan"],
    ["emi", "repay", "Installments due"], ["people", "insights", "History"], ["research", "insights", "By month"],
  ],

  // The four kinds of number the Overview shows side by side and never adds together (docs/METRICS.md).
  numberKinds: [
    { kind: "Asset", color: "jade", text: "Money you have now: the bank balance exactly as last entered." },
    { kind: "Receivable", color: "brass", text: "Money other people owe you. Not cash until they repay." },
    { kind: "Liability", color: "coral", text: "Money you owe the card issuers." },
    { kind: "Projection", color: "blue", text: "What the bank would hold if every bank loan were repaid. Labelled as a projection, never as available money." },
  ],

  rules: [
    { title: "Money is integer paisa", text: "Every amount is converted to whole paisa before adding or subtracting (lib/money.ts), so 0.1 + 0.2 is exactly 0.3 and totals never drift." },
    { title: "One transaction per change", text: "Postgres functions record a loan, card use or repayment and move the related balance in a single transaction (add_loan, add_card_use, record_repayment)." },
    { title: "Earliest due first", text: "A repayment clears the earliest pay-back date first: loans by due date, card installments by the month they fall due." },
    { title: "Bank effect is explicit", text: "A loan repayment adds to the bank only when you tick it. It defaults on for bank transfer and off for cash, bKash and Nagad. Card repayments lower the card balance instead." },
    { title: "Double-tap guard", text: "An identical repayment (same person, amount, date and source) within two minutes asks whether it really is a second payment before saving." },
    { title: "Database constraints", text: "CHECK constraints keep amounts positive, balances ≥ 0, payment methods to known values, and EMI rows complete (plan, months and first due date together)." },
  ],

  emi: {
    months: [3, 6, 9, 12, 18, 24, 36],
    rule: "Each installment = total ÷ months, rounded down to the paisa; the last installment absorbs the remainder. No interest is calculated by the app.",
    charges: "EMI interest or fees are recorded only from the card statement and owed by the buyer. That feature (migration 0010) is written but not yet applied, so today's live app stores the purchase amount only.",
  },

  statuses: [
    { name: "Pending", ui: "Owes", text: "Something is owed and nothing has been paid back yet." },
    { name: "Partially Paid", ui: "Part repaid", text: "Some has been paid back; a balance remains." },
    { name: "Repaid", ui: "Repaid", text: "Everything borrowed has been paid back." },
    { name: "Overdue", ui: "Overdue · Due soon", text: "Shown alongside the status from the due date: past due, or due within 7 days. Always written as a word, never colour alone." },
  ],

  repayMethods: ["Bank transfer", "Cash", "bKash", "Nagad"],
  loanMethods: ["Bank transfer", "Cash withdrawal", "Cheque", "bKash from bank"],

  research: {
    why: "A clinical research team shares costs: members pay facilities directly and also hand money to the lead. The ledger records both and works out each member's share, separate from personal finance.",
    features: [
      "Expenses by facility, member, description and tag, with a spending calendar",
      "Contributions by member and method (cash, bank transfer, bKash, Nagad)",
      "Settlement: each member = contributions + expenses they paid; the lead = total expenses − everyone else",
      "Breakdowns by facility × member and month by month with a running balance",
      "Date ranges, PDF export per section and a full CSV export",
      "Read-only access for a viewer account, enforced by the database",
    ],
  },

  security: [
    { title: "Row Level Security", status: "live", text: "Every finance table has RLS with owner policies plus RESTRICTIVE policies. The database decides what each account can read or change." },
    { title: "Read-only viewer", status: "live", text: "A second Supabase user can read only the research tables. The proxy sends the viewer to Research, and the database refuses any write." },
    { title: "Admin two-step sign-in", status: "live", text: "TOTP authenticator codes, enrolled from Settings. Once enrolled, the proxy requires an aal2 session before any admin page opens, and server actions re-check it before writing." },
    { title: "Bot and abuse protection", status: "live", text: "Cloudflare Turnstile on sign-in, password reset and view mode. Sliding-window rate limits (Upstash) per IP and per email." },
    { title: "Browser hardening", status: "live", text: "A per-request nonce Content-Security-Policy, strict security headers, server actions limited to the site's own origin and 100 KB bodies, and UUID checks on every id." },
    { title: "Quiet errors and audit logs", status: "live", text: "Users see generic messages with no account enumeration or internals. Security events are logged as JSON with HMAC-hashed IPs." },
    { title: "Supply chain", status: "live", text: "CI runs tests, build and npm audit on pinned actions, and scans the full git history with gitleaks. Dependabot proposes updates." },
    { title: "MFA enforced in the database", status: "planned", text: "Migration 0014 makes Postgres itself require aal2 for owner writes. Written and reviewed, not yet applied." },
    { title: "Repayment limit in the database", status: "planned", text: "Migration 0009 makes Postgres refuse a repayment larger than what is owed on that source. Written, not yet applied." },
    { title: "Append-only audit trail", status: "planned", text: "Migration 0011 adds an append-only audit log and traceable reconciliation adjustments. Written, not yet applied." },
  ],

  entities: [
    { id: "accounts", fields: ["balance ≥ 0", "debit_used ≥ 0", "holder_name"], x: 70, y: 70 },
    { id: "cards", fields: ["slot 1 | 2", "credit_limit", "balance ≥ 0", "pay_by"], x: 70, y: 300 },
    { id: "people", fields: ["name (unique per owner)", "relation", "phone", "notes"], x: 420, y: 185 },
    { id: "loans", fields: ["amount > 0", "method", "taken_on", "due_on"], x: 760, y: 40 },
    { id: "card_uses", fields: ["amount > 0", "pay_plan full | emi", "emi_months", "due_on"], x: 760, y: 220 },
    { id: "repayments", fields: ["amount > 0", "via", "applies_to loan | card"], x: 760, y: 400 },
    { id: "debtor_summary", fields: ["view: loaned, repaid", "still_owes", "next_due"], x: 420, y: 420, view: true },
    { id: "research_expenses", fields: ["facility", "member", "amount > 0", "tag"], x: 1080, y: 110, separate: true },
    { id: "research_contributions", fields: ["member", "note (method)", "amount > 0"], x: 1080, y: 330, separate: true },
  ],
  relations: [
    ["people", "loans"], ["people", "card_uses"], ["people", "repayments"], ["accounts", "loans"], ["cards", "card_uses"],
    ["cards", "repayments"], ["accounts", "repayments"], ["people", "debtor_summary"],
  ],

  architecture: [
    { id: "client", label: "Browser / phone", x: 60, y: 150, text: "React 19 client components: charts, sheets, the command palette and touch gestures. Installable from the home screen. Main tabs are prefetched so switching is near instant." },
    { id: "edge", label: "Vercel edge", x: 280, y: 150, text: "TLS and routing at the Mumbai edge (bom1). Static assets are cached; private pages are never stored in shared caches." },
    { id: "proxy", label: "Proxy (proxy.ts)", x: 500, y: 60, text: "Runs on every request: builds the nonce CSP, verifies the session token, keeps the viewer inside Research, and sends an admin without a fresh authenticator code to the MFA step." },
    { id: "rsc", label: "Server Components", x: 500, y: 240, text: "Pages load data on the server (seven queries in parallel) and render. Session details are read from the signed ES256 token locally, with no extra network trip." },
    { id: "actions", label: "Server Actions", x: 720, y: 240, text: "Every write: validate input (UUIDs, amounts to the paisa, dates), check the writer is the owner with aal2, call one Postgres function, then revalidate the pages." },
    { id: "guards", label: "Turnstile · rate limits", x: 720, y: 60, text: "Cloudflare Turnstile and Upstash sliding-window limits guard sign-in, password reset and view mode before Supabase is called." },
    { id: "auth", label: "Supabase Auth", x: 940, y: 60, text: "Email + password, TOTP factors, aal2 sessions, the viewer account. Tokens are signed with ES256 keys." },
    { id: "db", label: "Postgres + RLS", x: 940, y: 240, text: "Tables, the debtor_summary view and transactional functions. RLS with RESTRICTIVE policies is the final authority on every row. Region ap-south-1, next to the app servers." },
  ],
  archLinks: [["client", "edge"], ["edge", "proxy"], ["edge", "rsc"], ["proxy", "guards"], ["rsc", "actions"], ["guards", "auth"], ["actions", "db"], ["rsc", "db"], ["proxy", "auth"]],

  challenges: [
    {
      title: "Keeping cash, debts and projections apart",
      problem: "A dashboard that adds the bank balance to money people owe you, or to the card limit, tells you that you have money you don't.",
      decision: "Four kinds of figure (asset, receivable, liability, projection) are defined in docs/METRICS.md, computed in one tested module (lib/dashboard.ts) and never summed together. The projected bank balance counts bank-loan receivables only: card repayments go to the card, not the bank.",
      result: "Every Overview figure has a written definition and a test in tests/dashboard.test.mjs.",
    },
    {
      title: "Exact money arithmetic",
      problem: "Floating-point sums drift by fractions of a paisa, and a ledger that is off by 0.01 can't be trusted.",
      decision: "All arithmetic goes through integer paisa (toPaisa/fromPaisa), and EMI splitting uses floor division with the remainder on the last installment.",
      result: "Tests assert exact results, for example 0.1 + 0.2 = 0.3 and an EMI schedule that adds back to the purchase amount.",
    },
    {
      title: "One person, several sources",
      problem: "The same person may owe on a bank loan and on two different cards, and a payment must reduce the right one.",
      decision: "Receivables are kept per person per source. A repayment names its source (loan or a specific card) and clears the earliest due item first. A database view (debtor_summary) cross-checks the per-person total.",
      result: "Each person shows labelled balances per source; a mismatch between itemised and per-person totals raises an insight instead of being silently ignored.",
    },
    {
      title: "Balances that move together",
      problem: "Recording a loan and lowering the bank balance as two separate writes could leave one done and the other not.",
      decision: "Postgres functions do the insert and the balance change in one transaction, and CHECK constraints refuse a negative balance. Deleting a record can undo its balance effect in the same transaction, after a preview of the impact.",
      result: "No code path writes a balance-moving record without its balance change.",
    },
    {
      title: "A private app that's quick on a phone",
      problem: "Opening a tab took about 2–4 s on a phone: the server ran in Washington DC while the database was in Mumbai, and endless decorative animations kept the phone busy.",
      decision: "Functions moved to Mumbai next to the database; touch screens drop endless repaints and backdrop blurs; main tabs are prefetched and kept briefly in a client cache that every save clears.",
      result: "Measured locally at phone-like CPU speed: Home → People 1.47 s → 1.1 s with 787 → 344 repaints, and tab switches with no server request after prefetch. Login TTFB from Bangladesh: ≈320 ms → ≈130 ms.",
    },
    {
      title: "Dense financial data on a 390 px screen",
      problem: "Tables with five columns and large figures don't fit a phone.",
      decision: "A phone-only type scale, tables that turn into two-column cards, swipeable filter rows, bottom sheets you drag to close and that stay above the keyboard, and a bottom tab bar.",
      result: "Every page was checked at 390 px and 360 px, and 25 editing forms at 390 px, with no horizontal overflow.",
    },
    {
      title: "Securing very sensitive data",
      problem: "The app holds personal balances and other people's debts. A bug in the app layer must not expose them.",
      decision: "RLS stays the authority; the app adds MFA, Turnstile, rate limits, a nonce CSP, input validation and generic errors, with a written security report and CI secret scanning.",
      result: "Seven hardening phases shipped on 21 Nov 2026. Two database-level steps are written and waiting for review.",
    },
  ],

  timeline: [
    { date: "13 Oct 2026", title: "Foundation", text: "Schema for accounts, cards, people, loans, card uses and repayments; transactional write functions; the research ledger; safe deletion." },
    { date: "19 Oct 2026", title: "View mode", text: "A second, read-only account for sharing, enforced by RLS." },
    { date: "1 Nov 2026", title: "Debit tally · viewer scope", text: "A running debit-card total; the viewer limited to the research ledger." },
    { date: "2 Nov 2026", title: "EMI", text: "Card purchases paid in full by a date or in monthly installments." },
    { date: "19 Nov 2026", title: "Redesign and audit", text: "The 'Aurora Ledger' interface, PDF statements, impact preview before deleting, card availability, and written metric definitions; migrations 0009–0013 drafted." },
    { date: "21 Nov 2026", title: "Security and phones", text: "Seven hardening phases (Turnstile, rate limits, MFA, CSP, CI, logging) and phone interactions (sheets, haptics, pull-to-refresh)." },
    { date: "23 Nov 2026", title: "Phone layout and speed", text: "App-sized phone layout, research settlement rules, debt sources, Mumbai hosting, prefetch and caching." },
  ],

  quality: [
    { label: "Automated tests", value: "171 passing", note: "node:test · money, ledger, dashboard, statements, PDFs, security, contrast, mobile" },
    { label: "Colour contrast", value: "WCAG AA tested", note: "A test fails the build if any text/background pair drops below 4.5:1 in either theme" },
    { label: "Runtime dependencies", value: "8", note: "next, react, react-dom, @supabase/ssr, supabase-js, pdf-lib, lucide-react, server-only" },
    { label: "Phone navigation", value: "≈1.1 s → near instant", note: "Measured locally, 4× CPU throttle; first visit vs prefetched tab" },
    { label: "Lighthouse / Core Web Vitals", value: "Not measured", note: "No field or lab report exists yet for the app" },
    { label: "Test coverage %", value: "Not measured", note: "Tests are behaviour-based; no coverage tool is configured" },
  ],

  contributions: [
    "Defined the product: what to track, the financial rules, and decisions such as who pays EMI charges and how a repayment reaches the bank.",
    "Designed and directed the interface: two themes, the hero 'deck', card art, phone layout.",
    "Built and maintained the full stack: Next.js pages, server actions, Postgres schema, RLS and transactional functions.",
    "Owned deployment, data and security: Supabase and Vercel setup, applying migrations, MFA, secrets and access.",
    "Reviewed and tested every change on real devices and with the automated suite.",
  ],
  contributionNote:
    "Development was AI-assisted: much of the code was written with Claude Code, under the owner's direction and review.",

  outcomes: [
    "One place for the bank balance, two credit cards and everyone who owes money",
    "Each debt labelled by source: bank account, Amex or Visa",
    "Card bills split into others' purchases and your own share",
    "EMI installments with next due dates and what is still to come",
    "Structured repayment history with method, date and allocation",
    "A team research ledger with transparent settlement and PDF/CSV exports",
  ],

  gallery: [
    { src: "assets/screenshots/desktop-light-login.jpg", caption: "Sign-in: admin or read-only viewer", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-account.jpg", caption: "Overview: cash, receivables and card debt kept apart", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-card-amex.jpg", caption: "City Bank Amex: owed, available, limit used and others' share", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-dark-card-visa.jpg", caption: "Community Bank Visa in the dark theme, with EMI still to come", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-people-list.jpg", caption: "People & loans: status, progress, source and next due date", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-profile.jpg", caption: "A person's page: owed now, coming up, where it's owed", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-repayments.jpg", caption: "Repayments: collected, how late money is, collection queue", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-form-card-purchase.jpg", caption: "Card purchase wizard: card, purchase, who pays, plan, review", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-research-settlement.jpg", caption: "Research settlement: every share adds up to total expenses", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-research-analytics.jpg", caption: "Research by facility × member", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-people-insights.jpg", caption: "Insights: lent versus paid back, month by month", w: 2160, h: 1350 },
    { src: "assets/screenshots/desktop-light-search.jpg", caption: "Command palette search across people, loans and pages", w: 2160, h: 1350 },
    { src: "assets/screenshots/mobile-light-account.jpg", caption: "Phone: Overview with app-style actions", w: 1170, h: 2532, tall: true },
    { src: "assets/screenshots/mobile-light-profile.jpg", caption: "Phone: a person's page", w: 1170, h: 2532, tall: true },
    { src: "assets/screenshots/mobile-light-research-settlement.jpg", caption: "Phone: research settlement", w: 1170, h: 2532, tall: true },
    { src: "assets/screenshots/mobile-dark-card-amex.jpg", caption: "Phone: Amex card, dark theme", w: 1170, h: 2532, tall: true },
  ],

  // Device switcher: one entry per screen, a real capture for each device size.
  devices: {
    screens: [
      { id: "account", label: "Overview" },
      { id: "card-amex", label: "Credit card" },
      { id: "profile", label: "Person" },
      { id: "repayments", label: "Repayments" },
      { id: "research-monthly", label: "Monthly summary" },
    ],
    // desktop/laptop use desktop captures; tablet and phone use their own captures
    src: (device, screen) => {
      const s = device === "phone" && screen === "research-monthly" ? "research-monthly" : screen;
      const kind = device === "phone" ? "mobile" : device === "tablet" ? "tablet" : "desktop";
      return `assets/screenshots/${kind}-light-${s}.jpg`;
    },
  },
};
