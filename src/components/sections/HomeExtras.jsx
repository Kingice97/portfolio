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
    <section aria-label="The problem" className="border-b border-line bg-white/40">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <p className="eyebrow">The problem</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
          Customers search first. Businesses lose them in the gap.
        </h2>
        <div className="mt-9 grid gap-px border border-line bg-line md:grid-cols-3">
          {losses.map(([title, body], index) => (
            <article key={title} className="motion-card bg-paper p-6">
              <p className="font-mono text-sm text-accent">0{index + 1}</p>
              <h3 className="mt-3 font-display text-xl font-medium leading-snug">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
        <p className="mt-7 max-w-2xl leading-relaxed text-muted">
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
    <section id="notes" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mb-10 grid gap-3 border-t border-ink pt-5 md:grid-cols-12 md:items-baseline">
        <p className="eyebrow md:col-span-3">09: Notes</p>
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
          <article key={note.slug} className="motion-card flex flex-col bg-paper p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {note.category} · {note.readMinutes} min read
            </p>
            <h3 className="mt-4 font-display text-2xl font-medium leading-snug">
              <a href={`/notes/${note.slug}`} className="hover:text-accent">
                {note.title}
              </a>
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{note.excerpt}</p>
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
