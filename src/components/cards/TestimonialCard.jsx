// src/components/cards/TestimonialCard.jsx
import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

export const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="group bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 h-full relative">
      <FaQuoteLeft className="absolute top-6 right-6 text-gray-600/30 text-4xl group-hover:text-gray-500/30 transition" />
      
      <div className="flex items-center mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <FaStar key={i} className="text-yellow-400 text-sm" />
        ))}
      </div>
      
      <p className="text-gray-300 mb-6 italic leading-relaxed line-clamp-4 font-light tracking-wide relative z-10">
        "{testimonial.content}"
      </p>
      
      <div className="flex items-center">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl font-heading shadow-lg">
          {testimonial.avatar || testimonial.name[0]}
        </div>
        <div className="ml-3">
          <div className="font-semibold text-white tracking-tight font-heading">{testimonial.name}</div>
          <div className="text-sm text-gray-400 font-medium tracking-wide">{testimonial.role}</div>
          <div className="text-xs text-blue-400 tracking-wide">{testimonial.project}</div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-white/10">
        <span className="text-xs text-gray-500">{testimonial.date}</span>
      </div>
    </div>
  );
};