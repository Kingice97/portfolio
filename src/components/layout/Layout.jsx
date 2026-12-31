import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import PortfolioAssistant from '../ui/PortfolioAssistant';

const INTRO_KEY = 'olubiyi-intro-seen';

function CrownMark() {
  return (
    <svg viewBox="0 0 64 40" className="h-10 w-16 text-paper" aria-hidden="true" focusable="false">
      <path
        d="M6 32 L10 12 L22 24 L32 6 L42 24 L54 12 L58 32 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="8" y="35" width="48" height="3" fill="currentColor" />
    </svg>
  );
}

// Brief branded intro, first load of a session only. Content renders
// underneath immediately, so nothing waits on the animation.
function LoadingIntro() {
  const [phase, setPhase] = useState(() => {
    try {
      return window.sessionStorage.getItem(INTRO_KEY) || window.location.hash ? 'done' : 'show';
    } catch (error) {
      return 'show';
    }
  });

  useEffect(() => {
    if (phase !== 'show') return undefined;
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1');
    } catch (error) {
      // Session storage can be unavailable; the intro still ends on time.
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const skip = () => setPhase('fade');
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('wheel', skip, { once: true, passive: true });
    window.addEventListener('touchmove', skip, { once: true, passive: true });
    window.addEventListener('keydown', skip, { once: true });
    const fadeTimer = window.setTimeout(() => setPhase('fade'), reduceMotion ? 120 : 550);
    return () => {
      window.clearTimeout(fadeTimer);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchmove', skip);
      window.removeEventListener('keydown', skip);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'fade') return undefined;
    const doneTimer = window.setTimeout(() => setPhase('done'), 320);
    return () => window.clearTimeout(doneTimer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[80] flex cursor-pointer flex-col items-center justify-center bg-accent px-6 text-center transition-opacity duration-300 ${
        phase === 'fade' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="intro-rise flex flex-col items-center">
        <CrownMark />
        <p className="mt-5 font-display text-3xl font-medium tracking-tight text-paper sm:text-4xl">
          Olubiyi Isaac Anu
        </p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.28em] text-paper/70">
          Software Engineer · Product Development Manager
        </p>
        <span className="mt-8 block h-[3px] w-40 overflow-hidden bg-paper/25">
          <span className="intro-bar block h-full w-full origin-left bg-paper" />
        </span>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/50">Tap to skip</p>
      </div>
    </div>
  );
}


function useHashScroll() {
  useEffect(() => {
    const scrollToHash = () => {
      if (window.location.pathname !== '/' || !window.location.hash) return;
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    };
    const timers = [0, 120, 400, 900].map((ms) => window.setTimeout(scrollToHash, ms));
    window.addEventListener('hashchange', scrollToHash);
    return () => { timers.forEach(clearTimeout); window.removeEventListener('hashchange', scrollToHash); };
  }, []);
}

export default function Layout({ children }) {
  useHashScroll();
  return (
    <div className="min-h-screen bg-paper text-ink">
      <LoadingIntro />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <div>
        {children}
        <Footer />
      </div>
      <PortfolioAssistant />
    </div>
  );
}
