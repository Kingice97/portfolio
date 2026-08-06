import React from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import AnimatedBackground from '../ui/AnimatedBackground';
import BackToTop from '../ui/BackToTop';
import LoadingScreen from '../ui/LoadingScreen';

const Layout = ({ children }) => {
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative min-h-screen">
      <LoadingScreen />
      <AnimatedBackground />
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      
      <Navbar />
      <div className="relative z-10">
        {children}
      </div>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Layout;