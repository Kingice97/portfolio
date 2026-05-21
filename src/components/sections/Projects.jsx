import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ChevronRight, Sparkles, ArrowUpRight, Store, Gamepad2 } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import { projects } from '../../data/projects';
import Button from '../ui/Button';

const Projects = () => {
  return (
    <section id="projects" className="relative py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Featured Projects" 
          subtitle="Showcasing my best work and technical expertise"
        />

        <div className="space-y-8 md:space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              <div className="glass-light rounded-2xl md:rounded-3xl overflow-hidden group hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Project Preview */}
                  <div className={`relative p-6 md:p-8 lg:p-12 bg-gradient-to-br ${project.gradient} overflow-hidden min-h-[250px] md:min-h-[300px]`}>
                    {/* Animated Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:20px_20px] animate-gradient" />
                    </div>
                    
                    {/* Project Image/Screenshot */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity">
                      <div className="text-[150px] md:text-[200px]">
                        {project.id === 1 ? '🏪' : '🎮'}
                      </div>
                    </div>

                    <div className="relative z-10">
                      <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="mb-4 md:mb-6"
                      >
                        {/* Project Icon */}
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
                          {project.id === 1 ? (
                            <Store className="w-8 h-8 md:w-10 md:h-10 text-white" />
                          ) : (
                            <Gamepad2 className="w-8 h-8 md:w-10 md:h-10 text-white" />
                          )}
                        </div>
                      </motion.div>
                      
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 md:mb-4">
                        {project.title}
                      </h3>
                      
                      <p className="text-white/80 text-sm md:text-base lg:text-lg mb-4 md:mb-6">
                        {project.description}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1.5 md:gap-2">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 md:px-3 md:py-1.5 text-xs font-medium bg-white/20 backdrop-blur-sm text-white rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="px-2.5 py-1 md:px-3 md:py-1.5 text-xs font-medium bg-white/20 backdrop-blur-sm text-white rounded-full">
                            +{project.tech.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="p-6 md:p-8 lg:p-12">
                    <div className="space-y-4 md:space-y-6">
                      <div>
                        <h4 className="text-base md:text-lg font-semibold text-dark-900 dark:text-white mb-3 md:mb-4 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-primary-500" />
                          Key Features
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                          {project.features.map((feature) => (
                            <motion.div
                              key={feature}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.3 }}
                              className="flex items-center gap-2 text-xs md:text-sm text-dark-600 dark:text-dark-400"
                            >
                              <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-primary-500 flex-shrink-0" />
                              {feature}
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-2 md:gap-3 pt-4 md:pt-6 border-t border-gray-200 dark:border-dark-700">
                        <Button
                          variant="primary"
                          icon={ExternalLink}
                          href={project.liveLink}
                          className="flex-1 text-sm md:text-base"
                        >
                          Live Demo
                        </Button>
                        <Button
                          variant="secondary"
                          icon={Github}
                          href={project.github}
                          className="flex-1 text-sm md:text-base"
                        >
                          Source Code
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;