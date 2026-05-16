// src/components/common/GradientText.jsx
import React from 'react';

export const GradientText = ({ 
  children, 
  gradient = "from-blue-400 via-purple-400 to-pink-400",
  className = "",
  animated = false
}) => {
  const animationClass = animated ? 'animate-gradient' : '';
  
  return (
    <span className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent ${animationClass} ${className}`}>
      {children}
    </span>
  );
};