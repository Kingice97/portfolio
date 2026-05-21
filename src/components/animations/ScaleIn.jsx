import React from 'react';
import { motion } from 'framer-motion';

const ScaleIn = ({ 
  children, 
  delay = 0, 
  duration = 0.5,
  className = '',
  once = true,
  scale = 0.8 
}) => {
  return (
    <motion.div
      initial={{ scale, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once, margin: "-50px" }}
      transition={{
        duration,
        delay,
        type: "spring",
        stiffness: 260,
        damping: 20
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScaleIn;