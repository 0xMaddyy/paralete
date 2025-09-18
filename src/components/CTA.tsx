import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CTAProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href: string;
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
}

export const CTA: React.FC<CTAProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className = '',
  showArrow = false,
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-electric-600 hover:bg-electric-700 text-white focus:ring-electric-500 shadow-sm hover:shadow-md',
    secondary: 'bg-navy-600 hover:bg-navy-700 text-white focus:ring-navy-500 shadow-sm hover:shadow-md',
    outline: 'border-2 border-electric-600 text-electric-600 hover:bg-electric-600 hover:text-white focus:ring-electric-500',
  };

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <Link href={href} className={classes}>
      {children}
      {showArrow && (
        <ArrowRight className="ml-2 h-4 w-4" />
      )}
    </Link>
  );
};
