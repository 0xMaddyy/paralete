'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Employers', href: '/employers' },
    { name: 'Paralegals', href: '/paralegals' },
    { name: 'Academy', href: '/academy' },
    { name: 'About', href: '/about' },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-navy-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-navy-700 hover:text-electric-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/paralegals"
              className="text-navy-700 hover:text-electric-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
            >
              Submit CV
            </Link>
            <Link
              href="/employers"
              className="bg-electric-600 hover:bg-electric-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Hire Talent
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-navy-700 hover:text-electric-600 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-navy-100">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-navy-700 hover:text-electric-600 block px-3 py-2 text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <Link
                  href="/paralegals"
                  className="text-navy-700 hover:text-electric-600 block px-3 py-2 text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Submit CV
                </Link>
                <Link
                  href="/employers"
                  className="bg-electric-600 hover:bg-electric-700 text-white block px-3 py-2 rounded-md text-base font-medium mx-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Hire Talent
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
