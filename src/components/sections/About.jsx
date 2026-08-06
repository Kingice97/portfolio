import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Server, Smartphone, Globe, Zap } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import FadeIn from '../animations/FadeIn';

const About = () => {
  const skills = [
    {
      icon: Code2,
      title: "Frontend Development",
      description: "Building dynamic, responsive interfaces with React and Tailwind CSS",
      color: "text-blue-600"
    },
    {
      icon: Server,
      title: "Backend Engineering",
      description: "Designing RESTful APIs and server-side systems with Node.js & Express",
      color: "text-green-600"
    },
    {
      icon: Database,
      title: "Database Design",
      description: "Working with MongoDB and PostgreSQL for efficient data management",
      color: "text-emerald-600"
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Building cross-platform mobile apps with React Native",
      color: "text-purple-600"
    },
    {
      icon: Globe,
      title: "Deployment & DevOps",
      description: "Deploying production-ready apps on Vercel, Render, and cloud platforms",
      color: "text-cyan-600"
    },
    {
      icon: Zap,
      title: "Performance & SEO",
      description: "Optimizing applications for speed, SEO, and scalability",
      color: "text-amber-600"
    }
  ];

  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="About Me" 
          subtitle="A passionate developer focused on building impactful solutions"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <FadeIn direction="left">
            <div className="space-y-6">
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  I'm a detail-oriented Full-Stack Developer with hands-on experience building 
                  scalable, responsive, and production-ready web and mobile applications. 
                  I specialize in React, React Native, Node.js, Express.js, MongoDB, and 
                  PostgreSQL.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  My work focuses on performance optimization, clean architecture, and 
                  delivering reliable user-focused software. I've successfully delivered 
                  custom web solutions for clients, translating business requirements 
                  into functional, user-friendly applications.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  Currently based in Nigeria, I'm committed to writing clean, maintainable, 
                  and scalable code while continuously learning and adapting to new technologies.
                </p>
              </div>

              {/* Education */}
              <div className="glass-light rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Education</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-1 bg-blue-500 rounded-full" />
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">N.C.E — Computer Science</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Federal College of Education, Abeokuta</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1 bg-indigo-500 rounded-full" />
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">Diploma — Software Engineering</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">SQI College of ICT, Abeokuta</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="h-full group p-5">
                    <div className={`w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <skill.icon className={`w-5 h-5 ${skill.color}`} />
                    </div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
                      {skill.title}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {skill.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default About;