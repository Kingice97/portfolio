import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import PortfolioAssistant from '../ui/PortfolioAssistant';
export default function Layout({children}){
  return (<div className="min-h-screen bg-paper text-ink">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
    <Navbar/>{children}<Footer/><PortfolioAssistant/></div>);
}
