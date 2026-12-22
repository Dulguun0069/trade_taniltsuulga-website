import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/hooks/useContent';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const { content } = useContent();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'MN' : 'EN');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navItems = [
    { href: '#home', label: content?.nav.home || 'Home' },
    { href: '#about', label: content?.nav.about || 'About' },
    { href: '#services', label: content?.nav.services || 'Services' },
    { href: '#partners', label: content?.nav.partners || 'Partners' },
    { href: '#news', label: content?.nav.news || 'News' },
    { href: '#contact', label: content?.nav.contact || 'Contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 fade-in ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="#home" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.445a5.5 5.5 0 019.336 0c.312.57.332 1.138.332 1.445 0 .307-.02.875-.332 1.445a5.5 5.5 0 01-9.336 0c-.312-.57-.332-1.138-.332-1.445 0-.307.02-.875.332-1.445zM10 11a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
            </div>
            <span className={`text-xl font-bold ${
              isScrolled ? 'text-blue-900' : 'text-white'
            }`}>
              {content?.company.name || 'Trade Logistics'}
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`font-medium transition-colors hover:text-blue-600 ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={toggleLanguage}
              className={`px-3 py-1 rounded-md border-2 font-medium transition-all hover:bg-blue-600 hover:text-white ${
                isScrolled
                  ? 'border-blue-600 text-blue-600'
                  : 'border-white text-white hover:border-blue-600'
              }`}
            >
              {language}
            </button>
          </div>

          <div className="md:hidden">
            <button 
              onClick={toggleMobileMenu}
              className={`p-2 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-2 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                toggleLanguage();
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 text-blue-600 border-2 border-blue-600 rounded-md font-medium hover:bg-blue-600 hover:text-white"
            >
              {language}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}