import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, Briefcase, GraduationCap, Award, Wrench, Users } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import Card from '../ui/Card';
import FadeIn from '../animations/FadeIn';

const Resume = () => {
  const experience = [
    {
      title: "Product Development Manager",
      company: "STAX Nigeria Limited · Full-time, Remote",
      period: "Oct 2026 - Present",
      description: [
        "Promoted from Software Developer (Jul–Sep 2026) after completing probation.",
        "Lead product development and oversee engineering delivery across STAX products, including work being built by another software engineer, while remaining hands-on with implementation and integration.",
        "Own product and technical planning for KitCheck (later renamed Chefteen), including requirements, dashboard/KPI planning, mobile UI refinement against Figma designs, backend integration, and production hosting recommendations.",
        "Contribute to StoreBook product and technical planning, including the technical project plan/SRS, inventory-section design guidance, and subscription pricing discussions.",
        "Prepare product-development work plans, including the department's 2027 work plan, and participate in management planning."
      ]
    },
    {
      title: "Full Stack Developer",
      company: "Freelance & Personal Projects",
      period: "2025 - Present",
      description: [
        "Build responsive web applications with React, Next.js, TypeScript, Tailwind CSS, and mobile-first design.",
        "Develop and integrate REST APIs with Node.js, Express.js, and NestJS; implement JWT authentication, authorization, and RBAC.",
        "Work with PostgreSQL, MongoDB, MySQL, Redis, Mongoose, and Cloudinary for data, caching, and media workflows.",
        "Translate client and business requirements into e-commerce, landing-page, and business web applications.",
        "Deploy and maintain production-ready apps on Vercel and Render; use Git/GitHub, testing, debugging, and performance optimization."
      ]
    }
  ];

  const education = [
    {
      degree: "N.C.E in Computer Science",
      school: "Federal College of Education, Abeokuta",
      period: "Completed"
    },
    {
      degree: "Diploma in Software Engineering",
      school: "SQI College of ICT, Abeokuta",
      period: "Completed"
    }
  ];

  const certifications = [
    { name: "Software Engineering Certificate", issuer: "SQI College of ICT" },
    { name: "N.C.E Certificate", issuer: "Federal College of Education" }
  ];

  const technicalSkills = [
    "React.js", "Next.js", "TypeScript", "React Native", "Flutter", "Dart",
    "Node.js", "Express.js", "NestJS", "MongoDB", "PostgreSQL", "MySQL",
    "Redis", "REST APIs", "JWT Authentication", "RBAC", "Git & GitHub",
    "Vercel", "Render", "Cloudinary", "Postman"
  ];

  const softSkills = [
    "Communication Skills", "Problem Solving", "Critical Thinking",
    "Attention to Detail", "Team Collaboration", "Time Management", "Adaptability"
  ];

  return (
    <section id="resume" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Resume"
          subtitle="My professional experience and qualifications"
        />

        <FadeIn>
          <div className="flex justify-center mb-16">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" icon={Download} href="/files/resume.pdf" download>
                Download Resume (PDF)
              </Button>
              <Button variant="secondary" size="lg" icon={Eye} href="/files/resume.pdf" target="_blank">
                View Resume
              </Button>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <FadeIn direction="left">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-blue-500" />
                  Professional Experience
                </h3>
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="glass-light rounded-2xl p-6 mb-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                          {exp.title}
                        </h4>
                        <p className="text-sm text-blue-600 dark:text-blue-400">{exp.company}</p>
                      </div>
                      <span className="text-sm text-slate-500 dark:text-slate-400 mt-1 sm:mt-0 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          <span className="text-blue-500 mt-1 flex-shrink-0">▸</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-indigo-500" />
                  Education
                </h3>
                <div className="space-y-4">
                  {education.map((edu, index) => (
                    <Card key={index} className="p-5">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{edu.degree}</h4>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{edu.school}</p>
                        </div>
                        <span className="text-xs text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
                          {edu.period}
                        </span>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="space-y-8">
            <FadeIn direction="right">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-amber-500" />
                  Technical Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {technicalSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.1}>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-500" />
                  Certifications
                </h3>
                <div className="space-y-3">
                  {certifications.map((cert, index) => (
                    <Card key={index} className="p-4">
                      <h4 className="font-medium text-slate-900 dark:text-white text-sm">{cert.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{cert.issuer}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-500" />
                  Soft Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;