// src/components/sections/Services.jsx
import React, { useState } from 'react';
import { FaCheckCircle, FaArrowRight, FaStar } from 'react-icons/fa';
import { SectionHeader } from '../common/SectionHeader';
import { ServiceCard } from '../cards/ServiceCard';
import { servicesData } from '../../data';
import { getIconComponent } from '../../utils/iconMapper';
import { Button } from '../common/Button';

export const Services = ({ scrollToSection }) => {
  const [activeService, setActiveService] = useState(0);
  const [hoveredService, setHoveredService] = useState(null);
  const currentService = servicesData[activeService];
  const Icon = getIconComponent(currentService.icon);

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          badge="✨ Our Services" 
          title="What We Create" 
          subtitle="Comprehensive digital solutions engineered for business success"
          titleGradient="from-blue-400 via-purple-400 to-pink-400"
        />

        {/* Service Navigation */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16 animate-fadeInUp">
          {servicesData.map((service, index) => (
            <button
              key={service.id}
              onClick={() => setActiveService(index)}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 tracking-wide text-sm md:text-base ${
                activeService === index
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              {service.title}
            </button>
          ))}
        </div>

        {/* Featured Service Detail */}
        <div className="mb-20 animate-fadeInUp">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="relative p-6 md:p-10 lg:p-12">
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg transform hover:scale-110 transition-transform">
                      <Icon className="text-4xl md:text-5xl" />
                    </div>
                    <div>
                      {currentService.popular && (
                        <span className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 rounded-full text-xs font-bold mb-2 tracking-wide">
                          <FaStar className="mr-1 text-xs" /> MOST POPULAR
                        </span>
                      )}
                      <h3 className="text-2xl md:text-4xl font-black text-white tracking-tight font-heading">
                        {currentService.title}
                      </h3>
                      <p className="text-gray-400 text-sm mt-1 font-medium">{currentService.tagline}</p>
                    </div>
                  </div>
                  
                  <p className="text-base md:text-lg mb-6 text-gray-300 leading-relaxed font-light tracking-wide">
                    {currentService.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-white mb-3 tracking-tight font-heading">Key Features:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentService.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <FaCheckCircle className="mr-3 text-green-400 flex-shrink-0 text-sm" />
                          <span className="text-sm text-gray-300 font-medium tracking-wide">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                    <div>
                      <div className="text-xs text-gray-500">Starting from</div>
                      <div className="text-2xl font-bold text-white">{currentService.price}</div>
                    </div>
                    <Button onClick={() => scrollToSection("contact")} size="md">
                      Get Started <FaArrowRight className="inline ml-2" />
                    </Button>
                  </div>
                </div>

                <div className="lg:w-80">
                  <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
                    <h4 className="text-xl font-bold text-white mb-4 tracking-tight font-heading">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {currentService.tech.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white/20 rounded-full text-sm text-gray-200 font-medium tracking-wide">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-xl font-bold text-white mb-4 tracking-tight font-heading">Perfect For</h4>
                    <ul className="space-y-2">
                      {["Growing businesses", "Startups scaling up", "Enterprises innovating", "E-commerce brands"].map((item, idx) => (
                        <li key={idx} className="flex items-center">
                          <FaCheckCircle className="mr-3 text-green-400 text-sm" />
                          <span className="text-gray-300 text-sm font-medium tracking-wide">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              isActive={activeService === index}
              onClick={() => setActiveService(index)}
              onHover={setHoveredService}
            />
          ))}
        </div>
      </div>
    </section>
  );
};