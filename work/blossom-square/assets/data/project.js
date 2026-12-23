/*
 * PROJECT CONFIGURATION
 * ---------------------------------------------------------------------------
 * Everything specific to this case study lives here. To showcase a different
 * project, copy this file, change the content and images, and point index.html
 * at the new file. The layout, styles and interactions (style.css, script.js)
 * stay the same.
 *
 * Rules this file follows:
 *  - Only verified facts. Each number below comes from the repository, the
 *    test reports (docs/RELEASE_REPORT.md) or read-only checks of the live site.
 *  - `status` on a feature is "live" (working in production), "ready"
 *    (built and tested, waiting for a provider account) or "planned".
 *  - Screenshots of the admin use the app's built-in sample data with phone
 *    numbers, emails and booking references masked.
 */
window.PROJECT = {
  /* ------------------------------------------------------------ identity */
  slug: "blossom-square",
  name: "Blossom Square",
  fullName: "Blossom Square Hotel & Suites",
  category: "Hotel & Hospitality",
  type: "Hospitality website, booking engine & hotel operations dashboard",
  tagline: "A refined digital hospitality experience",
  summary:
    "A premium hotel website for a property near Kolatoli beach in Cox's Bazar, joined to its own booking engine and a staff dashboard that runs the front desk, housekeeping, payments, website content and reporting.",
  year: "2026",
  role: "Design & full-stack development",
  status: "Live in production",
  statusNote: "Online card/bKash gateways, email delivery and WhatsApp notifications are built and waiting for the hotel's provider accounts.",
  location: "Kolatoli, Cox's Bazar, Bangladesh",
  stackShort: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],

  /* --------------------------------------------------------------- links */
  links: {
    live: "https://blossomsquare.online/",
    liveLabel: "blossomsquare.online",
    portfolio: "https://mrrajamiaraj.github.io/#projects",
    source: "https://github.com/mrrajamiaraj/blossomsqurehotel",
    nextProject: { title: "RMR Finance", url: "../rmr-finance/" },
  },

  /* ------------------------------------------------------------- author */
  author: {
    name: "MD RAJA MIA RAJ", // shown in the contribution section and footer
    // Be open about how the work was made. Edit to match your own words.
    process:
      "Built with AI-assisted development: I directed the product, made the design and business decisions, reviewed and tested the work, and owned the releases.",
  },

  /* --------------------------------------------------------------- theme */
  // The page's accent colours. Pick two from the project's own palette.
  theme: { accent: "#c8ab74", accentDeep: "#0f3b2e" },

  /* --------------------------------------------------------------- media */
  hero: {
    desktop: "assets/images/site/desktop-home.webp",
    mobile: "assets/images/site/mobile-home.webp",
    alt: "Blossom Square homepage on a desktop browser and a phone",
  },

  /* ----------------------------------------------------- numbers (proof) */
  stats: [
    { value: 376, label: "Automated tests passing", note: "Unit, component and database tests" },
    { value: 38, suffix: "/38", label: "Browser journey steps", note: "Guest, staff and mobile, in real Chrome" },
    { value: 7, label: "Staff roles", note: "26 permissions enforced in the database" },
    { value: 27, label: "Production migrations", note: "Released with tested rollback scripts" },
    { value: 39, label: "Live pages crawled", note: "0 broken pages, 0 broken images" },
  ],

  /* ------------------------------------------------------------ overview */
  overview: {
    heading: "One platform for guests and for the people who look after them.",
    paragraphs: [
      "Blossom Square Hotel & Suites needed more than a brochure. Guests should be able to see real rooms and real prices, book in a few steps on a phone, and come back later to view, pay for, change or cancel their stay.",
      "Behind the website sits the hotel's working system: a front desk dashboard for arrivals, walk-ins, check-in and check-out; housekeeping status; payments, receipts and refunds; reports; and a content editor so staff can change the website without a developer.",
      "The two halves share one database. When a guest books online, the room disappears from the calendar at the desk; when the desk takes a room out of service, the website stops selling it.",
    ],
    meta: [
      ["Industry", "Hospitality — hotel & suites"],
      ["Project type", "Website, booking engine, operations dashboard"],
      ["My role", "Design & full-stack development"],
      ["Platform", "Next.js · Supabase (PostgreSQL) · Vercel"],
      ["Status", "Live in production (November 2026)"],
      ["Users", "Guests · reception · housekeeping · finance · managers · owner"],
    ],
  },

  /* ----------------------------------------------------------- challenge */
  challenges: [
    {
      title: "Booking had to be trustworthy, not just pretty",
      body:
        "A hotel website that oversells a room or shows a price it can't honour costs real money and reputation. Availability and prices had to be decided by the server, and two guests racing for the last room had to be handled correctly.",
      image: "assets/images/booking/booking-2b-selected.webp",
      alt: "Choosing a room with a live price summary",
    },
    {
      title: "Most guests arrive on a phone",
      body:
        "Dates, guests, room choice, contact details and payment instructions all had to fit a small screen without sideways scrolling or giant forms — and photos had to stay light on mobile data.",
      image: "assets/images/booking/booking-mobile-rooms.webp",
      alt: "Booking page on a phone",
      tall: true,
    },
    {
      title: "Hotel staff are not software people",
      body:
        "Receptionists, housekeepers and finance staff each need a different, simple view. Each should only see what their job needs — a housekeeper should never see guests' phone numbers or payments.",
      image: "assets/images/admin/admin-today.webp",
      alt: "Front desk Today view",
    },
    {
      title: "Local payments without trusting the browser",
      body:
        "Guests in Bangladesh pay by bKash, Nagad, bank transfer or at the hotel. The system had to record reported transfers for staff to verify, and be ready for online gateways without ever treating a browser redirect as proof of payment.",
      image: "assets/images/booking/booking-4-review.webp",
      alt: "Review step with the full price breakdown",
    },
  ],

  /* -------------------------------------------------------------- design */
  design: {
    intro:
      "Quiet luxury: a deep sea-pine anchor, warm ivory grounds and champagne-gold accents, with a classic serif for headlines and a precise sans-serif for everything you read or tap. The guest site leads with photography and generous space; the admin uses the same palette at a denser, faster scale.",
    palette: [
      { name: "Pine 900", hex: "#0a2a21", use: "Brand anchor · dark surfaces" },
      { name: "Pine 800", hex: "#0f3b2e", use: "Primary buttons · headings" },
      { name: "Paper", hex: "#f8f4ec", use: "Page ground" },
      { name: "Ivory", hex: "#fffdf8", use: "Cards · forms" },
      { name: "Sand", hex: "#f1eadc", use: "Sections · fills" },
      { name: "Ink", hex: "#1f1d1a", use: "Body text" },
      { name: "Champagne", hex: "#c8ab74", use: "Accent · highlights" },
      { name: "Brass", hex: "#b08f58", use: "Eyebrows · details" },
      { name: "Focus", hex: "#8a6a35", use: "Focus ring (≥ 3:1 contrast)" },
    ],
    fonts: [
      {
        family: "Cormorant Garamond",
        css: "'Cormorant Garamond', Georgia, serif",
        role: "Headlines & wordmark",
        sample: "A short walk from the world's longest sea beach.",
      },
      {
        family: "Inter",
        css: "'Inter', system-ui, sans-serif",
        role: "Body, navigation, forms & the whole admin",
        sample: "Sea-view suites with private balconies, a pool to come back to, and breakfast with every room.",
      },
    ],
    principles: [
      ["Hierarchy", "One clear action per screen. Serif display type for emotion, sans-serif for anything functional."],
      ["Mobile-first", "Booking bar, room cards, the four-step booking flow and the admin all designed at 375 px first, tested at 375 px in Chrome."],
      ["Light & dark", "The guest site follows the visitor's system theme, with a manual toggle; every colour token has a dark counterpart."],
      ["Accessible by default", "Visible focus ring with at least 3:1 contrast, labelled form fields with inline errors, keyboard-reachable dialogs and menus."],
      ["Honest photography", "Only photos taken at the hotel — no stock — served as pre-sized WebP so phones download a fraction of the original weight."],
    ],
    // Real components, cropped from real screenshots: [image, focus x%, focus y%, zoom]
    components: [
      { name: "Availability bar", image: "assets/images/site/desktop-home.webp", pos: "50% 95%", size: "160%" },
      { name: "Room card with live price", image: "assets/images/booking/booking-2b-selected.webp", pos: "20% 55%", size: "170%" },
      { name: "Booking steps", image: "assets/images/booking/booking-4-review.webp", pos: "0% 12%", size: "190%" },
      { name: "Stay summary", image: "assets/images/booking/booking-4-review.webp", pos: "100% 90%", size: "200%" },
      { name: "Inline validation", image: "assets/images/booking/booking-3b-validation.webp", pos: "0% 62%", size: "190%" },
      { name: "Navigation", image: "assets/images/site/desktop-room-detail.webp", pos: "50% 0%", size: "130%" },
    ],
  },

  /* ------------------------------------------------------------- devices */
  // Each view: label + screenshot per device. Leave a device out if not captured.
  previews: [
    { label: "Home", desktop: "assets/images/site/desktop-home.webp", tablet: "assets/images/site/tablet-home.webp", mobile: "assets/images/site/mobile-home.webp" },
    { label: "Rooms", desktop: "assets/images/site/desktop-rooms.webp", tablet: "assets/images/site/tablet-rooms.webp", mobile: "assets/images/site/mobile-rooms.webp" },
    { label: "Room detail", desktop: "assets/images/site/desktop-room-detail.webp", mobile: "assets/images/site/mobile-room-detail.webp" },
    { label: "Booking", desktop: "assets/images/booking/booking-1-dates.webp", mobile: "assets/images/booking/booking-mobile-rooms.webp" },
    { label: "Dark mode", desktop: "assets/images/site/desktop-rooms-dark.webp" },
  ],
  fullPage: { image: "assets/images/site/desktop-home-full.webp", label: "Full homepage — hover or focus to scroll" },

  /* ------------------------------------------------------------ features */
  features: [
    {
      group: "Guest experience",
      items: [
        {
          name: "Live availability search",
          status: "live",
          purpose: "Guests pick dates and party size and see only rooms that are genuinely free, with the real price for their nights.",
          tech: "A database function checks every room of each type against overlapping stays, maintenance blocks and out-of-service rooms, and prices each night (weekday, Thursday/Friday weekend and seasonal rates).",
          stack: ["PostgreSQL function", "Next.js Server Components", "react-day-picker"],
          image: "assets/images/booking/booking-1-dates.webp",
        },
        {
          name: "Four-step booking flow",
          status: "live",
          purpose: "Rooms → guest details → review & pay → reserved, with a running price summary and a 15-minute room hold so the choice can't be taken mid-booking.",
          tech: "Holds are created on the server with a private token; the final confirmation re-prices the stay and refuses if the price changed; double submissions return the same booking.",
          stack: ["Server Actions", "Hold tokens", "Idempotency keys"],
          image: "assets/images/booking/booking-3-details.webp",
        },
        {
          name: "Manage my booking",
          status: "live",
          purpose: "With the booking reference plus phone or email, guests view their stay, invoice and receipts, report a transfer, ask for new dates or cancel.",
          tech: "Lookup is rate-limited per reference; contact details are masked; actions use short-lived access tokens checked inside the database.",
          stack: ["Signed access tokens", "Rate limiting", "Masking"],
          image: "assets/images/site/mobile-booking.webp",
        },
        {
          name: "Local payment methods",
          status: "live",
          purpose: "Pay at the hotel, bank transfer, or bKash/Nagad send-money with a transaction ID that staff verify before it counts as paid.",
          tech: "A ledger of payments, refunds and receipts. Online card (SSLCommerz) and bKash gateways have signature-checked, replay-protected webhook handlers ready for merchant credentials.",
          stack: ["Payment ledger", "Webhook signatures", "Idempotent receipts"],
          image: "assets/images/booking/booking-4-review.webp",
          note: "Online gateways: built, awaiting merchant accounts",
        },
        {
          name: "Rooms, offers & promo codes",
          status: "live",
          purpose: "Filterable rooms and suites with galleries, features and crossed-out published rates; automatic offers or codes applied during booking.",
          tech: "Offers are percentage or fixed, by room type and date, combinable or exclusive, with a hotel-wide maximum discount enforced when pricing.",
          stack: ["Pricing engine", "Promotions rules"],
          image: "assets/images/site/desktop-rooms.webp",
        },
        {
          name: "Contact, WhatsApp & enquiries",
          status: "live",
          purpose: "Click-to-chat WhatsApp, a contact form and an events enquiry form that land in the staff inbox.",
          tech: "Submissions are validated in the database; staff see and answer them under Enquiries.",
          stack: ["Database validation", "Staff inbox"],
          image: "assets/images/site/desktop-contact.webp",
        },
      ],
    },
    {
      group: "Hotel operations",
      items: [
        {
          name: "Front desk 'Today'",
          status: "live",
          purpose: "Arrivals, departures, in-house guests, bookings to confirm, month-to-date revenue and room status on one screen.",
          tech: "Server-rendered from permission-checked queries; every action (confirm, check in, record payment) is a database function that checks the role first.",
          stack: ["RBAC", "Server Components"],
          image: "assets/images/admin/admin-today.webp",
        },
        {
          name: "Bookings, calendar & walk-ins",
          status: "live",
          purpose: "Search by name, phone or reference; a room-by-date calendar; phone and walk-in bookings priced by the same engine as the website.",
          tech: "Room assignment refuses a room of the wrong type, out of service, or already taken those nights — enforced by constraints, not just the UI.",
          stack: ["Exclusion constraints", "Shared pricing engine"],
          image: "assets/images/admin/admin-calendar.webp",
        },
        {
          name: "Folio, payments & refunds",
          status: "live",
          purpose: "Each booking's bill, payments, numbered receipts and invoices; transfers to verify; refunds that need a second person to approve.",
          tech: "Payments are append-only with void instead of delete; refunds use a request → approve → paid-out workflow; reconciliation compares takings per method.",
          stack: ["Ledger", "Four-eyes approval", "Audit log"],
          image: "assets/images/admin/admin-booking-detail.webp",
        },
        {
          name: "Housekeeping",
          status: "live",
          purpose: "Dirty → cleaning → clean → inspected room board, cleaning tasks and repair reports.",
          tech: "Check-out marks the room dirty and opens one urgent cleaning task; marking a room clean closes it automatically (database triggers).",
          stack: ["Triggers", "Role-limited views"],
          image: "assets/images/admin/admin-mobile-today.webp",
        },
        {
          name: "Rooms & rates",
          status: "live",
          purpose: "Weekday and weekend prices, seasonal rates, room numbers, out-of-service and maintenance blocks, room photos and wording.",
          tech: "Content editors may change wording and photos but not prices or occupancy — split into separate database functions with separate permissions.",
          stack: ["Storage uploads", "Permission-split RPCs"],
          image: "assets/images/admin/admin-rooms.webp",
        },
        {
          name: "Website content (CMS)",
          status: "live",
          purpose: "Staff change any page section: save a draft, preview it, publish, or restore an earlier version; photo library with replace-everywhere.",
          tech: "Draft and published copies with version history; images resized in the browser before upload; in-use images can't be deleted.",
          stack: ["Draft / publish", "Versioning", "Supabase Storage"],
          image: "assets/images/admin/admin-content.webp",
        },
        {
          name: "Reports",
          status: "live",
          purpose: "Occupancy, revenue, ADR and RevPAR night by night, compared with the previous period, by channel, with CSV export.",
          tech: "Aggregations run in PostgreSQL; the chart is hand-built SVG with keyboard-accessible data points.",
          stack: ["SQL aggregation", "SVG charts"],
          image: "assets/images/admin/admin-reports.webp",
        },
        {
          name: "Guest messages",
          status: "ready",
          purpose: "Every email and WhatsApp message to guests — confirmation, changes, cancellation, payment receipts, reminders — with delivery status and resend.",
          tech: "An outbox with retries (up to 5, growing gaps) swept every 5 minutes by a scheduled database job; 7 email templates. Sending starts once the email provider is connected.",
          stack: ["Outbox pattern", "pg_cron + pg_net", "Templates"],
          image: "assets/images/admin/admin-messages.webp",
          note: "Built; email provider account pending",
        },
      ],
    },
    {
      group: "Platform engineering",
      items: [
        {
          name: "Role-based access in the database",
          status: "live",
          purpose: "Owner, super admin, manager, finance, receptionist, content editor and housekeeping each get exactly their permissions.",
          tech: "Row-Level Security on every table plus permission checks inside every staff function, so a bug in the UI can't expose data. Optional authenticator-app sign-in.",
          stack: ["Row-Level Security", "SECURITY DEFINER functions", "TOTP MFA (optional)"],
          image: "assets/images/admin/admin-bookings.webp",
        },
        {
          name: "Double-booking protection",
          status: "live",
          purpose: "A room can never be sold twice for the same night, even when many guests book at once.",
          tech: "Overlap-exclusion constraints on room nights plus serialised holds. Verified: 25 simultaneous holds for 3 free rooms → exactly 3 succeeded.",
          stack: ["btree_gist exclusion", "Concurrency test"],
          image: "assets/images/booking/booking-2-rooms.webp",
        },
        {
          name: "Image pipeline",
          status: "live",
          purpose: "Fast photos on phones without a paid image-optimisation service.",
          tech: "Each hotel photo is pre-generated as WebP at 480, 960 and 1600 px; a custom Next.js image loader picks the right size per screen.",
          stack: ["sharp", "Custom image loader", "WebP"],
          image: "assets/images/site/desktop-gallery.webp",
        },
        {
          name: "Scheduled jobs",
          status: "live",
          purpose: "Unpaid holds and bookings expire on time, gateway intents are tidied and messages are retried — even when nobody is using the site.",
          tech: "Four pg_cron jobs; the message sweep calls a secret-protected route over pg_net with the secret kept in Supabase Vault.",
          stack: ["pg_cron", "pg_net", "Vault"],
          image: "assets/images/admin/admin-messages.webp",
        },
      ],
    },
  ],

  /* --------------------------------------------------------------- stack */
  stack: [
    {
      group: "Frontend",
      items: [
        ["Next.js 16", "App Router, Server Components, Server Actions and route handlers"],
        ["React 19", "UI for the guest site and the admin"],
        ["TypeScript", "Typed end to end, including generated database types"],
        ["Tailwind CSS 4 + CSS Modules", "Design tokens as CSS variables; component-scoped styles"],
        ["Radix UI", "Accessible dialogs, menus, popovers and selects"],
        ["Motion & Lenis", "Page and step transitions; smooth scrolling on the guest site"],
        ["react-day-picker", "The date-range picker in the booking bar"],
      ],
    },
    {
      group: "Backend & data",
      items: [
        ["Supabase PostgreSQL 17", "Bookings, rooms, rates, payments, content and audit data"],
        ["Row-Level Security", "Every table locked down by role"],
        ["Database functions (RPC)", "Booking engine, pricing, payments and staff actions as permission-checked SQL"],
        ["Supabase Auth", "Staff sign-in with password and optional authenticator app"],
        ["Supabase Storage", "Room photos, website media and private guest documents"],
        ["pg_cron · pg_net · Vault", "Scheduled jobs and secret-protected background calls"],
      ],
    },
    {
      group: "Infrastructure & quality",
      items: [
        ["Vercel", "Hosting, HTTPS and deployments for blossomsquare.online"],
        ["Vitest + Testing Library", "376 unit, component and database tests"],
        ["PGlite", "Real PostgreSQL in WebAssembly: every migration and permission tested locally"],
        ["Chrome DevTools Protocol", "Custom headless-Chrome journeys and performance audits"],
        ["Staging project", "Every database change rehearsed before production"],
      ],
    },
  ],

  /* -------------------------------------------------------- architecture */
  architecture: {
    nodes: [
      { id: "guest", label: "Guest browser", group: "client", text: "The public website: rooms, offers, gallery, booking flow and 'manage my booking'. Works on phones first; light and dark themes." },
      { id: "staff", label: "Staff dashboard", group: "client", text: "The admin at /admin: front desk, housekeeping, payments, CMS, reports and team. Menus and actions depend on the signed-in person's role." },
      { id: "next", label: "Next.js on Vercel", group: "app", text: "Server-renders every page. Server Actions validate input and call the database with the visitor's own session — never with elevated rights. Security headers (CSP, HSTS, frame protection) on every response." },
      { id: "routes", label: "Route handlers", group: "app", text: "Narrow server endpoints: a health check for uptime monitoring, the secret-protected message sweep, and signature-checked payment and email webhooks." },
      { id: "auth", label: "Supabase Auth", group: "data", text: "Staff accounts with password sign-in, password reset and optional TOTP authenticator codes. Public sign-up is off; staff are invited." },
      { id: "db", label: "PostgreSQL + RLS", group: "data", text: "The heart of the system: bookings, rooms, rates, payments and content. Row-Level Security on every table; the booking engine, pricing and every staff action are database functions that check permissions themselves." },
      { id: "storage", label: "Storage", group: "data", text: "Public buckets for room photos and website media; a private bucket for guest documents. Upload rules: images only, size-limited, written only by permitted roles." },
      { id: "jobs", label: "pg_cron · pg_net", group: "data", text: "Four scheduled jobs: expire holds and unpaid bookings, expire payment intents, queue pre-arrival reminders, and sweep the message outbox." },
      { id: "email", label: "Email (Resend)", group: "ext", pending: true, text: "Seven guest email templates and delivery webhooks are built. Waiting for the hotel's email account; messages queue as 'Not set up' until then." },
      { id: "pay", label: "Payment gateways", group: "ext", pending: true, text: "SSLCommerz (card) and bKash online have signature-checked, replay-protected handlers ready for merchant credentials. A browser redirect is never treated as proof of payment." },
      { id: "wa", label: "WhatsApp", group: "ext", text: "Click-to-chat is live. Business Platform notifications are built and switch on when an account and approved templates exist." },
    ],
    // Connections drawn in the diagram: [from, to]
    links: [
      ["guest", "next"], ["staff", "next"], ["next", "routes"], ["next", "auth"], ["next", "db"], ["next", "storage"],
      ["jobs", "db"], ["jobs", "routes"], ["routes", "email"], ["routes", "pay"], ["guest", "wa"],
    ],
  },

  /* ------------------------------------------------------------- booking */
  booking: {
    intro:
      "The booking engine lives in the database, so the website, the front desk and the scheduled jobs all follow exactly the same rules.",
    steps: [
      { title: "Search", text: "Dates and guests go to an availability function that counts free rooms per type for every night of the stay.", image: "assets/images/booking/booking-1-dates.webp" },
      { title: "Choose rooms", text: "Each room type shows its real average nightly price and total; scarce rooms say 'Only one left'.", image: "assets/images/booking/booking-2-rooms.webp" },
      { title: "Hold", text: "Pressing continue creates a 15-minute hold with a private token. The rooms are reserved for this guest while they type.", image: "assets/images/booking/booking-2b-selected.webp" },
      { title: "Guest details", text: "Clear labels, a country picker and inline errors; the server validates everything again.", image: "assets/images/booking/booking-3b-validation.webp" },
      { title: "Review & pay", text: "Every line is visible: room nights, breakfast, service charge, VAT and the total. Promo codes apply here; payment method is chosen.", image: "assets/images/booking/booking-4-review.webp" },
      { title: "Reserved", text: "Confirmation re-prices the stay on the server. If anything changed, the guest is asked to review; otherwise a reference like BSQ-12345 is issued and the confirmation queued." },
    ],
    pricing: {
      caption: "A real quote from the browser test — Deluxe Couple, 2 nights, 2 adults",
      lines: [
        ["Room nights (2 × ৳3,500)", 7000],
        ["Service charge 10%", 700],
        ["VAT 15% (on rooms + service)", 1155],
      ],
      total: 8855,
      currency: "৳",
      note: "The stored booking matched this to the taka.",
    },
    guarantees: [
      ["No overselling", "Overlap-exclusion constraints on room nights; 25 simultaneous attempts on 3 free rooms produced exactly 3 holds."],
      ["No fake prices", "The client never sends a price that is trusted. A confirmation claiming ৳1 is refused with PRICE_CHANGED."],
      ["No duplicates", "Ten identical confirmations at once created one booking; the other nine were recognised as replays."],
      ["No spam floods", "At most 3 website bookings an hour per email or phone, and limited lookups per booking reference."],
    ],
  },

  /* --------------------------------------------------------------- admin */
  admin: {
    intro:
      "A calm, fast workspace for every role. Shown here with the app's built-in sample data; phone numbers, emails and booking references are masked.",
    views: [
      { label: "Today", image: "assets/images/admin/admin-today.webp", text: "Arrivals, departures, in-house guests, bookings to confirm, month-to-date figures and room status." },
      { label: "Bookings", image: "assets/images/admin/admin-bookings.webp", text: "Tabs for to confirm, arriving, in house, leaving, upcoming and cancelled; search by name, phone or reference." },
      { label: "Calendar", image: "assets/images/admin/admin-calendar.webp", text: "Room-by-night availability with confirmed, pending and in-house stays." },
      { label: "Folio", image: "assets/images/admin/admin-booking-detail.webp", text: "One booking: stay, room assignment, guest, bill, payments, invoice and messages." },
      { label: "Rooms & rates", image: "assets/images/admin/admin-rooms.webp", text: "Weekday and weekend rates, published rate, descriptions, online availability and photos." },
      { label: "Reports", image: "assets/images/admin/admin-reports.webp", text: "Revenue, occupancy, ADR and RevPAR against the previous period, with export." },
      { label: "Website", image: "assets/images/admin/admin-content.webp", text: "Every editable section of the public site, with draft, preview and publish." },
      { label: "Messages", image: "assets/images/admin/admin-messages.webp", text: "Delivery services and every guest message with status and resend." },
      { label: "On a phone", image: "assets/images/admin/admin-mobile-today.webp", text: "The same dashboard on a phone for staff on the move.", mobile: true },
    ],
  },

  /* ------------------------------------------------------------- process */
  // Dates from the production migration history and release records.
  timeline: [
    { date: "14 Nov 2026", title: "Project set up", text: "Production database project created in Supabase (Singapore region)." },
    { date: "16 Nov 2026", title: "Foundation", text: "Room types, rooms, bookings, hotel settings and rate line-up; least-privilege grants from the first migration." },
    { date: "17 Nov 2026", title: "Design system & public site", text: "Ivory, pine and champagne token system with light and dark themes; every guest page built and deployed." },
    { date: "17 Nov 2026", title: "Access architecture", text: "Seven roles, 26 permissions, Row-Level Security, audit log and storage rules." },
    { date: "18 Nov 2026", title: "Booking engine", text: "Availability, holds, pricing, confirmations, guest self-service; released in two guarded parts." },
    { date: "18 Nov 2026", title: "CMS & operations", text: "Website editor, room management, housekeeping, team management and promotions." },
    { date: "18 Nov 2026", title: "Payments & messaging", text: "Payment ledger, receipts, refunds, webhook framework, email templates, WhatsApp and scheduled sweeps." },
    { date: "18 Nov 2026", title: "QA & production release", text: "376 tests, 38/38 browser journeys, concurrency checks, production audit; fixes released with a backup and rollback plan." },
  ],

  /* ------------------------------------------------ challenges & solutions */
  solutions: [
    {
      title: "Two guests, one last room",
      problem: "Simultaneous bookings could both see a room as free and both try to take it.",
      approach: "Wrote a concurrency script that fires many truly simultaneous requests at a staging database through the public API.",
      solution: "Room nights are protected by overlap-exclusion constraints and holds are taken inside the database transaction; confirmations are idempotent.",
      result: "25 simultaneous holds on 3 free rooms → exactly 3 succeeded, 22 refused as sold out; 10 identical confirmations → 1 booking.",
    },
    {
      title: "Photos too heavy for phones",
      problem: "The booking page downloaded about 946 KB of photos on a phone; the platform's image optimiser is a paid feature.",
      approach: "Measured each page in headless Chrome with a throttled 4G connection and slowed CPU to find where the bytes went.",
      solution: "Pre-generated WebP copies at three widths and a custom image loader that serves the smallest one that fits.",
      result: "Booking-page photos 946 KB → 105 KB; largest-content time on that page 7.9 s → 4.3 s under the same throttling.",
    },
    {
      title: "Bugs that only appear in the database",
      problem: "The browser tests passed, but cross-checking the database afterwards showed duplicate cleaning tasks per check-out and a change request left open on a cancelled booking.",
      approach: "After each browser run, queried the staging database for anything that didn't add up, instead of trusting green screens.",
      solution: "Triggers keep one open cleaning task per room, close it when the room is marked clean, and close a booking's open requests when it ends.",
      result: "Covered by new database tests; rehearsed on staging, then released to production with a tested rollback script.",
    },
    {
      title: "A permission gap found by testing a real job",
      problem: "Walking through the content editor's day showed they could not update room descriptions at all — only managers could.",
      approach: "Wrote journey tests for every staff role, step by step, with each role's real permissions.",
      solution: "Separate database functions for room wording and photos (content editors) versus names, beds, occupancy and prices (managers), and an editor-only form mode.",
      result: "Editor changes appear on the public room pages; price and occupancy changes by an editor are refused.",
    },
    {
      title: "Changing a live database safely",
      problem: "Large schema changes had to reach production without a window where new tables were exposed or half-applied.",
      approach: "Every migration rehearsed first on a staging project and on an in-memory PostgreSQL (PGlite) in the test suite.",
      solution: "Big releases split into parts with an interim security guard between them; a down-script for every release, tested to restore the previous schema exactly; backups before each release.",
      result: "27 production migrations applied; post-release checks of permissions, security advisors and data counts recorded each time.",
    },
    {
      title: "A sideways scroll on small phones",
      problem: "The booking page was briefly 13 px wider than a 375 px screen during the step transition.",
      approach: "Automated a 16-page check at 375 px width that measures document width after every interaction.",
      solution: "Clipped horizontal overflow on the animated container while keeping a small margin for focus rings.",
      result: "All 16 checked pages fit a 375 px screen.",
    },
  ],

  /* ------------------------------------------------------------ security */
  security: {
    implemented: [
      "Row-Level Security on every public table; staff actions are permission-checked database functions",
      "Seven roles; nobody can change their own role or appoint someone above themselves",
      "Optional authenticator-app (TOTP) sign-in for any staff member",
      "Prices, availability and payments decided on the server, never by the browser",
      "Guest self-service uses short-lived tokens; contact details are masked",
      "Rate limits on staff sign-in, website bookings and booking lookups",
      "Webhook signature checks, idempotency and replay protection",
      "Append-only audit log of who changed what, and when",
      "Secrets kept server-side (enforced by an automated test); secrets for jobs in Supabase Vault",
      "HTTPS with HSTS, Content-Security-Policy, X-Frame-Options, nosniff, Referrer- and Permissions-Policy",
      "Upload rules: images only, size-limited, private bucket for guest documents",
      "Tested rollback scripts and a backup before every production release",
    ],
    planned: [
      "Automatic daily backups (requires the database's paid plan)",
      "Shared rate limiting at the edge (current sign-in limiter is per server instance)",
      "Nonce-based script and style policy on top of the current CSP",
      "Error tracking and alerting beyond the built-in health endpoint",
    ],
    disclaimer: "No system is perfectly secure. These are the measures implemented and tested so far.",
  },

  /* --------------------------------------------------------- performance */
  performance: {
    method:
      "Measured on the live site with a custom headless-Chrome script: 390 px phone, simulated 4G (1.6 Mbps, 150 ms) and 4× CPU slow-down, cache off. Before = earlier release; after = current release (median of two runs where they differed little).",
    metrics: [
      { label: "Booking page — photo bytes", before: "946 KB", after: "105 KB", good: true },
      { label: "Booking page — total transferred", before: "1,427 KB", after: "587 KB", good: true },
      { label: "Booking page — largest content", before: "7.9 s", after: "4.3 s", good: true },
      { label: "Homepage — total transferred", before: "1,148 KB", after: "~590 KB", good: true },
      { label: "Layout shift (CLS)", before: "≤ 0.003", after: "0 in most runs", good: true },
      { label: "Homepage — largest content", before: "5.9 s", after: "5.8–9.1 s", good: false, note: "Not improved: limited by JavaScript, not images. Next optimisation." },
    ],
    lighthouse: "Lighthouse scores: not yet measured — to be added after an audit.",
    accessibility: [
      "Semantic landmarks and one h1 per page",
      "Visible focus ring with ≥ 3:1 contrast on every surface",
      "Form labels, required markers and inline error messages",
      "Keyboard-operable dialogs, menus, date picker and chart",
      "Light and dark themes from the same token system",
      "Checked at 375 px: no horizontal scrolling on 16 key pages",
    ],
  },

  /* ------------------------------------------------------------ outcomes */
  outcomes: {
    delivered: [
      ["A live hotel website", "Rooms, dining, facilities, events, offers, gallery, FAQ and contact — published at blossomsquare.online."],
      ["Direct online booking", "Guests can reserve with real availability and full price transparency, then manage their booking themselves."],
      ["One system for the hotel", "Front desk, housekeeping, payments, reports, website content and team in one role-aware dashboard."],
      ["Staff can update the website", "Draft, preview, publish and history — no developer needed for text and photo changes."],
      ["Documentation", "Staff guide (also as a PDF), deployment, backup and rollback procedures, and a release report with verified results."],
    ],
    measuredNote:
      "Business results (bookings, revenue, conversion) are not measured yet — the platform launched in November 2026. These are delivered capabilities, not claimed outcomes.",
  },

  /* -------------------------------------------------------- contribution */
  contributions: [
    ["Product & UX", "Guest journeys, staff workflows per role, information architecture and the booking flow."],
    ["Visual design", "The token-based design system, typography, light and dark themes, and the admin's visual language."],
    ["Frontend", "Every guest page and admin screen in Next.js, React and TypeScript, mobile-first and accessible."],
    ["Database & backend", "Schema, Row-Level Security, the booking and pricing engine, payments ledger and messaging outbox in PostgreSQL."],
    ["Integrations", "Supabase Auth and Storage, scheduled jobs, webhook framework for payment and email providers."],
    ["Quality", "376 automated tests, browser journeys, concurrency checks and a production audit."],
    ["Release & operations", "Staging rehearsals, production migrations with rollbacks, Vercel deployment, domain and HTTPS, staff documentation."],
  ],

  /* ------------------------------------------------------------ gallery */
  gallery: [
    { src: "assets/images/site/desktop-home.webp", caption: "Homepage hero with the availability bar", w: 1440, h: 900 },
    { src: "assets/images/site/mobile-home.webp", caption: "Homepage on a phone", w: 780, h: 1688, tall: true },
    { src: "assets/images/site/desktop-room-detail.webp", caption: "Room detail: gallery, rates and booking card", w: 1440, h: 900 },
    { src: "assets/images/site/desktop-gallery.webp", caption: "Gallery — only photos taken at the hotel", w: 1440, h: 900 },
    { src: "assets/images/booking/booking-4-review.webp", caption: "Booking step three: review with full price breakdown", w: 1440, h: 900 },
    { src: "assets/images/site/mobile-room-detail.webp", caption: "Room detail on a phone", w: 780, h: 1688, tall: true },
    { src: "assets/images/site/desktop-dining.webp", caption: "Dining page", w: 1440, h: 900 },
    { src: "assets/images/site/desktop-rooms-dark.webp", caption: "Rooms in dark mode", w: 1440, h: 900 },
    { src: "assets/images/admin/admin-calendar.webp", caption: "Admin: availability calendar (sample data)", w: 1440, h: 900 },
    { src: "assets/images/admin/admin-reports.webp", caption: "Admin: reports (sample data)", w: 1440, h: 900 },
    { src: "assets/images/site/tablet-rooms.webp", caption: "Rooms on a tablet", w: 1668, h: 2224, tall: true },
    { src: "assets/images/site/desktop-facilities.webp", caption: "Facilities page", w: 1440, h: 900 },
  ],
};
