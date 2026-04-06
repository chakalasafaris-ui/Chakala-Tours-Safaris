import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import ScrollArrow from './ScrollArrow';
import { scrollToElement } from '../services/scrollService';

const heroImages = [
  'https://lh3.googleusercontent.com/d/1Lr_yAHIZp7mZGEOZbai7Xj1PYbtfoTTo', // Original
  'https://lh3.googleusercontent.com/d/1ARtMp30LULVk-MNAqYn1BGGVNODu0AFK',
  'https://lh3.googleusercontent.com/d/115iLt7SMu_QybJvmMFzqHIyAxijLPOdL',
  'https://lh3.googleusercontent.com/d/1BwH5gxUI55AslPrJ4ILkhSuXmibuk8va',
  'https://lh3.googleusercontent.com/d/11VSKBZuy9RxwgeUGTwRriKEnBzTChPOT',
  'https://lh3.googleusercontent.com/d/12nUXGNltvVfxuhbfyAJPdPijFkO30Pkf'
];

const Hero: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  const handleScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    scrollToElement(href, 80);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-stone-900">
      {/* Background Images with Overlay */}
      {heroImages.map((img, index) => (
        <motion.div 
          key={index}
          style={{ y }}
          className={`absolute -inset-y-[300px] inset-x-0 z-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={img} 
            alt={`Safari Landscape ${index + 1}`} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <a 
          href="#licenses" 
          onClick={(e) => handleScroll(e, '#licenses')}
          className="inline-flex items-center justify-center py-2 px-4 rounded-full bg-white/10 backdrop-blur-md text-stone-100 text-[10px] sm:text-xs font-bold tracking-[0.2em] mb-8 border border-white/20 hover:bg-safari-600/40 hover:border-safari-500/50 transition-all duration-300 cursor-pointer uppercase group"
        >
          <span className="group-hover:scale-105 transition-transform">LICENSED TOUR OPERATOR</span>
        </a>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
          Experience the <span className="text-safari-400 italic">Heart</span> <br /> of East Africa
        </h1>
        <p className="text-lg sm:text-xl text-stone-200 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          Discover expertly crafted natural, cultural, and wildlife journeys across Kenya, Tanzania, Uganda, and Rwanda. Your adventure begins here.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#tours" 
            onClick={(e) => handleScroll(e, '#tours')}
            className="px-8 py-4 bg-safari-600 text-white rounded-md font-semibold text-lg hover:bg-safari-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Explore Safaris
          </a>
          <a 
            href="#planner" 
            onClick={(e) => handleScroll(e, '#planner')}
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-safari-500 border border-white/40 rounded-md font-semibold text-lg hover:bg-white/20 transition-colors"
          >
            Plan Trip
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <ScrollArrow 
        targetId="#features" 
        colorClass="text-white/70" 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2" 
      />
    </div>
  );
};

export default Hero;