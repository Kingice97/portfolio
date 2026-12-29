import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  ['Work', '/#work'],
  ['What I do', '/#services'],
  ['What I build', '/#what-i-build'],
  ['Experience', '/#experience'],
  ['About', '/#about'],
  ['Contact', '/#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper sm:bg-paper/95 sm:backdrop-blur-sm">
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="/" className="font-display text-lg font-semibold tracking-tight">Olubiyi Isaac Anu</a>
        <ul className="hidden items-center gap-5 lg:flex lg:gap-7">
          {links.map(([label, href]) => (
            <li key={href}><a href={href} className="font-mono text-xs uppercase tracking-[0.18em] text-muted hover:text-accent">{label}</a></li>
          ))}
          <li><a href="https://docs.google.com/viewer?url=https%3A%2F%2Folubiyi-isaac.vercel.app%2Ffiles%2Fresume.pdf&embedded=true" target="_blank" rel="noopener noreferrer" className="border border-ink px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] hover:bg-ink hover:text-paper">View CV</a></li>
        </ul>
        <button type="button" className="p-2 lg:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-line px-5 py-4 lg:hidden">
          {links.map(([label, href]) => (
            <li key={href} className="py-2"><a href={href} onClick={() => setOpen(false)} className="font-mono text-sm uppercase tracking-[0.18em]">{label}</a></li>
          ))}
          <li className="py-2"><a href="https://docs.google.com/viewer?url=https%3A%2F%2Folubiyi-isaac.vercel.app%2Ffiles%2Fresume.pdf&embedded=true" target="_blank" rel="noopener noreferrer" className="font-mono text-sm uppercase tracking-[0.18em] text-accent">View CV</a></li>
        </ul>
      )}
    </header>
  );
}
