import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ChevronRight, Sparkles, ArrowUpRight } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "KingIce StoreOS",
      type: "Multi-Store Platform, Online Storefront, Live Demo",
      description: "A self-built multi-store retail management platform with an online storefront and KingIce AI, deployed as a live demo with demo data.",
      features: [
        "Sell: POS with camera, USB and Bluetooth barcode scanning, split payment, credit sale, held carts, returns, discount rules",
        "Stock: inventory, generated barcodes, printable shelf labels, stock movements, batch expiry, suppliers, purchase orders",
        "Money: debtors, customer statements, expenses, payments ledger, daily closing",
        "Reports centre, analytics insight pages, and scheduled reports",
        "Grow: online storefront, online orders, product reviews, newsletter",
        "KingIce AI answers from store data, not a general chatbot",
        "Custom roles assigned to staff and enforced on the server, audit log, advanced settings, password reset",
      "In-app support, notification preferences, unsubscribe, data export, account deletion",
        "58 mm and 80 mm thermal receipts, auto print, reprints, signed QR receipt links",
        "Signup onboarding and multi-store management"
      ],
      tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT", "Redis", "Cloudinary"],
      deployment: ["Vercel", "Render"],
      liveLink: "https://kingice-storeos.vercel.app",
      github: "https://github.com/Kingice97/Kingice97/blob/main/docs/kingice-storeos-showcase.md",
      gradient: "from-blue-600 via-blue-700 to-indigo-800"
    },
    {
      id: 2,
      title: "King Ice Quiz",
      type: "EdTech SaaS • Redevelopment in Progress",
      description: "Originally built while studying at SQI College of ICT and used by learners at the time, King Ice Quiz is now being rebuilt as a SaaS product for educators, learners, and institutions with new features and designs.",
      features: [
        "Interactive quiz system",
        "Real-time chat functionality",
        "User authentication system",
        "Dashboard interface",
        "Dynamic question rendering",
        "Score tracking system",
        "SaaS redevelopment for educators and learners",
        "Mobile responsive design"
      ],
      tech: ["React.js", "CSS3", "Node.js", "Express.js", "MongoDB", "JWT", "Redis", "Cloudinary"],
      deployment: ["Vercel", "Render"],
      statusNote: "We are advancing King Ice Quiz. Public access is temporarily paused while we finalize our next-generation release for learners, educators, and institutions. The source repository is private during redevelopment.",
      gradient: "from-emerald-600 via-teal-700 to-cyan-800"
    }
  ];

  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Featured Projects" 
          subtitle="Selected products and platforms I've built, led, and continue to improve"
        />

        <div className="space-y-12 lg:space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="glass-light rounded-3xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  {/* Left - Project Header */}
                  <div className={`lg:col-span-2 relative p-8 lg:p-10 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,white_1px,transparent_1px)] bg-[size:20px_20px]" />
                    </div>
                    
                    <div className="relative">
                      <span className="inline-block px-3 py-1 text-xs font-medium bg-white/20 text-white rounded-full mb-4">
                        {project.type}
                      </span>
                      <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                        {project.title}
                      </h3>
                      <p className="text-white/80 text-sm lg:text-base leading-relaxed mb-6">
                        {project.description}
                      </p>
                      
                      <div className="space-y-4">
                        <div>
                          <p className="text-xs font-medium text-white/60 uppercase tracking-wider mb-2">Tech Stack</p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.map((tech) => (
                              <span key={tech} className="px-2.5 py-1 text-xs bg-white/15 text-white rounded-full">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-white/60 uppercase tracking-wider mb-2">Deployment</p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.deployment.map((dep) => (
                              <span key={dep} className="px-2.5 py-1 text-xs bg-white/10 text-white rounded-full">
                                {dep}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right - Features & Links */}
                  <div className="lg:col-span-3 p-8 lg:p-10">
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-blue-500" />
                      Key Features
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                      {project.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-600 dark:text-slate-400">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {project.statusNote ? (
                      <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm leading-relaxed text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100">
                          <span className="font-semibold">Product update: </span>
                          {project.statusNote}
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                        {project.liveLink && (
                          <Button
                            variant="primary"
                            icon={ExternalLink}
                            href={project.liveLink}
                            className="flex-1"
                          >
                            <span className="flex items-center gap-2">
                              Live Demo
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </Button>
                        )}
                        {project.github && (
                          <Button
                            variant="secondary"
                            icon={Github}
                            href={project.github}
                            className="flex-1"
                          >
                            View Source
                          </Button>
                        )}
                      </div>
                    )}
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