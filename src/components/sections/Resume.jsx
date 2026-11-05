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
      title: "Full Stack Developer",
      company: "Freelance & Personal Projects",
      period: "2025 — Present",
      description: [
        "Developed modern web applications using React.js, Next.js, and other JavaScript technologies.",
        "Developed dynamic frontend interfaces with React and responsive, mobile-first design principles.",
        "Built and integrated RESTful APIs using Node.js, Express.js, and NestJS.",
        "Worked with relational and NoSQL databases, including PostgreSQL and MongoDB.",
        "Implemented Redis for caching and performance optimization in backend applications.",
        "Implemented authentication, authorization, role-based access control, and application security features.",
        "Developed and integrated backend services with web and mobile frontend applications.",
        "Delivered custom web solutions for clients by translating business requirements into responsive, scalable, and user-friendly web applications.",
        "Developed client projects including e-commerce platforms, landing pages, and business web applications tailored to specific business needs.",
        "Deployed production-ready applications using Vercel and Render.",
        "Used Git and GitHub for version control, code management, and collaborative development.",
        "Tested, debugged, and optimized applications to improve performance, reliability, and user experience."
      ]
    }
  ];

  const education = [
    {
      degree: "N.C.E — Computer Science",
      school: "Federal College of Education, Abeokuta",
      period: "Completed"
    },
    {
      degree: "Diploma — Software Engineering",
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