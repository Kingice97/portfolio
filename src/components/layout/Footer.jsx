import React from 'react';
import { motion } from 'framer-motion';
import { Github, Mail, Twitter, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white/50 dark:bg-dark-900/50 backdrop-blur-xl border-t border-gray-200 dark:border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <motion.a
              href="#home"
              className="text-2xl font-bold gradient-text inline-block mb-4"
              whileHover={{ scale: 1.05 }}
            >
              OIA<span className="text-primary-500">.</span>
            </motion.a>
            <p className="text-dark-600 dark:text-dark-400 text-sm">
              Full-Stack Developer building scalable and modern web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['About', 'Projects', 'Experience', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-dark-600 dark:text-dark-400 hover:text-primary-500 dark:hover:text-primary-400 text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Connect</h3>
            <div className="flex gap-3">
              <motion.a
                href="https://github.com/Kingice97"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-dark-600 dark:text-dark-400 hover:text-primary-500 dark:hover:text-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="https://x.com/IcekidOlubiyi"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-dark-600 dark:text-dark-400 hover:text-blue-400 dark:hover:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                href="mailto:olubiyiisaacanu@gmail.com"
                className="p-2 text-dark-600 dark:text-dark-400 hover:text-primary-500 dark:hover:text-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-dark-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-600 dark:text-dark-400 text-sm flex items-center gap-1">
            © {currentYear} Olubiyi Isaac Anu. Built with 
            <Heart size={16} className="text-red-500 fill-red-500" />
          </p>
          
          <motion.button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-500/20 transition-all"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;