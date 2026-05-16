// src/components/common/SectionHeader.jsx
import React from 'react';

export const SectionHeader = ({ 
  badge, 
  title, 
  subtitle, 
  titleGradient = "from-blue-400 to-purple-400",
  badgeColor = "from-blue-500/20 to-purple-500/20",
  badgeBorder = "border-blue-500/30",
  centered = true,
  animated = true
}) => {
  const [firstWord, ...restWords] = title.split(' ');
  const restTitle = restWords.join(' ');
  
  const animationClass = animated ? 'animate-fadeInUp' : '';

  return (
    <div className={`${centered ? 'text-center' : 'text-left'} mb-16 ${animationClass}`}>
      {badge && (
        <div className={`inline-block mb-4 ${centered ? '' : 'ml-0'}`}>
          <span className={`px-6 py-2 bg-gradient-to-r ${badgeColor} text-transparent bg-clip-text text-sm font-bold uppercase tracking-wider border ${badgeBorder} rounded-full`}>
            {badge}
          </span>
        </div>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight font-heading">
        <span className="text-white">{firstWord}</span>
        {restTitle && (
          <span className={`bg-gradient-to-r ${titleGradient} bg-clip-text text-transparent ml-3`}>
            {restTitle}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl text-gray-400 max-w-2xl font-light tracking-wide ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};