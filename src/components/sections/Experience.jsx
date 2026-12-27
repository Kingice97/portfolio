import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Smartphone, 
  Server, 
  ShieldCheck, 
  Cloud, 
  GitBranch 
} from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import FadeIn from '../animations/FadeIn';

const experiences = [
  {
    icon: Code2,
    title: "Full-Stack Web Development",
    description: "Building end-to-end web applications with React, Next.js, Node.js, and NestJS",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "NestJS", "Express.js"],
    color: "text-blue-500"
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Creating cross-platform mobile apps with React Native and Flutter",
    skills: ["React Native", "Flutter", "Dart", "Riverpod"],
    color: "text-purple-500"
  },
  {
    icon: Server,
    title: "Backend Engineering",
    description: "Designing RESTful APIs, backend services, and database-driven systems",
    skills: ["REST APIs", "NestJS", "Express.js", "MongoDB", "PostgreSQL", "MySQL"],
    color: "text-green-500"
  },
  {
    icon: ShieldCheck,
    title: "Auth & Security",
    description: "Implementing secure authentication and role-based access control",
    skills: ["JWT", "RBAC", "Authorization", "Application Security"],
    color: "text-rose-500"
  },
  {
    icon: Cloud,
    title: "Performance & Caching",
    description: "Optimizing applications with Redis caching and performance tuning",
    skills: ["Redis", "Caching", "SEO", "Performance Optimization"],
    color: "text-amber-500"
  },
  {
    icon: GitBranch,
    title: "Deployment & DevOps",
    description: "Shipping production-ready apps with modern deployment workflows",
    skills: ["Vercel", "Render", "Git & GitHub", "CI/CD"],
    color: "text-cyan-500"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-50/30 dark:from-blue-950/10 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Experience" 
          subtitle="What I bring to the table as an engineer and product development manager"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {experiences.map((exp, index) => (
            <FadeIn key={exp.title} delay={index * 0.1}>
              <motion.div
                className="glass-light rounded-2xl p-5 md:p-6 h-full group hover-lift"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <exp.icon className={`w-6 h-6 md:w-7 md:h-7 ${exp.color}`} />
                </div>
                
                <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {exp.title}
                </h3>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 md:px-3 md:py-1 text-xs font-medium bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full"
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
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">2</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  STAX Products Led
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">20+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Technologies Used
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">Remote</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Nigeria-Based Collaboration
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