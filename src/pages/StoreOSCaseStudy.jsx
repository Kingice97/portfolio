import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, ShoppingCart, Package, Wallet, TrendingUp, Sparkles, ShieldCheck, CheckCircle2, Eye, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const fade = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: 'easeOut' },
};

const WHATSAPP_URL = 'https://wa.me/2348145659286?text=Hello%20Olubiyi%2C%20I%20saw%20your%20portfolio.%0AI%20am%20reaching%20out%20about%3A%20business%20project%20%2F%20job%20opportunity%20%2F%20other%0ADetails%3A';

function SectionHead({ no, label, title }) {
  return (
    <div className="mb-10 grid gap-4 border-t-4 border-[#C6A15B] pt-6 md:grid-cols-12 md:items-center">
      <p className="md:col-span-3"><span className="inline-flex items-center gap-2 bg-[#143628] px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E3C078] shadow-[4px_4px_0_#C6A15B]"><span className="bg-[#C6A15B] px-1.5 py-0.5 text-[#143628]">{no}</span>{label}</span></p>
      <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:col-span-9">{title}</h2>
    </div>
  );
}

const richTones = [
  'bg-[#143628] text-[#F7F3EC]',
  'bg-[#1E4D3B] text-[#FFF6DF]',
  'bg-[#0F2B20] text-[#F7F3EC]',
  'bg-[#1E4D3B] text-white',
  'bg-[#143628] text-[#FFF6DF]',
  'bg-[#16130E] text-[#F7F3EC]',
];

function RichList({ items, icon: Icon, offset = 0 }) {
  return (
    <ul className="mt-4 grid gap-3">
      {items.map((item, i) => (
        <li key={item} className={`flex gap-3 border-2 border-ink px-4 py-3.5 font-medium leading-relaxed shadow-[5px_5px_0_rgba(198,161,91,0.85)] ${richTones[(i + offset) % richTones.length]}`}>
          <Icon size={19} aria-hidden className="mt-1 shrink-0 text-[#E3C078]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function BandHead({ children, tone = 'bg-[#143628] text-[#E3C078]' }) {
  return <h3 className={`px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] shadow-[5px_5px_0_#C6A15B] ${tone}`}>{children}</h3>;
}

const facts = [
  ['Status', 'Self-built live demo with demo data'],
  ['Built by', 'Olubiyi Isaac Anu, end to end'],
  ['Front end', 'React and Tailwind CSS on Vercel'],
  ['Back end', 'Node.js and Express API on Render'],
  ['Data', 'MongoDB, Redis, and Cloudinary'],
  ['Access', 'JWT authentication, custom roles assigned to staff and enforced on the server, audit log, password reset'],
  ['Support and control', 'In-app support, notification preferences, unsubscribe, data export, account deletion'],
  ['Till hardware', 'Camera, USB and Bluetooth barcode scanning, shelf labels, 58 mm and 80 mm thermal receipts'],
  ['Responsive', 'Mobile checked layouts with no horizontal overflow'],
  ['Storefront', 'Public online storefront with online orders and product reviews'],
  ['KingIce AI', 'Assistant that answers from store data, not a general chatbot'],
];

const groupIcons = { Sell: ShoppingCart, Stock: Package, Money: Wallet, Grow: TrendingUp, 'KingIce AI': Sparkles };
const groupTones = { Sell: 'bg-[#143628]', Stock: 'bg-[#1E4D3B]', Money: 'bg-[#143628]', Grow: 'bg-[#1E4D3B]', 'KingIce AI': 'bg-[#0F2B20]' };
const featureGroups = [
  {
    name: 'Sell',
    summary: 'Fast at the counter, careful with the record.',
    items: [
      ['Point of sale and scanning', 'POS with split payment, credit sale, and held carts. Staff scan by camera using native BarcodeDetector with a fallback reader, by USB or Bluetooth keyboard-wedge scanner anywhere on the POS page, or by typing the SKU. Scanning again adds quantity with stock limits, and unknown codes open search or a permission-aware create flow.'],
      ['Returns and discount rules', 'Returns are recorded against the original sale, and discount rules keep price cuts consistent instead of improvised at the till.'],
      ['Thermal receipts and archive', 'Receipts print through the browser on 58 mm or 80 mm paper with branch, logo, items, totals, payments, copies, auto print after sale, test print, invoice barcode, and a signed QR link. Past receipts stay searchable and reprint on the saved settings.'],
    ],
  },
  {
    name: 'Stock',
    summary: 'Know what you have, what is coming, and what is expiring.',
    items: [
      ['Inventory, barcodes and labels', 'Products, stock levels, and every stock movement in one place. SKU and barcode uniqueness is scoped per store, EAN-13 check digits are validated, UPC equivalents resolve to the same product, in-store EAN-13 codes can be generated, and labels print for one or selected products on A4 or thermal rolls.'],
      ['Suppliers and purchase orders', 'Supplier records beside purchase orders, so restocking is a tracked flow, not a phone call and a memory.'],
      ['Batch expiry', 'Stock tracked by batch with expiry dates, so soon-to-expire items surface before they become a loss.'],
    ],
  },
  {
    name: 'Money',
    summary: 'Balances, costs, and closing, all reconciled.',
    items: [
      ['Debtors and customer detail', 'Customer detail pages with balances and a customer statement, so credit sales stay visible instead of becoming arguments.'],
      ['Expenses and payments ledger', 'Running costs recorded beside revenue, and a payments ledger that shows what was paid, how, and when.'],
      ['Daily closing and reports centre', 'A daily closing flow to end the day cleanly, plus a reports centre, analytics insight pages, and scheduled reports.'],
    ],
  },
  {
    name: 'Grow',
    summary: 'Sell online from the same stock you sell in store.',
    items: [
      ['Online storefront and online orders', 'A public online storefront fed by the same inventory, with online orders flowing back into the dashboard.'],
      ['Storefront themes', 'Owners choose a premium storefront theme, Deep Green, Warm Restaurant, Fashion Minimal, Fintech Dark, Healthcare Calm, or Royal Boutique, preview it exactly as customers see it, and save it to their store settings. The shared demo theme stays protected.'],
      ['Wishlist and Ask AI', 'Customers save favourites with a heart into a per store browser wishlist, see order, review and wishlist updates from a notification bell, and Ask AI about products with answers grounded only in the catalogue, prices and stock.'],
      ['Owner alerts that reach the device', 'Owners get the other side: bell badge and Alerts page for online order requests, reviews, newsletter signups and anonymous wishlist interest counts, beside low stock, with mark read and deep links into orders and reviews. Owners are guided to install StoreOS as a web app and enable device notifications so those alerts can reach their phone or computer when the app is closed.'],
      ['Product reviews and newsletter', 'Reviews on products and a newsletter list, so the storefront builds trust and repeat visits.'],
      ['Multi store and signup onboarding', 'More than one store under one account, with signup onboarding that walks a new owner into their first store. A signed-up owner sees only their own private store, clearly separate from the shared demo sample data.'],
      ['Support inside the product', 'Owners and managers contact support from inside StoreOS, keep replies in one thread, and receive email and device push notifications according to their preferences. Urgent requests are marked clearly, and demo accounts cannot send real external messages.'],
      ['Notification choices and unsubscribe', 'A preference centre lets owners choose email, push, both, or none for support, store alerts, orders, reviews, newsletter, scheduled reports, product updates, and marketing. Optional email carries signed one-click unsubscribe. Password, setup, security, and billing email cannot be unsubscribed, and that limit is explained plainly.'],
      ['Data export and account deletion', 'Owners can export store records as CSV and JSON through a signed expiring download link. Deletion requires password and typed confirmation, starts a 14 day grace period with cancel, takes the storefront offline, revokes team access, and anonymises records that must be retained for legal or accounting reasons.'],
    ],
  },
  {
    name: 'KingIce AI',
    summary: 'Answers from your own numbers.',
    items: [
      ['Grounded in store data', 'KingIce AI answers questions from the store data itself: sales, stock, debtors, and expenses. It is not a general chatbot, and it does not invent figures.'],
      ['Scoped by store and role', 'The assistant reads only the store and data the signed-in role is allowed to see, the same permission rules as the rest of the API.'],
      ['A shortcut, not a replacement', 'Reports and ledgers remain the source of truth. KingIce AI is the fast way to ask, then check.'],
    ],
  },
];

const screens = [
  ['dashboard', 'Dashboard', 'Store overview with revenue analytics and key numbers at a glance.'],
  ['pos', 'Point of sale', 'Camera and USB barcode scanning, split payment, credit sale, held carts, returns, discount rules, and thermal receipts.'],
  ['inventory', 'Inventory', 'Stock movements, batch expiry, suppliers, and purchase orders.'],
  ['analytics', 'Analytics', 'Insight pages, reports centre, daily closing, and scheduled reports.'],
  ['storefront', 'Online storefront', 'Public catalog, cart and order requests fed by the same inventory.'],
  ['kingice-ai', 'KingIce AI', 'Guided questions answered from store records, with related follow ups.'],
];

const architecture = [
  ['React front end', 'Component based interface with Tailwind CSS, deployed on Vercel. Screens are built around daily store tasks, not decoration, and stay usable on a phone.'],
  ['Express API', 'REST endpoints for auth, stores, products, sales, returns, suppliers, purchase orders, debtors, expenses, payments, reports, storefront orders, and reviews, deployed on Render.'],
  ['Online storefront', 'A public storefront reads the same product and stock data as the dashboard, so online orders and in-store sales never disagree about inventory.'],
  ['KingIce AI', 'The assistant queries the store records through the API with the signed-in user permissions, then answers from those figures. No store data, no answer.'],
  ['MongoDB', 'Flexible documents for products, sales, stock movements, and store records that change shape as features grow.'],
  ['Redis', 'Caching layer for repeated reads, keeping common dashboard and storefront requests fast.'],
  ['JWT, custom roles, audit log', 'Signed tokens for sessions, and custom roles owners assign to managers and cashiers from the Users page. An assigned custom role replaces the built-in permissions entirely, deny by default, and every API request resolves the current role from the database, so edits apply at once and token claims are never trusted for access. Owner-only actions such as full data export, account deletion, billing and security settings, and role management cannot be granted away. Role create, edit, delete, assign, and unassign are audit logged, and a role still assigned to staff cannot be deleted.'],
  ['Cloudinary', 'Image storage and delivery for product photos, kept out of the main database.'],
  ['Barcode and label engine', 'Native BarcodeDetector is used first where the browser supports it, with html5-qrcode as fallback. JsBarcode renders EAN and Code 128 labels, and the API validates check digits and store-scoped uniqueness.'],
  ['Thermal print pipeline', 'Receipt and label HTML is generated with exact 58 mm and 80 mm page sizes and printed through a hidden iframe, so auto print is not blocked like a popup. QR codes point to signed receipt links.'],
  ['Signed receipt links', 'Public receipt links are signed, so a receipt opens only for whoever holds the exact link, without exposing the dashboard.'],
  ['Support, preferences and privacy controls', 'Support threads, notification preferences, signed unsubscribe links, data export requests, and deletion grace periods are backed by API rules and audit records, not decorative buttons.'],
  ['Responsive product surface', 'Landing, dashboard, storefront, tables, modals, and dropdowns are checked at phone widths so amounts, emails, badges, and actions wrap instead of overflowing.'],
];

const decisions = [
  ['Demo data, clearly labelled', 'StoreOS is not used by a live business, and the product says so. I built it to assess myself and to let interviewers and clients explore real working software safely. Honest framing protects trust, and the demo accounts make exploration easy.'],
  ['Roles enforced on the server', 'Hiding a button is not security. Permission checks live in the API, so a cashier account cannot call owner actions directly, even outside the interface. A custom role is judged only by what the owner granted it: a stock clerk with inventory read gets a clear 403 from reports, team, and settings endpoints, and nobody with team access can grant more than they hold or create an owner.'],
  ['One platform, many stores', 'Data is scoped by store from the start. That shaped the models, the queries, and the dashboard, and it is the difference between a single shop tool and a platform.'],
  ['Separate front end and API', 'Vercel serves the interface, Render runs the API. Each side deploys on its own, and the API stays usable by a future mobile app.'],
  ['KingIce AI grounded, not general', 'A general chatbot would guess at numbers. KingIce AI answers only from the store data it can read through the API, scoped by store and role, so every figure can be checked in the reports.'],
  ['One inventory, two shopfronts', 'The online storefront and the POS share products and stock movements. Selling online did not mean a second catalogue to keep in sync by hand.'],
  ['Real controls, not trust theatre', 'Unsubscribe, export, deletion, and notification choices only help trust if they work end to end. Each control has server enforcement, clear limits for security email, and an audit trail.'],
  ['Hardware without fake drivers', 'Barcode scanners and thermal printers vary by shop. StoreOS uses browser standards staff already have: camera detection, keyboard-wedge scanners, and browser print with exact paper sizes. It does not pretend to control a printer the browser cannot see.'],
  ['Ledgers over edits', 'Stock movements, the payments ledger, returns, and the audit log record what happened instead of quietly rewriting totals. When a number looks wrong, the trail explains it.'],
];

const security = [
  'Passwords are hashed, never stored in plain text, with a password reset flow for locked-out owners.',
  'JWT sessions with custom roles assigned to staff and permission checks on every protected route. A missing, switched-off, or other-store role grants nothing.',
  'An audit log records sensitive actions, so changes can be traced to an account.',
  'Signed public receipt links open one receipt only, never the dashboard.',
  'Input validation on API requests before data reaches the database.',
  'Demo accounts use seeded demo data only, never real customer records, and a signed-up owner is scoped to their own store.',
  'Signed unsubscribe and export links expire or identify one account only, and exports never include passwords or tokens.',
  'Account deletion uses password confirmation, typed confirmation, a grace period, storefront shutdown, and team access revocation.',
  'Secrets live in environment variables, not in the codebase.',
];

const honestLimits = [
  'Demo data: StoreOS is a self-built live demo, not used by a live business. No stores, customers, or revenue are claimed.',
  'Email is connected through Brevo HTTPS: newsletter campaigns, scheduled reports, support replies, and account email send for a signed up store. Optional email supports signed one-click unsubscribe. Shared demo accounts cannot send external email.',
  'Billing needs a provider: charging owners for plans requires a payment provider integration before it can take real money.',
  'Signup is a trial: visitors can open their own store and follow a getting started checklist, scoped private to their team and separate from the shared demo, with email sending connected and no payment provider yet, so it is for trying the workflow and managing carefully, not a full production service.',
  'Device notifications: server push keys are configured. Owners install StoreOS with one button, or keep using the browser, then turn on notifications in Alerts or Settings and send a test. In app bell and Alerts work either way.',
  'Redis is live in production: rate limit counters and the storefront cache run in Redis through an Upstash TLS connection on Render, verified connected on the API health endpoint. If Redis is ever unreachable, the same features fall back to process memory and health reports it honestly.',
  'KingIce AI answers from store data only. It is not a general chatbot and will not answer questions the store records cannot support.',
];

const learned = [
  'Modelling multi-store data early saves painful rewrites later.',
  'A POS screen lives or dies on speed. Every extra click costs the cashier time, and a scanner should work without hunting for the right field first.',
  'Returns, split payments, and credit sales are where simple sale models break. Ledgers and movements keep the numbers honest.',
  'Reports are only useful if the underlying sales and expense data is captured cleanly.',
  'An assistant is only trusted if its answers can be checked. Grounding KingIce AI in store data made that possible.',
  'Deployment is part of the product. Environment setup, CORS, and hosting choices need the same care as features.',
  'Trust features need the same testing as sales features. Support, unsubscribe, export, deletion, and mobile overflow are part of product quality, not polish added later.',
];

const next = [
  'Full offline sales during network or power interruptions. Today saved pages and products stay readable offline, safe changes queue, and money or stock changes wait for connection.',
  'Connect a billing provider for paid plans, with clear pricing, renewal, refund, and cancellation terms.',
  'Deeper browser end-to-end tests for checkout, scanning, printing, signup, and storefront ordering on real device sizes.',
  'A mobile companion app for owners checking performance away from the store.',
];

export default function StoreOSCaseStudy() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'KingIce StoreOS Case Study | Olubiyi Isaac Anu';
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main id="main">
      <section id="top" className="border-b-2 border-[#C6A15B] bg-[radial-gradient(circle_at_92%_4%,rgba(227,192,120,0.55),transparent_40%),linear-gradient(115deg,#0F2B20,#1E4D3B_34%,#EAD9AE_72%,#C6A15B)] px-5 pb-16 pt-10 sm:px-8 sm:pt-14"><div className="mx-auto max-w-7xl rounded-sm bg-[#F7F3EC]/[0.97] px-5 py-8 shadow-[0_18px_50px_rgba(15,43,32,0.3)] sm:px-8">
        <a href="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent hover:text-accentdark">
          <ArrowLeft size={15} aria-hidden /> Back to portfolio
        </a>
        <motion.div {...fade} className="mt-10 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="flex items-center gap-4"><img src="https://kingice-storeos.vercel.app/logo.svg" alt="KingIce StoreOS logo" width={56} height={56} className="h-14 w-14 rounded-2xl" /><p className="eyebrow">Case study · Self-built live demo</p></div>
            <h1 className="mt-6 font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl">
              KingIce StoreOS: <span className="italic text-accent">one dashboard</span>{' '}for every store.
            </h1>
            <p className="mt-7 max-w-2xl border-l-[6px] border-[#C6A15B] bg-[#FFF6DF] px-5 py-4 text-xl font-medium leading-relaxed text-ink shadow-[6px_6px_0_rgba(20,54,40,0.85)]">
              A multi-store retail platform I designed and built <strong className="font-bold text-accentdark">end to end</strong>, to prove full-stack engineering in public. Click it, test it, check the numbers.
            </p>
            <ul className="mt-5 flex max-w-2xl flex-wrap gap-2" aria-label="StoreOS highlights">
              {[['Sell', 'POS, scanning, returns'], ['Stock', 'Suppliers, expiry, labels'], ['Money', 'Debtors, ledger, closing'], ['Grow', 'Online storefront'], ['KingIce AI', 'Answers from store data']].map(([k, v], i) => (
                <li key={k} className={`px-3 py-2 text-sm font-semibold shadow-[4px_4px_0_rgba(198,161,91,0.9)] ${richTones[i % richTones.length]}`}><span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#E3C078]">{k}</span>{' '}{v}</li>
              ))}
            </ul>
            <p className="mt-5 flex max-w-2xl items-start gap-3 bg-[#143628] px-4 py-3.5 font-medium leading-relaxed text-[#F7F3EC]">
              <Eye size={19} aria-hidden className="mt-1 shrink-0 text-[#E3C078]" />
              <span><strong className="text-[#E3C078]">Honest demo:</strong> live with demo data. Explore the shared demo with a sample account, no signup needed, or create your own private store on a trial. Not used by a live business, and this page does not pretend otherwise. Source code is private; the public showcase and live demo are available.</span>
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="https://kingice-storeos.vercel.app" target="_blank" rel="noopener noreferrer" className="bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-paper hover:bg-accent">
                Explore shared demo
              </a>
              <a href="https://kingice-storeos.vercel.app/signup" target="_blank" rel="noopener noreferrer" className="border border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-ink hover:text-paper">
                Create your own store
              </a>
              <a href="https://github.com/Kingice97/Kingice97/blob/main/docs/kingice-storeos-showcase.md" target="_blank" rel="noopener noreferrer" className="border border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-ink hover:text-paper">
                View showcase
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="px-2 py-3 font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-4 hover:text-accent">
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <dl className="md:col-span-4">
            {facts.map(([k, v], i) => (
              <div key={k} className={`mb-2.5 border-2 border-ink px-4 py-3 shadow-[5px_5px_0_rgba(198,161,91,0.85)] ${richTones[i % richTones.length]}`}>
                <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E3C078]">{k}</dt>
                <dd className="mt-1.5 text-sm font-semibold leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
        <motion.figure {...fade} className="mt-10">
          <img
            src="https://kingice-storeos.vercel.app/screenshots/dashboard-1600.svg?v=screens20261231"
            alt="KingIce StoreOS dashboard with revenue analytics and store overview"
            className="w-full border-2 border-ink shadow-[10px_10px_0_rgba(30,77,59,0.9)] saturate-[1.1]"
            loading="eager"
            decoding="async"
          />
          <figcaption className="mt-0 flex flex-wrap items-center justify-between gap-2 border-2 border-t-0 border-ink bg-[#143628] px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EC]">
            <span className="flex items-center gap-2"><span aria-hidden className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#E3C078]" /><span className="h-2.5 w-2.5 rounded-full bg-[#C6A15B]" /><span className="h-2.5 w-2.5 rounded-full bg-[#F7F3EC]" /></span>StoreOS dashboard</span>
            <span className="bg-[#C6A15B] px-2 py-1 text-[#143628]">Demo data</span>
          </figcaption>
        </motion.figure>
      </div></section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="01" label="Problem and goal" title="Paper records do not scale past one shop." />
        <div className="grid gap-8 md:grid-cols-12">
          <div className="space-y-5 border-2 border-ink bg-[#FFF6DF] p-6 text-lg leading-relaxed text-ink/85 shadow-[8px_8px_0_rgba(198,161,91,0.85)] md:col-span-7">
            <p>
              Many retail businesses still run on notebooks, memory, and end of day guesswork.
              Stock runs out without warning, credit sales get forgotten, expenses hide, and an
              owner with more than one store cannot see the full picture without visiting each
              branch or calling around.
            </p>
            <ul className="grid gap-3 sm:grid-cols-3" aria-label="Problems StoreOS fixes">
              {[['Notebook stock', 'Runs out without warning'], ['Forgotten credit', 'Debtors lost in memory'], ['Branch guesswork', 'No full picture, shop to shop']].map(([k, v], i) => (
                <li key={k} className={`border-2 border-ink px-3.5 py-3 shadow-[4px_4px_0_rgba(198,161,91,0.9)] ${richTones[i % richTones.length]}`}><strong className="block font-display text-lg leading-tight text-[#E3C078]">{k}</strong><span className="mt-1 block text-sm font-medium leading-snug">{v}</span></li>
              ))}
            </ul>
            <p>
              <strong className="font-bold text-accentdark">My goal</strong> was to build the system that fixes that, and to use it as honest proof of
              skill: a complete product with authentication, roles, a real database, caching,
              image handling, and production deployment, not a tutorial clone. If an interviewer
              or client asks what I can build, StoreOS is the answer they can click.
            </p>
          </div>
          <div className="md:col-span-5">
            <BandHead>What success meant</BandHead>
            <ul className="mt-4 space-y-4">
              {[
                'Sell, stock, money, and growth in one product: POS, returns, suppliers, purchase orders, debtors, payments ledger, daily closing, reports, and an online storefront.',
                'KingIce AI that answers from store data, with figures that can be checked in the reports.',
                'Custom roles and an audit log that hold up at the API level, not just in the interface.',
                'Deployed live with demo accounts, so the work can be inspected, not just described.',
                'Honest presentation: demo data, no invented stores, customers, or revenue.',
              ].map((item) => (
                <li key={item} className="flex gap-3 border-2 border-ink bg-[#143628] px-4 py-3.5 font-medium leading-relaxed text-[#F7F3EC] shadow-[5px_5px_0_#C6A15B]"><CheckCircle2 size={18} aria-hidden className="mt-1 shrink-0 text-[#E3C078]" /><span>{item}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="02" label="Features" title="Built around the daily work of a store." />
        <div className="space-y-10">
          {featureGroups.map((group, gi) => (
            <div key={group.name}>
              <div className={`mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4 text-paper shadow-[7px_7px_0_rgba(198,161,91,0.85)] ${groupTones[group.name]}`}>
                <h3 className="flex items-center gap-3 font-display text-3xl font-semibold">
                  <span className="font-mono text-sm text-[#E3C078]">0{gi + 1}</span>
                  {React.createElement(groupIcons[group.name], { size: 26, 'aria-hidden': true })}
                  {group.name}
                </h3>
                <p className="font-medium text-paper/90">{group.summary}</p>
              </div>
              <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map(([title, body], ii) => (
                  <motion.div key={title} {...fade} className={`flex h-full min-w-0 flex-col border-2 border-ink border-t-[8px] border-t-[#C6A15B] bg-[#FFF8E8] p-6 shadow-[6px_6px_0_rgba(20,54,40,0.85)]${ii === group.items.length - 1 && group.items.length % 2 === 1 ? ' sm:col-span-2 lg:col-span-1' : ''}`}>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#1E4D3B]">{group.name} · {String(ii + 1).padStart(2, '0')}</p>
                    <h4 className="mt-2 font-display text-2xl font-semibold leading-tight text-accentdark">{title}</h4>
                    <p className="mt-3 leading-relaxed text-ink/85">{body}</p>
                    <p className="mt-auto flex items-center gap-2 pt-5"><span className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#E3C078] ${groupTones[group.name]}`}><CheckCircle2 size={13} aria-hidden /> In the live demo</span></p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="03" label="Screens" title="The product, not mockups." />
        <div className="grid gap-6 sm:grid-cols-2">
          {screens.map(([slug, title, body]) => (
            <motion.figure key={slug} {...fade}>
              <img
                src={`https://kingice-storeos.vercel.app/screenshots/${slug}-1600.svg?v=screens20261231`}
                alt={`KingIce StoreOS ${title.toLowerCase()} screen with demo data`}
                className="w-full border-2 border-ink shadow-[8px_8px_0_rgba(198,161,91,0.85)] saturate-[1.1]"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="border-2 border-t-0 border-ink bg-[#143628] px-4 py-3.5 shadow-[8px_8px_0_rgba(198,161,91,0.85)]">
                <span className="flex items-center justify-between gap-3"><span className="font-display text-xl font-semibold text-[#E3C078]">{title}</span><span className="bg-[#C6A15B] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#143628]">Demo data</span></span>
                <span className="mt-1.5 block text-sm font-medium leading-relaxed text-[#F7F3EC]">{body}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="04" label="Architecture" title="Simple parts, chosen on purpose." />
        <dl className="grid gap-4 md:grid-cols-2">
          {architecture.map(([k, v], i) => (
            <div key={k} className={`flex flex-col border-2 border-ink px-5 py-5 shadow-[6px_6px_0_rgba(198,161,91,0.85)] ${richTones[i % richTones.length]}${v.length > 420 ? ' md:col-span-2' : ''}`}>
              <dt className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#E3C078]"><span className="bg-[#C6A15B] px-1.5 py-0.5 text-[#143628]">{String(i + 1).padStart(2, '0')}</span>{k}</dt>
              <dd className="mt-3 font-medium leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 flex flex-wrap gap-2">
          {['React','Tailwind CSS','Node.js','Express','MongoDB','JWT','Custom roles','Audit log','Redis','Cloudinary','BarcodeDetector','JsBarcode','QR receipts','Online storefront','KingIce AI','Vercel','Render'].map((t) => (
            <span key={t} className="border-2 border-ink bg-[#143628] px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#E3C078] shadow-[3px_3px_0_#C6A15B]">{t}</span>
          ))}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="05" label="Engineering decisions" title="Choices I would defend in review." />
        <div className="grid auto-rows-fr gap-5 md:grid-cols-2">
          {decisions.map(([title, body], i) => (
            <motion.div key={title} {...fade} className={`flex h-full flex-col border-2 border-ink p-6 shadow-[7px_7px_0_#C6A15B] ${richTones[i % richTones.length]}`}>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E3C078]">Decision {String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">{title}</h3>
              <p className="mt-3 font-medium leading-relaxed">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="06" label="Security and honest limits" title="Demo data, real safeguards, clear limits." />
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <BandHead>Security</BandHead>
            <RichList items={security} icon={Lock} offset={0} />
          </div>
          <div>
            <BandHead tone="bg-[#1E4D3B] text-[#FFF6DF]">Honest limits</BandHead>
            <RichList items={honestLimits} icon={Eye} offset={2} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="07" label="Lessons and next steps" title="What it taught me, what comes next." />
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <BandHead tone="bg-[#0F2B20] text-[#F7F3EC]">What I learned</BandHead>
            <RichList items={learned} icon={Sparkles} offset={1} />
          </div>
          <div>
            <BandHead tone="bg-[#1E4D3B] text-white">Next improvements</BandHead>
            <RichList items={next} icon={TrendingUp} offset={3} />
          </div>
        </div>
      </section>

      <section className="border-t-2 border-[#C6A15B] bg-[radial-gradient(circle_at_90%_0%,rgba(198,161,91,0.4),transparent_42%),linear-gradient(135deg,#143628,#0F2B20)] text-paper">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60">Try it, then talk to me</p>
          <h2 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Want a system like this for your business?
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">
            Start with the shared demo, no account to create, and explore the storefront and
            KingIce AI with the sample accounts. Then create your own private store on a trial,
            sign in, and manage it yourself, separate from the demo. Newsletter and scheduled
            report email send for your own store. Honest limit: no payment provider is connected
            yet, so the trial is for trying the workflow and managing carefully. If you need a production dashboard,
            store system, online storefront, or business platform, message me and we will scope
            it properly.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">
            Owners install StoreOS with one button on the landing page, sign in, and turn on
            notifications in Alerts or Settings, so new orders and reviews reach their phone
            or computer even when StoreOS is closed.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="https://kingice-storeos.vercel.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-paper px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink hover:bg-accent hover:text-paper">
              Explore shared demo <ArrowUpRight size={14} aria-hidden />
            </a>
            <a href="https://kingice-storeos.vercel.app/signup" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-paper px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-paper hover:text-ink">
              Create your own store <ArrowUpRight size={14} aria-hidden />
            </a>
            <a href="https://github.com/Kingice97/Kingice97/blob/main/docs/kingice-storeos-showcase.md" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-paper px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-paper hover:text-ink">
              Showcase <ArrowUpRight size={14} aria-hidden />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-2 py-3 font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-4 hover:text-paper/70">
              WhatsApp Olubiyi <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
          <p className="mt-12 border-t border-paper/20 pt-8">
            <a href="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-paper/70 hover:text-paper">
              <ArrowLeft size={15} aria-hidden /> Back to portfolio
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
