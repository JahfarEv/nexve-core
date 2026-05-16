// src/components/sections/Testimonials.jsx
import React from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { TestimonialCard } from '../cards/TestimonialCard';
import { testimonialsData } from '../../data';

export const Testimonials = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          badge="Testimonials" 
          title="What Our Clients Say" 
          subtitle="Trusted by businesses worldwide"
          titleGradient="from-yellow-400 to-orange-400"
          badgeColor="from-yellow-500/20 to-orange-500/20"
          badgeBorder="border-yellow-500/30"
        />

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none"></div>

          <div className="flex animate-testimonial-marquee">
            {[...testimonialsData, ...testimonialsData].map((testimonial, index) => (
              <div key={index} className="w-[320px] md:w-[400px] flex-shrink-0 mx-3 md:mx-4">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};