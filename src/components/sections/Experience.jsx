import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Users, 
  Globe, 
  Plug, 
  Smartphone, 
  Cloud 
} from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import FadeIn from '../animations/FadeIn';

const experiences = [
  {
    icon: Code2,
    title: "Full Stack Web Developer",
    description: "Building end-to-end web applications with modern technologies",
    skills: ["Frontend", "Backend", "Database Design", "API Development"],
    color: "text-blue-500"
  },
  {
    icon: Users,
    title: "Freelance Projects",
    description: "Delivering custom solutions for diverse client needs",
    skills: ["Client Communication", "Project Management", "Custom Solutions"],
    color: "text-green-500"
  },
  {
    icon: Globe,
    title: "Modern Web Applications",
    description: "Creating responsive, performant web applications",
    skills: ["React", "Node.js", "MongoDB", "REST APIs"],
    color: "text-purple-500"
  },
  {
    icon: Plug,
    title: "API Integration",
    description: "Seamless integration of third-party services and APIs",
    skills: ["RESTful APIs", "Authentication", "Data Processing"],
    color: "text-orange-500"
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Crafting pixel-perfect responsive user interfaces",
    skills: ["Mobile-First", "CSS Grid", "Flexbox", "Animations"],
    color: "text-pink-500"
  },
  {
    icon: Cloud,
    title: "Deployment & Hosting",
    description: "Production-ready deployment and cloud hosting",
    skills: ["Vercel", "Render", "CI/CD", "Domain Management"],
    color: "text-cyan-500"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-50/30 dark:from-primary-950/10 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Experience" 
          subtitle="What I bring to the table as a developer"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {experiences.map((exp, index) => (
            <FadeIn key={exp.title} delay={index * 0.1}>
              <motion.div
                className="glass-light rounded-2xl p-5 md:p-6 h-full group hover-lift"
                whileHover={{ scale: 1.02 }}
              >
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <exp.icon className={`w-6 h-6 md:w-7 md:h-7 ${exp.color}`} />
                </div>
                
                <h3 className="text-lg md:text-xl font-bold text-dark-900 dark:text-white mb-2">
                  {exp.title}
                </h3>
                
                <p className="text-sm text-dark-600 dark:text-dark-400 mb-4">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 md:px-3 md:py-1 text-xs font-medium bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Stats Section */}
        <FadeIn delay={0.5}>
          <div className="mt-12 md:mt-16 glass-light rounded-2xl p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">2+</div>
                <div className="text-sm text-dark-600 dark:text-dark-400">
                  Years of Experience
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">10+</div>
                <div className="text-sm text-dark-600 dark:text-dark-400">
                  Technologies Mastered
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">100%</div>
                <div className="text-sm text-dark-600 dark:text-dark-400">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Experience;