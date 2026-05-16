// src/utils/iconMapper.js
import { 
  FaCode, FaPaintBrush, FaMobileAlt, FaShoppingCart, 
  FaCloudUploadAlt, FaRobot, FaRocket, FaGem, FaCrown, 
  FaLightbulb, FaShieldAlt, FaHeadset, FaStar, FaAws,
  FaCheckCircle, FaArrowRight, FaPhone, FaEnvelope, 
  FaWhatsapp, FaGithub, FaLinkedin, FaTwitter, FaInstagram,
  FaBars, FaTimes, FaEye, FaRegPaperPlane, FaChartLine,
  FaSearch, FaPalette, FaCertificate, FaTrophy, FaGlobe
} from 'react-icons/fa';

import { 
  TbBrandReact, TbBrandNextjs, TbBrandNodejs, 
  TbBrandMongodb, TbBrandPython 
} from 'react-icons/tb';

import { 
  SiTailwindcss, SiTypescript, SiGraphql, 
  SiDocker, SiKubernetes 
} from 'react-icons/si';

import { 
  FiTarget, FiZap, FiAward, FiClock, 
  FiTrendingUp, FiGlobe, FiDatabase, FiCloud, FiSmartphone 
} from 'react-icons/fi';

const iconMap = {
  // Font Awesome
  FaCode, FaPaintBrush, FaMobileAlt, FaShoppingCart, FaCloudUploadAlt,
  FaRobot, FaRocket, FaGem, FaCrown, FaLightbulb, FaShieldAlt, 
  FaHeadset, FaStar, FaAws, FaCheckCircle, FaArrowRight, FaPhone, 
  FaEnvelope, FaWhatsapp, FaGithub, FaLinkedin, FaTwitter, FaInstagram,
  FaBars, FaTimes, FaEye, FaRegPaperPlane, FaChartLine, FaSearch,
  FaPalette, FaCertificate, FaTrophy, FaGlobe,
  
  // Tabler Icons
  TbBrandReact, TbBrandNextjs, TbBrandNodejs, TbBrandMongodb, TbBrandPython,
  
  // Simple Icons
  SiTailwindcss, SiTypescript, SiGraphql, SiDocker, SiKubernetes,
  
  // Feather Icons
  FiTarget, FiZap, FiAward, FiClock, FiTrendingUp, FiGlobe, FiDatabase, FiCloud, FiSmartphone
};

export const getIconComponent = (iconName) => {
  const Icon = iconMap[iconName];
  if (!Icon) {
    console.warn(`Icon "${iconName}" not found, using default FaCode`);
    return FaCode;
  }
  return Icon;
};

export const getIconByName = (name) => getIconComponent(name);