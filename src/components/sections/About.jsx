import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Server, Smartphone, Layers, ShieldCheck } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import FadeIn from '../animations/FadeIn';

const About = () => {
  const skills = [
    {
      icon: Code2,
      title: "Frontend Engineering",
      description: "Building responsive, dynamic interfaces with React, Next.js, TypeScript, and Tailwind CSS",
      color: "text-blue-600"
    },
    {
      icon: Server,
      title: "Backend Engineering",
      description: "Designing RESTful APIs and scalable services with Node.js, Express.js, and NestJS",
      color: "text-green-600"
    },
    {
      icon: Database,
      title: "Database Systems",
      description: "MongoDB, PostgreSQL, MySQL, and Redis for reliable data storage and caching",
      color: "text-emerald-600"
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Cross-platform mobile apps with React Native, Flutter, and Dart",
      color: "text-purple-600"
    },
    {
      icon: ShieldCheck,
      title: "Auth & Security",
      description: "JWT authentication, role-based access control (RBAC), and application security",
      color: "text-rose-600"
    },
    {
      icon: Layers,
      title: "Performance & Cloud",
      description: "Redis caching, SEO optimization, and deployment on Vercel and Render",
      color: "text-amber-600"
    }
  ];

  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="About Me"
          subtitle="Full-stack engineer and product development manager building reliable software"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <FadeIn direction="left">
            <div className="space-y-6">
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  I'm a Full-Stack Software Engineer and Product Development Manager at
                  STAX Nigeria, where I lead product development, oversee engineering delivery,
                  and remain hands-on with implementation and integration.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  I work across the full stack with React.js, Next.js, React Native, Flutter,
                  Node.js, NestJS, and Express.js, building frontend interfaces, backend
                  services, authentication and authorization systems, role-based access control,
                  and database-driven applications.
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  My focus is on clean, maintainable code, solid architecture, clear product
                  requirements, and reliable, user-focused software, from planning and design
                  through deployment and hosting decisions.
                </p>
              </div>

              <div className="glass-light rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Education</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-1 bg-blue-500 rounded-full" />
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">N.C.E in Computer Science</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Federal College of Education, Abeokuta</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1 bg-indigo-500 rounded-full" />
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">Diploma in Software Engineering</h4>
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
                    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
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