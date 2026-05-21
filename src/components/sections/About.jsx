import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Lightbulb, Rocket, Sparkles } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import FadeIn from '../animations/FadeIn';

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Building complete web applications from database to user interface"
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Analytical approach to complex technical challenges"
    },
    {
      icon: Rocket,
      title: "Modern Stack",
      description: "Leveraging cutting-edge technologies and best practices"
    },
    {
      icon: Sparkles,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code"
    }
  ];

  return (
    <section id="about" className="relative py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="About Me" 
          subtitle="Passionate about creating impactful digital solutions"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Column */}
          <FadeIn direction="left">
            <div className="space-y-6">
              <div className="glass-light rounded-2xl p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="gradient-text">Hi, I'm Isaac</span>
                  <motion.span
                    animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    className="text-2xl md:text-3xl inline-block"
                    style={{ transformOrigin: '70% 70%' }}
                  >
                    👋
                  </motion.span>
                </h3>
                <div className="space-y-3 md:space-y-4 text-sm md:text-base text-dark-600 dark:text-dark-300 leading-relaxed">
                  <p>
                    I'm a passionate Full-Stack Developer dedicated to building modern, 
                    scalable web applications that solve real-world problems. With expertise 
                    in both frontend and backend technologies, I bring ideas to life through 
                    clean code and intuitive user experiences.
                  </p>
                  <p>
                    My approach combines technical excellence with creative problem-solving. 
                    I specialize in creating robust applications using React for dynamic 
                    frontends and Node.js/Express for powerful backends, all while ensuring 
                    optimal performance and user satisfaction.
                  </p>
                  <p>
                    Whether it's an enterprise management system, interactive platform, or 
                    custom web solution, I focus on delivering high-quality, production-ready 
                    applications that make a difference.
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <Card hover={false} className="text-center p-4 md:p-6">
                  <div className="text-2xl md:text-3xl font-bold gradient-text">2+</div>
                  <div className="text-xs md:text-sm text-dark-600 dark:text-dark-400 mt-2">
                    Years Experience
                  </div>
                </Card>
                <Card hover={false} className="text-center p-4 md:p-6">
                  <div className="text-2xl md:text-3xl font-bold gradient-text">10+</div>
                  <div className="text-xs md:text-sm text-dark-600 dark:text-dark-400 mt-2">
                    Projects Completed
                  </div>
                </Card>
              </div>
            </div>
          </FadeIn>

          {/* Right Column - Highlights */}
          <FadeIn direction="right">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full group p-4 md:p-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5 md:w-6 md:h-6 text-primary-500" />
                    </div>
                    <h4 className="text-base md:text-lg font-semibold text-dark-900 dark:text-white mb-1 md:mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs md:text-sm text-dark-600 dark:text-dark-400">
                      {item.description}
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