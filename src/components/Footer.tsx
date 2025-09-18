import React from 'react';
import Link from 'next/link';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <Logo className="mb-4" />
            <p className="text-navy-200 text-sm leading-relaxed max-w-md">
              Connecting ambitious, multilingual paralegals with leading international firms. 
              Our candidates are certified in the latest AI legal tools and vetted through 
              rigorous assessments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/employers" className="text-navy-200 hover:text-white text-sm transition-colors">
                  For Employers
                </Link>
              </li>
              <li>
                <Link href="/paralegals" className="text-navy-200 hover:text-white text-sm transition-colors">
                  For Paralegals
                </Link>
              </li>
              <li>
                <Link href="/academy" className="text-navy-200 hover:text-white text-sm transition-colors">
                  Academy
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-navy-200 hover:text-white text-sm transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-navy-200">
              <li>London, UK</li>
              <li>New York, USA</li>
              <li>Dubai, UAE</li>
              <li>Hong Kong</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-navy-300 text-sm">
              © 2024 Paralete International. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-navy-300 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-navy-300 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
