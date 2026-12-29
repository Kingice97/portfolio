import React from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const fade = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, ease: 'easeOut' },
};

function SectionHead({ no, label, title }) {
  return (
    <div className="mb-10 grid gap-3 border-t border-ink pt-5 md:grid-cols-12 md:items-baseline">
      <p className="eyebrow md:col-span-3">{no}: {label}</p>
      <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:col-span-9">{title}</h2>
    </div>
  );
}

const work = [
  {
    no: '01',
    name: 'KingIce StoreOS',
    kind: 'Multi-store management platform · Online storefront · Live demo',
    body: 'A self-built platform for running more than one store from one place, and selling online too. Sell: POS with split payment, credit sale, held carts, returns, and discount rules. Stock: inventory, stock movements, batch expiry, suppliers, and purchase orders. Money: debtors, expenses, payments ledger, daily closing, and a reports centre. Grow: an online storefront with online orders, product reviews, and a newsletter. KingIce AI answers questions from the store data itself. I built it end to end, React front end, Node/Express API, JWT authentication, Redis, and Cloudinary, and deployed it with demo data so interviewers can explore it.',
    stack: 'React · Tailwind CSS · Node.js · Express · MongoDB · JWT/RBAC · Redis · Cloudinary · Vercel · Render',
    image: 'https://kingice-storeos.vercel.app/screenshots/dashboard.svg',
    imageAlt: 'KingIce StoreOS dashboard with revenue analytics and store overview',
    links: [
      ['Read case study', '/storeos-case-study'],
      ['Visit live site', 'https://kingice-storeos.vercel.app'],
      ['GitHub', 'https://github.com/Kingice97/kingice-storeos'],
    ],
  },
  {
    no: '02',
    name: 'Chefteen & StoreBook at STAX Nigeria',
    kind: 'Product development · In progress',
    body: 'At STAX I lead product development for Chefteen (formerly KitCheck) and contribute to StoreBook. That means product and technical planning, refining the mobile app UI against Figma, integrating the app with backend flows, and writing the production hosting architecture, while overseeing another engineer’s build work. Both products are still in development, so there are no launch claims here, just the work.',
    stack: 'Product planning · Mobile UI · Backend integration · Hosting architecture · GitHub · Vercel · Render',
    links: [],
  },
  {
    no: '03',
    name: 'King Ice Quiz',
    kind: 'EdTech SaaS · Redevelopment in progress',
    body: 'I first built King Ice Quiz while studying at SQI, and learners used it then. I am now rebuilding it properly as a SaaS product for educators, learners, and institutions. Public access is paused during the rebuild and the repository is private. It comes back when the new version is ready, not before.',
    stack: 'React · Node.js · Express · MongoDB · JWT · Cloudinary',
    links: [],
  },
];

const services = [
  ['Websites & redesigns', 'Business websites that look premium and bring enquiries, plus redesigns and upgrades for sites that already exist but are not working hard enough.'],
  ['Google Business Profile setup', 'Get found on Google with your location, photos, opening hours, and contact details set up properly and connected to your website and WhatsApp.'],
  ['Web applications', 'Dashboards, platforms, and business tools in React and Next.js: interfaces people can actually use, backed by APIs that hold up.'],
  ['Mobile applications', 'Flutter and React Native apps, from Figma design to backend integration and release preparation.'],
  ['Backend & APIs', 'Node.js, Express, and NestJS services: authentication, role-based access, databases, caching, and third-party integrations.'],
  ['Product leadership', 'Planning, requirements, hosting decisions, and coordinating engineers: the part between “good idea” and “in production.”'],
];

const experience = [
  {
    period: 'Oct 2026 - Present',
    role: 'Product Development Manager',
    org: 'STAX Nigeria · Full-time, remote',
    body: 'Promoted from Software Developer. I oversee engineering and product work for Chefteen and StoreBook, stay hands-on with integration and UI, and own technical planning including production hosting recommendations.',
  },
  {
    period: 'Jul - Sep 2026',
    role: 'Software Developer',
    org: 'STAX Nigeria · Full-time, remote',
    body: 'Built and integrated product features across web and mobile, working from Figma designs into production code.',
  },
  {
    period: '2025 - Present',
    role: 'Full-Stack Developer',
    org: 'Freelance & personal products',
    body: 'Client and personal projects across the MERN stack, Next.js, and Flutter, including KingIce StoreOS and the King Ice Quiz rebuild.',
  },
];

const stack = [
  ['Front end', 'React · Next.js · TypeScript · JavaScript · Tailwind CSS'],
  ['Mobile', 'Flutter · Dart · Riverpod · React Native'],
  ['Back end', 'Node.js · Express · NestJS · REST APIs · JWT · RBAC · Redis'],
  ['Data', 'MongoDB · PostgreSQL · MySQL · Cloudinary'],
  ['Delivery', 'Git/GitHub · Vercel · Render · Railway · Postman · Automated testing'],
];

const process = [
  ['Clarify', 'What problem, for whom, and what “done” looks like.'],
  ['Plan', 'Requirements, data model, and the simplest architecture that fits.'],
  ['Build', 'Small, reviewable pieces: front end, API, and mobile together.'],
  ['Test & deploy', 'Verify, deploy, monitor, and fix what production teaches us.'],
];

export default function Home() {
  return (
    <main id="main">
      {/* Hero */}
      <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <motion.div {...fade} className="md:col-span-8">
            <p className="eyebrow">Olubiyi Isaac Anu, Nigeria · Open to remote</p>
            <h1 className="mt-6 font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              I build full-stack products, <span className="italic text-accent">and lead them</span> to production.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              Full-stack software engineer and Product Development Manager at STAX Nigeria, working remotely.
              I work across React, Next.js, Node.js, and Flutter, and I’m responsible for
              the plan, not just the code. Open to new remote opportunities and select freelance projects.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#work" className="bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-paper hover:bg-accent">
                See selected work
              </a>
              <a href="https://docs.google.com/viewer?url=https%3A%2F%2Folubiyi-isaac.vercel.app%2Ffiles%2Fresume.pdf&embedded=true" target="_blank" rel="noopener noreferrer" className="border border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-ink hover:text-paper">
                View CV
              </a>
              <a href="/files/resume.pdf" download className="px-2 py-3 font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-4 hover:text-accent">
                Download
              </a>
            </div>
          </motion.div>
          <motion.figure {...fade} className="md:col-span-4">
            <img
              src="/images/profile.jpg"
              alt="Portrait of Olubiyi Isaac Anu"
              className="aspect-[4/5] w-full border border-ink object-cover object-top"
              loading="eager"
              fetchPriority="high"
              width="808"
              height="1080"
              decoding="async"
            />
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Engineer · Product lead · Nigeria (WAT)
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* Proof strip */}
      <section aria-label="Summary" className="border-y border-line">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {[
            ['Now', 'Product Development Manager, STAX Nigeria (remote)'],
            ['Live demo', 'KingIce StoreOS with storefront and KingIce AI, demo data'],
            ['In build', 'Chefteen & StoreBook at STAX'],
            ['Core stack', 'React · Next.js · Node · Flutter'],
          ].map(([k, v], i) => (
            <div key={k} className={`py-6 pr-6 ${i > 0 ? 'border-l border-line pl-6' : ''}`}>
              <dt className="eyebrow">{k}</dt>
              <dd className="mt-2 text-sm font-medium leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8">
        <SectionHead no="01" label="Selected work" title="Work with a paper trail." />
        <div>
          {work.map((p) => (
            <motion.article key={p.no} {...fade} className="grid gap-4 border-t border-line py-10 md:grid-cols-12">
              <p className="font-mono text-sm text-accent md:col-span-1">{p.no}</p>
              <div className="md:col-span-4">
                <h3 className="font-display text-3xl font-medium leading-tight">{p.name}</h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{p.kind}</p>
              </div>
              <div className="md:col-span-7">
                <p className="max-w-2xl leading-relaxed text-muted">{p.body}</p>
                {p.image && (
                  <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" className="mt-6 w-full border border-ink" />
                )}
                <p className="mt-4 font-mono text-xs leading-relaxed text-ink">{p.stack}</p>
                {p.links.length > 0 && (
                  <p className="mt-5 flex flex-wrap gap-6">
                    {p.links.map(([label, href]) => (
                      <a key={href} href={href} {...(href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="link-underline inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em]">
                        {label} <ArrowUpRight size={14} aria-hidden />
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 sm:px-8">
        <SectionHead no="02" label="What I do" title="Problems I’m useful for." />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {services.map(([title, body], i) => (
            <motion.div key={title} {...fade} className="bg-paper p-7">
              <p className="font-mono text-sm text-accent">0{i + 1}</p>
              <h3 className="mt-3 font-display text-2xl font-medium">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 sm:px-8">
        <SectionHead no="03" label="Experience" title="Where I’ve been doing it." />
        <ol>
          {experience.map((job) => (
            <motion.li key={job.role + job.period} {...fade} className="grid gap-3 border-t border-line py-8 md:grid-cols-12">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted md:col-span-3">{job.period}</p>
              <div className="md:col-span-9">
                <h3 className="font-display text-2xl font-medium">{job.role}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{job.org}</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{job.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* Stack + process */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <SectionHead no="04" label="Stack & process" title="Tools, grouped by job." />
        <div className="grid gap-12 md:grid-cols-2">
          <dl>
            {stack.map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 gap-4 border-t border-line py-4">
                <dt className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{k}</dt>
                <dd className="col-span-2 text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
          <ol>
            {process.map(([title, body], i) => (
              <li key={title} className="flex gap-5 border-t border-line py-4">
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <div>
                  <h3 className="font-medium">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 sm:px-8">
        <SectionHead no="05" label="About" title="Engineer first, manager by promotion." />
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-5 text-lg leading-relaxed text-muted md:col-span-7">
            <p>
              I started at STAX Nigeria as a Software Developer in July 2026 and was promoted to
              Product Development Manager that October. The title changed; the work still includes
              writing and reviewing code, integrating mobile apps with backends, and deciding how
              products get hosted and shipped.
            </p>
            <p>
              Outside STAX I build my own products: StoreOS is live as a demo, and King Ice Quiz is being
              rebuilt as an EdTech SaaS. I like systems that are honest about what they do, and
              portfolios that are honest about what’s finished.
            </p>
          </div>
          <div className="md:col-span-5">
            <h3 className="eyebrow">Education</h3>
            <ul className="mt-4 space-y-4">
              <li className="border-t border-line pt-4">
                <p className="font-medium">Diploma in Software Engineering</p>
                <p className="text-sm text-muted">SQI College of ICT, Abeokuta</p>
              </li>
              <li className="border-t border-line pt-4">
                <p className="font-medium">N.C.E. Computer Science</p>
                <p className="text-sm text-muted">Federal College of Education, Abeokuta</p>
              </li>
            </ul>
            <p className="mt-7 flex flex-wrap gap-6">
              <a href="https://docs.google.com/viewer?url=https%3A%2F%2Folubiyi-isaac.vercel.app%2Ffiles%2Fresume.pdf&embedded=true" target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
                View full CV <ArrowUpRight size={14} aria-hidden />
              </a>
              <a href="/files/resume.pdf" download className="link-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
                Download PDF <ArrowDown size={14} aria-hidden />
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 border-t border-ink bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60">06: Contact</p>
          <h2 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Have a product to build, or a team that needs one led?
          </h2>
          <a href="mailto:olubiyiisaacanu@gmail.com" className="mt-9 inline-block break-all font-display text-2xl italic underline decoration-paper/40 underline-offset-8 hover:decoration-paper sm:text-3xl">
            olubiyiisaacanu@gmail.com
          </a>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-paper/20 pt-8 font-mono text-xs uppercase tracking-[0.18em]">
            <a href="tel:+2348145659286" className="hover:text-paper/70">+234 814 565 9286</a>
            <a href="https://github.com/Kingice97" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-paper/70">
              GitHub <ArrowUpRight size={14} aria-hidden />
            </a>
            <span className="text-paper/60">Nigeria · Open to remote roles and freelance projects worldwide</span>
          </div>
        </div>
      </section>
    </main>
  );
}
