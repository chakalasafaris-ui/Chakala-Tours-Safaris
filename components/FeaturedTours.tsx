import React, { useState } from 'react';
import { FEATURED_TOURS } from '../constants';
import { Clock, Star, Map, ArrowDown, ArrowUp } from 'lucide-react';
import { TourPackage } from '../types';
import TourModal from './TourModal';
import { motion, AnimatePresence } from 'motion/react';

interface FeaturedToursProps {
  showAll: boolean;
  onToggleShowAll: (show: boolean) => void;
  onBookNow?: (destinationName: string) => void;
  onTourClick: (tour: TourPackage) => void;
}

const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative flex items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-stone-900 text-white text-[10px] rounded whitespace-nowrap z-20 pointer-events-none shadow-lg"
          >
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-stone-900" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FeaturedTours: React.FC<FeaturedToursProps> = ({ showAll, onToggleShowAll, onBookNow, onTourClick }) => {
  // Define the IDs of the initial tours to display
  const initialTourIds = [
    'gorilla-trek',
    'tanzania-zanzibar',
    'kenya-bush-beach'
  ];

  // Logic to determine which tours to show
  const displayedTours = showAll 
    ? FEATURED_TOURS 
    : FEATURED_TOURS.filter(tour => initialTourIds.includes(tour.id));

  // If for some reason filter misses (e.g. IDs changed), fallback to slice to ensure something shows
  const toursToRender = displayedTours.length > 0 ? displayedTours : FEATURED_TOURS.slice(0, 3);

  return (
    <section id="tours" className="py-20 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-white mb-4">Popular Safaris</h2>
            <div className="h-1 w-20 bg-safari-500 rounded-full mb-6"></div>
            <p className="text-stone-600 dark:text-stone-300 text-lg">
              Hand-picked packages combining the best lodges, expert guiding, and unforgettable wildlife encounters.
            </p>
          </div>
          
          {/* Desktop Toggle Button */}
          <button 
            onClick={() => onToggleShowAll(!showAll)}
            className="hidden md:flex items-center gap-2 px-6 py-3 border-2 border-safari-600 text-safari-700 dark:text-safari-500 font-semibold rounded hover:bg-safari-600 hover:text-white dark:hover:text-white transition-colors"
          >
            {showAll ? (
              <>
                Show Less <ArrowUp size={18} />
              </>
            ) : (
              <>
                View All Packages <ArrowDown size={18} />
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toursToRender.map((tour) => (
            <div key={tour.id} className="bg-white dark:bg-stone-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-stone-100 dark:border-stone-800 flex flex-col group animate-fade-in">
              <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => onTourClick(tour)}>
                <img 
                  src={tour.images[0]} 
                  alt={tour.title} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:-translate-y-2"
                />
                
                {tour.images[1] && (
                  <img 
                    src={tour.images[1]} 
                    alt={tour.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110 group-hover:translate-y-2"
                  />
                )}

                <div className="absolute top-4 right-4 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-stone-800 dark:text-stone-200 flex items-center gap-1 shadow-sm z-10">
                  <Tooltip text="Average traveler rating">
                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                  </Tooltip>
                  {tour.rating}
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-safari-600 dark:text-safari-500 text-xs font-bold uppercase tracking-wider mb-2">
                  <Tooltip text="Primary safari destination">
                    <Map size={14} />
                  </Tooltip>
                  {tour.location}
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-3">{tour.title}</h3>
                
                <div className="flex items-center text-stone-500 dark:text-stone-400 text-sm mb-6">
                  <Tooltip text="Total trip duration">
                    <Clock size={16} className="mr-2" />
                  </Tooltip>
                  {tour.duration}
                </div>

                <div className="mt-auto pt-6 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                  {tour.price ? (
                    <div>
                      <span className="text-xs text-stone-500 dark:text-stone-400 block">Starting from</span>
                      <span className="text-xl font-bold text-stone-900 dark:text-white">{tour.price}</span>
                      <span className="text-xs text-stone-500 dark:text-stone-400"> / person</span>
                    </div>
                  ) : (
                    <div>
                        <span className="text-sm font-semibold text-stone-400 dark:text-stone-500">Custom Quote</span>
                    </div>
                  )}
                  <button 
                    onClick={() => onTourClick(tour)}
                    className="px-4 py-2 bg-stone-900 dark:bg-stone-800 text-white text-sm font-medium rounded hover:bg-safari-600 dark:hover:bg-safari-600 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile Toggle Button */}
        <div className="mt-8 text-center md:hidden">
             <button 
                onClick={() => onToggleShowAll(!showAll)}
                className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-safari-600 text-safari-700 dark:text-safari-500 font-semibold rounded hover:bg-safari-600 hover:text-white dark:hover:text-white transition-colors w-full"
             >
                {showAll ? (
                  <>
                    Show Less <ArrowUp size={18} />
                  </>
                ) : (
                  <>
                    View All Packages <ArrowDown size={18} />
                  </>
                )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTours;