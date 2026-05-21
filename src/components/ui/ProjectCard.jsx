import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ChevronRight, Star, Sparkles, ArrowUpRight } from 'lucide-react';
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
      {/* Card Container */}
      <div className="glass-light rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary-500/10">
        {/* Gradient Header */}
        <div className={`relative p-8 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
          {/* Animated Background Pattern */}
          <motion.div
            className="absolute inset-0 opacity-10"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
            style={{
              backgroundImage: 'linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.2) 50%, transparent 75%)',
              backgroundSize: '20px 20px',
            }}
          />
          
          {/* Floating Elements */}
          <motion.div
            className="absolute top-4 right-4"
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 0.9, 1],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="text-6xl opacity-50">
              {project.icon}
            </div>
          </motion.div>

          {/* Content */}
          <div className="relative z-10">
            <motion.div
              animate={{ y: isHovered ? -5 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Project Icon */}
              <motion.div
                className="text-5xl mb-4"
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {project.icon}
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-white/80 text-base lg:text-lg mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack Pills */}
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

        {/* Features Section */}
        <div className="p-8">
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-dark-900 dark:text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary-500" />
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
                  <motion.div
                    whileHover={{ rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-4 h-4 text-primary-500 flex-shrink-0" />
                  </motion.div>
                  <span className="text-sm text-dark-600 dark:text-dark-400">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 dark:bg-dark-800/50 rounded-xl">
            {[
              { label: 'Tech Stack', value: project.tech.length },
              { label: 'Features', value: project.features.length },
              { label: 'Status', value: 'Live' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-lg font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-dark-500 dark:text-dark-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="primary"
              icon={ExternalLink}
              href={project.liveLink}
              className="flex-1"
            >
              <span className="flex items-center gap-2">
                Live Demo
                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </span>
            </Button>
            <Button
              variant="secondary"
              icon={Github}
              href={project.github}
              className="flex-1"
            >
              Source Code
            </Button>
          </div>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <motion.div
        className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10"
        animate={{
          scale: isHovered ? 1.05 : 1,
        }}
      />
    </motion.div>
  );
};

export default ProjectCard;