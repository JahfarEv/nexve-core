// src/components/cards/BenefitCard.jsx
import React from 'react';
import { getIconComponent } from '../../utils/iconMapper';

export const BenefitCard = ({ benefit, index }) => {
  const Icon = getIconComponent(benefit.icon);
  const delayClass = `animation-delay-${(index % 3) * 200}`;

  return (
    <div className={`group relative bg-white/5 backdrop-blur-sm p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/10 hover:border-white/20 animate-fadeInUp ${delayClass}`}>
      <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${benefit.gradient} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="text-3xl" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2 tracking-tight font-heading">{benefit.title}</h3>
      <p className="text-gray-400 mb-3 font-light tracking-wide">{benefit.description}</p>
      <div className="text-sm font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent tracking-wide">
        {benefit.stat}
      </div>
      
      {/* Animated Border on Hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent animate-gradient"></div>
      </div>
    </div>
  );
};