import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import FadeIn from '../animations/FadeIn';

const TechStack = () => {
  const categories = [
    {
      title: "Frontend",
      technologies: [
        { name: "React.js", level: "Expert", color: "#61DAFB" },
        { name: "React Native", level: "Advanced", color: "#61DAFB" },
        { name: "Tailwind CSS", level: "Expert", color: "#06B6D4" },
        { name: "JavaScript (ES6+)", level: "Expert", color: "#F7DF1E" },
        { name: "HTML5", level: "Expert", color: "#E34F26" },
        { name: "CSS3", level: "Expert", color: "#1572B6" }
      ]
    },
    {
      title: "Backend",
      technologies: [
        { name: "Node.js", level: "Expert", color: "#339933" },
        { name: "Express.js", level: "Expert", color: "#000000" },
        { name: "REST APIs", level: "Expert", color: "#FF6C37" },
        { name: "JWT Authentication", level: "Advanced", color: "#000000" },
        { name: "Redis", level: "Intermediate", color: "#DC382D" },
        { name: "React Router", level: "Advanced", color: "#CA4245" }
      ]
    },
    {
      title: "Database & Cloud",
      technologies: [
        { name: "MongoDB", level: "Advanced", color: "#47A248" },
        { name: "PostgreSQL", level: "Intermediate", color: "#4169E1" },
        { name: "MySQL", level: "Intermediate", color: "#4479A1" },
        { name: "Mongoose", level: "Advanced", color: "#880000" },
        { name: "Cloudinary", level: "Advanced", color: "#3448C5" }
      ]
    },
    {
      title: "DevOps & Tools",
      technologies: [
        { name: "Git & GitHub", level: "Expert", color: "#181717" },
        { name: "Vercel", level: "Advanced", color: "#000000" },
        { name: "Render", level: "Advanced", color: "#46E3B7" },
        { name: "VS Code", level: "Expert", color: "#007ACC" },
        { name: "Postman", level: "Advanced", color: "#FF6C37" }
      ]
    }
  ];

  return (
    <section id="tech-stack" className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 dark:via-slate-900/50 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Technical Skills" 
          subtitle="Technologies I work with on a daily basis"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category, catIndex) => (
            <FadeIn key={category.title} delay={catIndex * 0.1}>
              <div className="glass-light rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  {category.title}
                </h3>
                <div className="space-y-3">
                  {category.technologies.map((tech, index) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          {tech.name}
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">
                          {tech.level}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: tech.color }}
                          initial={{ width: 0 }}
                          whileInView={{ 
                            width: tech.level === 'Expert' ? '95%' : tech.level === 'Advanced' ? '80%' : '60%' 
                          }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Additional Skills */}
        <FadeIn delay={0.5}>
          <div className="mt-8 glass-light rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Additional Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "RBAC", "API Integration", "Responsive Design", "UI/UX Understanding",
                "SEO Optimization", "Performance Optimization", "Automated Testing",
                "Debugging", "Problem Solving", "Team Collaboration"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default TechStack;