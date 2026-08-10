import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  glassmorphism = true,
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : undefined}
      className={`
        ${glassmorphism ? 'glass-light' : ''} 
        rounded-2xl p-4 md:p-6 
        ${hover ? 'hover-lift cursor-pointer' : ''}
        w-full
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;