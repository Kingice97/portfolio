import React from 'react';
export default function Footer(){
  return (<footer className="border-t border-line"><div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 pb-36 pt-8 font-mono sm:pb-32 text-xs uppercase tracking-[0.18em] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
    <p>© {new Date().getFullYear()} Olubiyi Isaac Anu</p><p>Nigeria · Open to remote worldwide</p><a href="#top" className="hover:text-accent">Back to top ↑</a></div></footer>);
}
