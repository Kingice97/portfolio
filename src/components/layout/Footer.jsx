import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import SocialLinks from '../ui/SocialLinks';

const explore = [
  ['Selected work', '/#work'],
  ['What I do', '/#services'],
  ['What I build', '/#what-i-build'],
  ['Design range', '/#design'],
  ['StoreOS case study', '/storeos-case-study'],
  ['Notes', '/notes'],
];

const contact = [
  ['WhatsApp', 'https://wa.me/2348145659286'],
  ['Email', 'mailto:olubiyiisaacanu@gmail.com'],
  ['Call', 'tel:+2348145659286'],
  ['View CV', 'https://docs.google.com/viewer?url=https%3A%2F%2Folubiyi-isaac.vercel.app%2Ffiles%2Fresume.pdf&embedded=true'],
  ['Download CV', '/files/resume.pdf'],
];

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#C6A15B] bg-[radial-gradient(circle_at_94%_0%,rgba(198,161,91,0.38),transparent_40%),linear-gradient(135deg,#143628,#0F2B20)] text-paper">
      <div className="mx-auto max-w-6xl px-5 pb-28 pt-14 sm:px-8 sm:pb-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-4xl font-semibold leading-tight">Olubiyi Isaac <span className="italic text-[#E3C078]">Anu</span></p>
            <p className="mt-3 max-w-sm leading-relaxed text-paper/75">
              Software Engineer and Product Development Manager in Nigeria, working remotely.
              Open to new remote opportunities and select freelance projects.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60">
              Find me elsewhere
            </p>
            <div className="mt-3">
              <SocialLinks dark labelled />
            </div>
          </div>

          <nav aria-label="Explore" className="md:col-span-3">
            <p className="inline-block bg-[#C6A15B] px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink">Explore</p>
            <ul className="mt-4 space-y-3">
              {explore.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="inline-flex items-center gap-1 border border-paper/25 bg-white/5 px-3 py-2 font-medium text-paper/90 hover:border-[#E3C078] hover:text-[#E3C078]">
                    {label} <ArrowUpRight size={13} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="inline-block bg-[#C6A15B] px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink">Start a conversation</p>
            <ul className="mt-4 space-y-3">
              {contact.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(label === 'Download CV' ? { download: true } : {})}
                    className="inline-flex items-center gap-1 border border-paper/25 bg-white/5 px-3 py-2 font-medium text-paper/90 hover:border-[#E3C078] hover:text-[#E3C078]"
                  >
                    {label} <ArrowUpRight size={13} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 break-all text-sm text-paper/70">olubiyiisaacanu@gmail.com</p>
            <p className="mt-1 text-sm text-paper/70">+234 814 565 9286</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">
          <p>© {new Date().getFullYear()} Olubiyi Isaac Anu</p>
          <p>Nigeria · Open to remote worldwide</p>
          <a href="#top" className="inline-flex items-center gap-1 hover:text-paper">
            Back to top <ArrowUp size={13} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
