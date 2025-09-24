import React from 'react';
import Image from 'next/image';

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
      {/* Logo Image */}
      <div className={`${sizeClasses[size]} relative`}>
        <Image
          src="/assets/images/logo.png"
          alt="Paralete International Logo"
          width={64}
          height={64}
          className="w-full h-full object-contain"
          priority
        />
      </div>
      
      {/* Text */}
      <div className="flex flex-col">
        <span className="font-serif font-semibold text-navy-600 text-lg leading-tight">
          PARALETE
        </span>
        <span className="font-sans text-xs text-navy-600 uppercase tracking-wider">
          INTERNATIONAL
        </span>
      </div>
    </div>
  );
};
