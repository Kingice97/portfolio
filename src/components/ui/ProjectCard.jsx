import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ChevronRight, Sparkles, ArrowUpRight } from 'lucide-react';
import Button from './Button';

const ProjectCard = ({ project, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
    >
      <div className="glass-light rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10">
        <div className={`relative p-8 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
          <motion.div
            className="absolute inset-0 opacity-10"
            animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
            transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
            style={{
              backgroundImage: 'linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.2) 50%, transparent 75%)',
              backgroundSize: '20px 20px',
            }}
          />
          
          <motion.div
            className="absolute top-4 right-4"
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 0.9, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="text-6xl opacity-50">{project.icon}</div>
          </motion.div>

          <div className="relative z-10">
            <motion.div animate={{ y: isHovered ? -5 : 0 }} transition={{ duration: 0.3 }}>
              <motion.div
                className="text-5xl mb-4"
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {project.icon}
              </motion.div>

              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                {project.title}
              </h3>

              <p className="text-white/80 text-base lg:text-lg mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.slice(0, 3).map((tech) => (
                  <motion.span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-medium bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/10"
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.3)' }}
                  >
                    {tech}
                  </motion.span>
                ))}
                {project.tech.length > 3 && (
                  <motion.span
                    className="px-3 py-1.5 text-xs font-medium bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/10"
                    whileHover={{ scale: 1.1 }}
                  >
                    +{project.tech.length - 3} more
                  </motion.span>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="p-8">
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-500" />
              Key Features
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.features.map((feature, idx) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="flex items-center gap-2"
                >
                  <motion.div whileHover={{ rotate: 90 }} transition={{ duration: 0.2 }}>
                    <ChevronRight className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  </motion.div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            {[
              { label: 'Tech Stack', value: project.tech.length },
              { label: 'Features', value: project.features.length },
              { label: 'Status', value: project.status || 'Live' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-lg font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {project.statusNote ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm leading-relaxed text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100">
              <span className="font-semibold">Product update: </span>
              {project.statusNote}
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3">
              {project.liveLink && (
                <Button variant="primary" icon={ExternalLink} href={project.liveLink} className="flex-1">
                  <span className="flex items-center gap-2">
                    Live Demo
                    <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                  </span>
                </Button>
              )}
              {project.github && (
                <Button variant="secondary" icon={Github} href={project.github} className="flex-1">
                  Source Code
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      <motion.div
        className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10"
        animate={{ scale: isHovered ? 1.05 : 1 }}
      />
    </motion.div>
  );
};

export default ProjectCard;