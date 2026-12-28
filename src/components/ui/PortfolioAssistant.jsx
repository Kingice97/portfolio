import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/2348145659286?text=Hello%20Olubiyi%2C%20I%20saw%20your%20portfolio%20and%20I%20need%20help%20with%20a%20website%20or%20app.';
const EMAIL_URL = 'mailto:olubiyiisaacanu@gmail.com?subject=Website%20or%20app%20enquiry';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C8.85 3 3 8.83 3 16.01c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.7A13 13 0 0 0 16.04 29c7.19 0 13.03-5.83 13.03-12.99S23.23 3 16.04 3Zm0 23.66c-2.07 0-4.1-.56-5.87-1.61l-.42-.25-4.37 1.12 1.17-4.25-.27-.44a10.65 10.65 0 0 1-1.63-5.68c0-5.88 4.8-10.66 10.7-10.66 5.89 0 10.68 4.78 10.68 10.66 0 5.89-4.8 10.67-10.69 10.67Zm5.87-7.99c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.19.22-.32.32-.53.11-.22.06-.41-.02-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.21 0-.56.08-.86.4-.29.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.21 2.27 3.46 5.5 4.85.77.33 1.37.53 1.84.68.77.24 1.47.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.29-.22-.61-.38Z" />
    </svg>
  );
}

const quickQuestions = [
  'What services do you offer?',
  'How much does a website cost?',
  'How long does it take?',
  'Can you redesign my existing website?',
  'Do you set up Google Business Profile?',
  'How do I start?',
];

const answers = {
  services: 'I build business websites and redesigns, e-commerce stores, web applications and dashboards, mobile apps, backend APIs, and I set up Google Business Profiles so customers can find your business on Google. I also lead product planning from idea to launch.',
  price: 'Pricing depends on scope. As a guide, a website refresh starts from NGN 350,000, a fuller business website with forms or booking starts from NGN 650,000, and a custom system or dashboard starts from NGN 1,200,000 after scoping. Your final quote comes after a short call, so you only pay for what you need.',
  time: 'A website refresh usually takes 7 to 10 working days. A fuller business website takes about 2 to 3 weeks. Custom systems and mobile apps are scoped first, then I give you a clear timeline before we start.',
  redesign: 'Yes. Redesigns and upgrades are a core part of my work. I can keep what already works, fix what confuses customers, and add missing pieces like booking, enquiry forms, payments, or WhatsApp handoff.',
  google: 'Yes. I set up and optimise Google Business Profiles with your location, photos, opening hours, contact details, and website and WhatsApp links, so customers searching on Google can find and trust your business.',
  start: 'Simple. Send me a WhatsApp message or email with what your business does and what you need. We do a short call, I confirm scope, price, and timeline in writing, then we start with a 50 percent deposit.',
  mobile: 'Yes, I build mobile apps with Flutter and React Native, including backend integration, authentication, and release preparation.',
  dashboard: 'Yes. Dashboards and business systems are a strength. KingIce StoreOS is my live demo with POS, inventory, debtors, expenses, analytics, and staff roles. It uses demo data, so you can explore it safely.',
  storeos: 'KingIce StoreOS is a self-built multi-store platform I created to prove end to end engineering. It is a live demo with demo data at kingice-storeos.vercel.app, with POS, inventory, analytics, and role-based access.',
  contact: 'You can reach Olubiyi on WhatsApp at +234 814 565 9286 or by email at olubiyiisaacanu@gmail.com. The buttons below open both options.',
  portfolio: 'You are on the portfolio. Selected work is in the Work section, services are under What I do, and the contact section is at the bottom. KingIce StoreOS is the live demo to try first.',
  ecommerce: 'Yes. I build e-commerce stores with product pages, cart, checkout, payment integration, order management, and WhatsApp handoff for customers who prefer to chat.',
  fallback: 'I can help with services, pricing, timelines, redesigns, Google Business Profile, mobile apps, and dashboards. For anything specific to your business, WhatsApp Olubiyi directly and he will reply personally.',
};

function answerFor(text) {
  const q = text.toLowerCase();
  if (/(price|cost|charge|how much|budget|fee)/.test(q)) return answers.price;
  if (/(how long|timeline|duration|when|take)/.test(q)) return answers.time;
  if (/(redesign|existing|upgrade|improve|fix my|old website)/.test(q)) return answers.redesign;
  if (/(google|business profile|maps|search)/.test(q)) return answers.google;
  if (/(storeos|kingice|demo)/.test(q)) return answers.storeos;
  if (/(dashboard|system|pos|inventory|admin)/.test(q)) return answers.dashboard;
  if (/(mobile|flutter|android|ios|phone app)/.test(q)) return answers.mobile;
  if (/(ecommerce|e-commerce|online store|shop|sell online)/.test(q)) return answers.ecommerce;
  if (/(start|begin|hire|work with|process)/.test(q)) return answers.start;
  if (/(contact|whatsapp|email|call|reach)/.test(q)) return answers.contact;
  if (/(portfolio|work|project|example)/.test(q)) return answers.portfolio;
  if (/(service|offer|do you do|build|website|app)/.test(q)) return answers.services;
  return answers.fallback;
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'assistant', text: 'Hello, I am the Portfolio Assistant. Ask about services, pricing, timelines, or tap a question below.' },
  ]);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function ask(question) {
    const clean = question.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: clean },
      { from: 'assistant', text: answerFor(clean) },
    ]);
    setInput('');
  }

  return (
    <>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Olubiyi on WhatsApp"
        className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[60] flex h-14 items-center gap-0 rounded-full bg-[#25D366] px-4 text-white shadow-[0_10px_30px_rgba(22,19,14,0.28)] transition-all hover:bg-[#1ebe5b] focus-visible:ring-[#25D366] sm:right-7"
      >
        <WhatsAppIcon />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:ml-2 group-hover:max-w-[150px] group-focus-visible:ml-2 group-focus-visible:max-w-[150px]">
          Chat on WhatsApp
        </span>
      </a>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="portfolio-assistant-panel"
        aria-label="Ask about my services"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 z-[60] flex h-14 items-center gap-2 rounded-full border border-ink bg-paper px-4 text-ink shadow-[0_10px_30px_rgba(22,19,14,0.22)] transition-colors hover:bg-accent hover:text-paper sm:left-7"
      >
        <MessageCircle size={22} aria-hidden />
        <span className="hidden text-sm font-semibold sm:inline">Ask about my services</span>
        <span className="text-sm font-semibold sm:hidden">Ask me</span>
      </button>

      {open && (
        <section
          id="portfolio-assistant-panel"
          ref={panelRef}
          aria-label="Portfolio Assistant"
          className="fixed bottom-24 left-4 z-[61] flex max-h-[min(620px,calc(100dvh-8rem))] w-[min(92vw,380px)] flex-col overflow-hidden border border-ink bg-paper shadow-[8px_8px_0_#1E4D3B] sm:left-7"
        >
          <header className="flex items-start justify-between gap-4 bg-accent px-5 py-4 text-paper">
            <div>
              <h2 className="font-display text-xl font-medium leading-tight">Portfolio Assistant</h2>
              <p className="mt-1 text-xs text-paper/80">Quick answers about services and pricing.</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Portfolio Assistant"
              className="rounded-full p-1 text-paper hover:bg-paper/15 focus-visible:ring-paper"
            >
              <X size={20} aria-hidden />
            </button>
          </header>

          <div ref={listRef} className="min-h-[180px] flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={message.from === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <p className={message.from === 'user'
                  ? 'max-w-[85%] bg-ink px-3.5 py-2.5 text-sm leading-relaxed text-paper'
                  : 'max-w-[88%] border border-line bg-white/60 px-3.5 py-2.5 text-sm leading-relaxed text-ink'}>
                  {message.text}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-line px-4 py-3">
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => ask(question)}
                  className="border border-accent px-2.5 py-1.5 text-left text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-paper"
                >
                  {question}
                </button>
              ))}
            </div>

            <form
              className="mt-3 flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                ask(input);
              }}
            >
              <label htmlFor="portfolio-assistant-input" className="sr-only">Ask a question</label>
              <input
                id="portfolio-assistant-input"
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about price, time, redesign..."
                className="min-w-0 flex-1 border border-line bg-white/70 px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="flex items-center gap-1 bg-accent px-3.5 py-2.5 text-sm font-semibold text-paper hover:bg-accentdark"
              >
                <Send size={16} aria-hidden />
                <span className="hidden sm:inline">Ask</span>
              </button>
            </form>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#1ebe5b]"
              >
                WhatsApp Olubiyi
              </a>
              <a
                href={EMAIL_URL}
                className="border border-ink px-3 py-2.5 text-center text-sm font-semibold text-ink hover:bg-ink hover:text-paper"
              >
                Send email
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
