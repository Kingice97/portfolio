import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, BookOpen, Clock3 } from 'lucide-react';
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

function MetaLine({ note, light = false }) {
  return (
    <p className={`font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${light ? 'text-[#E3C078]' : 'text-accent'}`}>
      {note.category} <span aria-hidden className="mx-1 opacity-60">·</span> {note.date}{' '}
      <span aria-hidden className="mx-1 opacity-60">·</span> {note.readMinutes} min read
    </p>
  );
}

export function NotesIndex() {
  const featured = notes[0];
  const topics = [...new Set(notes.map((note) => note.category))];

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
      <section id="top" className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        {/* Magazine masthead: title left, featured note right, no empty side. */}
        <div className="grid overflow-hidden border-2 border-ink bg-[#143628] text-paper shadow-[10px_10px_0_rgba(198,161,91,0.9)] lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C078]">
              Notes · Olubiyi Isaac Anu, Nigeria
            </p>
            <h1 className="mt-6 font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl">
              Thinking, <span className="italic text-[#E3C078]">in writing.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/90">
              Short, honest notes from the work: building systems businesses can trust, getting
              found by customers who are already searching, and writing fiction alongside software.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-paper/25 pt-6">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper/85">
                <BookOpen size={15} aria-hidden className="text-[#E3C078]" /> {notes.length} notes
              </p>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper/85">
                {topics.join(' · ')}
              </p>
            </div>
          </div>

          <article className="flex flex-col justify-between border-t-2 border-[#C6A15B] bg-[#FFF6DF] px-6 py-8 text-ink sm:px-8 lg:col-span-5 lg:border-l-2 lg:border-t-0">
            <div>
              <p className="inline-block bg-[#143628] px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E3C078]">
                Featured note
              </p>
              <div className="mt-5">
                <MetaLine note={featured} />
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight">
                <a href={`/notes/${featured.slug}`} className="hover:text-accent">
                  {featured.title}
                </a>
              </h2>
              <p className="mt-4 leading-relaxed text-ink/85">{featured.excerpt}</p>
            </div>
            <a
              href={`/notes/${featured.slug}`}
              className="mt-8 inline-flex w-fit items-center gap-2 bg-[#143628] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F7F3EC] hover:bg-[#C6A15B] hover:text-[#143628]"
            >
              Read featured note <ArrowUpRight size={14} aria-hidden />
            </a>
          </article>
        </div>

        {/* Article list as full-width editorial rows. */}
        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-3 border-t-2 border-ink pt-6">
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">Latest notes</h2>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Building · Business · Writing
          </p>
        </div>

        <div>
          {notes.map((note, index) => (
            <article
              key={note.slug}
              className="grid gap-4 border-b border-ink/25 py-8 first:pt-8 md:grid-cols-12 md:items-start md:gap-6"
            >
              <div className="flex items-center gap-4 md:col-span-3 md:flex-col md:items-start">
                <span className="inline-block bg-[#143628] px-2.5 py-1.5 font-mono text-sm font-bold text-[#E3C078]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <MetaLine note={note} />
              </div>
              <div className="md:col-span-7">
                <h3 className="font-display text-3xl font-semibold leading-tight">
                  <a href={`/notes/${note.slug}`} className="hover:text-accent">
                    {note.title}
                  </a>
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/85">{note.excerpt}</p>
              </div>
              <p className="md:col-span-2 md:pt-2 md:text-right">
                <a
                  href={`/notes/${note.slug}`}
                  className="link-underline inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-[0.18em]"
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
        <section id="top" className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="eyebrow">Notes</p>
          <h1 className="mt-5 font-display text-4xl font-medium">That note is not here.</h1>
          <p className="mt-4 leading-relaxed text-muted">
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
  const pullQuote = (note.sections[1]?.paragraphs[0] || note.excerpt).split('. ')[0] + '.';

  return (
    <main id="main">
      <article id="top" className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        {/* Centred reading column: an article, not boxed sections on the left. */}
        <div className="mx-auto max-w-3xl">
          <a
            href="/notes"
            className="link-underline inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-[0.18em]"
          >
            <ArrowLeft size={14} aria-hidden /> All notes
          </a>

          <header className="mt-10 border-b-2 border-ink pb-10">
            <MetaLine note={note} />
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
              {note.title}
            </h1>
            <p className="mt-6 font-display text-xl italic leading-relaxed text-ink/80 sm:text-2xl">
              {note.excerpt}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/20 pt-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink/75">
                By Olubiyi Isaac Anu
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Software Engineer · Product Development Manager · Nigeria
              </p>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                <Clock3 size={13} aria-hidden /> {note.readMinutes} min read
              </p>
            </div>
          </header>

          <div className="mt-4">
            {note.sections.map((section, sectionIndex) => (
              <React.Fragment key={section.heading}>
                <section className="pt-10">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7B3F]">
                    {String(sectionIndex + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#143628]">
                    {section.heading}
                  </h2>
                  <div aria-hidden className="mt-4 h-1 w-14 bg-[#C6A15B]" />
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className={`mt-6 text-[1.08rem] leading-[1.9] text-ink/90 ${
                        sectionIndex === 0 && paragraphIndex === 0
                          ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.85] first-letter:text-[#143628]'
                          : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>

                {sectionIndex === 1 && (
                  <blockquote className="my-12 border-y-2 border-[#143628] px-2 py-8 text-center sm:px-8">
                    <p className="font-display text-2xl font-medium italic leading-snug text-[#143628] sm:text-[1.7rem]">
                      “{pullQuote}”
                    </p>
                  </blockquote>
                )}
              </React.Fragment>
            ))}
          </div>

          <aside className="mt-16 bg-[#143628] p-7 text-paper shadow-[8px_8px_0_rgba(198,161,91,0.9)] sm:p-9">
            <h2 className="font-display text-3xl font-medium leading-tight">
              Building something, or losing customers in the gap?
            </h2>
            <p className="mt-3 leading-relaxed text-paper/85">
              Tell me what your business does, or what your team is building. I will suggest the
              simplest next step that fits.
            </p>
            <p className="mt-6 flex flex-wrap gap-4">
              <a
                href="https://wa.me/2348145659286"
                target="_blank"
                rel="noopener noreferrer"
                className="motion-btn bg-[#C6A15B] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#143628] hover:bg-paper"
              >
                Start on WhatsApp
              </a>
              <a
                href="/#work"
                className="px-2 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#E3C078] underline underline-offset-4"
              >
                See selected work
              </a>
            </p>
          </aside>
        </div>

        {/* Related notes span a wider, centred measure so the page ends balanced. */}
        <section aria-label="More notes" className="mx-auto mt-16 max-w-5xl">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-t-2 border-ink pt-6">
            <h2 className="font-display text-3xl font-semibold leading-tight">Keep reading</h2>
            <a
              href="/notes"
              className="link-underline inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-[0.18em]"
            >
              All notes <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
          <div className="mt-2">
            {others.map((item) => (
              <article
                key={item.slug}
                className="grid gap-3 border-b border-ink/25 py-7 md:grid-cols-12 md:items-start md:gap-6"
              >
                <div className="md:col-span-3">
                  <MetaLine note={item} />
                </div>
                <div className="md:col-span-7">
                  <h3 className="font-display text-2xl font-semibold leading-snug">
                    <a href={`/notes/${item.slug}`} className="hover:text-accent">
                      {item.title}
                    </a>
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink/80">{item.excerpt}</p>
                </div>
                <p className="md:col-span-2 md:pt-1 md:text-right">
                  <a
                    href={`/notes/${item.slug}`}
                    className="link-underline inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    Read note <ArrowUpRight size={14} aria-hidden />
                  </a>
                </p>
              </article>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
