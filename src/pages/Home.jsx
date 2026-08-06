import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import TechStack from '../components/sections/TechStack';
import Projects from '../components/sections/Projects';
import Resume from '../components/sections/Resume';    // Add this
import Experience from '../components/sections/Experience';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <main>
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Resume />        {/* Add this line */}
      <Experience />
      <Contact />
    </main>
  );
};

export default Home;