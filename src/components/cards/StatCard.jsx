// // src/components/cards/StatCard.jsx
// import React, { useState, useEffect, useRef } from 'react';
// import { getIconComponent } from '../../utils/iconMapper';

// export const StatCard = ({ stat, index }) => {
//   const Icon = getIconComponent(stat.icon);
//   const [count, setCount] = useState(0);
//   const [hasAnimated, setHasAnimated] = useState(false);
//   const ref = useRef(null);
  
//   const targetValue = parseInt(stat.value) || 0;
//   const isPercentage = stat.value.includes('%');
//   const isPlus = stat.value.includes('+');
//   const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ''));

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting && !hasAnimated && numericValue > 0) {
//           setHasAnimated(true);
//           let start = 0;
//           const duration = 2000;
//           const increment = numericValue / (duration / 16);
          
//           const timer = setInterval(() => {
//             start += increment;
//             if (start >= numericValue) {
//               setCount(numericValue);
//               clearInterval(timer);
//             } else {
//               setCount(Math.floor(start));
//             }
//           }, 16);
          
//           return () => clearInterval(timer);
//         }
//       },
//       { threshold: 0.5 }
//     );
    
//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, [hasAnimated, numericValue]);

//   const delayClass = `animation-delay-${(index % 3) * 200}`;

//   return (
//     <div ref={ref} className={`group text-center animate-fadeInUp ${delayClass}`}>
//       <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${stat.gradient} bg-opacity-10 mb-3 group-hover:scale-110 transition-transform duration-300`}>
//         <Icon className="text-3xl text-white" />
//       </div>
//       <div className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
//         {numericValue > 0 ? count : stat.value}
//       </div>
//       <div className="text-sm text-gray-400 font-medium tracking-wide mt-1">{stat.label}</div>
//       {stat.description && (
//         <p className="text-xs text-gray-500 mt-2">{stat.description}</p>
//       )}
//     </div>
//   );
// };








// src/components/cards/StatCard.jsx

import React, { useState, useEffect, useRef } from "react";
import { getIconComponent } from "../../utils/iconMapper";

export const StatCard = ({ stat, index }) => {
  const Icon = getIconComponent(stat.icon);

  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  const ref = useRef(null);

  // Extract numeric value
const numericValue = parseInt(stat.value.match(/\d+/)?.[0]) || 0;
  // Detect value types
  const isPercentage = stat.value.includes("%");
  const isPlus = stat.value.includes("+");
  const isSlash = stat.value.includes("/");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && !hasAnimated && numericValue > 0) {
          setHasAnimated(true);

          let start = 0;
          const duration = 2000;
          const increment = numericValue / (duration / 16);

          const timer = setInterval(() => {
            start += increment;

            if (start >= numericValue) {
              setCount(numericValue);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);

          return () => clearInterval(timer);
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated, numericValue]);

  // Animation delay class
  const delayClass = `animation-delay-${(index % 3) * 200}`;

  // Format animated value
  const renderValue = () => {
    if (numericValue <= 0) return stat.value;

    // Handle 24/7 type values
    if (isSlash) {
      const parts = stat.value.split("/");
      return `${count}/${parts[1]}`;
    }

    // Handle percentage values
    if (isPercentage) {
      return `${count}%`;
    }

    // Handle plus values
    if (isPlus) {
      return `${count}+`;
    }

    return count;
  };

  return (
    <div
      ref={ref}
      className={`group text-center animate-fadeInUp ${delayClass}`}
    >
      {/* Icon */}
      <div
        className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${stat.gradient} bg-opacity-10 mb-3 group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon className="text-3xl text-white" />
      </div>

      {/* Stat Value */}
      <div className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
        {renderValue()}
      </div>

      {/* Label */}
      <div className="text-sm text-gray-400 font-medium tracking-wide mt-1">
        {stat.label}
      </div>

      {/* Description */}
      {stat.description && (
        <p className="text-xs text-gray-500 mt-2">
          {stat.description}
        </p>
      )}
    </div>
  );
};