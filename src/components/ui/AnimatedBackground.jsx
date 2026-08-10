import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Gradient Orbs - Reduced size on mobile */}
      <div className="absolute -top-20 -left-20 w-72 h-72 md:w-96 md:h-96 bg-purple-300/30 dark:bg-purple-900/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-float" />
      <div className="absolute top-1/3 -right-20 w-72 h-72 md:w-96 md:h-96 bg-blue-300/30 dark:bg-blue-900/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute -bottom-20 left-1/3 w-72 h-72 md:w-96 md:h-96 bg-pink-300/30 dark:bg-pink-900/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      
      {/* Grid Pattern - Fixed width */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />
    </div>
  );
};

export default AnimatedBackground;