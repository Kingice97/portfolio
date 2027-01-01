import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const WHATSAPP_URL = 'https://wa.me/2348145659286?text=Hello%20Olubiyi%2C%20I%20saw%20your%20portfolio.%0AI%20am%20reaching%20out%20about%3A%20business%20project%20%2F%20job%20opportunity%20%2F%20other%0ADetails%3A';
const EMAIL_URL = 'mailto:olubiyiisaacanu@gmail.com?subject=Website%20or%20app%20enquiry';
const STOREOS_URL = 'https://kingice-storeos.vercel.app';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C8.85 3 3 8.83 3 16.01c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.7A13 13 0 0 0 16.04 29c7.19 0 13.03-5.83 13.03-12.99S23.23 3 16.04 3Zm0 23.66c-2.07 0-4.1-.56-5.87-1.61l-.42-.25-4.37 1.12 1.17-4.25-.27-.44a10.65 10.65 0 0 1-1.63-5.68c0-5.88 4.8-10.66 10.7-10.66 5.89 0 10.68 4.78 10.68 10.66 0 5.89-4.8 10.67-10.69 10.67Zm5.87-7.99c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.19.22-.32.32-.53.11-.22.06-.41-.02-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.21 0-.56.08-.86.4-.29.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.21 2.27 3.46 5.5 4.85.77.33 1.37.53 1.84.68.77.24 1.47.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.29-.22-.61-.38Z" />
    </svg>
  );
}

const questions = [
  {
    id: 'build',
    question: 'What can you build for my business?',
    answer: [
      'Quite a lot, and we start from what your business needs most. Common builds: business websites, ecommerce stores, booking systems, custom software, business management systems like StoreOS, fintech and crypto dashboards, internal tools, web apps, mobile apps, secure online payments, redesigns and upgrades, and Google Business Profile setup.',
      'The format is scoped with you before we start: a website, a web app, a mobile app, or a connected combination, based on your users, workflow, and timeline.',
      'Popular systems include restaurant and food ordering, real estate listings, salon and barber booking, school portals and admissions, clinic and pharmacy websites, fashion and beauty stores, logistics and shipment tracking, and events and ticketing.',
      'Tell me what your business does and where work gets stuck. I will suggest the simplest system that fits, with scope, price, and timeline confirmed in writing before we start.',
    ],
    links: [
      { label: 'See what I build', href: '/#what-i-build' },
    ],
    related: ['price', 'start'],
  },
  {
    id: 'services',
    question: 'What services do you offer?',
    answer: [
      'I build business websites and redesigns, e-commerce stores, custom software, business management systems, fintech and crypto dashboards, internal tools, web applications, mobile apps, and backend APIs.',
      'I also set up Google Business Profiles and lead product planning from idea to launch.',
    ],
    related: ['build', 'price'],
  },
  {
    id: 'price',
    question: 'How much does a website cost?',
    answer: [
      'Pricing depends on scope, features, timeline, and content readiness. A simple website refresh costs less than a full admissions website, an e-commerce store, or a custom system.',
      'The best next step is a short WhatsApp chat to understand what you need. Then I will give you a clear quote with no obligation, so you only pay for what your business actually needs.',
    ],
    related: ['time', 'start'],
  },
  {
    id: 'time',
    question: 'How long does it take?',
    answer: [
      'Google Business Profile setup: usually 2 to 5 working days. Verification timing depends on Google.',
      'Website refresh: 7 to 10 working days.',
      'Fuller business website with forms: about 2 to 3 weeks.',
      'E-commerce, custom system, or mobile app: scoped first, with a clear timeline before we start. Often 4 weeks or more, depending on features.',
      'Timeline starts when content, photos, and access are ready. You get progress updates along the way, no disappearing.',
    ],
    related: ['price', 'start'],
  },
  {
    id: 'redesign',
    question: 'Can you redesign my existing website?',
    answer: [
      'Yes. Redesigns and upgrades are a core part of my work.',
      'I can keep what already works, fix what confuses customers, and add missing pieces like booking, enquiry forms, payments, or WhatsApp handoff.',
    ],
    related: ['design', 'price'],
  },
  {
    id: 'design',
    question: 'Will my website look like your portfolio?',
    answer: [
      'No. This portfolio and StoreOS use my signature deep green because they are my own products.',
      'Your website will start from your brand, your customers, and the job it must do. Directions can be editorial premium, fintech crypto dark, healthcare calm, real estate luxury, restaurant warm, logistics bold, church community, or fashion beauty minimal.',
      'You can see style direction examples on the portfolio. They are not client projects, they show the range we can choose from together.',
    ],
    links: [
      { label: 'See design directions', href: '/#design' },
    ],
    related: ['services', 'start'],
  },
  {
    id: 'google',
    question: 'Do you set up Google Business Profile?',
    answer: [
      'Yes. I set up and optimise Google Business Profiles with your location, photos, opening hours, and contact details.',
      'I also connect it to your website and WhatsApp, so customers searching on Google can find and trust your business.',
    ],
    related: ['services', 'start'],
  },
  {
    id: 'mobile',
    question: 'Can you build a mobile app?',
    answer: [
      'Yes. I build mobile apps with Flutter and React Native, including backend integration, authentication, and release preparation.',
      'We scope the core features first and agree whether a web app, a mobile app, or both is the right format, so the first version stays focused and useful.',
    ],
    related: ['dashboard', 'price'],
  },
  {
    id: 'dashboard',
    question: 'Can you build a dashboard, internal tool, or business system?',
    answer: [
      'Yes. Dashboards, internal tools, and business management systems are a strength. I build custom software for sales, inventory, bookings, staff roles, approvals, reports, and daily operations.',
      'For fintech or crypto products, my scope is the dashboard and integrations: balances, transactions, wallet activity, reporting, and agreed provider connections. I do not offer trading advice or market calls.',
      'KingIce StoreOS is my live demo: POS with camera and USB barcode scanning, shelf labels, thermal receipts, split payment and returns, inventory with suppliers and purchase orders, debtors, expenses, a payments ledger, daily closing, reports, an online storefront, in-app support, notification choices, data export, and KingIce AI answering from store data. It uses demo data and works on phone and computer.',
    ],
    related: ['storeos', 'start'],
  },
  {
    id: 'storeos',
    question: 'Can I see the StoreOS demo?',
    answer: [
      'Yes. KingIce StoreOS is a self-built multi-store platform I created to prove end to end engineering.',
      'It is a live demo with demo data. Sell with POS, returns, and discount rules. Track stock, suppliers, and purchase orders. Watch the money with debtors, a payments ledger, daily closing, and reports. Grow with an online storefront, online orders, product reviews, and a newsletter.',
      'KingIce AI answers questions from the store data itself, not as a general chatbot. Owners assign custom roles to staff and the server enforces them on every request, with an audit log of who did what. Staff can scan with a camera or USB scanner and print 58 mm or 80 mm receipts with a signed QR link. Owners also get in-app support, email or device notification choices, unsubscribe for optional email, full data export, and account deletion with a grace period. You can explore the demo safely.',
    ],
    links: [
      { label: 'Read the case study', href: '/storeos-case-study' },
      { label: 'Open StoreOS demo', href: STOREOS_URL },
    ],
    related: ['dashboard', 'services'],
  },
  {
    id: 'start',
    question: 'How do I start?',
    answer: [
      'Simple. Send me a WhatsApp message or email with what your business does and what you need.',
      'We do a short call, I confirm scope, price, and timeline in writing, then we start with a 50 percent deposit.',
    ],
    related: ['price', 'services'],
  },
];

const questionById = Object.fromEntries(questions.map((item) => [item.id, item]));

export default function PortfolioAssistant() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [pillHidden, setPillHidden] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const scrollRef = useRef(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const previousOverflowRef = useRef(null);
  const selected = selectedId ? questionById[selectedId] : null;

  function releaseScrollLock() {
    if (previousOverflowRef.current) {
      document.body.style.overflow = previousOverflowRef.current.body;
      document.documentElement.style.overflow = previousOverflowRef.current.html;
      previousOverflowRef.current = null;
    }
  }

  useEffect(() => {
    if (!open) return undefined;
    previousOverflowRef.current = {
      body: document.body.style.overflow,
      html: document.documentElement.style.overflow,
    };
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus();
    return releaseScrollLock;
  }, [open]);

  useEffect(() => {
    const targets = ['hero-preview', 'contact']
      .map((id) => document.getElementById(id))
      .concat(Array.from(document.querySelectorAll('footer')))
      .filter(Boolean);
    if (!targets.length || typeof IntersectionObserver === 'undefined') return undefined;
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setPillHidden(visible.size > 0);
      },
      { threshold: 0.12 }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);


  useEffect(() => {
    let timer;
    function onScroll() {
      setScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), 750);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [selectedId, open]);

  function closePanel(returnFocus = true) {
    releaseScrollLock();
    setOpen(false);
    setSelectedId(null);
    if (returnFocus) {
      window.requestAnimationFrame(() => {
        if (triggerRef.current) triggerRef.current.focus();
      });
    }
  }

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === 'Escape') closePanel();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function goToSection(hash) {
    const id = hash.replace(/^#/, '');
    // On another page (for example the case study), load home at the section.
    if (window.location.pathname !== '/') {
      window.location.href = `/#${id}`;
      return;
    }
    window.history.pushState(null, '', `#${id}`);
    // Wait for the panel to unmount and the scroll lock to release.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const section = document.getElementById(id);
        if (!section) return;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        const heading = section.querySelector('h1, h2, h3');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.classList.add('focus:outline-none');
          window.setTimeout(() => heading.focus({ preventScroll: true }), reduceMotion ? 0 : 650);
        }
      });
    });
  }

  function handleAnswerLink(event, href) {
    const hashMatch = href.match(/^(?:\/#|#)([\w-]+)$/);
    if (hashMatch) {
      // Internal section: close first, then scroll, so the section is
      // never hidden under the panel or blocked by the scroll lock.
      event.preventDefault();
      closePanel(false);
      goToSection(hashMatch[1]);
      return;
    }
    if (href.startsWith('/')) {
      // Internal page such as the case study: close and release the
      // scroll lock, then let the browser navigate normally.
      closePanel(false);
    }
    // External links open in a new tab and email opens the mail app.
    // The panel stays open behind them, which is the expected behaviour.
  }

  return (
    <>
      {!open && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: pillHidden || scrolling ? 0 : 1, y: pillHidden || scrolling ? 16 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
          data-floating-actions="true"
          className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[60] flex ${pillHidden || scrolling ? 'pointer-events-none' : ''} items-center gap-2 rounded-full border border-ink/15 bg-paper/75 p-1 shadow-[0_8px_24px_rgba(22,19,14,0.18)] backdrop-blur sm:right-6`}
        >
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="portfolio-assistant-panel"
            aria-label="Ask about my services"
            className="flex h-10 items-center gap-2 rounded-full px-3 text-ink transition-colors hover:bg-accent hover:text-paper"
          >
            <MessageCircle size={20} aria-hidden />
            <span className="hidden text-[13px] font-semibold sm:inline">Ask about my services</span>
            <span className="text-[13px] font-semibold sm:hidden">Ask me</span>
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Olubiyi on WhatsApp"
            className="group flex h-10 items-center gap-0 rounded-full bg-[#0B6B3A]/90 px-3 text-white transition-colors hover:bg-[#09572F] focus-visible:ring-[#0B6B3A]"
          >
            <WhatsAppIcon />
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-[13px] font-semibold transition-[max-width,margin] duration-300 group-hover:ml-2 group-hover:max-w-[150px] group-focus-visible:ml-2 group-focus-visible:max-w-[150px]">
              Chat on WhatsApp
            </span>
          </a>
        </motion.div>
      )}

      <AnimatePresence>
      {open && (
        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.99 }}
          transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          id="portfolio-assistant-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Assistant"
          className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-[70] flex flex-col overflow-hidden border border-ink bg-paper shadow-[8px_8px_0_#1E4D3B] sm:bottom-6 sm:left-auto sm:right-6 sm:top-auto sm:h-[min(640px,calc(100dvh-3.5rem))] sm:w-[400px]"
        >
          <header className="flex shrink-0 items-start justify-between gap-4 bg-accent px-5 py-4 text-paper">
            <div>
              <h2 className="font-display text-xl font-medium leading-tight">Portfolio Assistant</h2>
              <p className="mt-1 text-xs text-paper/80">Tap a question to see the answer.</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => closePanel()}
              aria-label="Close Portfolio Assistant"
              className="shrink-0 rounded-full p-1.5 text-paper hover:bg-paper/15 focus-visible:ring-paper"
            >
              <X size={22} aria-hidden />
            </button>
          </header>

          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5" aria-live="polite">
            {!selected ? (
              <div>
                <p className="text-[15px] leading-relaxed text-ink">
                  Hello, I am the Portfolio Assistant. Choose a question below and I will show you a clear answer.
                </p>
                <div className="mt-5 space-y-2.5">
                  {questions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className="motion-card flex w-full items-center justify-between gap-3 border border-line bg-white/60 px-4 py-3.5 text-left text-sm font-medium leading-snug text-ink transition-colors hover:border-accent hover:bg-accent hover:text-paper"
                    >
                      <span>{item.question}</span>
                      <ArrowRight size={17} className="shrink-0" aria-hidden />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accentdark"
                >
                  <ArrowLeft size={17} aria-hidden />
                  Back to questions
                </button>

                <h3 className="mt-5 font-display text-2xl font-medium leading-tight text-ink">
                  {selected.question}
                </h3>

                <div className="mt-4 space-y-3.5">
                  {selected.answer.map((paragraph) => (
                    <p key={paragraph} className="text-[15px] leading-relaxed text-ink">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {selected.links && (
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {selected.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(event) => handleAnswerLink(event, link.href)}
                        {...(link.href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                        className="inline-flex items-center gap-2 bg-ink px-4 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent"
                      >
                        {link.label}
                        {link.href.startsWith('/')
                          ? <ArrowRight size={16} aria-hidden />
                          : <ExternalLink size={16} aria-hidden />}
                      </a>
                    ))}
                  </div>
                )}

                <div className="mt-8 border-t border-line pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Related questions
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {selected.related.map((relatedId) => {
                      const related = questionById[relatedId];
                      return (
                        <button
                          key={related.id}
                          type="button"
                          onClick={() => setSelectedId(related.id)}
                          className="motion-card flex w-full items-center justify-between gap-3 border border-line bg-white/60 px-4 py-3 text-left text-sm font-medium leading-snug text-ink transition-colors hover:border-accent hover:bg-accent hover:text-paper"
                        >
                          <span>{related.question}</span>
                          <ArrowRight size={17} className="shrink-0" aria-hidden />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <footer className="shrink-0 border-t border-line bg-paper px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
            <p className="mb-3 text-center text-xs text-muted">
              Need something specific? Talk to Olubiyi directly.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] px-3 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#09572F]"
              >
                WhatsApp Olubiyi
              </a>
              <a
                href={EMAIL_URL}
                className="border border-ink px-3 py-3 text-center text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Send email
              </a>
            </div>
          </footer>
        </motion.section>
      )}
      </AnimatePresence>
    </>
  );
}
