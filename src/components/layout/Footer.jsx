// src/components/layout/Footer.jsx
import React from 'react';
import { FaCode, FaLinkedin, FaTwitter, FaInstagram, FaGithub, FaHeart } from 'react-icons/fa';
import { navigationItems, servicesData, contactInfo } from '../../data';

export const Footer = ({ scrollToSection }) => {
  const currentYear = new Date().getFullYear();
  
  const socialIcons = [
    { icon: FaLinkedin, link: contactInfo.socialLinks.linkedin, label: 'LinkedIn' },
    { icon: FaTwitter, link: contactInfo.socialLinks.twitter, label: 'Twitter' },
    { icon: FaInstagram, link: contactInfo.socialLinks.instagram, label: 'Instagram' },
    { icon: FaGithub, link: contactInfo.socialLinks.github, label: 'GitHub' }
  ];

  return (
    <footer className="relative border-t border-white/10 pt-16 pb-8 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <FaCode className="text-white text-xl" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight font-heading">Nexve Core</span>
                <p className="text-[10px] text-gray-400 -mt-1 font-medium tracking-wide">Tech Solutions</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm font-light tracking-wide mb-4">
              Creating digital excellence since 2019. We help businesses transform their ideas into stunning digital experiences.
            </p>
            <div className="flex space-x-3">
              {socialIcons.map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="text-gray-400 text-lg group-hover:text-white transition" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 tracking-tight font-heading text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {navigationItems.map((item) => (
                <li key={item.name}>
                  <button 
                    onClick={() => scrollToSection(item.href)} 
                    className="text-gray-400 hover:text-white transition font-medium tracking-wide text-sm group flex items-center"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4 tracking-tight font-heading text-lg">Services</h4>
            <ul className="space-y-2">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button 
                    onClick={() => scrollToSection("services")}
                    className="text-gray-400 hover:text-white transition font-medium tracking-wide text-sm"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-4 tracking-tight font-heading text-lg">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-gray-400">
                <span className="text-blue-400 font-medium">📍</span> {contactInfo.address}
              </li>
              <li>
                <a href={`tel:${contactInfo.phone}`} className="text-gray-400 hover:text-white transition">
                  <span className="text-blue-400 font-medium">📞</span> {contactInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactInfo.email}`} className="text-gray-400 hover:text-white transition">
                  <span className="text-blue-400 font-medium">✉️</span> {contactInfo.email}
                </a>
              </li>
              <li className="text-gray-400">
                <span className="text-blue-400 font-medium">🕒</span> {contactInfo.workingHours.weekdays}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm font-light tracking-wide">
              &copy; {currentYear} Nexve Core. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-1">
              Built with <FaHeart className="text-red-400 text-xs animate-pulse" /> for innovation
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};