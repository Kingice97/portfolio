import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { notes } from '../../data/notes';

const losses = [
  [
    'Customers cannot find you',
    'No Google profile, or an incomplete one, means the search result shows a competitor with a map pin, hours, photos, and a call button. You never hear about the enquiry you lost.',
  ],
  [
    'Enquiries scatter and go cold',
    'Chats, calls, and DMs with nobody owning follow-up. Interested buyers wait, then buy from whoever answered clearly first.',
  ],
  [
    'Records live in notebooks',
    'Sales, stock, and debts kept from memory make every month start from zero. A simple system turns daily work into numbers you can trust.',
  ],
];

export function ProblemBand() {
  return (
    <section aria-label="The problem" className="border-b-2 border-[#C6A15B] bg-[radial-gradient(circle_at_92%_0%,rgba(198,161,91,0.30),transparent_38%),linear-gradient(135deg,#143628,#1E4D3B_58%,#0F2B20)] text-paper">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E3C078]">The problem</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
          Customers search first. Businesses lose them in the gap.
        </h2>
        <div className="mt-9 grid auto-rows-fr gap-4 md:grid-cols-3">
          {losses.map(([title, body], index) => (
            <article key={title} className="motion-card flex h-full flex-col border border-paper/20 bg-[#F7F3EC] p-6 text-ink shadow-[7px_7px_0_rgba(198,161,91,0.75)]">
              <p className="inline-block bg-accent px-2 py-1 font-mono text-sm text-[#E3C078]">0{index + 1}</p>
              <h3 className="mt-3 font-display text-xl font-medium leading-snug">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-2xl border-l-4 border-[#C6A15B] pl-4 leading-relaxed text-paper/85">
          I close that gap with a findable Google presence, a website that explains your business
          in one link, and custom systems for bookings, sales, stock, and follow-up. Proof is
          below, not promises.
        </p>
      </div>
    </section>
  );
}

export function NotesPreview() {
  return (
    <section id="notes" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-14 sm:px-8 sm:py-16">
      <div className="mb-10 grid gap-3 border-t border-ink pt-5 md:grid-cols-12 md:items-baseline">
        <p className="eyebrow md:col-span-3">08: Notes</p>
        <div className="md:col-span-9">
          <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            Thinking, in writing.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Short notes on building honest software, helping Nigerian businesses get found, and
            returning to my novel series.
          </p>
        </div>
      </div>
      <div className="grid gap-px border border-line bg-line md:grid-cols-3">
        {notes.map((note) => (
          <article key={note.slug} className="motion-card flex flex-col border-2 border-ink border-t-[8px] border-t-accent bg-[#FFF6DF] p-7 shadow-[7px_7px_0_rgba(30,77,59,0.8)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {note.category} · {note.readMinutes} min read
            </p>
            <h3 className="mt-4 font-display text-2xl font-medium leading-snug">
              <a href={`/notes/${note.slug}`} className="hover:text-accent">
                {note.title}
              </a>
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/85">{note.excerpt}</p>
            <a
              href={`/notes/${note.slug}`}
              className="link-underline mt-6 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em]"
            >
              Read note <ArrowUpRight size={14} aria-hidden />
            </a>
          </article>
        ))}
      </div>
      <p className="mt-7">
        <a href="/notes" className="link-underline inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em]">
          All notes <ArrowUpRight size={14} aria-hidden />
        </a>
      </p>
    </section>
  );
}
