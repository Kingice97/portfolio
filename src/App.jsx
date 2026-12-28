import React from 'react';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import StoreOSCaseStudy from './pages/StoreOSCaseStudy';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return (
    <Layout>
      {path === '/storeos-case-study' ? <StoreOSCaseStudy /> : <Home />}
    </Layout>
  );
}
