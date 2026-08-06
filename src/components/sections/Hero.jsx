import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, ChevronDown, FileText } from 'lucide-react';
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
        <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-blue-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-indigo-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-violet-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="text-center lg:text-left">
            <FadeIn delay={0.2}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 mb-8"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  Available for opportunities
                </span>
              </motion.div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-medium tracking-wider uppercase mb-4">
                Full-Stack Developer & Backend Engineer
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
                <span className="block text-slate-900 dark:text-white">
                  Olubiyi Isaac Anu
                </span>
                <span className="block mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Building Scalable Digital Solutions
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                I design, develop, and deploy production-ready web and mobile applications 
                using React, React Native, Node.js, and modern JavaScript technologies.
              </p>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-12">
                <Button
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                  onClick={() => scrollToSection('projects')}
                  className="w-full sm:w-auto"
                >
                  View My Work
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  icon={Mail}
                  onClick={() => scrollToSection('contact')}
                  className="w-full sm:w-auto"
                >
                  Get In Touch
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  icon={FileText}
                  onClick={() => scrollToSection('resume')}
                  className="w-full sm:w-auto"
                >
                  Resume
                </Button>
              </div>
            </FadeIn>

            {/* Quick Stats */}
            <FadeIn delay={0.6}>
              <div className="flex items-center justify-center lg:justify-start gap-8 text-sm text-slate-500 dark:text-slate-400">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">2+</div>
                  <div>Years Experience</div>
                </div>
                <div className="w-px h-10 bg-slate-200 dark:bg-slate-700" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">10+</div>
                  <div>Projects Delivered</div>
                </div>
                <div className="w-px h-10 bg-slate-200 dark:bg-slate-700" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">10+</div>
                  <div>Technologies</div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Profile Image */}
          <FadeIn delay={0.4} direction="right">
            <div className="flex justify-center lg:justify-end">
              <motion.div
                className="relative"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 rounded-full opacity-20 blur-2xl" />
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 rounded-full opacity-50" />
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl">
                  <img 
                    src="/images/profile.jpg" 
                    alt="Olubiyi Isaac Anu"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center"><span class="text-6xl">👨‍💻</span></div>';
                    }}
                  />
                </div>
              </motion.div>
            </div>
          </FadeIn>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
          onClick={() => scrollToSection('about')}
        >
          <ChevronDown className="w-6 h-6 text-slate-400" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;