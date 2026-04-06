import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, ChevronDown, Sun, Moon } from 'lucide-react';
import { DESTINATIONS, FEATURED_TOURS } from '../constants';
import { Destination, TourPackage } from '../types';
import { scrollToElement } from '../services/scrollService';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onBookNow?: () => void;
  onDestinationClick?: (destination: Destination) => void;
  onTourClick?: (tour: TourPackage) => void;
}

const Header: React.FC<HeaderProps> = ({ onBookNow, onDestinationClick, onTourClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false);
  const [isMobileDestinationsOpen, setIsMobileDestinationsOpen] = useState(false);
  const [isToursOpen, setIsToursOpen] = useState(false);
  const [isMobileToursOpen, setIsMobileToursOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    const handleClickOutside = () => {
      setIsDestinationsOpen(false);
      setIsToursOpen(false);
      setIsServicesOpen(false);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('click', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Safari Packages', href: '#tours' },
    { name: 'Plan Trip', href: '#planner' },
    { name: 'Our Team', href: '#team' },
    { name: 'Services', href: '#services' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const services = [
    { name: 'Chimpanzee Trekking', href: '#services' },
    { name: 'Gorilla Trekking', href: '#services' },
    { name: 'Beach Holidays', href: '#services' },
    { name: 'City Tours', href: '#services' },
    { name: 'Equipment Rentals', href: '#services' },
    { name: 'Holidays & Weekend Getaways', href: '#services' },
    { name: 'Honeymoon Safaris', href: 'https://wa.me/256771908197?text=Hello!%20I%20am%20interested%20in%20booking%20a%20honeymoon%20safari.' },
    { name: 'Car Hire & Rental', href: 'https://wa.me/256771908197?text=Hello!%20I%20am%20interested%20in%20hiring%20a%20car.' },
    { name: 'Hotel & Flight Booking', href: 'mailto:chakalasafaris@gmail.com?subject=Hotel and Flight Booking Inquiry' },
    { name: 'Booking & Reservations', href: 'https://mail.google.com/mail/u/0/#inbox' },
    { name: 'Inbound Air Ticketing', href: 'https://mail.google.com/mail/u/0/#inbox' },
    { name: 'Travel Consultation', href: 'https://wa.me/256771908197?text=Hello!%20I%20would%20like%20to%20chat%20with%20you%20about%20a%20travel%20consultation.' },
    { name: 'Airport Pickups & Drop offs', href: 'https://wa.me/256771908197?text=Hello!%20I%20am%20interested%20in%20booking%20an%20airport%20pickup.' },
  ];

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    setIsMobileMenuOpen(false);
    setIsMobileDestinationsOpen(false);
    setIsMobileToursOpen(false);
    setIsMobileServicesOpen(false);
    if (href.startsWith('#')) {
      e.preventDefault();
      scrollToElement(href, 80);
    }
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen 
          ? 'bg-white/95 dark:bg-stone-900/95 backdrop-blur-md shadow-md py-2 md:py-3 text-stone-900 dark:text-stone-100' 
          : 'bg-transparent py-4 md:py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex-shrink-0">
            <img 
              src="https://lh3.googleusercontent.com/d/1QBNwxExXX7kg5eVgC0zD-qTEmkUB0Uxy" 
              alt="Chakala Tours and Safaris" 
              className={`w-auto object-contain transition-all duration-300 ${
                isScrolled || isMobileMenuOpen ? 'h-16 md:h-20' : 'h-20 md:h-24'
              }`}
            />
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            link.name === 'Destinations' ? (
              <div 
                key={link.name}
                className="relative group"
              >
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsDestinationsOpen(!isDestinationsOpen);
                    setIsToursOpen(false);
                    setIsServicesOpen(false);
                  }}
                  className={`text-sm font-medium hover:text-safari-500 transition-colors flex items-center gap-1 ${isScrolled || isMobileMenuOpen ? 'text-stone-700' : 'text-white/90'}`}
                >
                  {link.name}
                  <ChevronDown size={14} className={`transition-transform duration-300 ${isDestinationsOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Dropdown Menu */}
                <div 
                  className={`absolute top-full left-0 w-56 pt-4 transition-all duration-300 ${
                    isDestinationsOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                  }`}
                >
                  <div className="bg-white dark:bg-stone-900 rounded-xl shadow-xl border border-stone-100 dark:border-stone-800 overflow-hidden">
                    {DESTINATIONS.map((dest) => (
                      <button
                        key={dest.id}
                        onClick={() => {
                          onDestinationClick?.(dest);
                          setIsDestinationsOpen(false);
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full text-left px-5 py-3 text-sm text-stone-700 dark:text-stone-300 hover:bg-safari-50 dark:hover:bg-stone-800 hover:text-safari-600 dark:hover:text-safari-400 transition-colors border-b border-stone-50 dark:border-stone-800/50 last:border-0"
                      >
                        {dest.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : link.name === 'Safari Packages' ? (
              <div 
                key={link.name}
                className="relative group"
              >
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsToursOpen(!isToursOpen);
                    setIsDestinationsOpen(false);
                    setIsServicesOpen(false);
                  }}
                  className={`text-sm font-medium hover:text-safari-500 transition-colors flex items-center gap-1 ${isScrolled || isMobileMenuOpen ? 'text-stone-700' : 'text-white/90'}`}
                >
                  {link.name}
                  <ChevronDown size={14} className={`transition-transform duration-300 ${isToursOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Dropdown Menu */}
                <div 
                  className={`absolute top-full left-0 w-72 pt-4 transition-all duration-300 ${
                    isToursOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                  }`}
                >
                  <div className="bg-white dark:bg-stone-900 rounded-xl shadow-xl border border-stone-100 dark:border-stone-800 overflow-hidden">
                    {FEATURED_TOURS.map((tour) => (
                      <button
                        key={tour.id}
                        onClick={() => {
                          onTourClick?.(tour);
                          setIsToursOpen(false);
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full text-left px-5 py-3 text-sm text-stone-700 dark:text-stone-300 hover:bg-safari-50 dark:hover:bg-stone-800 hover:text-safari-600 dark:hover:text-safari-400 transition-colors border-b border-stone-50 dark:border-stone-800/50 last:border-0"
                      >
                        {tour.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : link.name === 'Services' ? (
              <div 
                key={link.name}
                className="relative group"
              >
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsServicesOpen(!isServicesOpen);
                    setIsDestinationsOpen(false);
                    setIsToursOpen(false);
                  }}
                  className={`text-sm font-medium hover:text-safari-500 transition-colors flex items-center gap-1 ${isScrolled || isMobileMenuOpen ? 'text-stone-700' : 'text-white/90'}`}
                >
                  {link.name}
                  <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Dropdown Menu */}
                <div 
                  className={`absolute top-full left-0 w-64 pt-4 transition-all duration-300 ${
                    isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                  }`}
                >
                  <div className="bg-white dark:bg-stone-900 rounded-xl shadow-xl border border-stone-100 dark:border-stone-800 overflow-hidden max-h-[70vh] overflow-y-auto custom-scrollbar">
                    {services.map((service) => (
                      service.href.startsWith('http') || service.href.startsWith('mailto') ? (
                        <a
                          key={service.name}
                          href={service.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full text-left px-5 py-3 text-sm text-stone-700 dark:text-stone-300 hover:bg-safari-50 dark:hover:bg-stone-800 hover:text-safari-600 dark:hover:text-safari-400 transition-colors border-b border-stone-50 dark:border-stone-800/50 last:border-0"
                        >
                          {service.name}
                        </a>
                      ) : (
                        <button
                          key={service.name}
                          onClick={(e) => {
                            handleNavClick(e, service.href);
                            setIsServicesOpen(false);
                          }}
                          className="w-full text-left px-5 py-3 text-sm text-stone-700 dark:text-stone-300 hover:bg-safari-50 dark:hover:bg-stone-800 hover:text-safari-600 dark:hover:text-safari-400 transition-colors border-b border-stone-50 dark:border-stone-800/50 last:border-0"
                        >
                          {service.name}
                        </button>
                      )
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium hover:text-safari-500 transition-colors ${isScrolled || isMobileMenuOpen ? 'text-stone-700' : 'text-white/90'}`}
              >
                {link.name}
              </a>
            )
          ))}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${
              isScrolled || isMobileMenuOpen
                ? 'text-stone-700 hover:bg-stone-100'
                : 'text-white/90 hover:bg-white/20'
            }`}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button 
            onClick={() => {
              setIsMobileMenuOpen(false);
              onBookNow && onBookNow();
            }}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all transform hover:scale-105 ${
              isScrolled || isMobileMenuOpen
                ? 'bg-safari-600 text-white hover:bg-safari-700' 
                : 'bg-white text-safari-900 hover:bg-stone-100'
            }`}
          >
            Book Now
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 -mr-2 rounded-md focus:outline-none transition-colors"
          onClick={() => {
            setIsMobileMenuOpen(!isMobileMenuOpen);
            if (!isMobileMenuOpen) {
              setIsMobileDestinationsOpen(false);
              setIsMobileToursOpen(false);
              setIsMobileServicesOpen(false);
            }
          }}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled || isMobileMenuOpen ? 'text-stone-900' : 'text-white'} size={28} />
          ) : (
            <Menu className={isScrolled || isMobileMenuOpen ? 'text-stone-900' : 'text-white'} size={28} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white dark:bg-stone-950 shadow-xl absolute top-full left-0 w-full overflow-hidden border-t border-stone-100 dark:border-stone-800"
          >
            <div className="px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto custom-scrollbar">
              {navLinks.map((link) => (
                link.name === 'Destinations' ? (
                  <div key={link.name} className="space-y-1">
                    <button 
                      className="w-full flex justify-between items-center px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-safari-50 dark:hover:bg-stone-900 hover:text-safari-600 dark:hover:text-safari-400 rounded-md transition-colors"
                      onClick={() => {
                        setIsMobileDestinationsOpen(!isMobileDestinationsOpen);
                        setIsMobileToursOpen(false);
                        setIsMobileServicesOpen(false);
                      }}
                    >
                      {link.name}
                      <ChevronDown size={18} className={`transition-transform duration-300 ${isMobileDestinationsOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {isMobileDestinationsOpen && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 py-1 space-y-1">
                            {DESTINATIONS.map((dest) => (
                              <button
                                key={dest.id}
                                className="w-full text-left px-3 py-2.5 text-sm text-stone-600 dark:text-stone-400 hover:text-safari-600 dark:hover:text-safari-400 hover:bg-safari-50 dark:hover:bg-stone-900 rounded-md transition-colors"
                                onClick={() => {
                                  onDestinationClick?.(dest);
                                  setIsMobileMenuOpen(false);
                                  setIsMobileDestinationsOpen(false);
                                }}
                              >
                                {dest.name}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : link.name === 'Safari Packages' ? (
                  <div key={link.name} className="space-y-1">
                    <button 
                      className="w-full flex justify-between items-center px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-safari-50 dark:hover:bg-stone-900 hover:text-safari-600 dark:hover:text-safari-400 rounded-md transition-colors"
                      onClick={() => {
                        setIsMobileToursOpen(!isMobileToursOpen);
                        setIsMobileDestinationsOpen(false);
                        setIsMobileServicesOpen(false);
                      }}
                    >
                      {link.name}
                      <ChevronDown size={18} className={`transition-transform duration-300 ${isMobileToursOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {isMobileToursOpen && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 py-1 space-y-1">
                            {FEATURED_TOURS.map((tour) => (
                              <button
                                key={tour.id}
                                className="w-full text-left px-3 py-2.5 text-sm text-stone-600 dark:text-stone-400 hover:text-safari-600 dark:hover:text-safari-400 hover:bg-safari-50 dark:hover:bg-stone-900 rounded-md transition-colors"
                                onClick={() => {
                                  onTourClick?.(tour);
                                  setIsMobileMenuOpen(false);
                                  setIsMobileToursOpen(false);
                                }}
                              >
                                {tour.title}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : link.name === 'Services' ? (
                  <div key={link.name} className="space-y-1">
                    <button 
                      className="w-full flex justify-between items-center px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-safari-50 dark:hover:bg-stone-900 hover:text-safari-600 dark:hover:text-safari-400 rounded-md transition-colors"
                      onClick={() => {
                        setIsMobileServicesOpen(!isMobileServicesOpen);
                        setIsMobileDestinationsOpen(false);
                        setIsMobileToursOpen(false);
                      }}
                    >
                      {link.name}
                      <ChevronDown size={18} className={`transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {isMobileServicesOpen && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 py-1 space-y-1">
                            {services.map((service) => (
                              service.href.startsWith('http') || service.href.startsWith('mailto') ? (
                                <a
                                  key={service.name}
                                  href={service.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block w-full text-left px-3 py-2.5 text-sm text-stone-600 dark:text-stone-400 hover:text-safari-600 dark:hover:text-safari-400 hover:bg-safari-50 dark:hover:bg-stone-900 rounded-md transition-colors"
                                >
                                  {service.name}
                                </a>
                              ) : (
                                <button
                                  key={service.name}
                                  className="w-full text-left px-3 py-2.5 text-sm text-stone-600 dark:text-stone-400 hover:text-safari-600 dark:hover:text-safari-400 hover:bg-safari-50 dark:hover:bg-stone-900 rounded-md transition-colors"
                                  onClick={(e) => {
                                    handleNavClick(e, service.href);
                                    setIsMobileServicesOpen(false);
                                    setIsMobileMenuOpen(false);
                                  }}
                                >
                                  {service.name}
                                </button>
                              )
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a 
                    key={link.name} 
                    href={link.href}
                    className="block px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-safari-50 dark:hover:bg-stone-900 hover:text-safari-600 dark:hover:text-safari-400 rounded-md transition-colors"
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.name}
                  </a>
                )
              ))}
              <div className="flex items-center justify-between px-3 py-3 border-t border-stone-100 dark:border-stone-800 mt-2">
                <span className="text-base font-medium text-stone-700 dark:text-stone-300">Theme</span>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
              </div>
              <div className="pt-4 mt-2 border-t border-stone-100 dark:border-stone-800">
                 <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookNow && onBookNow();
                  }}
                  className="block w-full text-center px-4 py-3.5 bg-safari-600 text-white font-semibold rounded-md hover:bg-safari-700 transition-colors shadow-sm"
                >
                  Book Your Adventure
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
