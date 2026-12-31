import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { notes, findNote } from '../data/notes';

const SITE = 'https://olubiyi-isaac.vercel.app';

function setMeta(title, description, path) {
  document.title = title;
  const set = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  };
  set('meta[name="description"]', description);
  set('meta[property="og:title"]', title);
  set('meta[property="og:description"]', description);
  set('meta[property="og:url"]', `${SITE}${path}`);
  set('meta[name="twitter:title"]', title);
  set('meta[name="twitter:description"]', description);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', `${SITE}${path}`);
}

export function NotesIndex() {
  useEffect(() => {
    setMeta(
      'Notes | Olubiyi Isaac Anu',
      'Notes by Olubiyi Isaac Anu on building honest software, helping Nigerian businesses get found on Google, and writing the Shadows of the Red Moon series.',
      '/notes'
    );
    window.scrollTo(0, 0);
  }, []);

  return (
    <main id="main">
      <section id="top" className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14"><div className="border-2 border-ink bg-[linear-gradient(115deg,#143628,#1E4D3B_55%,#1E4D3B)] px-6 py-10 text-paper shadow-[10px_10px_0_rgba(198,161,91,0.9)] sm:px-10">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C078]">Notes · Olubiyi Isaac Anu, Nigeria</p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl">
          Thinking, <span className="italic text-[#E3C078]">in writing.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/90">
          Short, honest notes from the work: building systems businesses can trust, getting found
          by customers who are already searching, and writing fiction alongside software.
        </p>

        </div>
        <div className="mt-12 space-y-5">
          {notes.map((note, index) => (
            <article
              key={note.slug}
              className="grid gap-4 border-2 border-ink bg-[#FFFDF8] p-6 shadow-[8px_8px_0_rgba(30,77,59,0.85)] md:grid-cols-12"
            >
              <p className="md:col-span-1"><span className="inline-block bg-accentdark px-2.5 py-1.5 font-mono text-sm font-bold text-[#E3C078]">
                {String(index + 1).padStart(2, '0')}</span></p>
              <div className="md:col-span-8">
                <p className="inline-block bg-[#FFF6DF] px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E4D3B]">
                  {note.category} · {note.date} · {note.readMinutes} min read
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium leading-tight">
                  <a href={`/notes/${note.slug}`} className="hover:text-accent">
                    {note.title}
                  </a>
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/85">{note.excerpt}</p>
              </div>
              <p className="md:col-span-3 md:text-right">
                <a
                  href={`/notes/${note.slug}`}
                  className="link-underline inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em]"
                >
                  Read note <ArrowUpRight size={14} aria-hidden />
                </a>
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function NoteArticle({ slug }) {
  const note = findNote(slug);

  useEffect(() => {
    if (note) {
      setMeta(`${note.title} | Olubiyi Isaac Anu`, note.excerpt, `/notes/${note.slug}`);
    }
    window.scrollTo(0, 0);
  }, [note]);

  if (!note) {
    return (
      <main id="main">
        <section id="top" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="eyebrow">Notes</p>
          <h1 className="mt-5 font-display text-4xl font-medium">That note is not here.</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            The link may be old or mistyped. The notes that do exist are listed on the index.
          </p>
          <a
            href="/notes"
            className="link-underline mt-7 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em]"
          >
            <ArrowLeft size={14} aria-hidden /> All notes
          </a>
        </section>
      </main>
    );
  }

  const others = notes.filter((item) => item.slug !== note.slug);

  return (
    <main id="main">
      <article id="top" className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        <a
          href="/notes"
          className="link-underline inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em]"
        >
          <ArrowLeft size={14} aria-hidden /> All notes
        </a>
        <p className="mt-10 inline-block bg-accentdark px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E3C078]">
          {note.category} · {note.date} · {note.readMinutes} min read
        </p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
          {note.title}
        </h1>
        <p className="mt-6 max-w-2xl border-l-[6px] border-[#C6A15B] bg-[#FFF8E8] px-4 py-3 text-lg leading-relaxed text-ink/85">{note.excerpt}</p>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          By Olubiyi Isaac Anu · Software Engineer · Product Development Manager · Nigeria
        </p>

        <div className="mt-12 max-w-3xl">
          {note.sections.map((section) => (
            <section key={section.heading} className="mb-6 border-2 border-ink bg-[#FFFDF8] p-6 shadow-[7px_7px_0_rgba(198,161,91,0.8)] sm:p-8">
              <h2 className="font-display text-3xl font-semibold leading-tight text-accentdark">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-5 text-[1.05rem] leading-[1.85] text-ink/85">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside className="mt-6 max-w-3xl border border-ink bg-accent p-7 text-paper sm:p-9">
          <h2 className="font-display text-3xl font-medium leading-tight">
            Building something, or losing customers in the gap?
          </h2>
          <p className="mt-3 leading-relaxed text-paper/80">
            Tell me what your business does, or what your team is building. I will suggest the
            simplest next step that fits.
          </p>
          <p className="mt-6 flex flex-wrap gap-4">
            <a
              href="https://wa.me/2348145659286"
              target="_blank"
              rel="noopener noreferrer"
              className="motion-btn bg-paper px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink hover:bg-ink hover:text-paper"
            >
              Start on WhatsApp
            </a>
            <a href="/#work" className="px-2 py-3 font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-4">
              See selected work
            </a>
          </p>
        </aside>

        <section aria-label="More notes" className="mt-16">
          <h2 className="eyebrow">Keep reading</h2>
          <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-2">
            {others.map((item) => (
              <article key={item.slug} className="motion-card border-t-[6px] border-accent bg-[#EAF3EC] p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {item.category} · {item.readMinutes} min read
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium leading-snug">
                  <a href={`/notes/${item.slug}`} className="hover:text-accent">
                    {item.title}
                  </a>
                </h3>
                <a
                  href={`/notes/${item.slug}`}
                  className="link-underline mt-5 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em]"
                >
                  Read note <ArrowUpRight size={14} aria-hidden />
                </a>
              </article>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
