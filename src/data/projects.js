// ── Edit this file to fill in your real project details ─────────────────────
export const projects = [
  // Client work at Ancala: no screenshots or repository links, the code and screens belong to the client.
  {
    slug: 'mbpj-seis-pj-kompaun',
    title: 'MBPJ: SEIS COB Module and PJ Kompaun',
    role: 'Developer on the Ancala team (client work)',
    description:
      'Two systems for Majlis Bandaraya Petaling Jaya: the COB complaint module in the staff system SEIS, and PJ Kompaun, the public portal for compound appeals.',
    longDescription: `
      Client work at Ancala Solution for Majlis Bandaraya Petaling Jaya (MBPJ). I worked on two connected systems: SEIS, the internal system council staff use, and PJ Kompaun, the public portal where people look up their compounds and appeal online.

      In SEIS I built the complaint side of the COB (Commissioner of Buildings) module: registering a complaint, recording statements with Borang 29 notices, minutes, the case diary and documents, then compound recommendations, summons and the PDF forms officers print. Every save goes through an Oracle stored procedure that I wrote with the screen.

      In PJ Kompaun I built compound search, online appeals with attachments, eMBPJ single sign-on (OIDC) and the ePay@MBPJ payment link for accepted appeals, plus a token-secured API so SEIS can read appeal attachments. Both systems run on Laravel and Oracle.
    `,
    tags: ['Laravel', 'Oracle', 'PL/SQL', 'Livewire', 'Blade', 'Playwright'],
    images: [],
    features: [
      'SEIS: complaint register and case file for the COB (building commissioner) unit',
      'Statement recording with question sets, Borang 29 notices and printed forms',
      'Minutes, case diary, photos, document checklist and private file uploads',
      'Compound recommendations, compound and summons generation, with PDF forms',
      'Oracle stored procedures behind every save, audit logging and menu-based access rights',
      'PJ Kompaun: compound search, and one online appeal for up to 20 compounds with attachments',
      'Appeal tracking in five tabs, with a 14-day window and the ePay@MBPJ link for accepted appeals',
      'eMBPJ single sign-on (OIDC with PKCE), a printable compound copy, and a token-secured API for SEIS',
    ],
    flows: [
      {
        title: 'A COB case in SEIS',
        steps: [
          { who: 'Officer', label: 'Registers the complaint: an offence, or an ignored award' },
          { who: 'Officer', label: 'Records statements, with Borang 29 notices up to three times per person' },
          { who: 'Officer', label: 'Keeps minutes, the case diary, photos and documents on the case' },
          { who: 'Officer', label: 'Recommends a compound, or issues a summons when it cannot be compounded' },
          { who: 'SEIS',    label: 'Prints the forms and writes an audit entry at each stage' },
        ],
        note: 'Offences usually end in a compound and ignored awards in prosecution. Every save goes through an Oracle stored procedure.',
      },
      {
        title: 'An online compound appeal (PJ Kompaun to SEIS)',
        steps: [
          { who: 'Public',     label: 'Signs in with eMBPJ single sign-on and searches their compounds' },
          { who: 'Public',     label: 'Picks up to 20 compounds, gives a reason and attaches up to 5 files' },
          { who: 'PJ Kompaun', label: 'Saves the whole appeal in one Oracle stored procedure call' },
          { who: 'SEIS staff', label: 'Read the attachments through the token-secured API and decide' },
          { who: 'Public',     label: 'Sees the result, and an accepted appeal shows an ePay link with 14 days to pay' },
        ],
        note: 'Compounds already under appeal, closed or summonsed are blocked. A rejected appeal can be filed again.',
      },
    ],
    github: '',
    demo: '',
  },
  {
    slug: 'mbsj-mpp-portal',
    title: 'MBSJ: MPP Portal',
    role: 'Developer on the Ancala team (client work)',
    description:
      'Portal for the residents’ representative councils (MPP) of Majlis Bandaraya Subang Jaya. I built its Utiliti MPP module: electricity and water bills for community halls and cabins across 24 zones, tracked against yearly allocations.',
    longDescription: `
      Client work at Ancala Solution for Majlis Bandaraya Subang Jaya (MBSJ). The portal supports the Majlis Perwakilan Penduduk (MPP), the residents’ representative councils across 24 zones: their programmes, budgets, meetings and reports.

      My main piece is the Utiliti MPP module. MPP zones run community halls and cabins, and the council gives each type of asset a yearly utility allocation. Staff register each hall or cabin in its zone with its TNB and Air Selangor account numbers, then enter every month’s electricity and water bills, including the part the MPP pays itself. The module works out how much of the allocation each asset has left as the year goes on, and a 12-month grid per zone shows which months are still missing.

      The yearly Excel report has three sheets: monthly TNB bills, monthly water bills, and a summary per hall with the allocation used, the balance, what the MPP still owes and arrears, with zone subtotals. Every save goes through a MySQL stored procedure. I also built the main dashboard, with Chart.js charts filtered by year, programme type and zone, where zone users see only their own zone.
    `,
    tags: ['Laravel 12', 'MySQL', 'Stored procedures', 'Laravel Excel', 'Chart.js', 'Blade'],
    images: [],
    features: [
      'Utiliti MPP: register community halls and cabins per zone, with TNB and Air Selangor account numbers',
      'Yearly utility allocation per asset type, saved as one header with its detail lines',
      'Monthly electricity and water bills per asset, including the part the MPP pays itself',
      'Running allocation balance per asset, worked out from every earlier month of the year',
      '12-month grid per zone showing which months are filled in and which are missing',
      'Excel report with three sheets: TNB bills, water bills, and a summary with balance, amount owed and arrears',
      'Dashboard with Chart.js charts by year, programme type and zone, scoped to each user’s zone',
      'Also: maintenance allocations split across the 24 zones, council-member reports and a public member search',
    ],
    flows: [
      {
        title: 'A month of utility bills',
        steps: [
          { who: 'Admin',  label: 'Sets the year’s allocation for each asset type' },
          { who: 'Staff',  label: 'Registers each hall or cabin in its zone with its TNB and water account numbers' },
          { who: 'Staff',  label: 'Opens the zone’s 12-month grid and picks a month' },
          { who: 'Staff',  label: 'Enters each asset’s electricity and water bills, and the part the MPP paid' },
          { who: 'System', label: 'Shows each asset’s remaining allocation for the year' },
        ],
        note: 'Remaining allocation = yearly allocation − this month’s net bills − the net bills of every earlier month.',
      },
      {
        title: 'The yearly utilities report',
        steps: [
          { who: 'Staff',         label: 'Picks the year' },
          { who: 'Laravel Excel', label: 'Builds a sheet of monthly TNB bills per hall, with zone subtotals' },
          { who: 'Laravel Excel', label: 'Builds the same sheet for water bills' },
          { who: 'Laravel Excel', label: 'Adds a summary: allocation used, balance, amount the MPP owes and arrears' },
        ],
        note: 'Every save behind these numbers goes through a MySQL stored procedure.',
      },
    ],
    github: '',
    demo: '',
  },
  // Personal projects
  {
    slug: 'project-one',
    title: 'UnitCare (MRS)',
    role: 'Sole developer',
    description:
      'Resident portal for an apartment community: maintenance tickets, QR visitor passes, facility booking and parcels. Two Laravel apps over MySQL stored procedures, tested against a written spec.',
    longDescription: `
      UnitCare (the GitHub repository is MRS, Maintenance Resident System) is a resident portal for an apartment community. Residents report maintenance problems, pre-register visitors with a QR pass, book facilities and see parcels waiting for them, while admins, security guards and technicians each get their own screens.

      It is two Laravel apps: a Blade interface with session login, and a separate JSON API that the interface calls with Basic Auth credentials, checked once in middleware. Most data access goes through MySQL stored procedures, so the data rules live in one place, the same pattern I use with Oracle at work.

      I wrote a requirements spec (SRS) with use cases, then 64 Playwright end-to-end cases across eight modules, each traced to a use case and shared with a test specification and report. Every run rebuilds a throwaway database from the schema and stored procedures, so results are repeatable. The whole stack runs in Docker, with PHP-FPM and Nginx for each app.
    `,
    tags: ['Laravel 12', 'MySQL', 'Stored procedures', 'Blade', 'Docker', 'Playwright'],
    image: '/images/project-1-dashboard.jpg',
    cardImage: '/images/project-1-landing.jpg',   // optional: image on the home page row, defaults to image
    images: [                // gallery: a path, or { src, caption }
      { src: '/images/project-1-landing.jpg',      caption: 'Landing page' },
      { src: '/images/project-1-login.jpg',        caption: 'Sign in' },
      { src: '/images/project-1-requests.jpg',     caption: 'Admin: all maintenance requests, filtered by status' },
      { src: '/images/project-1-ticket.jpg',       caption: 'Admin: assign a technician and follow the ticket discussion' },
      { src: '/images/project-1-visitor-pass.jpg', caption: 'Resident: visitor pass with QR code' },
      { src: '/images/project-1-check-in.jpg',     caption: 'Security: find a visitor at the gate and check them in' },
      { src: '/images/project-1-booking.jpg',      caption: 'Resident: book a facility from the availability grid' },
      { src: '/images/project-1-parcels.jpg',      caption: 'Security: parcels waiting for pickup' },
    ],
    features: [
      'Four roles (admin, resident, security, technician) with role-based routes',
      'Maintenance tickets with priority, attachments, technician assignment and comment threads',
      'Visitor pre-registration with a QR pass, and check-in and check-out at the gate',
      'Facility booking with an availability check and admin approval',
      'Parcel logging and collection tracking for security and residents',
      'Announcements, in-app notifications and reports',
      '64 Playwright end-to-end cases across eight modules, each traced to a use case in the SRS',
      'Docker setup with PHP-FPM and Nginx for each app',
    ],
    flows: [
      {
        title: 'Maintenance ticket',
        steps: [
          { who: 'Resident',   label: 'Submits a ticket' },
          { who: 'Admin',      label: 'Assigns a technician' },
          { who: 'Technician', label: 'Marks it in progress' },
          { who: 'Technician', label: 'Marks it completed' },
          { who: 'Admin',      label: 'Closes the ticket' },
        ],
        note: 'Residents, admins and technicians can all comment on the ticket.',
      },
      {
        title: 'One request, end to end',
        steps: [
          { who: 'Browser',   label: 'Submits a form in the Blade app' },
          { who: 'Blade app', label: 'Calls the JSON API with Basic Auth credentials' },
          { who: 'API',       label: 'One middleware checks the credentials' },
          { who: 'API',       label: 'Calls a MySQL stored procedure' },
          { who: 'MySQL',     label: 'The procedure applies the data rules and saves' },
        ],
        note: 'The Blade app only renders screens. Every data call goes through the API, so the rules live in one place.',
      },
      {
        title: 'A test run',
        steps: [
          { who: 'Setup',      label: 'Rebuilds a throwaway database from the schema and stored procedures' },
          { who: 'Setup',      label: 'Seeds test accounts and facilities' },
          { who: 'Setup',      label: 'Logs in once per role and saves the sessions' },
          { who: 'Playwright', label: 'Runs 64 cases across eight modules' },
          { who: 'Report',     label: 'Each case traces to a use case in the SRS' },
        ],
        note: 'For tests, both apps run on PHP’s built-in server, so the Docker stack and the development database are never touched.',
      },
    ],
    github: 'https://github.com/nazrul-ancala/MRS',
    demo: '',
  },
  {
    slug: 'project-three',
    title: 'Wedding Memories',
    role: 'Developer on a small team',
    description:
      'Mobile web app where wedding guests share photos, videos and wishes on one live wall. Media lives on Cloudflare R2, and releases deploy to a VPS through GitHub Actions.',
    longDescription: `
      Wedding Memories was built for a real wedding. Guests open it on their phone, join with just a name, and add photos, albums, videos and wishes to one live wall that updates as people post. A separate screen shows the couple's DuitNow QR code for money gifts, and the couple runs everything from a passcode-protected admin screen.

      Photos and videos go to Cloudflare R2, not the app server. The phone resizes images, asks the server for a signed upload link and sends the file straight to R2, so large uploads never pass through the VPS. Files are served from a cached Cloudflare media domain with no egress charge, which suits a one-day event where every guest keeps scrolling the wall.

      The app runs on a Linux VPS as a Node service behind an HTTPS reverse proxy, with Supabase for Postgres and Realtime. Every push runs lint, type checks, unit tests and a build that scans the bundle for leaked secrets. Publishing a GitHub Release waits for an approval, then GitHub Actions connects over SSH with a key that can only run the deploy script, which checks out the tag, builds and restarts. I built that deploy pipeline, the admin dashboard and part of the launch hardening.
    `,
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Cloudflare R2', 'GitHub Actions', 'Linux VPS'],
    image: '/images/project-3-guest-wall.jpg',
    images: [
      { src: '/images/project-3-guest-share.jpg', caption: 'Guest: the share menu, writing a wish, and building a photo strip' },
      { src: '/images/project-3-admin.jpg',       caption: 'Admin: event details and the editor for the photo-strip template' },
    ],
    features: [
      'Guests join with a name only, no password',
      'Live wall of photos, albums, videos and wishes, updated through Supabase Realtime',
      'Photo strip editor: three photos in a 1080 by 1920 story template',
      'DuitNow QR screen for money gifts, and an admin screen for moderation, settings and a zip download',
      'Uploads go straight to Cloudflare R2 through signed links, and the server checks each file afterwards',
      'Media served from a cached Cloudflare domain, with a 9 GB storage cap per event',
      'CI on every push: lint, type checks, unit tests, build and a leaked-secret scan',
      'Releases deploy to the VPS after an approval, and rolling back means redeploying an older tag',
    ],
    flows: [
      {
        title: 'Posting a photo (Cloudflare R2)',
        steps: [
          { who: 'Phone',  label: 'Resizes the photos' },
          { who: 'Server', label: 'Checks limits and returns signed upload links, valid for 15 minutes' },
          { who: 'Phone',  label: 'Uploads the files straight to Cloudflare R2' },
          { who: 'Server', label: 'Checks each file’s size, type and first bytes, then creates the post' },
          { who: 'Wall',   label: 'The post appears live for every guest' },
        ],
        note: 'If an upload fails, the phone cancels it, and an hourly sweep removes any files left behind.',
      },
      {
        title: 'Shipping a release (CI/CD to the VPS)',
        steps: [
          { who: 'Developer',      label: 'Publishes a GitHub Release, for example v1.2.0' },
          { who: 'GitHub Actions', label: 'Waits until a reviewer approves production' },
          { who: 'GitHub Actions', label: 'Connects to the VPS over SSH with a pinned host key' },
          { who: 'VPS',            label: 'The deploy script checks out the tag, builds and restarts the service' },
        ],
        note: 'The SSH key can only run the deploy script. To roll back, run the same workflow with an older tag.',
      },
    ],
    github: 'https://github.com/NKiNU/Wedding_Celebration',
    demo: '',
  },
]
