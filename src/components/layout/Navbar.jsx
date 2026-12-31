import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import SocialLinks from '../ui/SocialLinks';

const START_PROJECT_URL = `https://wa.me/2348145659286?text=${encodeURIComponent(
  'Hello Olubiyi, I saw your portfolio.\nI want to build a system for my business.\nBusiness type:\nWhat I need:\nTimeline:'
)}`;

const CV_VIEW_URL =
  'https://docs.google.com/viewer?url=https%3A%2F%2Folubiyi-isaac.vercel.app%2Ffiles%2Fresume.pdf&embedded=true';

const links = [
  ['01', 'Work', '/#work', 'work'],
  ['02', 'What I do', '/#services', 'services'],
  ['03', 'What I build', '/#what-i-build', 'what-i-build'],
  ['04', 'Design range', '/#design', 'design'],
  ['05', 'Experience', '/#experience', 'experience'],
  ['06', 'Stack & process', '/#stack', 'stack'],
  ['07', 'About', '/#about', 'about'],
  ['08', 'Notes', '/notes', 'notes'],
  ['09', 'Contact', '/#contact', 'contact'],
];

function Monogram() {
  return (
    <span
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 flex-col items-center justify-center bg-accent font-display text-base font-semibold text-paper shadow-[4px_4px_0_#C6A15B]"
    >
      OI
      <span className="mt-0.5 block h-[3px] w-5 bg-paper" />
    </span>
  );
}

function NavList({ onNavigate, currentPath }) {
  const [activeId, setActiveId] = useState(null);
  useEffect(() => {
    if (currentPath !== '/') return undefined;
    const ids = links.map(([, , , id]) => id).filter((id) => id !== 'notes');
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [currentPath]);
  return (
    <ul className="space-y-0.5">
      {links.map(([no, label, href, id]) => {
        const active =
          id === 'notes' ? currentPath.startsWith('/notes') : currentPath === '/' && activeId === id;
        return (
          <li key={href}>
            <a
              href={href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={`group flex items-baseline gap-3 px-3 py-[7px] font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                active ? 'bg-accent text-paper' : 'text-muted hover:bg-accent/10 hover:text-accent'
              }`}
            >
              <span className={active ? 'text-paper/70' : 'text-accent/60'}>
                {no}
              </span>
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open ]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-60 flex-col border-r-2 border-accent/30 bg-[linear-gradient(180deg,#F3E9D2,#E7EFE4)] lg:flex">
        <div className="flex items-center gap-3 border-b border-line px-5 py-5">
          <Monogram />
          <div>
            <a href="/" className="font-display text-lg font-semibold leading-tight tracking-tight">
              Olubiyi Isaac Anu
            </a>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Engineer · Product lead
            </p>
          </div>
        </div>

        <nav aria-label="Primary" className="flex-1 overflow-y-auto px-4 py-5">
          <p className="eyebrow px-3">Index</p>
          <div className="mt-3">
            <NavList currentPath={currentPath} />
          </div>
          <div className="mt-6 space-y-3 px-3">
            <a
              href={START_PROJECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="motion-btn flex items-center justify-center gap-2 bg-accent px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-paper hover:bg-ink"
            >
              Start a project <ArrowUpRight size={14} aria-hidden />
            </a>
            <a
              href={CV_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="motion-btn flex items-center justify-center gap-2 border border-ink px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-ink hover:text-paper"
            >
              View CV <ArrowUpRight size={14} aria-hidden />
            </a>
            <a
              href="/files/resume.pdf"
              download
              className="block text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted underline underline-offset-4 hover:text-accent"
            >
              Download CV PDF
            </a>
          </div>
        </nav>

        <div className="border-t border-line px-5 py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Nigeria · Open to remote worldwide
          </p>
          <div className="mt-3">
            <SocialLinks compact />
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-50 border-b border-line bg-paper lg:hidden">
        <nav aria-label="Primary" className="flex items-center justify-between px-5 py-3.5">
          <a href="/" className="flex items-center gap-3">
            <Monogram />
            <span className="font-display text-lg font-semibold tracking-tight">Olubiyi Isaac Anu</span>
          </a>
          <button
            type="button"
            className="p-2"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
        </nav>
        {open && (
          <div className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-line px-4 py-5">
            <NavList onNavigate={() => setOpen(false)} currentPath={currentPath} />
            <div className="mt-6 flex flex-wrap items-center gap-4 px-3">
              <a
                href={START_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent px-4 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-paper"
              >
                Start a project
              </a>
              <a
                href={CV_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink px-4 py-2.5 font-mono text-xs uppercase tracking-[0.18em]"
              >
                View CV
              </a>
              <a
                href="/files/resume.pdf"
                download
                className="font-mono text-xs uppercase tracking-[0.18em] text-accent underline underline-offset-4"
              >
                Download CV
              </a>
            </div>
            <div className="mt-6 border-t border-line px-3 pt-5">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Find me elsewhere
              </p>
              <SocialLinks labelled />
            </div>
          </div>
        )}
      </header>
    </>
  );
}
