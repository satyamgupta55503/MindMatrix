import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Globe } from 'lucide-react';
import { FaHackerrank } from "react-icons/fa";   // HackerRank icon import

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#timeline', label: 'Timeline' },
    { href: '#experience', label: 'Experience' },
    { href: '#education', label: 'Education' },
    { href: '#achievements', label: 'Achievements' },
    { href: '#projects', label: 'Projects' },
    { href: '#government', label: 'Government' },
    { href: '#contact', label: 'Contact' },
    { href: 'https://hackhubhero.blogspot.com/', label: 'Blog', external: true }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex justify-between items-center h-16">
          
          {/* Logo / Brand */}
          <a
            href="/"
            className={`text-xl font-bold text-indigo-700 tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-gray-900' : 'text-amber-400'
            }`}
            aria-label="Home"
          >
            MindMatrix
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 hover:bg-blue-600 hover:text-white ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="https://github.com" aria-label="GitHub"
              className={`transition-colors duration-300 hover:text-blue-600 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn"
              className={`transition-colors duration-300 hover:text-blue-600 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
              <Linkedin size={20} />
            </a>
            <a href="mailto:satyamgupta55503@gmail.com" aria-label="Email"
              className={`transition-colors duration-300 hover:text-blue-600 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
              <Mail size={20} />
            </a>
            <a href="https://hackhubhero.blogspot.com/" target="_blank" rel="noopener noreferrer" aria-label="My Blog"
              className={`transition-colors duration-300 hover:text-yellow-400 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
              <Globe size={20} />
            </a>
            <a href="https://www.hackerrank.com/profile/satyamgupta55503" target="_blank" rel="noopener noreferrer" aria-label="HackerRank"
              className={`transition-colors duration-300 hover:text-green-500 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
              <FaHackerrank size={22} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            className={`md:hidden inline-flex items-center justify-center p-2 rounded-md transition-colors duration-300 hover:bg-blue-600 hover:text-white ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden mt-2 bg-white/95 backdrop-blur-md rounded-lg shadow-lg px-2 pt-2 pb-3 space-y-1 sm:px-3"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:bg-blue-600 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex space-x-4 px-3 py-2">
              <a href="https://github.com" aria-label="GitHub" className="text-gray-700 hover:text-blue-600">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" className="text-gray-700 hover:text-blue-600">
                <Linkedin size={20} />
              </a>
              <a href="mailto:satyamgupta55503@gmail.com" aria-label="Email" className="text-gray-700 hover:text-blue-600">
                <Mail size={20} />
              </a>
              <a href="https://hackhubhero.blogspot.com/" target="_blank" rel="noopener noreferrer" aria-label="My Blog"
                 className="text-gray-700 hover:text-yellow-400">
                <Globe size={20} />
              </a>
              <a href="https://www.hackerrank.com/profile/satyamgupta55503" target="_blank" rel="noopener noreferrer" aria-label="HackerRank"
                 className="text-gray-700 hover:text-green-500">
                <FaHackerrank size={22} />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
