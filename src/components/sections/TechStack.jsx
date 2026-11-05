import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Smartphone, Wrench, ShieldCheck } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import FadeIn from '../animations/FadeIn';

const TechStack = () => {
  const categories = [
    {
      icon: Code2,
      title: "Frontend",
      color: "text-blue-500",
      technologies: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3", "React Router"]
    },
    {
      icon: Server,
      title: "Backend",
      color: "text-green-500",
      technologies: ["Node.js", "Express.js", "NestJS", "REST APIs", "API Integration"]
    },
    {
      icon: Database,
      title: "Databases & Caching",
      color: "text-emerald-500",
      technologies: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Mongoose", "Database Design"]
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      color: "text-purple-500",
      technologies: ["React Native", "Flutter", "Dart", "Flutter Riverpod"]
    },
    {
      icon: ShieldCheck,
      title: "Auth & Security",
      color: "text-rose-500",
      technologies: ["JWT Authentication", "Role-Based Access Control (RBAC)", "Application Security"]
    },
    {
      icon: Wrench,
      title: "Tools & Deployment",
      color: "text-amber-500",
      technologies: ["Git & GitHub", "Vercel", "Render", "Cloudinary", "VS Code", "Postman"]
    }
  ];

  return (
    <section id="tech-stack" className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 dark:via-slate-900/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies and tools I work with across web, mobile, and backend"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {categories.map((category, catIndex) => (
            <FadeIn key={category.title} delay={catIndex * 0.08}>
              <div className="glass-light rounded-2xl p-5 md:p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <category.icon className={`w-5 h-5 ${category.color}`} />
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.03 }}
                      className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.5}>
          <div className="mt-8 glass-light rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Other Skills</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "UI/UX Understanding", "Debugging", "Problem Solving",
                "SEO & Web Performance Optimization", "Automated Testing",
                "Responsive Design", "API Integration", "Team Collaboration"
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