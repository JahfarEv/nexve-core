// src/components/sections/Work.jsx
import React, { useState } from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { ProjectCard } from '../cards/ProjectCard';
import { projectsData } from '../../data';
import { Button } from '../common/Button';

export const Work = ({ scrollToSection }) => {
  const [filter, setFilter] = useState('all');
  const categories = ['all', ...new Set(projectsData.map(p => p.category))];
  
  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="work" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          badge="🏆 Our Work" 
          title="Featured Projects" 
          subtitle="Transforming ideas into exceptional digital experiences"
          titleGradient="from-emerald-400 to-teal-400"
          badgeColor="from-emerald-500/20 to-teal-500/20"
          badgeBorder="border-emerald-500/30"
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fadeInUp">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 capitalize ${
                filter === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-fadeInUp">
          <Button onClick={() => scrollToSection("contact")} variant="outline" icon="FaArrowRight" iconPosition="right">
            Start Your Project
          </Button>
        </div>
      </div>
    </section>
  );
};