// src/components/cards/ProjectCard.jsx
import React, { useState } from 'react';
import { FaArrowRight, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const delayClass = `animation-delay-${(index % 3) * 200}`;

  return (
    <div 
      className={`group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp ${delayClass}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Project Image Placeholder */}
      <div className={`relative h-48 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">🎯</div>
            <div className="text-white font-semibold">{project.category}</div>
          </div>
        </div>
        <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-70' : 'opacity-100'}`}></div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-blue-400 font-medium">
            {project.category}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            project.status === 'Live' 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-yellow-500/20 text-yellow-400'
          }`}>
            {project.status}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 tracking-tight font-heading">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map((tech, idx) => (
            <span key={idx} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-400">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2 py-1 bg-white/5 rounded text-xs text-gray-500">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
        
        <div className="flex justify-between items-center pt-4 border-t border-white/10">
          <div>
            <div className="text-xs text-gray-500">Results</div>
            <div className="text-sm font-semibold text-white">{project.results}</div>
          </div>
          <button className="text-blue-400 hover:text-white transition group-hover:translate-x-1 transform duration-300">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};