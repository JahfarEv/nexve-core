// src/components/sections/TechStrip.jsx
import React from 'react';
import { getIconComponent } from '../../utils/iconMapper';
import { technologiesData } from '../../data';

export const TechStrip = () => {
  return (
    <div className="relative overflow-hidden py-8 bg-white/5 border-y border-white/10">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...technologiesData, ...technologiesData].map((tech, idx) => {
          const Icon = getIconComponent(tech.icon);
          return (
            <div key={idx} className="mx-6 md:mx-8 flex items-center space-x-3 group cursor-pointer">
              <Icon className={`text-2xl md:text-3xl ${tech.color} group-hover:scale-110 transition-transform duration-300`} />
              <span className="text-gray-300 font-medium tracking-wide text-sm md:text-base group-hover:text-white transition">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};