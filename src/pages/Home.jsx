import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowDown, ShoppingCart, Package, Wallet, TrendingUp, Sparkles, ShieldCheck, Globe, Smartphone, Server, Users, MonitorSmartphone, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { ProblemBand, NotesPreview } from '../components/sections/HomeExtras';

function reveal(reduceMotion, index = 0, margin = '-60px') {
  if (reduceMotion) return {};
  return {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin },
    transition: { duration: 0.45, delay: Math.min(index, 3) * 0.05, ease: [0.22, 1, 0.36, 1] },
  };
}

function heroReveal(reduceMotion, index = 0, distance = 12) {
  if (reduceMotion) return {};
  return {
    initial: { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] },
  };
}

const BUSINESS_WHATSAPP_URL = `https://wa.me/2348145659286?text=${encodeURIComponent(
  'Hello Olubiyi, I saw your portfolio.\nI want to build a system for my business.\nBusiness type:\nWhat I need:\nTimeline:'
)}`;

function SectionHead({ no, label, title }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div {...reveal(reduceMotion)} className="mb-10 grid gap-3 border-t border-ink pt-5 md:grid-cols-12 md:items-baseline">
      <p className="eyebrow md:col-span-3">{no}: {label}</p>
      <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:col-span-9">{title}</h2>
    </motion.div>
  );
}


const storeosGroups = [
  { label: 'Sell', icon: ShoppingCart, tone: 'bg-[#143628] text-[#E3C078]', shadow: 'shadow-[7px_7px_0_rgba(198,161,91,0.85)]', items: ['POS with camera, USB and Bluetooth barcode scanning','Split payment and credit sale','Held carts and returns','Discount rules','58 mm or 80 mm thermal receipts'] },
  { label: 'Stock', icon: Package, tone: 'bg-[#1E4D3B] text-[#FFF6DF]', shadow: 'shadow-[7px_7px_0_rgba(30,77,59,0.85)]', items: ['Inventory and generated barcodes','Printable shelf labels','Stock movements and batch expiry','Suppliers and purchase orders'] },
  { label: 'Money', icon: Wallet, tone: 'bg-[#143628] text-[#FFF6DF]', shadow: 'shadow-[7px_7px_0_rgba(198,161,91,0.85)]', items: ['Debtors and expenses','Payments ledger','Daily closing','Reports centre'] },
  { label: 'Grow', icon: TrendingUp, tone: 'bg-[#1E4D3B] text-white', shadow: 'shadow-[7px_7px_0_rgba(20,54,40,0.9)]', items: ['Online storefront with online orders','Product reviews and newsletter','Customer notifications','Wishlist and catalogue Ask AI'] },
  { label: 'Trust and control', icon: ShieldCheck, tone: 'bg-ink text-[#E3C078]', shadow: 'shadow-[7px_7px_0_rgba(198,161,91,0.85)]', items: ['In-app support','Notification preferences with unsubscribe','Full data export','Account deletion with grace period','Mobile responsive layouts'] },
  { label: 'KingIce AI', icon: Sparkles, tone: 'bg-[#0F2B20] text-[#F7F3EC]', shadow: 'shadow-[7px_7px_0_rgba(198,161,91,0.85)]', items: ['Answers questions from the store data itself','Scoped by store and role','Figures checkable in reports'] },
];

function StoreOSGroups() {
  return (
    <div className="mt-8">
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {storeosGroups.map((group) => {
          const Icon = group.icon;
          return (
            <article key={group.label} className={`flex h-full flex-col border-2 border-ink bg-[#FFFDF8] p-5 ${group.shadow}`}>
              <h4 className={`inline-flex items-center gap-2 px-3 py-2 font-mono text-xs font-bold uppercase tracking-[0.18em] ${group.tone}`}>
                <Icon size={16} aria-hidden /> {group.label}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.95rem] font-medium leading-snug text-ink/85">
                    <span aria-hidden className="mt-[7px] h-2 w-2 shrink-0 bg-[#C6A15B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <p className="mt-6 border-l-4 border-accent bg-[#EAF3EC] px-4 py-3 leading-relaxed text-ink/85">
        <strong className="font-semibold text-accentdark">Built end to end by me:</strong> React front
        end, Node and Express API, JWT authentication, Redis, and Cloudinary, deployed with demo
        data so interviewers can explore it.
      </p>
    </div>
  );
}

const work = [
  {
    no: '01',
    name: 'KingIce StoreOS',
    kind: 'Multi-store management platform · Online storefront · Live demo',
    body: 'A self-built platform for running more than one store from one place, and selling online too.',
    stack: 'React · Tailwind CSS · Node.js · Express · MongoDB · JWT/RBAC · Redis · Cloudinary · Vercel · Render',
    image: 'https://kingice-storeos.vercel.app/screenshots/dashboard.svg?v=screens20261230',
    imageAlt: 'KingIce StoreOS dashboard with revenue analytics and store overview',
    links: [
      ['Read case study', '/storeos-case-study'],
      ['Visit live site', 'https://kingice-storeos.vercel.app'],
      ['GitHub', 'https://github.com/Kingice97/Kingice97/blob/main/docs/kingice-storeos-showcase.md'],
    ],
  },
  {
    no: '02',
    name: 'Chefteen & StoreBook',
    kind: 'Product development · In progress',
    body: 'Product and technical planning, mobile UI refinement against Figma, backend integration, and hosting architecture in my current role. Both products are still in development, so there are no launch claims here, just the work.',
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

const serviceIcons = [Globe, MapPin, MonitorSmartphone, Smartphone, Server, Users];
const services = [
  ['Websites & redesigns', 'Business websites that look premium and bring enquiries, plus redesigns and upgrades for sites that already exist but are not working hard enough.'],
  ['Google Business Profile setup', 'Get found on Google with your location, photos, opening hours, and contact details set up properly and connected to your website and WhatsApp.'],
  ['Custom software and web apps', 'Business management systems, dashboards, internal tools, and customer platforms in React and Next.js, scoped around the workflow they need to support.'],
  ['Mobile applications', 'Flutter and React Native apps, from Figma design to backend integration and release preparation. We agree first whether a web app, a mobile app, or both is the right format.'],
  ['Backend & APIs', 'Node.js, Express, and NestJS services: authentication, role-based access, databases, caching, and third-party integrations.'],
  ['Product leadership', 'Planning, requirements, hosting decisions, and coordinating engineers: the part between “good idea” and “in production.”'],
];

const buildList = [
  ['Business websites', 'Clear service pages, trust details, enquiry forms, and WhatsApp contact, built to turn visitors into conversations.'],
  ['Ecommerce stores', 'Product catalogue, cart, checkout, delivery options, and order management for selling online with less manual work.'],
  ['Booking systems', 'Services, staff choice, available time slots, appointment requests, and reminders in one simple flow.'],
  ['Web apps and dashboards', 'Staff tools for sales, stock, customers, reports, and daily operations, with roles for who can see and do what.'],
  ['Mobile apps', 'Customer or staff apps connected to your website and backend, scoped around the features people will use every week.'],
  ['Secure online payments', 'Checkout, payment links, invoices, and receipts through trusted payment providers, connected to your orders or bookings.'],
  ['Redesigns and upgrades', 'Keep what already works, fix what confuses customers, and add missing pieces like forms, payments, or booking.'],
  ['Google Business Profile setup', 'Location, photos, opening hours, services, and contact details set up properly, linked to your website and WhatsApp.'],
  ['Custom business management systems', 'Systems shaped around sales, stock, customers, staff roles, expenses, approvals, and reports, like StoreOS, my self-built live demo with demo data.'],
  ['Fintech and crypto dashboards', 'Account, wallet, transaction, and reporting views with clear numbers and agreed third-party integrations. Dashboard and integration work, not trading advice.'],
  ['Internal tools', 'Staff-only tools for records, approvals, operations, support, and reporting, with role-based access and audit trails where the workflow needs them.'],
  ['Web app or mobile app, as agreed', 'We agree the right format before building: a website, a web app, a mobile app, or a connected combination, based on your users, workflow, and timeline.'],
];

const popularSystems = [
  ['Restaurant and food ordering', 'Menu, table or delivery orders, online payment, and WhatsApp handoff.'],
  ['Real estate listings', 'Searchable properties, photo galleries, filters, and viewing enquiries.'],
  ['Salon and barber booking', 'Services, stylist or barber choice, time slots, and appointment reminders.'],
  ['School portals and admissions', 'Admissions forms, parent updates, student records, and fee payment flow.'],
  ['Clinic and pharmacy websites', 'Services, appointment requests, refill enquiries, opening hours, and trust information.'],
  ['Fashion and beauty stores', 'Catalogue, sizes and variants, cart, checkout, and delivery options.'],
  ['Logistics and shipment tracking', 'Waybill lookup, shipment status, delivery updates, and customer notifications.'],
  ['Events and ticketing', 'Event pages, ticket sales, attendee lists, and QR check-in at the door.'],
  ['Business management systems', 'Sales, stock, customers, staff, expenses, and reports in one system, shaped around your operation.'],
  ['Fintech and crypto dashboards', 'Balances, transactions, wallet activity, and reports in a clear dashboard, connected to agreed providers.'],
];

const designDirections = [
  {
    name: 'Editorial premium',
    fit: 'Portfolio, consultancy, professional services',
    note: 'My current signature direction, as on this portfolio. Rich deep green, gold, warm paper, serif headlines, hard shadows.',
    headline: 'I build products. And lead them.',
    cta: 'See selected work',
    items: ['Case study', 'Services', 'Contact'],
    shell: 'bg-[linear-gradient(135deg,#0F2B20_0%,#1E4D3B_45%,#7A5A1E_100%)] text-[#F7F3EC] shadow-[inset_0_0_0_2px_rgba(227,192,120,0.55)]',
    panel: 'bg-[#F7F3EC] text-[#143628] border-[#C6A15B] shadow-[4px_4px_0_rgba(0,0,0,0.35)]',
    accent: 'bg-[#C6A15B] text-[#143628] shadow-[4px_4px_0_rgba(0,0,0,0.4)]',
    bar: 'bg-[#E3C078]',
    soft: 'bg-[#E3C078]/70',
    headlineClass: 'font-display',
    radius: 'rounded-none',
  },
  {
    name: 'Fintech crypto dark',
    fit: 'Fintech, crypto dashboards, SaaS',
    note: 'Dark interface, clear numbers, sharp contrast, calm data hierarchy.',
    headline: 'Balances, clear at a glance.',
    cta: 'View dashboard',
    items: ['Balance', 'Activity', 'Cards'],
    shell: 'bg-[#07111F] text-[#E8F4FF]',
    panel: 'bg-[#0D1D33] border-[#1E3A5F] shadow-[0_10px_24px_rgba(0,0,0,0.28)]',
    accent: 'bg-[#B7F34A] text-[#07111F]',
    bar: 'bg-[#E8F4FF]/80',
    soft: 'bg-[#38BDF8]/20',
    headlineClass: 'font-sans font-semibold tracking-tight',
    radius: 'rounded-xl',
  },
  {
    name: 'Healthcare calm',
    fit: 'Clinics, pharmacies, care services',
    note: 'Soft mint, white space, rounded panels, reassuring and easy to scan.',
    headline: 'Care, without the confusion.',
    cta: 'Book a visit',
    items: ['Appointments', 'Services', 'Contact'],
    shell: 'bg-[linear-gradient(145deg,#0F766E,#134E4A)] text-[#ECFDF5]',
    panel: 'bg-[#ECFDF5] text-[#123B36] border-[#5EEAD4] shadow-[4px_4px_0_rgba(0,0,0,0.3)]',
    accent: 'bg-[#0F766E] text-white',
    bar: 'bg-[#5EEAD4]',
    soft: 'bg-[#5EEAD4]/70',
    headlineClass: 'font-sans font-semibold tracking-tight',
    radius: 'rounded-3xl',
  },
  {
    name: 'Real estate luxury',
    fit: 'Property, developments, premium listings',
    note: 'Charcoal, cream, muted gold, editorial serif, generous spacing.',
    headline: 'Homes with presence.',
    cta: 'View listings',
    items: ['Listings', 'Viewing', 'Enquiry'],
    shell: 'bg-[#171512] text-[#F4EAD8]',
    panel: 'bg-[#211D18] border-[#4A3F2E]',
    accent: 'bg-[#C6A15B] text-[#171512]',
    bar: 'bg-[#F4EAD8]/80',
    soft: 'bg-[#C6A15B]/20',
    headlineClass: 'font-display',
    radius: 'rounded-sm',
  },
  {
    name: 'Restaurant warm',
    fit: 'Restaurants, cafes, food brands, hospitality',
    note: 'Warm cream, rich brown, appetising type, menu led sections.',
    headline: 'Fresh plates, warm welcome.',
    cta: 'View menu',
    items: ['Jollof plate', 'Grill', 'Drinks'],
    shell: 'bg-[linear-gradient(145deg,#7C2D12,#B45309)] text-[#FFF7ED]',
    panel: 'bg-[#FFF7ED] text-[#3B2113] border-[#FDBA74] shadow-[4px_4px_0_rgba(0,0,0,0.3)]',
    accent: 'bg-[#B45309] text-white',
    bar: 'bg-[#FDBA74]',
    soft: 'bg-[#FDBA74]/70',
    headlineClass: 'font-display',
    radius: 'rounded-[1.4rem]',
  },
  {
    name: 'Logistics bold',
    fit: 'Delivery, freight, shipment tracking',
    note: 'Deep navy, signal orange, compact panels, direct uppercase type.',
    headline: 'Move it. Track it.',
    cta: 'Track shipment',
    items: ['Pickup', 'Tracking', 'Delivery'],
    shell: 'bg-[#0B2341] text-white',
    panel: 'bg-[#12325C] border-[#2A4E7A]',
    accent: 'bg-[#FF7A1A] text-white',
    bar: 'bg-white/85',
    soft: 'bg-[#FF7A1A]/25',
    headlineClass: 'font-sans font-semibold uppercase tracking-tight',
    radius: 'rounded-md',
  },
  {
    name: 'Church community',
    fit: 'Churches, ministries, community groups',
    note: 'Warm plum and cream, welcoming serif, soft rounded sections.',
    headline: 'You are welcome here.',
    cta: 'Plan a visit',
    items: ['Services', 'Groups', 'Events'],
    shell: 'bg-[linear-gradient(145deg,#4A1030,#7C2D4E)] text-[#FFF7ED]',
    panel: 'bg-[#FFF7ED] text-[#402334] border-[#F0ABFC] shadow-[4px_4px_0_rgba(0,0,0,0.3)]',
    accent: 'bg-[#7C2D4E] text-[#FFF7ED]',
    bar: 'bg-[#FDBA74]',
    soft: 'bg-[#FDBA74]/70',
    headlineClass: 'font-display',
    radius: 'rounded-[2rem]',
  },
  {
    name: 'Fashion beauty minimal',
    fit: 'Fashion, beauty, lifestyle brands',
    note: 'Ivory, blush, black type, fine lines, product led restraint.',
    headline: 'Less noise. More presence.',
    cta: 'Shop the edit',
    items: ['New in', 'Collections', 'Book'],
    shell: 'bg-[linear-gradient(145deg,#1C1917,#713F3F)] text-[#FFF7ED]',
    panel: 'bg-[#FFF7ED] text-[#1C1917] border-[#E9B8A6] shadow-[4px_4px_0_rgba(0,0,0,0.35)]',
    accent: 'bg-[#E9B8A6] text-[#1C1917]',
    bar: 'bg-[#E9B8A6]',
    soft: 'bg-[#E9B8A6]/80',
    headlineClass: 'font-display italic',
    radius: 'rounded-[0.35rem]',
  },
];

function DesignMock({ direction }) {
  return (
    <div className={`design-mock ${direction.shell} ${direction.radius} overflow-hidden border-2 border-ink p-4 shadow-[5px_5px_0_rgba(198,161,91,0.9)]`} aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className={`h-2 w-2 rounded-full ${direction.soft}`} />
          <span className={`h-2 w-2 rounded-full ${direction.soft}`} />
          <span className={`h-2 w-2 rounded-full ${direction.soft}`} />
        </div>
        <div className="flex gap-2">
          <span className={`h-1.5 w-8 rounded-full ${direction.bar} opacity-40`} />
          <span className={`h-1.5 w-8 rounded-full ${direction.bar} opacity-40`} />
        </div>
      </div>
      <p className={`mt-5 text-[1.45rem] leading-[1.08] ${direction.headlineClass}`}>{direction.headline}</p>
      <div className="mt-4 space-y-2">
        <span className={`block h-2 w-11/12 rounded-full ${direction.bar} opacity-25`} />
        <span className={`block h-2 w-8/12 rounded-full ${direction.bar} opacity-20`} />
      </div>
      <span className={`mt-5 inline-flex px-4 py-2 text-xs font-semibold ${direction.accent} ${direction.radius}`}>{direction.cta}</span>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {direction.items.map((item) => (
          <div key={item} className={`${direction.panel} ${direction.radius} border p-2.5`}>
            <span className={`block h-7 ${direction.soft} ${direction.radius}`} />
            <span className="mt-2 block truncate text-[11px] font-medium">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}


const experience = [
  {
    period: 'Jul 2026 - Present',
    role: 'Product Development Manager',
    org: 'STAX Nigeria · Full-time, remote',
    bullets: [
      'Promoted from Software Developer in October 2026.',
      'Lead product and engineering delivery, oversee another engineer build work, and stay hands-on with integration and UI.',
      'Own technical planning for Chefteen and StoreBook, including production hosting recommendations.',
    ],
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
  const reduceMotion = useReducedMotion();
  const designCarouselRef = useRef(null);
  const designScrollRafRef = useRef(0);
  const activeDesignRef = useRef(0);
  const [activeDesignCard, setActiveDesignCard] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)');
    const onChange = (event) => setIsMobile(event.matches);
    setIsMobile(query.matches);
    query.addEventListener('change', onChange);
    return () => {
      query.removeEventListener('change', onChange);
      if (designScrollRafRef.current) cancelAnimationFrame(designScrollRafRef.current);
    };
  }, []);

  function handleDesignScroll(event) {
    const carousel = event.currentTarget;
    if (designScrollRafRef.current) return;
    designScrollRafRef.current = requestAnimationFrame(() => {
      designScrollRafRef.current = 0;
      const firstCard = carousel.children[0];
      if (!firstCard) return;
      const cardStep = firstCard.offsetWidth + 20;
      const nextIndex = Math.max(
        0,
        Math.min(designDirections.length, Math.round(carousel.scrollLeft / cardStep))
      );
      if (nextIndex !== activeDesignRef.current) {
        activeDesignRef.current = nextIndex;
        setActiveDesignCard(nextIndex);
      }
    });
  }

  function scrollToDesignCard(index) {
    const carousel = designCarouselRef.current;
    const card = carousel && carousel.children[index];
    if (!carousel || !card) return;
    carousel.scrollTo({
      left: card.offsetLeft - carousel.offsetLeft - 20,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
    activeDesignRef.current = index;
    setActiveDesignCard(index);
  }

  return (
    <main id="main">
      {/* Hero */}
      <section id="top" className="w-full border-b-2 border-accent bg-[radial-gradient(circle_at_90%_6%,rgba(227,192,120,0.55),transparent_42%),radial-gradient(circle_at_4%_96%,rgba(11,107,58,0.45),transparent_45%),linear-gradient(100deg,#0F2B20_0%,#1E4D3B_14%,#7FA88B_30%,#EAD9AE_52%,#F0E2C8_68%,#C6A15B_88%,#143628_100%)] px-5 pb-14 pt-10 sm:px-8 sm:pt-14 lg:flex lg:min-h-[calc(100dvh-4.5rem)] lg:flex-col lg:justify-center">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 rounded-sm bg-[#F7F3EC]/[0.97] px-5 py-8 shadow-[0_18px_50px_rgba(15,43,32,0.28)] backdrop-blur-none ring-1 ring-white/60 sm:px-8 md:grid-cols-12">
          <motion.div {...heroReveal(reduceMotion, 0)} className="md:col-span-8">
            <p className="inline-flex bg-accent px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper shadow-[4px_4px_0_#C6A15B]">Olubiyi Isaac Anu · Nigeria · Open to remote</p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.02] tracking-tight [text-wrap:balance] sm:text-6xl lg:text-7xl">
              <span className="block">I build products.</span>
              <span className="block italic text-accent underline decoration-[#C6A15B] decoration-[5px] underline-offset-8">And lead them</span>
              <span className="block">to production.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg font-medium leading-relaxed text-ink/85">
              Software engineer and Product Development Manager. I turn business problems into
              websites, systems, and apps customers can actually use, then lead them to launch.
              Open to new remote opportunities and select freelance projects.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a href={BUSINESS_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="motion-btn w-full bg-[#1E4D3B] px-6 py-4 text-center font-mono text-xs uppercase tracking-[0.18em] text-white shadow-[6px_6px_0_#143628] hover:bg-accentdark sm:w-auto">
                Start a project on WhatsApp
              </a>
              <a href="#work" className="motion-btn w-full border-2 border-ink bg-ink px-6 py-4 text-center font-mono text-xs uppercase tracking-[0.18em] text-paper hover:bg-accent sm:w-auto">
                See selected work
              </a>
              <span className="flex w-full flex-nowrap items-center gap-5 sm:w-auto">
                <a href="https://docs.google.com/viewer?url=https%3A%2F%2Folubiyi-isaac.vercel.app%2Ffiles%2Fresume.pdf&embedded=true" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap px-1 py-3 font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-4 hover:text-accent">
                  View CV
                </a>
                <a href="/files/resume.pdf" download className="whitespace-nowrap px-1 py-3 font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-4 hover:text-accent">
                  Download CV
                </a>
              </span>
            </div>
            <p className="mt-7 bg-accentdark px-4 py-3.5 text-sm leading-relaxed text-paper shadow-[6px_6px_0_rgba(198,161,91,0.85)]">
              <span className="font-semibold text-[#E3C078]">Proof:</span> Promoted to Product Development
              Manager, Oct 2026 · KingIce StoreOS live demo · React, Next.js, Node, Flutter
            </p>
          </motion.div>
          <motion.figure {...heroReveal(reduceMotion, 1, 0)} className="mr-3 md:col-span-4 md:mr-0">
            <img
              src="/images/profile-720.svg"
              srcSet="/images/profile-480.svg 480w, /images/profile-720.svg 720w"
              sizes="(max-width: 767px) calc(100vw - 40px), 360px"
              alt="Portrait of Olubiyi Isaac Anu"
              className="motion-image aspect-[5/4] w-full border-2 border-ink object-cover object-top shadow-[12px_12px_0_#1E4D3B] saturate-[1.08] md:aspect-[4/5]"
              loading="eager"
              fetchPriority="high"
              width="720"
              height="962"
              decoding="async"
            />
            <figcaption className="mt-4 inline-block bg-ink px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E3C078]">
              Nigeria · Remote worldwide
            </figcaption>
          </motion.figure>
        <motion.figure id="hero-preview" {...heroReveal(reduceMotion, 2, 0)} className="mt-12 hidden w-full border-2 md:col-span-12 border-ink bg-white shadow-[10px_10px_0_rgba(30,77,59,0.9)] sm:block">
          <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-accentdark px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E3C078]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#C6A15B]" />
              <span className="h-2.5 w-2.5 rounded-full bg-paper/70" />
            </span>
            <span>KingIce StoreOS · Self-built live demo with demo data</span>
            <a href="/storeos-case-study" className="text-[#E3C078] underline underline-offset-4">Case study</a>
          </figcaption>
          <img src="https://kingice-storeos.vercel.app/screenshots/dashboard.svg?v=screens20261230" alt="KingIce StoreOS dashboard with revenue analytics and store overview" loading="lazy" decoding="async" className="max-h-[300px] w-full object-cover object-top saturate-[1.12]" />
        </motion.figure>
        </div>
      </section>

      {/* Proof strip */}
      <section aria-label="Summary" className="border-y-2 border-[#C6A15B] bg-accentdark text-paper">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {[
            ['Now', 'Product Development Manager (remote)'],
            ['Live demo', 'KingIce StoreOS with storefront and KingIce AI, demo data'],
            ['In build', 'King Ice Quiz EdTech rebuild'],
            ['Core stack', 'React · Next.js · Node · Flutter'],
          ].map(([k, v], i) => (
            <div key={k} className={`py-6 pr-6 ${i > 0 ? 'border-l border-paper/20 pl-6' : ''}`}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E3C078]">{k}</dt>
              <dd className="mt-2 text-sm font-medium leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ProblemBand />

      {/* Work */}
      <section id="work" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="01" label="Selected work" title="Work with a paper trail." />
        <div>
          {work.map((p, i) => (
            <motion.article key={p.no} {...reveal(reduceMotion, i)} className={`mb-6 border-2 last:mb-0 border-ink bg-[#FFFDF8] shadow-[8px_8px_0_rgba(30,77,59,0.85)] ${p.no === '02' ? 'p-4 sm:p-5' : 'p-5 sm:p-7'}`}>
              {p.no === '01' ? (
                <>
                  {/* StoreOS spans the full width: header and proof side by side,
                      then a 3 by 2 card grid, then the dashboard full width.
                      No left column is left blank beside the cards. */}
                  <div className="grid items-stretch gap-6 lg:grid-cols-12">
                    <div className="flex flex-col lg:col-span-7">
                      <p className="font-mono text-sm font-bold text-accent">{p.no}</p>
                      <h3 className="mt-2 font-display text-4xl font-semibold leading-tight">{p.name}</h3>
                      <p className="mt-3 w-fit bg-accentdark px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#E3C078]">{p.kind}</p>
                      <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-ink/85">
                        <strong className="font-semibold text-accentdark">A self-built platform</strong> for
                        running more than one store from one place, and selling online too. Sell, stock,
                        money, and growth in one system, with trust and control built in.
                      </p>
                      <p className="mt-5 flex flex-wrap gap-2">
                        {p.stack.split(' · ').map((t) => <span key={t} className="border border-accent/40 bg-[#EAF3EC] px-2.5 py-1 font-mono text-[11px] font-semibold text-accentdark">{t}</span>)}
                      </p>
                      <p className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-6">
                        {p.links.map(([label, href]) => (
                          <a key={href} href={href} {...(href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="link-underline inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-[0.18em]">
                            {label} <ArrowUpRight size={14} aria-hidden />
                          </a>
                        ))}
                      </p>
                    </div>
                    <div className="border-2 border-ink bg-[#143628] p-5 text-[#F7F3EC] shadow-[7px_7px_0_#C6A15B] lg:col-span-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E3C078]">Proof you can click</p>
                      <ul className="mt-4 space-y-3 font-medium leading-snug">
                        <li className="flex gap-2.5"><ShieldCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-[#E3C078]" /><span><strong>Live demo</strong> with sample accounts, no signup needed to look around.</span></li>
                        <li className="flex gap-2.5"><Sparkles size={18} aria-hidden className="mt-0.5 shrink-0 text-[#E3C078]" /><span><strong>KingIce AI</strong> answers from store data, figures checkable in reports.</span></li>
                        <li className="flex gap-2.5"><Smartphone size={18} aria-hidden className="mt-0.5 shrink-0 text-[#E3C078]" /><span><strong>Barcode POS</strong>, thermal receipts, storefront, roles enforced on the server.</span></li>
                      </ul>
                      <p className="mt-5 border-t border-[#F7F3EC]/25 pt-4 text-sm font-medium leading-relaxed text-[#F7F3EC]/90">Self-built live demo with demo data. Not used by a live business, no invented users or revenue.</p>
                      <p className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        <a href="https://kingice-storeos.vercel.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-between bg-[#F7F3EC] px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#143628] hover:bg-[#E3C078]">Explore demo <ArrowUpRight size={14} aria-hidden /></a>
                        <a href="/storeos-case-study" className="inline-flex items-center justify-between border border-[#E3C078] px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E3C078] hover:bg-[#E3C078] hover:text-[#143628]">Read case study <ArrowUpRight size={14} aria-hidden /></a>
                      </p>
                    </div>
                  </div>

                  <StoreOSGroups />

                  {p.image && (
                    <figure className="motion-image mt-6 border-2 border-ink bg-white shadow-[8px_8px_0_rgba(198,161,91,0.8)]">
                      <figcaption className="flex items-center justify-between gap-3 bg-ink px-4 py-2.5">
                        <span className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#E3C078]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#C6A15B]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-paper/70" />
                        </span>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E3C078]">StoreOS dashboard · Demo data</span>
                      </figcaption>
                      <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" className="max-h-[520px] w-full object-cover object-top saturate-[1.12]" />
                    </figure>
                  )}
                </>
              ) : (
                <div className="grid items-start gap-6 md:grid-cols-12">
                  <p className="font-mono text-sm text-accent md:col-span-1">{p.no}</p>
                  <div className="md:col-span-4">
                    <h3 className={`font-display font-semibold leading-tight ${p.no === '02' ? 'text-2xl' : 'text-3xl'}`}>{p.name}</h3>
                    <p className="mt-3 inline-block bg-accentdark px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#E3C078]">{p.kind}</p>
                    <div className={`mt-6 border-2 border-ink p-5 shadow-[7px_7px_0_#C6A15B] ${p.no === '02' ? 'bg-[#0F2B20] text-[#F7F3EC]' : 'bg-[#1E4D3B] text-[#FFF6DF]'}`}>
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E3C078]">{p.no === '02' ? 'Role in the work' : 'Status, honestly'}</p>
                      <p className="mt-3 font-medium leading-relaxed">{p.no === '02' ? 'Planning, mobile UI, backend integration, and hosting architecture.' : 'Rebuilding as a SaaS product for educators and learners. Public access paused, repository private, back when the new version is ready.'}</p>
                      <p className="mt-4 flex flex-wrap gap-2">{(p.no === '02' ? ['Planning', 'Mobile UI', 'Integration', 'Hosting'] : ['EdTech', 'SaaS rebuild', 'Private repo']).map((t) => <span key={t} className="bg-[#C6A15B] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#143628]">{t}</span>)}</p>
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <p className="max-w-2xl border-l-4 border-[#C6A15B] bg-[#FFF8E8] px-4 py-3 text-[1.02rem] leading-relaxed text-ink/85">{p.body}</p>
                    <p className="mt-5 flex flex-wrap gap-2">{p.stack.split(' · ').map((t) => <span key={t} className="border border-accent/40 bg-[#EAF3EC] px-2.5 py-1 font-mono text-[11px] font-semibold text-accentdark">{t}</span>)}</p>
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="02" label="What I do" title="Problems I’m useful for." />
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
          {services.map(([title, body], i) => (
            <motion.div key={title} {...reveal(reduceMotion, i)} className={`motion-card flex h-full flex-col border-2 border-ink border-t-[6px] p-7 ${i % 3 === 0 ? 'border-accent bg-[#EAF3EC]' : i % 3 === 1 ? 'border-[#C6A15B] bg-[#FFF6DF]' : 'border-ink bg-[#FFFDF8]'}`}>
              <p className="flex items-center justify-between"><span className="inline-flex bg-accentdark p-2.5 text-[#E3C078]">{React.createElement(serviceIcons[i], { size: 20, 'aria-hidden': true })}</span><span className="font-mono text-sm font-bold text-accent">0{i + 1}</span></p>
              <h3 className="mt-4 font-display text-2xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink/80">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>


      {/* What I build */}
      <section id="what-i-build" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="03" label="What I build" title="Custom software for real businesses." />
        <div className="mb-10 grid gap-6 md:grid-cols-12">
          <p className="border-2 border-ink bg-[#EAF3EC] p-5 text-lg leading-relaxed text-ink/85 shadow-[7px_7px_0_rgba(198,161,91,0.85)] md:col-span-8">
            If your business runs on calls, chats, notebooks, and spreadsheets, I can turn the
            repeatable parts into clear custom software: a website that brings enquiries, a store
            that takes orders, a business management system, an internal tool, or a fintech or
            crypto dashboard your team can run the day from. This is product engineering, not just
            pages: data, roles, payments, reports, integrations, and deployment are planned
            together, so the system still makes sense as the business grows.
          </p>
          <p className="border-l-[6px] border-[#C6A15B] bg-accentdark px-5 py-4 font-medium leading-relaxed text-paper md:col-span-4">
            Based in Nigeria, working remotely. The list below is what I can build for you, shaped
            around how your business already works and scoped with you before we start. It can be
            a web app, a mobile app, or both, as agreed. StoreOS, my self-built live demo with
            demo data, shows one pattern end to end: sales, stock, money, and an online
            storefront in one business management system.
          </p>
        </div>

        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
          {buildList.map(([title, body], i) => (
            <motion.div key={title} {...reveal(reduceMotion, i)} className={`motion-card flex h-full flex-col border-2 border-ink border-l-[6px] p-7 ${i % 2 === 0 ? 'border-accent bg-[#FFFDF8]' : 'border-[#C6A15B] bg-[#FFF8E8]'}`}>
              <p className="inline-block bg-accent px-2 py-1 font-mono text-xs font-bold text-[#E3C078]">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink/80">{body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...reveal(reduceMotion)} className="mt-10 border border-ink bg-accent text-paper">
          <div className="grid gap-6 border-b border-paper/25 p-7 sm:p-9 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/65">Popular business systems</p>
              <h3 className="mt-3 font-display text-3xl font-medium leading-tight sm:text-4xl">
                Start from a familiar shape, then fit it to your business.
              </h3>
            </div>
            <p className="leading-relaxed text-paper/80 md:col-span-4">
              These are common systems businesses ask for. Yours can start smaller and grow as
              the need becomes clear.
            </p>
          </div>
          <ol className="grid sm:grid-cols-2">
            {popularSystems.map(([title, body], i) => (
              <li
                key={title}
                className={`flex gap-5 border-paper/20 p-7 sm:p-8 ${i % 2 === 0 ? 'sm:border-r' : ''} ${i < popularSystems.length - 2 ? 'border-b' : ''} ${i === popularSystems.length - 2 ? 'max-sm:border-b' : ''}`}
              >
                <span className="font-mono text-sm text-paper/60">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h4 className="font-display text-xl font-medium leading-snug">{title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-paper/80">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-5 border-t border-paper/25 p-7 sm:p-9 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl font-display text-2xl font-medium leading-snug">
              Tell me what your business does. I will suggest the simplest system that fits.
            </p>
            <a
              href={BUSINESS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="motion-btn inline-flex shrink-0 items-center gap-2 bg-paper px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-ink hover:bg-ink hover:text-paper"
            >
              Start on WhatsApp <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </motion.div>

        <motion.div {...reveal(reduceMotion)} className="mt-8 flex flex-col gap-4 border-t border-ink pt-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-muted">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Proof, not promises: </span>
            check the work behind this list before you enquire, whether you are hiring or buying.
          </p>
          <p className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.18em]">
            <a href="/storeos-case-study" className="link-underline inline-flex items-center gap-1">
              StoreOS case study <ArrowUpRight size={14} aria-hidden />
            </a>
            <a href="https://docs.google.com/viewer?url=https%3A%2F%2Folubiyi-isaac.vercel.app%2Ffiles%2Fresume.pdf&embedded=true" target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
              View CV <ArrowUpRight size={14} aria-hidden />
            </a>
            <a href="https://github.com/Kingice97" target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
              GitHub <ArrowUpRight size={14} aria-hidden />
            </a>
          </p>
        </motion.div>
      </section>

      {/* Design range */}
      <section id="design" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="04" label="Design range" title="Design adapts to your business." />
        <div className="mb-10 grid gap-6 md:grid-cols-12">
          <p className="border-2 border-ink bg-[#143628] p-5 text-lg font-medium leading-relaxed text-[#F7F3EC] shadow-[7px_7px_0_#C6A15B] md:col-span-8">
            StoreOS and this portfolio share my signature deep green because they are my own products.
            Client work starts from your brand, your customers, and the job the site must do.
            The eight cards below are style directions, not client projects or past client work. They show the range we can choose from together.
          </p>
          <p className="border-2 border-ink bg-[#FFF6DF] p-5 font-display text-xl font-semibold leading-relaxed text-accentdark shadow-[7px_7px_0_rgba(20,54,40,0.85)] md:col-span-4">
            Your brand leads. My job is to make it clear, premium, and easy to act on.
          </p>
        </div>
        <p className="swipe-hint mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent sm:hidden" aria-hidden="true">
          Swipe to see more <ArrowUpRight size={14} className="swipe-hint-arrow" />
        </p>
        <div ref={designCarouselRef} onScroll={handleDesignScroll} className="design-carousel -mx-5 flex snap-x snap-proximity gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {designDirections.map((direction, i) => (
            <motion.article key={direction.name} {...(isMobile ? {} : reveal(reduceMotion, Math.min(i, 2)))} className="motion-card w-[86%] shrink-0 snap-center border-2 border-ink bg-[#FFF8E8] p-5 shadow-[7px_7px_0_rgba(20,54,40,0.85)] sm:w-auto">
              <DesignMock direction={direction} />
              <p className="mt-5 inline-flex bg-accentdark px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E3C078]">Style direction, not a client project</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-accentdark">{direction.name}</h3>
              <p className="mt-1 text-sm font-medium">{direction.fit}</p>
              <p className="mt-3 font-medium leading-relaxed text-ink/85">{direction.note}</p>
            </motion.article>
          ))}
          <motion.article {...(isMobile ? {} : reveal(reduceMotion, 2))} className="motion-card flex w-[86%] shrink-0 snap-center flex-col justify-between border-2 border-ink bg-[linear-gradient(145deg,#0F2B20,#1E4D3B_55%,#7A5A1E)] p-6 text-paper shadow-[7px_7px_0_rgba(20,54,40,0.85)] sm:w-auto">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">Not sure yet?</p>
              <h3 className="mt-3 font-display text-3xl font-medium leading-tight">We choose the direction before we build.</h3>
              <p className="mt-4 leading-relaxed text-paper/75">
                Send your logo, colours, or a site you like. I will recommend a direction that fits your customers, then design around your brand, not mine.
              </p>
            </div>
            <a href="#contact" className="mt-8 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em] underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
              Start with your brand <ArrowUpRight size={14} aria-hidden />
            </a>
          </motion.article>
        </div>
        <div className="mt-2 flex justify-center gap-2 sm:hidden" aria-label="Design direction cards">
          {[...designDirections, { name: 'Choose your direction' }].map((direction, i) => (
            <button
              key={direction.name}
              type="button"
              onClick={() => scrollToDesignCard(i)}
              aria-label={`Go to ${direction.name} card`}
              aria-current={activeDesignCard === i ? 'true' : undefined}
              style={{ transform: activeDesignCard === i ? 'scaleX(1)' : 'scaleX(0.36)' }}
              className={`motion-dot h-2.5 w-7 origin-center rounded-full ${activeDesignCard === i ? 'bg-accent' : 'bg-ink/25'}`}
            />
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="05" label="Experience" title="Where I’ve been doing it." />
        <ol>
          {experience.map((job) => (
            <motion.li key={job.role + job.period} {...reveal(reduceMotion)} className="mb-5 grid gap-3 border-2 border-ink bg-[#FFFDF8] p-6 shadow-[7px_7px_0_rgba(198,161,91,0.8)] md:grid-cols-12">
              <p className="md:col-span-3"><span className="inline-block bg-accentdark px-3 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#E3C078]">{job.period}</span></p>
              <div className="md:col-span-9">
                <h3 className="font-display text-2xl font-medium">{job.role}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{job.org}</p>
                {job.bullets ? (
                  <ul className="mt-3 max-w-2xl space-y-2 leading-relaxed text-ink/85">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span aria-hidden className="mt-[9px] h-2 w-2 shrink-0 bg-[#C6A15B]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink/85">{job.body}</p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* Stack + process */}
      <section id="stack" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="06" label="Stack & process" title="Tools, grouped by job." />
        <div className="grid gap-12 md:grid-cols-2">
          <dl>
            {stack.map(([k, v]) => (
              <div key={k} className="mb-3 grid grid-cols-3 gap-4 border border-accent/30 bg-[#EAF3EC] px-4 py-4">
                <dt className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-accentdark">{k}</dt>
                <dd className="col-span-2 text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
          <ol>
            {process.map(([title, body], i) => (
              <li key={title} className="mb-3 flex gap-5 border border-[#C6A15B]/60 bg-[#FFF6DF] px-4 py-4">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-accentdark font-mono text-sm font-bold text-[#E3C078]">0{i + 1}</span>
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
      <section id="about" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHead no="07" label="About" title="Engineer first, manager by promotion." />
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-5 border-2 border-ink bg-[#FFFDF8] p-6 text-lg leading-relaxed text-ink/85 shadow-[8px_8px_0_rgba(30,77,59,0.85)] md:col-span-7">
            <p>
              I started as a Software Developer in July 2026 and was promoted to
              Product Development Manager that October. The title changed; the work still includes
              writing and reviewing code, integrating mobile apps with backends, and deciding how
              products get hosted and shipped.
            </p>
            <p>
              Outside work I build my own products: StoreOS is live as a demo, and King Ice Quiz is being
              rebuilt as an EdTech SaaS. I like systems that are honest about what they do, and
              portfolios that are honest about what’s finished.
            </p>
          </div>
          <div className="md:col-span-5">
            <h3 className="eyebrow">Education</h3>
            <ul className="mt-4 space-y-4">
              <li className="border-2 border-accent bg-[#EAF3EC] p-5">
                <p className="font-display text-xl font-semibold">Diploma in Software Engineering</p>
                <p className="text-sm text-muted">SQI College of ICT, Abeokuta</p>
              </li>
              <li className="border-2 border-[#C6A15B] bg-[#FFF6DF] p-5">
                <p className="font-display text-xl font-semibold">N.C.E. Computer Science</p>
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

      <NotesPreview />

      {/* Closing call to action */}
      <section id="contact" className="scroll-mt-24 border-t border-ink bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60">09: Start here</p>
          <h2 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Have a product to build, or a team that needs one led?
          </h2>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={BUSINESS_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="motion-btn bg-paper px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-ink hover:bg-accent hover:text-paper">
              Start a project on WhatsApp
            </a>
            <a href="#work" className="motion-btn border border-paper/50 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-paper hover:bg-paper hover:text-ink">
              See the proof first
            </a>
          </div>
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
