// src/components/cards/ServiceCard.jsx
import React from 'react';
import { FaCheckCircle, FaStar, FaArrowRight } from 'react-icons/fa';
import { getIconComponent } from '../../utils/iconMapper';

export const ServiceCard = ({ service, isActive, onClick, onHover }) => {
  const Icon = getIconComponent(service.icon);

  return (
    <div
      onMouseEnter={() => onHover(service.id)}
      onMouseLeave={() => onHover(null)}
      onClick={onClick}
      className={`group relative bg-white/5 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border cursor-pointer transform hover:-translate-y-2 ${
        isActive 
          ? 'border-purple-500 ring-2 ring-purple-500/50' 
          : 'border-white/10 hover:border-white/20'
      }`}
    >
      {/* Gradient Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-600/0 group-hover:from-blue-500/5 group-hover:to-purple-600/10 transition-all duration-500 pointer-events-none"></div>
      
      <div className="relative p-6 md:p-8">
        <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.iconGradient} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="text-4xl md:text-5xl" />
        </div>
        
        {service.popular && (
          <span className="absolute top-4 right-4 inline-flex items-center px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 rounded-full text-xs font-bold">
            <FaStar className="mr-1 text-xs" /> POPULAR
          </span>
        )}
        
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight font-heading">{service.title}</h3>
        <p className="text-gray-400 text-xs md:text-sm mb-3 font-medium tracking-wide">{service.tagline}</p>
        <p className="text-gray-300 text-sm mb-4 line-clamp-2 font-light leading-relaxed">{service.description}</p>
        
        <div className="space-y-2 mb-6">
          {service.features.slice(0, 3).map((feature, idx) => (
            <div key={idx} className="flex items-center text-xs md:text-sm">
              <FaCheckCircle className="text-green-400 mr-2 text-xs flex-shrink-0" />
              <span className="text-gray-300 font-medium tracking-wide line-clamp-1">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex gap-2">
            {service.tech.slice(0, 2).map((tech, idx) => (
              <span key={idx} className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300 font-medium tracking-wide">
                {tech}
              </span>
            ))}
            {service.tech.length > 2 && (
              <span className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-400">
                +{service.tech.length - 2}
              </span>
            )}
          </div>
          <div className="text-blue-400 group-hover:translate-x-2 transition-transform">
            <FaArrowRight />
          </div>
        </div>
      </div>
    </div>
  );
};