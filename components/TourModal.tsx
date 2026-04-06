import React, { useState, useEffect } from 'react';
import { X, Clock, MapPin, CheckCircle, XCircle, Calendar, ShieldAlert, Sparkles, Heart } from 'lucide-react';
import { TourPackage } from '../types';

interface TourModalProps {
  tour: TourPackage;
  onClose: () => void;
  onBookNow?: (destinationName: string) => void;
}

const TourModal: React.FC<TourModalProps> = ({ tour, onClose, onBookNow }) => {
  const [scrollAmount, setScrollAmount] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('safari_wishlist_tours') || '[]');
    setIsWishlisted(wishlist.includes(tour.id));
  }, [tour.id]);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    const wishlist = JSON.parse(localStorage.getItem('safari_wishlist_tours') || '[]');
    let newWishlist;
    if (isWishlisted) {
      newWishlist = wishlist.filter((id: string) => id !== tour.id);
    } else {
      newWishlist = [...wishlist, tour.id];
    }
    localStorage.setItem('safari_wishlist_tours', JSON.stringify(newWishlist));
    setIsWishlisted(!isWishlisted);
  };
  
  if (!tour.detailedItinerary) return null;

  const { detailedItinerary } = tour;

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollAmount(e.currentTarget.scrollTop);
  };

  // Calculate dynamic header values
  const maxHeaderHeight = 256; // sm:h-64
  const minHeaderHeight = 80;
  const shrinkThreshold = 150;
  
  const headerHeight = Math.max(minHeaderHeight, maxHeaderHeight - scrollAmount);
  const opacity = Math.max(0, 1 - (scrollAmount / shrinkThreshold));
  const titleScale = Math.max(0.7, 1 - (scrollAmount / (shrinkThreshold * 2)));
  const titleTranslateY = Math.min(0, -scrollAmount * 0.2);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-stone-900/90 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      <div className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-fade-in-up">
        {/* Header */}
        <div 
          className="relative flex-shrink-0 overflow-hidden transition-all duration-75 ease-out"
          style={{ height: `${headerHeight}px` }}
        >
          <img 
            src={tour.images[0]} 
            alt={tour.title} 
            className="w-full h-full object-cover"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
          >
            <X size={24} />
          </button>
          
          <button 
            onClick={toggleWishlist}
            className={`absolute top-4 right-16 z-30 p-2 rounded-full transition-colors backdrop-blur-md ${isWishlisted ? 'bg-red-500/80 hover:bg-red-600/80 text-white' : 'bg-black/20 hover:bg-black/40 text-white'}`}
            title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
          >
            <Heart size={24} className={isWishlisted ? "fill-white" : ""} />
          </button>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10"></div>
          
          <div 
            className="absolute bottom-6 left-6 sm:left-10 text-white z-20 transition-all duration-75 ease-out origin-left"
            style={{ 
              opacity: opacity,
              transform: `translateY(${titleTranslateY}px) scale(${titleScale})`
            }}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-2">{tour.title}</h2>
            <div className="flex flex-wrap items-center gap-4 text-stone-300 text-sm sm:text-base">
                <div className="flex items-center gap-1.5">
                    <MapPin size={18} className="text-safari-500" />
                    <span>{tour.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Clock size={18} className="text-safari-500" />
                    <span>{tour.duration}</span>
                </div>
            </div>
            {detailedItinerary.subtitle && (
                <p className="mt-2 text-stone-200 font-medium italic">{detailedItinerary.subtitle}</p>
            )}
          </div>

          {/* Compact Title (shown when shrunk) */}
          <div 
            className="absolute inset-x-0 bottom-0 h-20 flex items-center px-6 sm:px-10 text-white z-20 pointer-events-none transition-opacity duration-300"
            style={{ opacity: 1 - opacity }}
          >
            <h2 className="text-xl font-serif font-bold truncate pr-12">{tour.title}</h2>
          </div>
        </div>

        {/* Content */}
        <div 
            className="flex-1 overflow-y-auto custom-scrollbar bg-stone-50 p-6 sm:p-10"
            onScroll={handleScroll}
        >
            
            {/* Itinerary Timeline */}
            <div className="mb-10">
                <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6 flex items-center gap-2">
                    <Calendar className="text-safari-600" /> Itinerary
                </h3>
                <div className="relative border-l-2 border-safari-200 ml-3 space-y-8">
                    {detailedItinerary.days.map((day, idx) => (
                        <div key={idx} className="pl-8 relative group">
                            {/* Dot */}
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-safari-500 group-hover:scale-125 transition-transform"></div>
                            
                            <h4 className="text-lg font-bold text-stone-900 mb-1">
                                <span className="text-safari-600 uppercase tracking-wide text-sm block mb-1">{day.day}</span>
                                {day.title}
                            </h4>
                            
                            <ul className="space-y-2 mb-3">
                                {day.activities.map((activity, aIdx) => (
                                    <li key={aIdx} className="text-stone-600 text-sm flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-1.5 flex-shrink-0"></span>
                                        {activity}
                                    </li>
                                ))}
                            </ul>

                            {day.accommodation && (
                                <div className="text-xs font-semibold text-stone-500 bg-stone-100 inline-block px-3 py-1 rounded-full border border-stone-200">
                                    Accommodation: {day.accommodation}
                                </div>
                            )}

                            {day.note && (
                                <div className="mt-3 text-xs bg-amber-50 text-amber-800 p-3 rounded-lg border border-amber-100 flex items-start gap-2">
                                    <ShieldAlert size={14} className="mt-0.5 flex-shrink-0" />
                                    {day.note}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Highlights (if present) */}
            {detailedItinerary.highlights && detailedItinerary.highlights.length > 0 && (
                <div className="mb-10 bg-safari-50 p-6 rounded-xl border border-safari-100">
                    <h3 className="text-xl font-serif font-bold text-stone-900 mb-4 flex items-center gap-2">
                        <Sparkles className="text-safari-600" size={20} /> {detailedItinerary.highlightsTitle || 'Highlights'}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                        {detailedItinerary.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-stone-700 text-sm">
                                <CheckCircle size={16} className="text-safari-500 flex-shrink-0" />
                                {highlight}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Inclusions & Exclusions */}
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                        <CheckCircle className="text-nature-500" size={20} /> Included
                    </h4>
                    <ul className="space-y-2">
                        {detailedItinerary.inclusions.map((item, idx) => (
                            <li key={idx} className="text-sm text-stone-600 flex items-start gap-2">
                                <span className="text-nature-500 font-bold">✓</span> {item}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                        <XCircle className="text-red-500" size={20} /> Excluded
                    </h4>
                    <ul className="space-y-2">
                        {detailedItinerary.exclusions.map((item, idx) => (
                            <li key={idx} className="text-sm text-stone-600 flex items-start gap-2">
                                <span className="text-red-400 font-bold">×</span> {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            
            {/* CTA */}
            <div className="mt-8 pt-8 border-t border-stone-200 text-center">
                 <button 
                    onClick={() => {
                        onClose();
                        if (onBookNow) onBookNow(tour.location);
                    }} 
                    className="inline-block bg-safari-600 text-white px-8 py-3 rounded-full font-bold hover:bg-safari-700 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform transition-all"
                 >
                    Inquire About This Safari
                 </button>
            </div>

        </div>
      </div>
    </div>
  );
};

export default TourModal;