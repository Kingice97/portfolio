import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import { techStack } from '../../data/techStack';
import FadeIn from '../animations/FadeIn';

const TechStack = () => {
  const [hoveredTech, setHoveredTech] = useState(null);

  return (
    <section id="tech-stack" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 dark:via-primary-950/10 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Tech Stack" 
          subtitle="Technologies I work with to bring ideas to life"
        />

        <FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.3, 
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 200
                }}
                className="group relative"
                onMouseEnter={() => setHoveredTech(tech.name)}
                onMouseLeave={() => setHoveredTech(null)}
              >
                <div className="glass-light rounded-xl md:rounded-2xl p-4 md:p-6 h-full flex flex-col items-center justify-center gap-2 md:gap-3 cursor-pointer hover-lift">
                  <motion.div
                    animate={{
                      y: hoveredTech === tech.name ? -5 : 0,
                      scale: hoveredTech === tech.name ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <tech.icon 
                      className="w-8 h-8 md:w-12 md:h-12 transition-all duration-300"
                      style={{ 
                        color: tech.color,
                        filter: hoveredTech === tech.name 
                          ? `drop-shadow(0 0 8px ${tech.color}40)` 
                          : 'none'
                      }}
                    />
                  </motion.div>
                  
                  <h3 className="text-xs md:text-sm font-semibold text-dark-900 dark:text-white text-center">
                    {tech.name}
                  </h3>
                  
                  <p className="text-[10px] md:text-xs text-dark-500 dark:text-dark-400 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
                    {tech.description}
                  </p>
                </div>

                {/* Glow effect on hover */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${tech.color}15 0%, transparent 70%)`
                  }}
                />
              </motion.div>
            ))}
          </div>
        </FadeIn>

        {/* Floating Tech Stats - Fixed for Mobile */}
        <FadeIn delay={0.5}>
          <div className="mt-12 md:mt-16 glass-light rounded-2xl p-6 md:p-8 max-w-3xl mx-auto">
            <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
              <div className="flex flex-col items-center justify-center">
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-1">
                  10+
                </div>
                <div className="text-xs md:text-sm text-dark-600 dark:text-dark-400 leading-tight">
                  Technologies
                </div>
              </div>
              <div className="flex flex-col items-center justify-center">
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-1">
                  Full-Stack
                </div>
                <div className="text-xs md:text-sm text-dark-600 dark:text-dark-400 leading-tight">
                  Coverage
                </div>
              </div>
              <div className="flex flex-col items-center justify-center">
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-1">
                  Modern
                </div>
                <div className="text-xs md:text-sm text-dark-600 dark:text-dark-400 leading-tight">
                  Ecosystem
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default TechStack;