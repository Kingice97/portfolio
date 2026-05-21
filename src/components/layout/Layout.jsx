import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import AnimatedBackground from '../ui/AnimatedBackground';

const Layout = ({ children }) => {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <div className="relative z-10">
        {children}
      </div>
      <Footer />
    </div>
  );
};

export default Layout;