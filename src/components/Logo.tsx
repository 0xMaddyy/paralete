import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Circle */}
      <div className={`${sizeClasses[size]} relative`}>
        <div className="w-full h-full rounded-full border-2 border-navy-300 bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center shadow-lg">
          {/* Central Figure with Wings and Scales */}
          <div className="relative w-6 h-6">
            {/* Wings */}
            <div className="absolute -left-1 top-1 w-2 h-3 bg-navy-300 rounded-sm transform -rotate-12"></div>
            <div className="absolute -right-1 top-1 w-2 h-3 bg-navy-300 rounded-sm transform rotate-12"></div>
            
            {/* Central Body */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-2 bg-navy-300 rounded-full"></div>
            
            {/* Head */}
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 w-1 h-1 bg-navy-300 rounded-full"></div>
            
            {/* Scales of Justice */}
            <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2">
              <div className="w-1 h-1 bg-navy-300 rounded-full"></div>
              <div className="absolute -left-1 top-0 w-0.5 h-0.5 bg-navy-300 rounded-full"></div>
              <div className="absolute -right-1 top-0 w-0.5 h-0.5 bg-navy-300 rounded-full"></div>
            </div>
          </div>
          
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 rounded-full opacity-20">
            <div className="w-full h-full relative">
              <div className="absolute top-1/4 left-1/4 w-0.5 h-0.5 bg-navy-300 rounded-full"></div>
              <div className="absolute top-1/4 right-1/4 w-0.5 h-0.5 bg-navy-300 rounded-full"></div>
              <div className="absolute bottom-1/4 left-1/4 w-0.5 h-0.5 bg-navy-300 rounded-full"></div>
              <div className="absolute bottom-1/4 right-1/4 w-0.5 h-0.5 bg-navy-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Text */}
      <div className="flex flex-col">
        <span className="font-serif font-semibold text-navy-900 text-lg leading-tight">
          PARALETE
        </span>
        <span className="font-sans text-xs text-navy-600 uppercase tracking-wider">
          INTERNATIONAL
        </span>
      </div>
    </div>
  );
};
