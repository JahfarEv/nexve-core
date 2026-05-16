// src/hooks/useScrollToSection.js
import { useCallback } from 'react';

export const useScrollToSection = (setMobileMenuOpen = null) => {
  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Height of fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    
    if (setMobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }, [setMobileMenuOpen]);

  return scrollToSection;
};

export const useScrollToTop = () => {
  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  return scrollToTop;
};