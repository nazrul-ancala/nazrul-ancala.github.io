// ── Edit this file to fill in your real project details ─────────────────────
export const projects = [
  {
    slug: 'project-one',
    title: 'UnitCare',
    role: 'Sole developer',
    description:
      'Resident portal for an apartment community: maintenance tickets, visitor passes, facility booking and parcels, with a separate dashboard for each role.',
    longDescription: `
      UnitCare (the GitHub repository is called Residential Management System) is a web system for running a residential community. Residents report maintenance problems, pre-register visitors, book facilities and see parcels waiting for them. Admins, security guards and technicians each get their own screens.

      A resident submits a ticket with a category, a priority and up to five attachments. The admin assigns it to a technician, who updates the status and comments on the ticket until it is closed.

      It is two Laravel apps: a Blade interface with session login, and a separate JSON API that the interface calls. Most data access goes through MySQL stored procedures. It runs in Docker, and a Playwright suite of about 64 end-to-end cases covers eight modules, each traced to a use case in a written requirements spec.
    `,
    tags: ['Laravel 12', 'MySQL', 'Blade', 'Bootstrap', 'Docker', 'Playwright'],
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
      'Visitor pre-registration with QR pass, gate check-in and nightly auto-checkout',
      'Facility booking with an availability check and admin approval',
      'Parcel logging and collection tracking for security and residents',
      'Announcements, in-app notifications and reports',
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
        title: 'Visitor pass',
        steps: [
          { who: 'Resident', label: 'Registers the visitor' },
          { who: 'Resident', label: 'Gets a QR pass code' },
          { who: 'Security', label: 'Looks the pass up at the gate' },
          { who: 'Security', label: 'Checks the visitor in, later out' },
        ],
        note: 'An auto-checkout command is scheduled for 00:01 each day. Nothing in the Docker or Render setup runs the Laravel scheduler yet.',
      },
    ],
    decisions: [
      {
        title: 'A thin interface over a separate API',
        text: 'The Blade app only renders screens. Every data call goes to a JSON API, and one middleware checks the API credentials, so the check is not repeated in each controller.',
      },
      {
        title: 'Rules in stored procedures',
        text: 'Almost all create, read, update and delete work goes through 11 MySQL stored procedures, so the data rules live in one place. The trade-off: there are no PHPUnit tests, so behaviour is checked end to end through the interface instead.',
      },
      {
        title: 'Tests tied to a written spec',
        text: 'Each of the 64 Playwright cases traces to a use case in the requirements spec. Cases for known defects are declared as expected failures, so the gaps stay visible instead of being hidden.',
      },
    ],
    nextSteps: [
      'Email notifications and password reset are not built. Notifications are in-app only.',
      'The daily auto-checkout needs the deployment to run the Laravel scheduler.',
      'Only the end-to-end suite exists, with no unit tests yet.',
      'Authorization and password handling need hardening before real use.',
    ],
    github: 'https://github.com/nazrul-ancala/Residential-Management-System',
    demo: '',
  },
  {
    slug: 'project-two',
    title: 'Restaurant Management System',
    role: 'Sole developer',
    description:
      'Role-based restaurant system: QR ordering at the table, a live kitchen board, payments with refunds, inventory and reports.',
    longDescription: `
      Restaurant Management System runs the daily work of a restaurant from one web app. Staff sign in with one of five roles (administrator, manager, waiter, chef, cashier) and each lands on their own page. Customers scan a QR code at the table and order from the menu without logging in.

      An order moves from pending to preparing, ready, served and completed, and each step is limited to specific roles. The kitchen board updates live over Socket.IO. Completing an order records the payment method, and a refund needs a reason and is written to the audit log.

      It is a TypeScript monorepo: an Express API with Prisma and PostgreSQL, and a React frontend built on the Velzon admin theme. Inventory is tracked by hand, with a stock-movement history. Twenty-four Playwright end-to-end tests cover menu, tables, orders, kitchen, payments and inventory.
    `,
    tags: ['TypeScript', 'Express 5', 'React 18', 'PostgreSQL', 'Prisma', 'Socket.IO'],
    image: '/images/project-2-dashboard.jpg',
    cardImage: '/images/project-2-kitchen.jpg',
    images: [
      { src: '/images/project-2-kitchen.jpg',     caption: 'Kitchen: live ticket board, with an urgent highlight after 15 minutes' },
      { src: '/images/project-2-orders.jpg',      caption: 'Waiter: orders board from pending to served' },
      { src: '/images/project-2-qr-ordering.jpg', caption: 'Customer: scan the table QR code and order, no login' },
      { src: '/images/project-2-landing.jpg',     caption: 'Public landing page with signature dishes and restaurant details' },
      { src: '/images/project-2-payments.jpg',    caption: 'Cashier: payment ledger by method, with refunds' },
      { src: '/images/project-2-inventory.jpg',   caption: 'Inventory with reorder thresholds and low-stock alerts' },
      { src: '/images/project-2-reports.jpg',     caption: 'Reports: revenue by day and order types, with CSV export' },
      { src: '/images/project-2-audit-log.jpg',   caption: 'Audit log: each refund with its reason and the employee' },
    ],
    features: [
      'Five staff roles, each with its own landing page and permitted actions',
      'QR code per table, so customers order without logging in',
      'Order status flow with per-role transitions, cancel and recall',
      'Live kitchen board with an urgent highlight and sound alert',
      'Payments by cash, card or DuitNow QR, with refunds recorded in the audit log',
      'Menu with image upload, and inventory with stock history and low-stock alerts',
      'Reports for sales, menu, inventory, waste, staff and kitchen times, with CSV export',
    ],
    flows: [
      {
        title: 'Order status',
        steps: [
          { who: 'Waiter',  label: 'Creates the order' },
          { who: 'Chef',    label: 'Starts cooking' },
          { who: 'Chef',    label: 'Marks it ready' },
          { who: 'Waiter',  label: 'Serves it' },
          { who: 'Cashier', label: 'Completes it with a payment method' },
        ],
        note: 'Managers and administrators can do every step. A waiter, manager or administrator can cancel an open order. Refunding a completed order needs a reason and is written to the audit log.',
      },
      {
        title: 'QR order',
        steps: [
          { who: 'Customer', label: 'Scans the table QR code' },
          { who: 'Customer', label: 'Picks items and sends the order, no login' },
          { who: 'Kitchen board', label: 'The ticket appears live over Socket.IO' },
          { who: 'Chef', label: 'Starts cooking' },
        ],
        note: 'From there the order follows the same status flow as above.',
      },
    ],
    decisions: [
      {
        title: 'Order rules in one status table',
        text: 'The next allowed status and the roles allowed to make each step live in one table, not in scattered checks, so changing who may do what happens in one place.',
      },
      {
        title: 'Payment and status change together',
        text: 'Completing an order and recording its payment run in one database transaction, so an order cannot end up completed without a payment. Refunds work the same way.',
      },
      {
        title: 'Exact money and a price snapshot',
        text: 'Prices are stored as exact decimals, and the unit price is copied onto each order line, so editing a menu price later does not change old orders.',
      },
      {
        title: 'Controller, service, repository',
        text: 'Each backend module is split into controller, service and repository, with zod validation on input, so routing, rules and database access stay separate.',
      },
    ],
    nextSteps: [
      'Inventory is adjusted by hand. It is not deducted when an order completes, because there is no recipe model yet.',
      'The audit log records order refunds only.',
      'There are no receipts, and payments are recorded by method only, with no payment gateway.',
      'Only end-to-end tests exist (24 Playwright cases), with no unit tests.',
      'Security hardening is needed before production use.',
    ],
    github: 'https://github.com/nazrul-ancala/restaurant-management-system',
    demo: '',
  },
  {
    slug: 'project-three',
    title: 'Wedding Memories',
    role: 'Developer on a small team',
    description:
      'Mobile web app where wedding guests share photos, videos and wishes on one live wall, with a QR screen for money gifts.',
    longDescription: `
      Wedding Memories was built for a real wedding. Guests open it on their phone, join with just a name, and add photos, albums, videos and text wishes to one live wall. A separate screen shows the couple's DuitNow QR code for money gifts.

      New posts appear on the wall as they are made. Guests can also build a three-photo strip in a story-size template to share. The couple or organiser uses a passcode-protected admin screen to remove posts, change the event details and fonts, upload the QR code and download everything as a zip.

      It is a Next.js and TypeScript app on Supabase (Postgres and Realtime), with photos and videos stored in Cloudflare R2 through signed upload links. It has unit tests, and Playwright end-to-end tests run with iPhone Safari and Android Chrome profiles.
    `,
    tags: ['TypeScript', 'Next.js 16', 'React 19', 'Tailwind CSS', 'Supabase', 'Cloudflare R2'],
    image: '/images/project-3-guest-wall.jpg',
    images: [
      { src: '/images/project-3-guest-share.jpg', caption: 'Guest: the share menu, writing a wish, and building a photo strip' },
      { src: '/images/project-3-admin.jpg',       caption: 'Admin: event details and the editor for the photo-strip template' },
    ],
    features: [
      'Guests join with a name only, no password',
      'Live wall of photos, albums, videos and wishes, updated through Supabase Realtime',
      'Uploads go straight to Cloudflare R2 through signed links, with images resized on the phone',
      'Photo strip editor: three photos in a 1080 by 1920 story template',
      'A screen with the couple’s DuitNow QR code for money gifts',
      'Admin screen for moderation, event settings, fonts, the QR code and a zip download of everything',
    ],
    flows: [
      {
        title: 'Posting a photo',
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
        title: 'Photo strip',
        steps: [
          { who: 'Guest', label: 'Picks three photos' },
          { who: 'Phone', label: 'Draws them into a story-size template (1080 by 1920)' },
          { who: 'Phone', label: 'Uploads the finished image together with the three photos' },
          { who: 'Guest', label: 'Shares it or saves it to the phone' },
        ],
        note: 'The server only accepts a strip when the files have the exact shape: a 1080 by 1920 image plus three photos.',
      },
    ],
    decisions: [
      {
        title: 'Name-only identity',
        text: 'Guests join with a name and no password. Each phone gets a random token that is stored hashed on the server and kept in a cookie, and the server uses it to know which posts belong to whom.',
      },
      {
        title: 'Uploads that do not trust the phone',
        text: 'Uploads are two steps with signed links, the server works out the file type itself, and every file is checked after it is uploaded, so a forged request cannot attach arbitrary files to a post.',
      },
      {
        title: 'Media on Cloudflare R2',
        text: 'Photos and videos live in R2, not Supabase Storage, because reads carry no egress charge for a media-heavy, one-day event with many viewers. Supabase stays for Postgres and Realtime.',
      },
      {
        title: 'The phone makes the photo strip',
        text: 'The finished strip is drawn on the phone, the same way photos are resized, so the server does no image processing. A posted strip never changes, even if the template is replaced later.',
      },
    ],
    nextSteps: [
      'Checks on real iPhone and Android phones are still pending. The tests use browser profiles for both.',
      'Wedding-day traffic risks are written down but not fixed in code yet, for example a connection cap on the free Supabase plan.',
      'Uploads are a single request with no resume on a bad connection.',
      'One deployment serves one event. Several events would need the event to come from the address instead of a setting.',
    ],
    github: 'https://github.com/NKiNU/Wedding_Celebration',
    demo: '',
  },
]
