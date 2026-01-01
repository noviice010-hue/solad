
import React, { useState } from 'react';
import { COMPANY_NAME, CAC_REG, ADDRESS, PHONE_NUMBERS, EMAIL_ADDRESSES } from '../constants';
import { Page } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About Us', value: 'about' },
    { label: 'Products', value: 'products' },
    { label: 'Industries', value: 'industries' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer"
              onClick={() => setCurrentPage('home')}
            >
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center mr-3 shadow-md">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-blue-900 leading-tight">SOLAG ALLIED</h1>
                <p className="text-xs text-blue-700 tracking-widest font-semibold uppercase">Chemicals Limited</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => {
                    setCurrentPage(item.value);
                    window.scrollTo(0, 0);
                  }}
                  className={`text-sm font-medium transition-colors hover:text-blue-700 ${
                    currentPage === item.value ? 'text-blue-900 border-b-2 border-blue-900' : 'text-gray-500'
                  } pb-1`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Header CTA */}
            <div className="hidden md:block">
              <button 
                onClick={() => setCurrentPage('contact')}
                className="bg-blue-900 text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-blue-800 transition-all shadow-sm"
              >
                Request a Quote
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-500 hover:text-blue-900"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b absolute w-full shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => {
                    setCurrentPage(item.value);
                    setIsMenuOpen(false);
                    window.scrollTo(0, 0);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-gray-50"
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => {
                  setCurrentPage('contact');
                  setIsMenuOpen(false);
                }}
                className="w-full mt-4 bg-blue-900 text-white px-3 py-3 rounded-md text-base font-semibold"
              >
                Request a Quote
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center mr-2">
                <span className="text-white font-bold">S</span>
              </div>
              <h3 className="text-lg font-bold">SOLAG ALLIED</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              A reliable leader in chemical importation and distribution across Nigeria since 2017. Dedicated to quality, compliance, and industrial excellence.
            </p>
            <p className="text-xs text-gray-500 font-semibold tracking-wider">
              REG: {CAC_REG}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-blue-600 pl-3">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => setCurrentPage('products')} className="hover:text-white transition-colors">Products</button></li>
              <li><button onClick={() => setCurrentPage('industries')} className="hover:text-white transition-colors">Industries Served</button></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-blue-600 pl-3">Get in Touch</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <p className="flex items-start">
                <span className="mr-3 mt-1">📍</span>
                {ADDRESS}
              </p>
              <div className="space-y-1">
                {PHONE_NUMBERS.map(num => (
                  <p key={num} className="flex items-center">
                    <span className="mr-3">📞</span>
                    {num}
                  </p>
                ))}
              </div>
              <div className="space-y-1">
                {EMAIL_ADDRESSES.map(email => (
                  <p key={email} className="flex items-center">
                    <span className="mr-3">✉️</span>
                    {email}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter/Trust */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-blue-600 pl-3">Quality Assurance</h4>
            <p className="text-sm text-gray-400 mb-4">
              All our chemicals are sourced from globally certified manufacturers and undergo rigorous quality checks.
            </p>
            <div className="flex space-x-2">
              <div className="h-12 w-24 bg-white/5 rounded border border-white/10 flex items-center justify-center grayscale hover:grayscale-0 transition-all">
                <span className="text-[10px] font-bold text-center">SON CERTIFIED</span>
              </div>
              <div className="h-12 w-24 bg-white/5 rounded border border-white/10 flex items-center justify-center grayscale hover:grayscale-0 transition-all">
                <span className="text-[10px] font-bold text-center">NAFDAC COMPLIANT</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved. Registered in Nigeria {CAC_REG}.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
