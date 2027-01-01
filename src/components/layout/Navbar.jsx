import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import SocialLinks from '../ui/SocialLinks';

const START_PROJECT_URL = `https://wa.me/2348145659286?text=${encodeURIComponent(
  'Hello Olubiyi, I saw your portfolio.\nI want to build a system for my business.\nBusiness type:\nWhat I need:\nTimeline:'
)}`;
const CV_VIEW_URL =
  'https://docs.google.com/viewer?url=https%3A%2F%2Folubiyi-isaac.vercel.app%2Ffiles%2Fresume.pdf&embedded=true';

const links = [
  ['Work', '/#work', 'work'],
  ['Services', '/#services', 'services'],
  ['Build', '/#what-i-build', 'what-i-build'],
  ['Design', '/#design', 'design'],
  ['Experience', '/#experience', 'experience'],
  ['Notes', '/notes', 'notes'],
  ['Contact', '/#contact', 'contact'],
];
const menuLinks = [
  ...links.slice(0, 5),
  ['Stack & process', '/#stack', 'stack'],
  ['About', '/#about', 'about'],
  ...links.slice(5),
];

function Monogram() {
  return (
    <span aria-hidden="true" className="flex h-10 w-10 shrink-0 flex-col items-center justify-center bg-accent font-display text-sm font-semibold text-paper shadow-[3px_3px_0_#C6A15B]">
      OI
      <span className="mt-0.5 block h-[3px] w-4 bg-paper" />
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('portfolio-menu-open', open);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('portfolio-menu-open');
    };
  }, [open]);

  useEffect(() => {
    if (currentPath !== '/') return undefined;
    const ids = menuLinks.map(([, , id]) => id).filter((id) => id !== 'notes');
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [currentPath]);

  const isActive = (id) =>
    id === 'notes' ? currentPath.startsWith('/notes') : currentPath === '/' && activeId === id;

  return (
    <header className="sticky top-0 z-50 border-b-2 border-accent/25 bg-paper/95 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-6 xl:px-8">
        <a href="/" className="flex shrink-0 items-center gap-3" aria-label="Olubiyi Isaac Anu, home">
          <Monogram />
          <span className="shrink-0">
            <span className="block whitespace-nowrap font-display text-base font-semibold leading-tight tracking-tight xl:text-lg">Olubiyi Isaac Anu</span>
            <span className="hidden whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.14em] text-muted lg:block xl:text-[10px] xl:tracking-[0.18em]">Engineer · Product lead · Nigeria</span>
          </span>
        </a>

        <ul className="hidden shrink-0 items-center gap-0 lg:flex xl:gap-1">
          {links.map(([label, href, id]) => (
            <li key={href}>
              <a
                href={href}
                aria-current={isActive(id) ? 'page' : undefined}
                className={`block whitespace-nowrap px-2 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors xl:px-3 xl:text-[11px] xl:tracking-[0.14em] ${
                  isActive(id) ? 'bg-accent text-paper' : 'text-ink/80 hover:bg-accent/10 hover:text-accent'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a href={CV_VIEW_URL} target="_blank" rel="noopener noreferrer" className="hidden whitespace-nowrap border border-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] hover:bg-ink hover:text-paper xl:inline-flex">
            View CV
          </a>
          <a href={START_PROJECT_URL} target="_blank" rel="noopener noreferrer" className="motion-btn hidden items-center gap-1.5 whitespace-nowrap bg-accent px-3 py-2.5 xl:px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-paper shadow-[4px_4px_0_#C6A15B] hover:bg-ink sm:inline-flex">
            Start a project <ArrowUpRight size={14} aria-hidden />
          </a>
          <button type="button" className="p-2 lg:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 lg:hidden">
          <ul className="mx-auto max-w-7xl space-y-1">
            {menuLinks.map(([label, href, id], i) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} aria-current={isActive(id) ? 'page' : undefined} className={`flex items-baseline gap-3 px-3 py-3 font-mono text-xs uppercase tracking-[0.16em] ${isActive(id) ? 'bg-accent text-paper' : 'text-ink/85 hover:bg-accent/10'}`}>
                  <span aria-hidden="true" className={`w-7 shrink-0 ${isActive(id) ? 'text-paper/75' : 'text-accent/70'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-6 flex max-w-7xl flex-wrap gap-3 border-t border-line pt-5">
            <a href={START_PROJECT_URL} target="_blank" rel="noopener noreferrer" className="bg-accent px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-paper">Start a project</a>
            <a href={CV_VIEW_URL} target="_blank" rel="noopener noreferrer" className="border border-ink px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em]">View CV</a>
            <a href="/files/resume.pdf" download className="px-2 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-accent underline underline-offset-4">Download CV</a>
          </div>
          <div className="mx-auto mt-6 max-w-7xl border-t border-line pt-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Find me elsewhere</p>
            <SocialLinks labelled />
          </div>
        </div>
      )}
    </header>
  );
}
