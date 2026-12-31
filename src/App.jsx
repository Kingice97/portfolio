import React from 'react';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import StoreOSCaseStudy from './pages/StoreOSCaseStudy';
import { NotesIndex, NoteArticle } from './pages/Notes';
import { ProblemBand, NotesPreview } from './components/sections/HomeExtras';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  let page;
  if (path === '/storeos-case-study') {
    page = <StoreOSCaseStudy />;
  } else if (path === '/notes') {
    page = <NotesIndex />;
  } else if (path.startsWith('/notes/')) {
    page = <NoteArticle slug={decodeURIComponent(path.slice('/notes/'.length))} />;
  } else {
    page = (
      <>
        <ProblemBand />
        <Home />
        <NotesPreview />
      </>
    );
  }
  return <Layout>{page}</Layout>;
}
