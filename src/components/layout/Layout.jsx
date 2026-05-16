// src/components/layout/Layout.jsx
import React from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { AnimatedBackground } from '../common/AnimatedBackground';
import { useScroll, useScrollToSection } from '../../hooks';

export const Layout = ({ children }) => {
  const { scrolled } = useScroll();
  const scrollToSection = useScrollToSection();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 font-inter relative">
      <AnimatedBackground />
      <Navigation scrolled={scrolled} scrollToSection={scrollToSection} />
      <main className="relative z-10">
        {children}
      </main>
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
};