import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Mail, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';
import FadeIn from '../animations/FadeIn';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-primary-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-purple-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-float animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-gradient-to-r from-primary-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Status Badge */}
          <FadeIn delay={0.2}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full glass mb-6 md:mb-8"
            >
              <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 md:h-3 md:w-3 bg-green-500"></span>
              </span>
              <span className="text-xs md:text-sm font-medium text-dark-600 dark:text-dark-300">
                Available for opportunities
              </span>
            </motion.div>
          </FadeIn>

          {/* Main Heading */}
          <FadeIn delay={0.3}>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 md:mb-6 tracking-tight">
              <span className="block text-dark-900 dark:text-white">
                Olubiyi Isaac Anu
              </span>
              <span className="block gradient-text mt-2 md:mt-4 text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                Full-Stack Developer
              </span>
            </h1>
          </FadeIn>

          {/* Subtitle */}
          <FadeIn delay={0.4}>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-dark-600 dark:text-dark-400 max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed px-4">
              Building scalable and modern web applications
              <span className="block mt-2 text-sm sm:text-base md:text-lg text-dark-500 dark:text-dark-500">
                Transforming ideas into powerful digital experiences
              </span>
            </p>
          </FadeIn>

          {/* CTA Buttons */}
          <FadeIn delay={0.5}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-12 md:mb-16 px-4">
              <Button
                variant="primary"
                size="lg"
                icon={ArrowRight}
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto"
              >
                View Projects
              </Button>
              <Button
                variant="secondary"
                size="lg"
                icon={Mail}
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto"
              >
                Contact Me
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={Github}
                href="https://github.com/Kingice97"
                className="w-full sm:w-auto"
              >
                GitHub
              </Button>
            </div>
          </FadeIn>

          {/* Scroll Indicator */}
          <FadeIn delay={0.8}>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute bottom-8 md:bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
              onClick={() => scrollToSection('about')}
            >
              <ChevronDown className="w-5 h-5 md:w-6 md:h-6 text-dark-400 dark:text-dark-500" />
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Hero;