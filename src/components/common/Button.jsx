// src/components/common/Button.jsx
import React from 'react';
import { getIconComponent } from '../../utils/iconMapper';

export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  icon,
  iconPosition = 'left',
  className = '',
  disabled = false,
  type = 'button',
  fullWidth = false,
  loading = false
}) => {
  const Icon = icon ? getIconComponent(icon) : null;
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white hover:shadow-[0_0_60px_rgba(59,130,246,0.5)]',
    secondary: 'bg-white/10 backdrop-blur-md border-2 border-white/20 text-white hover:bg-white hover:text-slate-900',
    outline: 'border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white',
    ghost: 'text-gray-300 hover:text-white hover:bg-white/10',
    danger: 'bg-gradient-to-r from-red-500 to-rose-500 text-white hover:shadow-[0_0_60px_rgba(239,68,68,0.5)]'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-xl',
    md: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-2xl',
    xl: 'px-10 py-5 text-xl rounded-2xl'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`group relative font-bold transition-all duration-500 transform hover:scale-105 overflow-hidden tracking-wide disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
    >
      {variant === 'primary' && !disabled && (
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      )}
      <span className={`relative flex items-center justify-center ${iconPosition === 'right' ? 'flex-row-reverse' : ''}`}>
        {loading ? (
          <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : (
          Icon && <Icon className={`text-xl ${iconPosition === 'left' ? 'mr-2' : 'ml-2'} ${iconPosition === 'right' ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'} transition-transform duration-300`} />
        )}
        {children}
      </span>
    </button>
  );
};