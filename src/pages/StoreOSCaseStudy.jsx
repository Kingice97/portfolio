import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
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
    <div className="mb-10 grid gap-3 border-t border-ink pt-5 md:grid-cols-12 md:items-baseline">
      <p className="eyebrow md:col-span-3">{no}: {label}</p>
      <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:col-span-9">{title}</h2>
    </div>
  );
}

const facts = [
  ['Status', 'Self-built live demo with demo data'],
  ['Built by', 'Olubiyi Isaac Anu, end to end'],
  ['Front end', 'React and Tailwind CSS on Vercel'],
  ['Back end', 'Node.js and Express API on Render'],
  ['Data', 'MongoDB, Redis, and Cloudinary'],
  ['Access', 'JWT authentication with role-based permissions'],
];

const features = [
  ['Point of sale', 'A POS flow for recording sales quickly, so daily trading does not depend on paper notes or memory.'],
  ['Inventory', 'Products and stock levels in one place, with low stock visibility before items run out.'],
  ['Analytics', 'Revenue and sales views that turn daily transactions into numbers an owner can act on.'],
  ['Debtors', 'Customer balances tracked openly, so credit sales stay visible instead of becoming arguments.'],
  ['Expenses', 'Running costs recorded beside revenue, giving a fuller picture of store performance.'],
  ['Staff roles', 'Owner, manager, and cashier style access, so each person sees and does only what their role allows.'],
];

const screens = [
  ['dashboard', 'Dashboard', 'Store overview with revenue analytics and key numbers at a glance.'],
  ['pos', 'Point of sale', 'Fast sale recording for daily trading.'],
  ['inventory', 'Inventory', 'Products, stock levels, and low stock awareness.'],
  ['analytics', 'Analytics', 'Sales patterns and performance over time.'],
];

const architecture = [
  ['React front end', 'Component based interface with Tailwind CSS, deployed on Vercel. Screens are built around daily store tasks, not decoration.'],
  ['Express API', 'REST endpoints for auth, stores, products, sales, debtors, expenses, and reports, deployed on Render.'],
  ['MongoDB', 'Flexible documents for products, sales, and store records that change shape as features grow.'],
  ['Redis', 'Caching layer for repeated reads, keeping common dashboard requests fast.'],
  ['Cloudinary', 'Image storage and delivery for product photos, kept out of the main database.'],
  ['JWT and RBAC', 'Signed tokens for sessions, with role checks on the server for every protected action.'],
];

const decisions = [
  ['Demo data, clearly labelled', 'StoreOS is not used by a live business, and the product says so. I built it to assess myself and to let interviewers and clients explore real working software safely. Honest framing protects trust, and the demo accounts make exploration easy.'],
  ['Roles enforced on the server', 'Hiding a button is not security. Permission checks live in the API, so a cashier account cannot call owner actions directly, even outside the interface.'],
  ['One platform, many stores', 'Data is scoped by store from the start. That shaped the models, the queries, and the dashboard, and it is the difference between a single shop tool and a platform.'],
  ['Separate front end and API', 'Vercel serves the interface, Render runs the API. Each side deploys on its own, and the API stays usable by a future mobile app.'],
];

const security = [
  'Passwords are hashed, never stored in plain text.',
  'JWT sessions with role-based access control on protected routes.',
  'Input validation on API requests before data reaches the database.',
  'Demo accounts use seeded demo data only, never real customer records.',
  'Secrets live in environment variables, not in the codebase.',
];

const learned = [
  'Modelling multi-store data early saves painful rewrites later.',
  'A POS screen lives or dies on speed. Every extra click costs the cashier time.',
  'Reports are only useful if the underlying sales and expense data is captured cleanly.',
  'Deployment is part of the product. Environment setup, CORS, and hosting choices need the same care as features.',
];

const next = [
  'Offline support for sales during network or power interruptions, with sync when connection returns.',
  'Barcode scanning and receipt printing for faster checkout.',
  'Automated test coverage across the API and critical POS flows.',
  'Supplier records and purchase orders beside inventory.',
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
      <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
        <a href="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent hover:text-accentdark">
          <ArrowLeft size={15} aria-hidden /> Back to portfolio
        </a>
        <motion.div {...fade} className="mt-10 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow">Case study · Self-built live demo</p>
            <h1 className="mt-6 font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl">
              KingIce StoreOS: <span className="italic text-accent">one dashboard</span> for every store.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
              A multi-store retail management platform I designed and built end to end to prove
              full-stack engineering in public. It runs live with demo data, so anyone can open
              it, sign in with a demo account, and test the real product. It is not used by a
              live business, and this page does not pretend otherwise.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="https://kingice-storeos.vercel.app" target="_blank" rel="noopener noreferrer" className="bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-paper hover:bg-accent">
                Open live demo
              </a>
              <a href="https://github.com/Kingice97/kingice-storeos" target="_blank" rel="noopener noreferrer" className="border border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-ink hover:text-paper">
                View GitHub
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="px-2 py-3 font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-4 hover:text-accent">
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <dl className="md:col-span-4">
            {facts.map(([k, v]) => (
              <div key={k} className="border-t border-line py-4">
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
        <motion.figure {...fade} className="mt-14">
          <img
            src="https://kingice-storeos.vercel.app/screenshots/dashboard.png"
            alt="KingIce StoreOS dashboard with revenue analytics and store overview"
            className="w-full border border-ink"
            loading="eager"
            decoding="async"
          />
          <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            StoreOS dashboard, demo data
          </figcaption>
        </motion.figure>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <SectionHead no="01" label="Problem and goal" title="Paper records do not scale past one shop." />
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-5 text-lg leading-relaxed text-muted md:col-span-7">
            <p>
              Many retail businesses still run on notebooks, memory, and end of day guesswork.
              Stock runs out without warning, credit sales get forgotten, expenses hide, and an
              owner with more than one store cannot see the full picture without visiting each
              branch or calling around.
            </p>
            <p>
              My goal was to build the system that fixes that, and to use it as honest proof of
              skill: a complete product with authentication, roles, a real database, caching,
              image handling, and production deployment, not a tutorial clone. If an interviewer
              or client asks what I can build, StoreOS is the answer they can click.
            </p>
          </div>
          <div className="md:col-span-5">
            <h3 className="eyebrow">What success meant</h3>
            <ul className="mt-4 space-y-4">
              {[
                'A working POS, inventory, debtors, expenses, and analytics in one product.',
                'Role-based access that holds up at the API level, not just in the interface.',
                'Deployed live with demo accounts, so the work can be inspected, not just described.',
                'Honest presentation: demo data, no invented stores, customers, or revenue.',
              ].map((item) => (
                <li key={item} className="border-t border-line pt-4 leading-relaxed text-muted">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <SectionHead no="02" label="Features" title="Built around the daily work of a store." />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, body], i) => (
            <motion.div key={title} {...fade} className="bg-paper p-7">
              <p className="font-mono text-sm text-accent">0{i + 1}</p>
              <h3 className="mt-3 font-display text-2xl font-medium">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <SectionHead no="03" label="Screens" title="The product, not mockups." />
        <div className="grid gap-10 sm:grid-cols-2">
          {screens.map(([slug, title, body]) => (
            <motion.figure key={slug} {...fade}>
              <img
                src={`https://kingice-storeos.vercel.app/screenshots/${slug}.png`}
                alt={`KingIce StoreOS ${title.toLowerCase()} screen with demo data`}
                className="w-full border border-ink"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="mt-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{body}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <SectionHead no="04" label="Architecture" title="Simple parts, chosen on purpose." />
        <dl>
          {architecture.map(([k, v]) => (
            <div key={k} className="grid gap-2 border-t border-line py-5 md:grid-cols-12">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-accent md:col-span-3">{k}</dt>
              <dd className="leading-relaxed text-muted md:col-span-9">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 font-mono text-xs leading-relaxed">
          React · Tailwind CSS · Node.js · Express · MongoDB · JWT · RBAC · Redis · Cloudinary · Vercel · Render
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <SectionHead no="05" label="Engineering decisions" title="Choices I would defend in review." />
        <div className="grid gap-10 md:grid-cols-2">
          {decisions.map(([title, body]) => (
            <motion.div key={title} {...fade} className="border-t border-line pt-6">
              <h3 className="font-display text-2xl font-medium">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <SectionHead no="06" label="Security" title="Demo data, real safeguards." />
        <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
          {security.map((item) => (
            <li key={item} className="border-t border-line pt-4 leading-relaxed text-muted">{item}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <SectionHead no="07" label="Lessons and next steps" title="What it taught me, what comes next." />
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="eyebrow">What I learned</h3>
            <ul className="mt-4 space-y-4">
              {learned.map((item) => (
                <li key={item} className="border-t border-line pt-4 leading-relaxed text-muted">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow">Next improvements</h3>
            <ul className="mt-4 space-y-4">
              {next.map((item) => (
                <li key={item} className="border-t border-line pt-4 leading-relaxed text-muted">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-ink bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60">Try it, then talk to me</p>
          <h2 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Want a system like this for your business?
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">
            Open the live demo, explore it with the demo accounts, and check the code on GitHub.
            If you need a dashboard, store system, or business platform of your own, message me
            and we will scope it properly.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="https://kingice-storeos.vercel.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-paper px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink hover:bg-accent hover:text-paper">
              Open live demo <ArrowUpRight size={14} aria-hidden />
            </a>
            <a href="https://github.com/Kingice97/kingice-storeos" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-paper px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-paper hover:text-ink">
              GitHub <ArrowUpRight size={14} aria-hidden />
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
