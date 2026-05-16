// src/components/sections/Hero.jsx
import React from 'react';
import { FiTarget } from 'react-icons/fi';
import { FaEye } from 'react-icons/fa';
import { Button } from '../common/Button';
import { StatCard } from '../cards/StatCard';
import { statsData } from '../../data';
import { GradientText } from '../common/GradientText';

export const Hero = ({ scrollToSection }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-8 animate-fadeInUp">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight font-heading">
              <span className="text-white">Build The</span>
              <div className="relative inline-block mx-3 md:mx-4">
                <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 blur-2xl opacity-50"></span>
                <GradientText 
                  gradient="from-blue-400 via-purple-400 to-pink-400" 
                  animated={true}
                  className="relative text-5xl md:text-7xl lg:text-8xl"
                >
                  Future
                </GradientText>
              </div>
              <span className="text-white">Today</span>
            </h1>
          </div>
          
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light tracking-wide animate-fadeInUp animation-delay-200">
            We craft <GradientText gradient="from-blue-400 to-purple-400">stunning digital experiences</GradientText> that captivate audiences and drive exponential growth for businesses worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fadeInUp animation-delay-400">
            <Button onClick={() => scrollToSection("contact")} icon="FiTarget" size="xl">
              Start Your Project
            </Button>
            <Button onClick={() => scrollToSection("services")} variant="secondary" icon="FaEye" size="xl">
              Explore Services
            </Button>
          </div>

          <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 animate-fadeInUp animation-delay-600">
            {statsData.map((stat, index) => (
              <StatCard key={index} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};