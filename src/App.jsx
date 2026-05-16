// // NexveCoreSoftware.jsx
// import React, { useState, useEffect } from "react";
// import {
//   FaCode,
//   FaPaintBrush,
//   FaLaptopCode,
//   FaStore,
//   FaShoppingCart,
//   FaMobileAlt,
//   FaRocket,
//   FaCheckCircle,
//   FaStar,
//   FaCrown,
//   FaLightbulb,
//   FaUsers,
//   FaHeart,
//   FaArrowRight,
//   FaRegPaperPlane,
//   FaPhone,
//   FaEnvelope,
//   FaEye,
//   FaGithub,
//   FaChevronLeft,
//   FaChevronRight,
//   FaWhatsapp,
//   FaLinkedin,
//   FaTwitter,
//   FaInstagram,
//   FaBars,
//   FaTimes,
//   FaChartLine,
//   FaShieldAlt,
//   FaCloudUploadAlt,
//   FaRobot,
//   FaPalette,
//   FaSearch,
//   FaHeadset,
//   FaGem,
//   FaCertificate,
//   FaTrophy,
//   FaGlobe,
// } from "react-icons/fa";
// import {
//   FiTarget,
//   FiZap,
//   FiAward,
//   FiClock,
//   FiTrendingUp,
//   FiGlobe,
//   FiDatabase,
//   FiCloud,
//   FiSmartphone,
// } from "react-icons/fi";
// import {
//   TbBrandReact,
//   TbBrandNextjs,
//   TbBrandNodejs,
//   TbBrandMongodb,
//   TbBrandPython,
// } from "react-icons/tb";
// import {
//   SiTailwindcss,
//   SiTypescript,
//   SiGraphql,
//   SiDocker,
//   SiKubernetes,
// } from "react-icons/si";
// import { FaAws } from "react-icons/fa";

// const NexveCoreWebsite = () => {
//   const [activeService, setActiveService] = useState(0);
//   const [activeProject, setActiveProject] = useState(0);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [hoveredService, setHoveredService] = useState(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     service: "",
//     budget: "",
//     message: "",
//   });

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const services = [
//     {
//       icon: <FaCode className="text-5xl" />,
//       title: "Web Development",
//       tagline: "Custom solutions that scale",
//       description:
//         "Enterprise-grade web applications built with cutting-edge technologies for maximum performance and scalability.",
//       features: [
//         "React/Next.js Development",
//         "Node.js/Express Backend",
//         "API Development & Integration",
//         "Database Design & Optimization",
//         "Performance Tuning",
//         "Security Implementation",
//       ],
//       gradient: "from-blue-600 via-indigo-600 to-purple-600",
//       lightGradient: "from-blue-50 to-indigo-50",
//       iconGradient: "from-blue-500 to-indigo-500",
//       glowColor: "shadow-blue-500/50",
//       popular: true,
//       tech: ["React", "Next.js", "Node.js", "MongoDB"],
//     },
//     {
//       icon: <FaPaintBrush className="text-5xl" />,
//       title: "UI/UX Design",
//       tagline: "Beauty meets functionality",
//       description:
//         "Stunning, user-centric designs that captivate audiences and drive engagement with intuitive interfaces.",
//       features: [
//         "UI/UX Design",
//         "Figma Prototypes",
//         "Mobile-First Approach",
//         "Brand Identity Design",
//         "Wireframing",
//         "User Testing",
//       ],
//       gradient: "from-purple-600 via-pink-600 to-rose-600",
//       lightGradient: "from-purple-50 to-pink-50",
//       iconGradient: "from-purple-500 to-pink-500",
//       glowColor: "shadow-purple-500/50",
//       popular: false,
//       tech: ["Figma", "Adobe XD", "Sketch", "InVision"],
//     },
//     {
//       icon: <FaMobileAlt className="text-5xl" />,
//       title: "Mobile Apps",
//       tagline: "Native & cross-platform",
//       description:
//         "Powerful mobile applications for iOS and Android that deliver seamless experiences across all devices.",
//       features: [
//         "React Native Development",
//         "iOS & Android Apps",
//         "Push Notifications",
//         "Offline Support",
//         "App Store Deployment",
//         "Analytics Integration",
//       ],
//       gradient: "from-cyan-600 via-teal-600 to-emerald-600",
//       lightGradient: "from-cyan-50 to-teal-50",
//       iconGradient: "from-cyan-500 to-teal-500",
//       glowColor: "shadow-cyan-500/50",
//       popular: true,
//       tech: ["React Native", "Flutter", "Swift", "Kotlin"],
//     },
//     {
//       icon: <FaShoppingCart className="text-5xl" />,
//       title: "E-commerce",
//       tagline: "Sell more, faster",
//       description:
//         "Complete online stores with seamless checkout, inventory management, and powerful marketing tools.",
//       features: [
//         "Payment Gateways",
//         "Product Management",
//         "Order Tracking",
//         "Secure Checkout",
//         "Inventory Management",
//         "Customer Accounts",
//       ],
//       gradient: "from-orange-600 via-amber-600 to-yellow-600",
//       lightGradient: "from-orange-50 to-amber-50",
//       iconGradient: "from-orange-500 to-amber-500",
//       glowColor: "shadow-orange-500/50",
//       popular: false,
//       tech: ["Shopify", "WooCommerce", "Magento", "Custom"],
//     },
//     {
//       icon: <FaCloudUploadAlt className="text-5xl" />,
//       title: "Cloud Solutions",
//       tagline: "Scale with confidence",
//       description:
//         "Scalable cloud architecture and DevOps solutions that ensure 99.9% uptime and global reach.",
//       features: [
//         "AWS/Azure/GCP",
//         "Docker & Kubernetes",
//         "CI/CD Pipelines",
//         "Cloud Migration",
//         "Auto-scaling",
//         "Disaster Recovery",
//       ],
//       gradient: "from-emerald-600 via-green-600 to-teal-600",
//       lightGradient: "from-emerald-50 to-green-50",
//       iconGradient: "from-emerald-500 to-green-500",
//       glowColor: "shadow-emerald-500/50",
//       popular: false,
//       tech: ["AWS", "Docker", "K8s", "Terraform"],
//     },
//     {
//       icon: <FaRobot className="text-5xl" />,
//       title: "AI & Automation",
//       tagline: "Intelligent solutions",
//       description:
//         "Cutting-edge AI solutions and automation tools that optimize operations and drive innovation.",
//       features: [
//         "Machine Learning",
//         "Chatbots & AI Assistants",
//         "Process Automation",
//         "Predictive Analytics",
//         "Computer Vision",
//         "NLP Solutions",
//       ],
//       gradient: "from-violet-600 via-purple-600 to-fuchsia-600",
//       lightGradient: "from-violet-50 to-purple-50",
//       iconGradient: "from-violet-500 to-purple-500",
//       glowColor: "shadow-violet-500/50",
//       popular: true,
//       tech: ["Python", "TensorFlow", "PyTorch", "OpenAI"],
//     },
//   ];

//   const benefits = [
//     {
//       icon: <FaRocket className="text-3xl" />,
//       title: "Lightning Fast",
//       description: "2-4 weeks delivery with zero quality compromise",
//       gradient: "from-blue-500 to-cyan-500",
//       stat: "2-4 Weeks Delivery",
//     },
//     {
//       icon: <FaGem className="text-3xl" />,
//       title: "Premium Quality",
//       description: "Pixel-perfect execution with attention to detail",
//       gradient: "from-yellow-500 to-orange-500",
//       stat: "98% Client Satisfaction",
//     },
//     {
//       icon: <FaCrown className="text-3xl" />,
//       title: "Expert Team",
//       description: "10+ years experienced senior developers",
//       gradient: "from-purple-500 to-pink-500",
//       stat: "50+ Projects Delivered",
//     },
//     {
//       icon: <FaLightbulb className="text-3xl" />,
//       title: "Innovation First",
//       description: "Cutting-edge tech for future-proof solutions",
//       gradient: "from-emerald-500 to-teal-500",
//       stat: "Latest Technologies",
//     },
//     {
//       icon: <FaShieldAlt className="text-3xl" />,
//       title: "Secure & Robust",
//       description: "Enterprise-grade security and reliability",
//       gradient: "from-indigo-500 to-blue-500",
//       stat: "ISO Certified",
//     },
//     {
//       icon: <FaHeadset className="text-3xl" />,
//       title: "24/7 Support",
//       description: "Round-the-clock technical assistance",
//       gradient: "from-rose-500 to-red-500",
//       stat: "Instant Response",
//     },
//   ];

//   const projects = [
//     {
//       id: 1,
//       title: "New Dine POS System",
//       description:
//         "Complete restaurant management system with POS, inventory, and real-time analytics",
//       category: "Web Application",
//       technologies: [
//         "React",
//         "Node.js",
//         "MongoDB",
//         "Socket.io",
//         "Express",
//         "JWT",
//       ],
//       features: [
//         "Real-time order management",
//         "Table reservations & management",
//         "Inventory tracking with alerts",
//         "Multi-location support",
//         "Employee management",
//         "Analytics dashboard",
//       ],
//       gradient: "from-green-500 via-emerald-500 to-teal-600",
//       client: "Restaurant Chain",
//       status: "Live",
//       results: "40% faster order processing",
//       revenue: "+$2.5M",
//     },
//     {
//       id: 2,
//       title: "Pocket Store - Local Shopping",
//       description:
//         "Hyperlocal e-commerce platform connecting local stores with customers",
//       category: "Mobile App",
//       technologies: [
//         "React Native",
//         "Firebase",
//         "Stripe",
//         "Google Maps API",
//         "Redux",
//         "Node.js",
//       ],
//       features: [
//         "Local store discovery",
//         "Real-time order tracking",
//         "Digital payments integration",
//         "Store management dashboard",
//         "Customer reviews & ratings",
//         "Push notifications",
//       ],
//       gradient: "from-blue-500 via-indigo-500 to-purple-600",
//       client: "Local Retail Network",
//       status: "Live",
//       results: "200+ stores onboarded",
//       revenue: "+$1.8M",
//     },
//     {
//       id: 3,
//       title: "FashionHub AI",
//       description:
//         "Premium fashion marketplace with AI-powered recommendations and virtual try-on",
//       category: "E-commerce + AI",
//       technologies: [
//         "Next.js",
//         "GraphQL",
//         "Stripe",
//         "MongoDB",
//         "AWS",
//         "TensorFlow",
//       ],
//       features: [
//         "AI product recommendations",
//         "Virtual try-on",
//         "Wishlist & sharing",
//         "Secure checkout",
//         "Order tracking",
//         "Returns management",
//       ],
//       gradient: "from-pink-500 via-rose-500 to-red-600",
//       client: "Fashion Brand",
//       status: "Launching Soon",
//       results: "Coming Q1 2024",
//       revenue: "Expected +$5M",
//     },
//   ];

//   const testimonials = [
//     {
//       name: "Sarah Johnson",
//       role: "CEO, TechStart Inc.",
//       content:
//         "Nexve Core transformed our digital presence completely. The team's expertise and dedication resulted in a platform that exceeded all our expectations. Our conversion rate increased by 150% within 3 months!",
//       rating: 5,
//       project: "E-commerce Platform",
//       image: "/api/placeholder/80/80",
//     },
//     {
//       name: "Michael Chen",
//       role: "Founder, DesignStudio",
//       content:
//         "Working with Nexve Core has been a game-changer. Their attention to detail and technical excellence is unmatched. They don't just build products; they build successful businesses.",
//       rating: 5,
//       project: "Portfolio Website",
//       image: "/api/placeholder/80/80",
//     },
//     {
//       name: "Emily Rodriguez",
//       role: "Marketing Director",
//       content:
//         "The team at Nexve Core delivered our mobile app ahead of schedule. The quality and performance are outstanding. Our users love the experience!",
//       rating: 5,
//       project: "Mobile App",
//       image: "/api/placeholder/80/80",
//     },
//     {
//       name: "David Kumar",
//       role: "CTO, FinTech Solutions",
//       content:
//         "Exceptional technical expertise combined with strategic thinking. Nexve Core helped us scale our platform to handle millions of users seamlessly.",
//       rating: 5,
//       project: "Cloud Migration",
//       image: "/api/placeholder/80/80",
//     },
//   ];

//   const stats = [
//     {
//       value: "50+",
//       label: "Projects Delivered",
//       icon: <FaCode />,
//       color: "from-blue-500 to-cyan-500",
//     },
//     {
//       value: "98%",
//       label: "Client Satisfaction",
//       icon: <FaStar />,
//       color: "from-yellow-500 to-orange-500",
//     },
//     {
//       value: "24/7",
//       label: "Support Available",
//       icon: <FaHeadset />,
//       color: "from-green-500 to-emerald-500",
//     },
//   ];

//   const technologies = [
//     {
//       name: "React",
//       icon: <TbBrandReact className="text-3xl text-blue-400" />,
//     },
//     {
//       name: "Next.js",
//       icon: <TbBrandNextjs className="text-3xl text-white" />,
//     },
//     {
//       name: "Node.js",
//       icon: <TbBrandNodejs className="text-3xl text-green-500" />,
//     },
//     {
//       name: "Python",
//       icon: <TbBrandPython className="text-3xl text-yellow-500" />,
//     },
//     {
//       name: "TypeScript",
//       icon: <SiTypescript className="text-3xl text-blue-600" />,
//     },
//     { name: "GraphQL", icon: <SiGraphql className="text-3xl text-pink-500" /> },
//     {
//       name: "Tailwind",
//       icon: <SiTailwindcss className="text-3xl text-cyan-500" />,
//     },
//     { name: "AWS", icon: <FaAws className="text-3xl text-yellow-600" /> },
//   ];

//   const nextProject = () => {
//     setActiveProject((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
//   };

//   const prevProject = () => {
//     setActiveProject((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
//   };

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form submitted:", formData);
//     alert("Thank you! Our team will contact you within 24 hours.");
//     setFormData({ name: "", email: "", service: "", budget: "", message: "" });
//   };

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" });
//     }
//     setMobileMenuOpen(false);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 font-inter">
//       {/* Global Font Styles */}
//       <style jsx global>{`
//         @import url("https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=Space+Grotesk:wght@300..700&display=swap");

//         * {
//           font-family: "Inter", sans-serif;
//         }

//         h1,
//         h2,
//         h3,
//         h4,
//         h5,
//         h6 {
//           font-family: "Space Grotesk", sans-serif;
//           letter-spacing: -0.02em;
//         }

//         .font-heading {
//           font-family: "Space Grotesk", sans-serif;
//           letter-spacing: -0.02em;
//         }

//         .gradient-text {
//           background-size: 200% 200%;
//           animation: gradient 3s ease infinite;
//         }

//         @keyframes gradient {
//           0%,
//           100% {
//             background-position: 0% 50%;
//           }
//           50% {
//             background-position: 100% 50%;
//           }
//         }

//         @keyframes blob {
//           0%,
//           100% {
//             transform: translate(0px, 0px) scale(1);
//           }
//           33% {
//             transform: translate(30px, -50px) scale(1.1);
//           }
//           66% {
//             transform: translate(-20px, 20px) scale(0.9);
//           }
//         }

//         @keyframes float {
//           0%,
//           100% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-10px);
//           }
//         }

//         @keyframes marquee {
//           0% {
//             transform: translateX(0%);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }

//         @keyframes scrollTestimonials {
//           0% {
//             transform: translateX(0);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }

//         .animate-gradient {
//           background-size: 200% 200%;
//           animation: gradient 3s ease infinite;
//         }

//         .animate-blob {
//           animation: blob 7s infinite;
//         }

//         .animate-float {
//           animation: float 3s ease-in-out infinite;
//         }

//         .animate-marquee {
//           animation: marquee 20s linear infinite;
//         }

//         .animate-testimonial-marquee {
//           animation: scrollTestimonials 40s linear infinite;
//           width: fit-content;
//         }

//         .animate-testimonial-marquee:hover {
//           animation-play-state: paused;
//         }

//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }

//         .animation-delay-4000 {
//           animation-delay: 4s;
//         }

//         .line-clamp-2 {
//           display: -webkit-box;
//           -webkit-line-clamp: 2;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }

//         .line-clamp-4 {
//           display: -webkit-box;
//           -webkit-line-clamp: 4;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//       `}</style>

//       {/* Animated Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
//         <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
//       </div>

//       {/* Navigation Bar */}
//       <nav
//         className={`fixed top-0 w-full z-50 transition-all duration-500 ${
//           scrolled
//             ? "bg-slate-900/95 backdrop-blur-xl border-b border-white/10 shadow-2xl"
//             : "bg-transparent"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center py-4">
//             {/* Logo */}
//             <div
//               className="flex items-center space-x-3 group cursor-pointer"
//               onClick={() => scrollToSection("home")}
//             >
//               <div className="relative">
//                 <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur-lg group-hover:blur-xl transition-all duration-300"></div>
//                 <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                   <FaCode className="text-white text-xl" />
//                 </div>
//               </div>
//               <div>
//                 <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent font-heading">
//                   Nexve Core
//                 </span>
//                 <p className="text-[10px] text-gray-400 -mt-1 font-medium">
//                   Tech Solutions
//                 </p>
//               </div>
//             </div>

//             {/* Desktop Menu */}
//             <div className="hidden md:flex items-center space-x-1">
//               {["Home", "Services", "Work", "Contact"].map((item) => (
//                 <button
//                   key={item}
//                   onClick={() => scrollToSection(item.toLowerCase())}
//                   className="px-5 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium tracking-wide"
//                 >
//                   {item}
//                 </button>
//               ))}
//               <button
//                 onClick={() => scrollToSection("contact")}
//                 className="ml-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 tracking-wide"
//               >
//                 Get Quote
//               </button>
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               className="md:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm"
//             >
//               {mobileMenuOpen ? (
//                 <FaTimes className="text-2xl text-white" />
//               ) : (
//                 <FaBars className="text-2xl text-white" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileMenuOpen && (
//           <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-white/10">
//             <div className="px-4 py-4 space-y-3">
//               {["Home", "Services", "Work", "Contact"].map((item) => (
//                 <button
//                   key={item}
//                   onClick={() => scrollToSection(item.toLowerCase())}
//                   className="block w-full text-left py-3 px-4 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition font-medium"
//                 >
//                   {item}
//                 </button>
//               ))}
//               <button
//                 onClick={() => scrollToSection("contact")}
//                 className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold"
//               >
//                 Get Quote
//               </button>
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Hero Section */}
//       <section
//         id="home"
//         className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
//       >
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             {/* Animated Text */}
//             <div className="mb-8">
//               <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-4 tracking-tight font-heading">
//                 <span className="text-white">Build The</span>
//                 <div className="relative inline-block mx-4">
//                   <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 blur-2xl opacity-50"></span>
//                   <span className="relative bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
//                     Future
//                   </span>
//                 </div>
//                 <span className="text-white">Today</span>
//               </h1>
//             </div>

//             <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
//               We craft{" "}
//               <span className="font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 stunning digital experiences
//               </span>{" "}
//               that captivate audiences and drive exponential growth for
//               businesses worldwide.
//             </p>

//             {/* CTA Buttons */}
//             <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
//               <button
//                 onClick={() => scrollToSection("contact")}
//                 className="group relative px-10 py-5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold text-lg rounded-2xl hover:shadow-[0_0_60px_rgba(59,130,246,0.5)] transition-all duration-500 transform hover:scale-105 overflow-hidden tracking-wide"
//               >
//                 <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//                 <span className="relative flex items-center justify-center">
//                   <FiTarget className="mr-3 text-2xl" />
//                   Start Your Project
//                   <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" />
//                 </span>
//               </button>

//               <button
//                 onClick={() => scrollToSection("services")}
//                 className="group px-10 py-5 bg-white/10 backdrop-blur-md border-2 border-white/20 text-white font-bold text-lg rounded-2xl hover:bg-white hover:text-slate-900 transition-all duration-300 transform hover:scale-105 tracking-wide"
//               >
//                 <span className="flex items-center justify-center">
//                   <FaEye className="mr-3 text-2xl" />
//                   Explore Services
//                 </span>
//               </button>
//             </div>

//             {/* Stats */}
//             <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
//               {stats.map((stat, index) => (
//                 <div key={index} className="group text-center">
//                   <div
//                     className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${stat.color} bg-opacity-10 mb-3 group-hover:scale-110 transition-transform duration-300`}
//                   >
//                     <div className="text-3xl text-white">{stat.icon}</div>
//                   </div>
//                   <div className="text-3xl md:text-4xl font-black text-white tracking-tight font-heading">
//                     {stat.value}
//                   </div>
//                   <div className="text-sm text-gray-400 font-medium tracking-wide">
//                     {stat.label}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Technologies Strip */}
//       <div className="relative overflow-hidden py-8 bg-white/5 border-y border-white/10">
//         <div className="flex animate-marquee whitespace-nowrap">
//           {[...technologies, ...technologies].map((tech, idx) => (
//             <div key={idx} className="mx-8 flex items-center space-x-3">
//               {tech.icon}
//               <span className="text-gray-300 font-medium tracking-wide">
//                 {tech.name}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Services Section */}
//       <section id="services" className="py-24 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <div className="inline-block mb-4">
//               <span className="px-6 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-transparent bg-clip-text text-sm font-bold uppercase tracking-wider border border-blue-500/30 rounded-full">
//                 Our Services
//               </span>
//             </div>
//             <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight font-heading">
//               <span className="text-white">What We</span>
//               <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent ml-3">
//                 Create
//               </span>
//             </h2>
//             <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light tracking-wide">
//               Comprehensive digital solutions engineered for business success
//             </p>
//           </div>

//           {/* Featured Service Carousel */}
//           <div className="mb-20">
//             <div className="relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 bg-white/5 backdrop-blur-sm border border-white/10">
//               <div className="relative p-8 md:p-12">
//                 <div className="flex flex-col lg:flex-row gap-8">
//                   <div className="flex-1">
//                     <div className="flex items-center gap-4 mb-6">
//                       <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg transform hover:scale-110 transition-transform">
//                         {services[activeService].icon}
//                       </div>
//                       <div>
//                         {services[activeService].popular && (
//                           <span className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 rounded-full text-xs font-bold mb-2 tracking-wide">
//                             <FaStar className="mr-1 text-xs" /> MOST POPULAR
//                           </span>
//                         )}
//                         <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight font-heading">
//                           {services[activeService].title}
//                         </h3>
//                         <p className="text-gray-400 text-sm mt-1 font-medium">
//                           {services[activeService].tagline}
//                         </p>
//                       </div>
//                     </div>

//                     <p className="text-lg mb-6 text-gray-300 leading-relaxed font-light tracking-wide">
//                       {services[activeService].description}
//                     </p>

//                     <div className="mb-6">
//                       <h4 className="text-lg font-bold text-white mb-3 tracking-tight font-heading">
//                         Key Features:
//                       </h4>
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                         {services[activeService].features.map(
//                           (feature, idx) => (
//                             <div key={idx} className="flex items-center">
//                               <FaCheckCircle className="mr-3 text-green-400 flex-shrink-0" />
//                               <span className="text-sm text-gray-300 font-medium tracking-wide">
//                                 {feature}
//                               </span>
//                             </div>
//                           ),
//                         )}
//                       </div>
//                     </div>

//                     <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
//                       <div className="text-white">
//                         <div className="text-sm text-gray-400 font-medium tracking-wide">
//                           Flexible engagement models
//                         </div>
//                       </div>
//                       <button
//                         onClick={() => scrollToSection("contact")}
//                         className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl hover:shadow-xl transition transform hover:scale-105 tracking-wide"
//                       >
//                         Get Started <FaArrowRight className="inline ml-2" />
//                       </button>
//                     </div>
//                   </div>

//                   <div className="lg:w-80">
//                     <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
//                       <h4 className="text-xl font-bold text-white mb-4 tracking-tight font-heading">
//                         Tech Stack
//                       </h4>
//                       <div className="flex flex-wrap gap-2 mb-6">
//                         {services[activeService].tech.map((tech, idx) => (
//                           <span
//                             key={idx}
//                             className="px-3 py-1 bg-white/20 rounded-full text-sm text-gray-200 font-medium tracking-wide"
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                       <h4 className="text-xl font-bold text-white mb-4 tracking-tight font-heading">
//                         Perfect For
//                       </h4>
//                       <ul className="space-y-3">
//                         {[
//                           "Growing businesses",
//                           "Startups scaling up",
//                           "Enterprises innovating",
//                           "E-commerce brands",
//                         ].map((item, idx) => (
//                           <li key={idx} className="flex items-center">
//                             <FaCheckCircle className="mr-3 text-green-400 text-sm" />
//                             <span className="text-gray-300 text-sm font-medium tracking-wide">
//                               {item}
//                             </span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Service Navigation */}
//           <div className="flex flex-wrap justify-center gap-4 mb-16">
//             {services.map((service, index) => (
//               <button
//                 key={index}
//                 onClick={() => setActiveService(index)}
//                 className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 tracking-wide ${
//                   activeService === index
//                     ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
//                     : "bg-white/10 text-gray-300 hover:bg-white/20"
//                 }`}
//               >
//                 {service.title}
//               </button>
//             ))}
//           </div>

//           {/* All Services Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {services.map((service, index) => (
//               <div
//                 key={index}
//                 onMouseEnter={() => setHoveredService(index)}
//                 onMouseLeave={() => setHoveredService(null)}
//                 onClick={() => setActiveService(index)}
//                 className="group relative bg-white/5 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/10 hover:border-white/20 cursor-pointer transform hover:-translate-y-2"
//               >
//                 <div className="relative p-8">
//                   <div
//                     className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.iconGradient} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
//                   >
//                     {service.icon}
//                   </div>

//                   <h3 className="text-2xl font-bold text-white mb-2 tracking-tight font-heading">
//                     {service.title}
//                   </h3>
//                   <p className="text-gray-400 text-sm mb-4 font-medium tracking-wide">
//                     {service.tagline}
//                   </p>
//                   <p className="text-gray-300 text-sm mb-4 line-clamp-2 font-light leading-relaxed">
//                     {service.description}
//                   </p>

//                   <div className="space-y-2 mb-6">
//                     {service.features.slice(0, 3).map((feature, idx) => (
//                       <div key={idx} className="flex items-center text-sm">
//                         <FaCheckCircle className="text-green-400 mr-2 text-xs" />
//                         <span className="text-gray-300 font-medium tracking-wide">
//                           {feature}
//                         </span>
//                       </div>
//                     ))}
//                   </div>

//                   <div className="flex items-center justify-between mt-4">
//                     <div className="flex gap-2">
//                       {service.tech.slice(0, 2).map((tech, idx) => (
//                         <span
//                           key={idx}
//                           className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300 font-medium tracking-wide"
//                         >
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                     <div className="text-blue-400 group-hover:translate-x-2 transition-transform">
//                       <FaArrowRight />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Us */}
//       <section className="py-24 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <div className="inline-block mb-4">
//               <span className="px-6 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-200 text-sm font-bold uppercase tracking-wider rounded-full border border-purple-400/30 shadow-lg backdrop-blur-sm">
//                 <span className="mr-2">✦</span>
//                 Why Choose Us
//                 <span className="ml-2">✦</span>
//               </span>
//             </div>
//             <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight font-heading">
//               <span className="text-white">We're</span>
//               <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent ml-3">
//                 Different
//               </span>
//             </h2>
//             <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light tracking-wide">
//               Not just another agency – we're your growth partners
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {benefits.map((benefit, index) => (
//               <div
//                 key={index}
//                 className="group relative bg-white/5 backdrop-blur-sm p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/10 hover:border-white/20"
//               >
//                 <div
//                   className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${benefit.gradient} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
//                 >
//                   {benefit.icon}
//                 </div>
//                 <h3 className="text-2xl font-bold text-white mb-2 tracking-tight font-heading">
//                   {benefit.title}
//                 </h3>
//                 <p className="text-gray-400 mb-3 font-light tracking-wide">
//                   {benefit.description}
//                 </p>
//                 <div className="text-sm font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent tracking-wide">
//                   {benefit.stat}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="py-24 relative overflow-hidden">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <div className="inline-block mb-4">
//               <span className="px-6 py-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-transparent bg-clip-text text-sm font-bold uppercase tracking-wider border border-yellow-500/30 rounded-full">
//                 Testimonials
//               </span>
//             </div>
//             <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight font-heading">
//               <span className="text-white">What Our</span>
//               <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent ml-3">
//                 Clients Say
//               </span>
//             </h2>
//             <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light tracking-wide">
//               Trusted by businesses worldwide
//             </p>
//           </div>

//           {/* Auto-sliding Testimonials */}
//           <div className="relative overflow-hidden">
//             <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none"></div>
//             <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none"></div>

//             <div className="flex animate-testimonial-marquee">
//               {testimonials.map((testimonial, index) => (
//                 <div
//                   key={`first-${index}`}
//                   className="w-[400px] md:w-[450px] flex-shrink-0 mx-4"
//                 >
//                   <div className="group bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 h-full">
//                     <div className="flex items-center mb-4">
//                       {[...Array(testimonial.rating)].map((_, i) => (
//                         <FaStar key={i} className="text-yellow-400" />
//                       ))}
//                     </div>
//                     <p className="text-gray-300 mb-6 italic leading-relaxed line-clamp-4 font-light tracking-wide">
//                       "{testimonial.content}"
//                     </p>
//                     <div className="flex items-center">
//                       <div
//                         className={`w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl font-heading`}
//                       >
//                         {testimonial.name[0]}
//                       </div>
//                       <div className="ml-3">
//                         <div className="font-semibold text-white tracking-tight font-heading">
//                           {testimonial.name}
//                         </div>
//                         <div className="text-sm text-gray-400 font-medium tracking-wide">
//                           {testimonial.role}
//                         </div>
//                         <div className="text-xs text-blue-400 tracking-wide">
//                           {testimonial.project}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {testimonials.map((testimonial, index) => (
//                 <div
//                   key={`second-${index}`}
//                   className="w-[400px] md:w-[450px] flex-shrink-0 mx-4"
//                 >
//                   <div className="group bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 h-full">
//                     <div className="flex items-center mb-4">
//                       {[...Array(testimonial.rating)].map((_, i) => (
//                         <FaStar key={i} className="text-yellow-400" />
//                       ))}
//                     </div>
//                     <p className="text-gray-300 mb-6 italic leading-relaxed line-clamp-4 font-light tracking-wide">
//                       "{testimonial.content}"
//                     </p>
//                     <div className="flex items-center">
//                       <div
//                         className={`w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl font-heading`}
//                       >
//                         {testimonial.name[0]}
//                       </div>
//                       <div className="ml-3">
//                         <div className="font-semibold text-white tracking-tight font-heading">
//                           {testimonial.name}
//                         </div>
//                         <div className="text-sm text-gray-400 font-medium tracking-wide">
//                           {testimonial.role}
//                         </div>
//                         <div className="text-xs text-blue-400 tracking-wide">
//                           {testimonial.project}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="py-24 relative">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight font-heading">
//               Let's Build{" "}
//               <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 Together
//               </span>
//             </h2>
//             <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light tracking-wide">
//               Share your vision and we'll transform it into reality
//             </p>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             {/* Contact Form */}
//             <form
//               onSubmit={handleSubmit}
//               className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10"
//             >
//               <div className="space-y-4">
//                 <div>
//                   <label className="block text-white mb-2 font-medium tracking-wide">
//                     Your Name *
//                   </label>
//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleInputChange}
//                     className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition font-medium tracking-wide"
//                     placeholder="John Doe"
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-white mb-2 font-medium tracking-wide">
//                     Email Address *
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition font-medium tracking-wide"
//                     placeholder="john@example.com"
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-white mb-2 font-medium tracking-wide">
//                     Service Needed
//                   </label>
//                   <select
//                     name="service"
//                     value={formData.service}
//                     onChange={handleInputChange}
//                     className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-blue-500 focus:outline-none transition font-medium tracking-wide"
//                   >
//                     <option value="">Select a Service</option>
//                     {services.map((service, index) => (
//                       <option
//                         key={index}
//                         value={service.title}
//                         className="bg-gray-800"
//                       >
//                         {service.title}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-white mb-2 font-medium tracking-wide">
//                     Budget Range
//                   </label>
//                   <select
//                     name="budget"
//                     value={formData.budget}
//                     onChange={handleInputChange}
//                     className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-blue-500 focus:outline-none transition font-medium tracking-wide"
//                   >
//                     <option value="">Select Budget</option>
//                     <option value="under-1000" className="bg-gray-800">
//                       Under $1,000
//                     </option>
//                     <option value="1000-5000" className="bg-gray-800">
//                       $1,000 - $5,000
//                     </option>
//                     <option value="5000-10000" className="bg-gray-800">
//                       $5,000 - $10,000
//                     </option>
//                     <option value="10000+" className="bg-gray-800">
//                       $10,000+
//                     </option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-white mb-2 font-medium tracking-wide">
//                     Project Details *
//                   </label>
//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleInputChange}
//                     rows="4"
//                     className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition resize-none font-medium tracking-wide"
//                     placeholder="Tell us about your project..."
//                     required
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl hover:shadow-xl transition-all transform hover:scale-105 tracking-wide"
//                 >
//                   Send Message <FaArrowRight className="inline ml-2" />
//                 </button>
//               </div>
//             </form>

//             {/* Contact Info */}
//             <div className="space-y-6">
//               <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
//                 <h3 className="text-2xl font-bold text-white mb-6 tracking-tight font-heading">
//                   Get In Touch
//                 </h3>
//                 <div className="space-y-4">
//                   <div className="flex items-center p-4 rounded-xl hover:bg-white/5 transition">
//                     <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mr-4">
//                       <FaPhone className="text-blue-400 text-xl" />
//                     </div>
//                     <div>
//                       <div className="text-gray-400 text-sm font-medium tracking-wide">
//                         Phone
//                       </div>
//                       <div className="text-white font-semibold tracking-wide">
//                         +91 12345 67890
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex items-center p-4 rounded-xl hover:bg-white/5 transition">
//                     <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mr-4">
//                       <FaEnvelope className="text-purple-400 text-xl" />
//                     </div>
//                     <div>
//                       <div className="text-gray-400 text-sm font-medium tracking-wide">
//                         Email
//                       </div>
//                       <div className="text-white font-semibold tracking-wide">
//                         hello@nexve-core.com
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex items-center p-4 rounded-xl hover:bg-white/5 transition">
//                     <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mr-4">
//                       <FaWhatsapp className="text-green-400 text-xl" />
//                     </div>
//                     <div>
//                       <div className="text-gray-400 text-sm font-medium tracking-wide">
//                         WhatsApp
//                       </div>
//                       <div className="text-white font-semibold tracking-wide">
//                         +91 12345 67890
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm p-8 rounded-2xl border border-blue-500/30">
//                 <h3 className="text-2xl font-bold text-white mb-4 tracking-tight font-heading">
//                   What Happens Next?
//                 </h3>
//                 <div className="space-y-4">
//                   <div className="flex items-start">
//                     <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-3 flex-shrink-0 font-heading">
//                       1
//                     </div>
//                     <div>
//                       <h4 className="text-white font-semibold tracking-tight font-heading">
//                         Initial Consultation
//                       </h4>
//                       <p className="text-gray-400 text-sm font-light tracking-wide">
//                         We'll discuss your vision in detail
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-start">
//                     <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3 flex-shrink-0 font-heading">
//                       2
//                     </div>
//                     <div>
//                       <h4 className="text-white font-semibold tracking-tight font-heading">
//                         Custom Proposal
//                       </h4>
//                       <p className="text-gray-400 text-sm font-light tracking-wide">
//                         Detailed plan with timeline & pricing
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-start">
//                     <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold mr-3 flex-shrink-0 font-heading">
//                       3
//                     </div>
//                     <div>
//                       <h4 className="text-white font-semibold tracking-tight font-heading">
//                         Bring It To Life
//                       </h4>
//                       <p className="text-gray-400 text-sm font-light tracking-wide">
//                         Watch your project come alive
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="mt-6 text-center text-gray-400 text-sm font-medium tracking-wide">
//                   ⚡ Usually responds within 2 hours
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="relative border-t border-white/10 py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//             <div>
//               <div className="flex items-center space-x-2 mb-4">
//                 <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//                   <FaCode className="text-white text-xl" />
//                 </div>
//                 <div>
//                   <span className="text-xl font-bold text-white tracking-tight font-heading">
//                     Nexve Core
//                   </span>
//                   <p className="text-[10px] text-gray-400 -mt-1 font-medium tracking-wide">
//                     Tech Solutions
//                   </p>
//                 </div>
//               </div>
//               <p className="text-gray-400 text-sm font-light tracking-wide">
//                 Creating digital excellence since 2019
//               </p>
//             </div>

//             <div>
//               <h4 className="text-white font-bold mb-4 tracking-tight font-heading">
//                 Quick Links
//               </h4>
//               <ul className="space-y-2 text-gray-400">
//                 <li>
//                   <button
//                     onClick={() => scrollToSection("home")}
//                     className="hover:text-white transition font-medium tracking-wide"
//                   >
//                     Home
//                   </button>
//                 </li>
//                 <li>
//                   <button
//                     onClick={() => scrollToSection("services")}
//                     className="hover:text-white transition font-medium tracking-wide"
//                   >
//                     Services
//                   </button>
//                 </li>
//                 <li>
//                   <button
//                     onClick={() => scrollToSection("work")}
//                     className="hover:text-white transition font-medium tracking-wide"
//                   >
//                     Work
//                   </button>
//                 </li>
//                 <li>
//                   <button
//                     onClick={() => scrollToSection("contact")}
//                     className="hover:text-white transition font-medium tracking-wide"
//                   >
//                     Contact
//                   </button>
//                 </li>
//               </ul>
//             </div>

//             <div>
//               <h4 className="text-white font-bold mb-4 tracking-tight font-heading">
//                 Services
//               </h4>
//               <ul className="space-y-2 text-gray-400">
//                 <li className="font-medium tracking-wide">Web Development</li>
//                 <li className="font-medium tracking-wide">Mobile Apps</li>
//                 <li className="font-medium tracking-wide">E-commerce</li>
//                 <li className="font-medium tracking-wide">UI/UX Design</li>
//                 <li className="font-medium tracking-wide">Cloud Solutions</li>
//                 <li className="font-medium tracking-wide">AI & Automation</li>
//               </ul>
//             </div>

//             <div>
//               <h4 className="text-white font-bold mb-4 tracking-tight font-heading">
//                 Follow Us
//               </h4>
//               <div className="flex space-x-4">
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all"
//                 >
//                   <FaLinkedin className="text-white text-xl" />
//                 </a>
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all"
//                 >
//                   <FaTwitter className="text-white text-xl" />
//                 </a>
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all"
//                 >
//                   <FaInstagram className="text-white text-xl" />
//                 </a>
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all"
//                 >
//                   <FaGithub className="text-white text-xl" />
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400 text-sm font-light tracking-wide">
//             <p>
//               &copy; 2024 Nexve Core. All rights reserved. | Built with ❤️ for
//               innovation
//             </p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default NexveCoreWebsite;





// src/App.jsx
import React from 'react';
import Home from './pages/home';
import './index.css'
import './styles/animations.css';

function App() {
  return <Home />;
}

export default App;