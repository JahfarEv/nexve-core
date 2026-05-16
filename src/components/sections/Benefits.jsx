// src/components/sections/Benefits.jsx
import React from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { BenefitCard } from '../cards/BenefitCard';
import { benefitsData } from '../../data';

export const Benefits = () => {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          badge="✦ Why Choose Us ✦" 
          title="We're Different" 
          subtitle="Not just another agency – we're your growth partners"
          titleGradient="from-purple-400 to-pink-400"
          badgeColor="from-purple-500/20 to-pink-500/20"
          badgeBorder="border-purple-400/30"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefitsData.map((benefit, index) => (
            <BenefitCard key={index} benefit={benefit} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};