import React, { useState, useEffect, useRef } from 'react';
import { Instagram, Mail, Phone, MapPin, FileText, CheckCircle, MessageCircle, Building2, ChevronDown, ChevronUp, Palmtree, Footprints, Compass, Globe, Heart, Plane, CalendarCheck, Headset, Users, Car, Binoculars, Trees, ExternalLink } from 'lucide-react';
import { DESTINATIONS, FEATURED_TOURS } from '../constants';
import { Destination, TourPackage } from '../types';
import { scrollToElement } from '../services/scrollService';

interface FooterProps {
  onLinkClick?: (destination: Destination, tab?: string) => void;
  onShowAllTours?: () => void;
  onTourClick?: (tour: TourPackage) => void;
  onBookNow?: (destinationName?: string) => void;
}

const BeholdWidget: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (containerRef.current && containerRef.current.innerHTML === '') {
      try {
        containerRef.current.innerHTML = '<behold-widget feed-id="q2Ozk1GOl9n0ju62hUT1"></behold-widget>';
      } catch (err) {
        console.error('Behold widget initialization failed:', err);
        setHasError(true);
      }
    }

    // Listen for the specific behold error event if it exists
    const handleError = (e: any) => {
      if (e.detail && e.detail.error) {
        setHasError(true);
      }
    };

    window.addEventListener('behold-error', handleError);
    return () => window.removeEventListener('behold-error', handleError);
  }, []);

  if (hasError) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
        <p className="text-stone-400 text-xs mb-2">Unable to load Instagram feed.</p>
        <a 
          href="https://www.instagram.com/chakala_safaris/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-safari-500 hover:text-safari-400 text-xs font-bold"
        >
          View on Instagram
        </a>
      </div>
    );
  }

  return <div ref={containerRef} className="min-h-[200px]" />;
};

const Footer: React.FC<FooterProps> = ({ onLinkClick, onShowAllTours, onTourClick, onBookNow }) => {
  const [isCityToursOpen, setIsCityToursOpen] = useState(false);
  const [isEquipmentRentalsOpen, setIsEquipmentRentalsOpen] = useState(false);
  const [isHolidaysOpen, setIsHolidaysOpen] = useState(false);
  const [isVoluntourismOpen, setIsVoluntourismOpen] = useState(false);
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);
  const [isBeachHolidaysOpen, setIsBeachHolidaysOpen] = useState(false);
  const [isGorillaTrekkingOpen, setIsGorillaTrekkingOpen] = useState(false);
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false);
  const eventRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const holidayEvents = [
    {
      name: "Beneath the Baobab",
      loc: "Kilifi, Kenya",
      about: "Alternative music and arts festival in a baobab forest.",
      dates: "Late December (New Year's Eve)",
      search: "Beneath+the+Baobab+Kilifi"
    },
    {
      name: "Mombasa Carnival",
      loc: "Mombasa, Kenya",
      about: "Kenya's largest street party celebrating coastal heritage.",
      dates: "November",
      search: "Mombasa+Carnival+Kenya"
    },
    {
      name: "Urafiki Festival",
      loc: "Nairobi, Kenya",
      about: "Celebration of friendship and cultural exchange through arts.",
      dates: "Usually October/November",
      search: "Urafiki+Festival+Nairobi"
    },
    {
      name: "Nairobi Festival",
      loc: "Nairobi, Kenya",
      about: "Week-long celebration of Nairobi's culture, food, and arts.",
      dates: "December",
      search: "Nairobi+Festival+Uhuru+Park"
    },
    {
      name: "Nyege Nyege Festival",
      loc: "Jinja, Uganda",
      about: "Africa's premier electronic music and underground sound showcase.",
      dates: "September",
      search: "Nyege+Nyege+Festival+Uganda"
    },
    {
      name: "Vumbula Festival",
      loc: "Uganda",
      about: "Tourism and art festival promoting Ugandan culture and travel.",
      dates: "Multiple times a year",
      search: "Vumbula+Festival+Uganda"
    },
    {
      name: "Kampala Festival",
      loc: "Kampala, Uganda",
      about: "Massive street carnival celebrating the city's diversity.",
      dates: "October",
      search: "Kampala+City+Festival"
    },
    {
      name: "Sauti za Busara",
      loc: "Stone Town, Tanzania",
      about: "Top live African music festival in the historic Old Fort.",
      dates: "February",
      search: "Sauti+za+Busara+Zanzibar"
    },
    {
      name: "Zanzibar Beach & Water Sport",
      loc: "Zanzibar, Tanzania",
      about: "Celebration of beach culture and traditional water sports.",
      dates: "September",
      search: "Zanzibar+Beach+and+Water+Sport+Festival"
    },
    {
      name: "Karibu Kili Fair",
      loc: "Arusha, Tanzania",
      about: "East Africa's largest tourism and industry trade fair.",
      dates: "June",
      search: "Karibu+Kili+Fair+Tanzania"
    },
    {
      name: "Mwaka Kogwa",
      loc: "Zanzibar, Tanzania",
      about: "Traditional Shirazi New Year with mock fights and rituals.",
      dates: "July",
      search: "Mwaka+Kogwa+Zanzibar"
    },
    {
      name: "Kwita Izina Ceremony",
      loc: "Kinigi, Rwanda",
      about: "Prestigious mountain gorilla naming ceremony and conservation gala.",
      dates: "September",
      search: "Kwita+Izina+Rwanda"
    },
    {
      name: "Kigali Music Festival",
      loc: "Kigali, Rwanda",
      about: "Vibrant showcase of Rwandan and international musical talent.",
      dates: "Varies (often July/August)",
      search: "Kigali+Music+Festival+Rwanda"
    },
    {
      name: "Ubumuntu Arts Festival",
      loc: "Kigali, Rwanda",
      about: "International arts festival promoting humanity and peace.",
      dates: "July",
      search: "Ubumuntu+Arts+Festival+Kigali"
    }
  ];

  const handleEventKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (index + 1) % holidayEvents.length;
      eventRefs.current[nextIndex]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (index - 1 + holidayEvents.length) % holidayEvents.length;
      eventRefs.current[prevIndex]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      eventRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      eventRefs.current[holidayEvents.length - 1]?.focus();
    }
  };
  const [isSafariPackagesOpen, setIsSafariPackagesOpen] = useState(false);
  const [isChimpanzeeTrekkingOpen, setIsChimpanzeeTrekkingOpen] = useState(false);

  const handleCityClick = (e: React.MouseEvent, countryId: string, tab: string) => {
    e.preventDefault();
    
    // Scroll to destinations section
    scrollToElement('#destinations', 80);

    if (onLinkClick) {
      const destination = DESTINATIONS.find(d => d.id === countryId);
      if (destination) {
        onLinkClick(destination, tab);
      }
    }
  };

  const handleSafariPackagesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsSafariPackagesOpen(!isSafariPackagesOpen);
  };

  const handleTourClick = (e: React.MouseEvent, tourId: string) => {
    e.preventDefault();
    const tour = FEATURED_TOURS.find(t => t.id === tourId);
    if (tour && onTourClick) {
      onTourClick(tour);
    }
  };

  const handleDestinationsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDestinationsOpen(!isDestinationsOpen);
  };

  return (
    <footer className="bg-stone-900 text-stone-300 py-16" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <a href="#home" onClick={(e) => {
                e.preventDefault();
                scrollToElement('#home');
              }} className="inline-block">
                <img 
                  src="https://lh3.googleusercontent.com/d/1QBNwxExXX7kg5eVgC0zD-qTEmkUB0Uxy" 
                  alt="Chakala Tours and Safaris" 
                  className="h-20 w-auto object-contain hover:opacity-80 transition-opacity cursor-pointer"
                />
              </a>
            </div>
            <p className="text-safari-500 text-sm leading-relaxed mb-6">
              Licensed East African tour operator dedicated to providing authentic, sustainable, and luxury safari experiences across Kenya, Tanzania, Uganda, and Rwanda.
            </p>

            {/* Instagram Feed */}
            <div className="mt-8">
              <h4 className="mb-6">
                <a 
                  href="https://www.instagram.com/chakala_safaris/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white font-bold flex items-center gap-2 hover:text-safari-500 transition-colors"
                >
                  <Instagram size={18} className="text-safari-500" />
                  Follow Us on Instagram
                </a>
              </h4>
              <BeholdWidget />
            </div>
          </div>

          {/* Quick Links */}
          <div id="services">
            <h4 id="services-header" className="text-white font-bold mb-6">Explore our Services</h4>
            <ul className="space-y-3 text-sm">
              {/* Destinations Group Dropdown */}
              <li className="space-y-2">
                <button 
                  onClick={handleDestinationsClick}
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors w-full text-left"
                >
                  <Globe size={16} />
                  <span>Destinations</span>
                  {isDestinationsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {isDestinationsOpen && (
                  <ul className="pl-6 space-y-2 border-l border-stone-700 ml-2 animate-fade-in-down">
                    <li><button onClick={(e) => handleCityClick(e, 'kenya', 'overview')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Explore Kenya</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'tanzania', 'overview')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Explore Tanzania</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'uganda', 'overview')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Explore Uganda</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'rwanda', 'overview')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Explore Rwanda</button></li>
                    <li className="pt-2">
                      <button 
                        onClick={() => {
                          setIsDestinationsOpen(false);
                          document.getElementById('services-header')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        aria-label="Minimize Destinations list"
                        className="text-stone-500 hover:text-safari-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1"
                      >
                        <ChevronUp size={12} />
                        Minimize List
                      </button>
                    </li>
                  </ul>
                )}
              </li>

              {/* Safari Packages Group */}
              <li className="space-y-2">
                <button 
                  onClick={handleSafariPackagesClick}
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors w-full text-left"
                >
                  <Compass size={16} />
                  <span>Safari Packages</span>
                  {isSafariPackagesOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {isSafariPackagesOpen && (
                  <ul className="pl-6 space-y-2 border-l border-stone-700 ml-2 animate-fade-in-down">
                    {FEATURED_TOURS.map((tour) => (
                      <li key={tour.id}>
                        <button 
                          onClick={(e) => handleTourClick(e, tour.id)} 
                          className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full"
                        >
                          {tour.title}
                        </button>
                      </li>
                    ))}
                    <li className="pt-2">
                      <button 
                        onClick={() => {
                          setIsSafariPackagesOpen(false);
                          document.getElementById('services-header')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        aria-label="Minimize Safari Packages list"
                        className="text-stone-500 hover:text-safari-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1"
                      >
                        <ChevronUp size={12} />
                        Minimize List
                      </button>
                    </li>
                  </ul>
                )}
              </li>
              
              {/* Chimpanzee Trekking Group */}
              <li className="space-y-2">
                <button 
                  onClick={() => setIsChimpanzeeTrekkingOpen(!isChimpanzeeTrekkingOpen)}
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors w-full text-left"
                >
                  <Trees size={16} />
                  <span>Chimpanzee Trekking</span>
                  {isChimpanzeeTrekkingOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {isChimpanzeeTrekkingOpen && (
                  <ul className="pl-6 space-y-2 border-l border-stone-700 ml-2 animate-fade-in-down">
                    <li><button onClick={(e) => handleCityClick(e, 'rwanda', 'nyungwe')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Nyungwe (Rwanda)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'uganda', 'queen-elizabeth')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Queen Elizabeth (Uganda)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'uganda', 'kibale')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Kibale Forest (Uganda)</button></li>
                    <li className="pt-2">
                      <button 
                        onClick={() => {
                          setIsChimpanzeeTrekkingOpen(false);
                          document.getElementById('services-header')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        aria-label="Minimize Chimpanzee Trekking list"
                        className="text-stone-500 hover:text-safari-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1"
                      >
                        <ChevronUp size={12} />
                        Minimize List
                      </button>
                    </li>
                  </ul>
                )}
              </li>

              {/* Gorilla Trekking Group */}
              <li className="space-y-2">
                <button 
                  onClick={() => setIsGorillaTrekkingOpen(!isGorillaTrekkingOpen)}
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors w-full text-left"
                >
                  <Footprints size={16} />
                  <span>Gorilla Trekking</span>
                  {isGorillaTrekkingOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {isGorillaTrekkingOpen && (
                  <ul className="pl-6 space-y-2 border-l border-stone-700 ml-2 animate-fade-in-down">
                    <li><button onClick={(e) => handleCityClick(e, 'uganda', 'bwindi')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Bwindi Impenetrable (Uganda)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'uganda', 'mgahinga')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Mount Mgahinga (Uganda)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'rwanda', 'volcanoes-np')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Volcanoes NP (Rwanda)</button></li>
                    <li className="pt-2">
                      <button 
                        onClick={() => {
                          setIsGorillaTrekkingOpen(false);
                          document.getElementById('services-header')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        aria-label="Minimize Gorilla Trekking list"
                        className="text-stone-500 hover:text-safari-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1"
                      >
                        <ChevronUp size={12} />
                        Minimize List
                      </button>
                    </li>
                  </ul>
                )}
              </li>

              {/* Beach Holidays Group */}
              <li className="space-y-2">
                <button 
                  onClick={() => setIsBeachHolidaysOpen(!isBeachHolidaysOpen)}
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors w-full text-left"
                >
                  <Palmtree size={16} />
                  <span>Beach Holidays</span>
                  {isBeachHolidaysOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {isBeachHolidaysOpen && (
                  <ul className="pl-6 space-y-2 border-l border-stone-700 ml-2 animate-fade-in-down">
                    <li><button onClick={(e) => handleCityClick(e, 'rwanda', 'lake-kivu')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Lake Kivu (Rwanda)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'kenya', 'diani')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Diani Beach (Kenya)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'kenya', 'kilifi')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Kilifi Beach (Kenya)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'kenya', 'nyali')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Nyali Beach (Kenya)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'tanzania', 'zanzibar')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Zanzibar (Tanzania)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'tanzania', 'nungwi')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Nungwi Beach (Tanzania)</button></li>
                    <li className="pt-2">
                      <button 
                        onClick={() => {
                          setIsBeachHolidaysOpen(false);
                          document.getElementById('services-header')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        aria-label="Minimize Beach Holidays list"
                        className="text-stone-500 hover:text-safari-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1"
                      >
                        <ChevronUp size={12} />
                        Minimize List
                      </button>
                    </li>
                  </ul>
                )}
              </li>
              
              {/* City Tours Group */}
              <li className="space-y-2">
                <button 
                  onClick={() => setIsCityToursOpen(!isCityToursOpen)}
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors w-full text-left"
                >
                  <Building2 size={16} />
                  <span>City Tours</span>
                  {isCityToursOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {isCityToursOpen && (
                  <ul className="pl-6 space-y-2 border-l border-stone-700 ml-2 animate-fade-in-down">
                    <li><button onClick={(e) => handleCityClick(e, 'uganda', 'kampala')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Kampala (Uganda)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'rwanda', 'kigali')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Kigali (Rwanda)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'kenya', 'mombasa')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Mombasa (Kenya)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'uganda', 'jinja')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Jinja (Uganda)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'kenya', 'nairobi')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Nairobi (Kenya)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'tanzania', 'arusha')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Arusha (Tanzania)</button></li>
                    <li><button onClick={(e) => handleCityClick(e, 'tanzania', 'zanzibar')} className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full">Zanzibar (Tanzania)</button></li>
                    <li className="pt-2">
                      <button 
                        onClick={() => {
                          setIsCityToursOpen(false);
                          document.getElementById('services-header')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        aria-label="Minimize City Tours list"
                        className="text-stone-500 hover:text-safari-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1"
                      >
                        <ChevronUp size={12} />
                        Minimize List
                      </button>
                    </li>
                  </ul>
                )}
              </li>

              {/* Equipment Rentals Group */}
              <li className="space-y-2">
                <button 
                  onClick={() => setIsEquipmentRentalsOpen(!isEquipmentRentalsOpen)}
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors w-full text-left"
                >
                  <Binoculars size={16} />
                  <span>Equipment Rentals</span>
                  {isEquipmentRentalsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {isEquipmentRentalsOpen && (
                  <ul className="pl-6 space-y-2 border-l border-stone-700 ml-2 animate-fade-in-down">
                    {[
                      'Binoculars', 
                      'Sleeping bags', 
                      'Tents', 
                      'Bicycles', 
                      'Bluetooth speakers', 
                      'Motor bikes', 
                      'Hiking boots'
                    ].map((item) => (
                      <li key={item}>
                        <a 
                          href={`https://wa.me/256771908197?text=Hello!%20I%20am%20interested%20in%20renting%20${item.toLowerCase()}%20from%20Chakala%20Tours%20and%20Safaris.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-safari-500 transition-colors text-left text-stone-400 text-xs block w-full"
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                    <li className="pt-2">
                      <button 
                        onClick={() => {
                          setIsEquipmentRentalsOpen(false);
                          document.getElementById('services-header')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        aria-label="Minimize Equipment Rentals list"
                        className="text-stone-500 hover:text-safari-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1"
                      >
                        <ChevronUp size={12} />
                        Minimize List
                      </button>
                    </li>
                  </ul>
                )}
              </li>

              {/* Holidays & Weekend Getaways Group */}
              <li className="space-y-2">
                <button 
                  onClick={() => setIsHolidaysOpen(!isHolidaysOpen)}
                  aria-expanded={isHolidaysOpen}
                  aria-controls="holidays-dropdown"
                  aria-label={`${isHolidaysOpen ? 'Collapse' : 'Expand'} Holidays & Weekend Getaways list`}
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors w-full text-left focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1 -ml-1"
                >
                  <CalendarCheck size={16} />
                  <span>Holidays & Weekend Getaways</span>
                  {isHolidaysOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {isHolidaysOpen && (
                  <ul 
                    id="holidays-dropdown"
                    role="list"
                    className="pl-6 space-y-3 border-l border-stone-700 ml-2 animate-fade-in-down"
                  >
                    {holidayEvents.map((event, index) => (
                      <li key={event.name} className="group/event" role="listitem">
                        <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:border-safari-500/30 transition-all duration-300 group-hover/event:bg-white/[0.08]">
                          <button 
                            ref={(el) => { eventRefs.current[index] = el; }}
                            onClick={() => setExpandedEvent(expandedEvent === event.name ? null : event.name)}
                            onKeyDown={(e) => handleEventKeyDown(e, index)}
                            aria-expanded={expandedEvent === event.name}
                            aria-controls={`event-details-${index}`}
                            aria-label={`${expandedEvent === event.name ? 'Collapse' : 'Expand'} details for ${event.name}`}
                            className="w-full text-left p-3 focus:outline-none focus:ring-2 focus:ring-safari-500/50"
                          >
                            <div className="flex justify-between items-start gap-2">
                              <div className="flex-grow">
                                <span className="text-safari-500 font-bold text-sm leading-tight block">{event.name}</span>
                                <span className="italic text-[10px] text-stone-500 block">{event.loc}</span>
                              </div>
                              <div className="flex flex-col items-end gap-1">
                                <span className="text-[8px] bg-safari-600/20 text-safari-400 px-1.5 py-0.5 rounded uppercase tracking-wider font-bold whitespace-nowrap">
                                  {event.dates.split(' ')[0]}
                                </span>
                                {expandedEvent === event.name ? <ChevronUp size={12} className="text-stone-500" /> : <ChevronDown size={12} className="text-stone-500" />}
                              </div>
                            </div>
                          </button>
                          
                          {expandedEvent === event.name && (
                            <div 
                              id={`event-details-${index}`}
                              className="px-3 pb-3 pt-0 animate-fade-in-down"
                              role="region"
                              aria-label={`${event.name} details`}
                            >
                              <span className="text-[10px] text-safari-500/70 font-medium block mb-1">{event.dates}</span>
                              <p className="text-stone-400 text-[11px] leading-relaxed mb-3">{event.about}</p>
                              <div className="flex items-center gap-4">
                                <a 
                                  href={`https://www.google.com/search?q=${event.search}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Read more about ${event.name} on Google`}
                                  className="text-safari-500 hover:text-safari-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded w-fit"
                                >
                                  Explore Event <ExternalLink size={10} />
                                </a>
                                <button
                                  onClick={() => onBookNow?.(event.name)}
                                  className="bg-safari-600 hover:bg-safari-700 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-safari-500/50"
                                >
                                  Book Now
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                    <li className="pt-2">
                      <button 
                        onClick={() => {
                          setIsHolidaysOpen(false);
                          const element = document.getElementById('services-header');
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }}
                        aria-label="Minimize Holidays & Weekend Getaways list"
                        className="text-stone-500 hover:text-safari-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1"
                      >
                        <ChevronUp size={12} />
                        Minimize List
                      </button>
                    </li>
                  </ul>
                )}
              </li>
              
              <li>
                <a 
                  href="https://wa.me/256771908197?text=Hello!%20I%20am%20interested%20in%20booking%20a%20honeymoon%20safari%20with%20Chakala%20Tours%20and%20Safaris." 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors"
                >
                  <Heart size={16} />
                  <span>Honeymoons</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://mail.google.com/mail/u/0/#inbox" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors"
                >
                  <Plane size={16} />
                  <span>Inbound Air Ticketing</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/256771908197?text=Hello!%20I%20am%20interested%20in%20booking%20an%20airport%20pickup%20or%20drop%20off%20with%20Chakala%20Tours%20and%20Safaris." 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors"
                >
                  <Car size={16} />
                  <span>Airport Pick-ups & Drop-offs</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://mail.google.com/mail/u/0/#inbox" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors"
                >
                  <CalendarCheck size={16} />
                  <span>Bookings & Reservations</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/256771908197?text=Hello!%20I%20would%20like%20to%20chat%20with%20you%20about%20a%20travel%20consultation." 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors"
                >
                  <Headset size={16} />
                  <span>Travel Consultation</span>
                </a>
              </li>
              <li className="space-y-2">
                <button 
                  onClick={() => setIsVoluntourismOpen(!isVoluntourismOpen)}
                  aria-expanded={isVoluntourismOpen}
                  aria-controls="voluntourism-dropdown"
                  aria-label={`${isVoluntourismOpen ? 'Collapse' : 'Expand'} Voluntourism information`}
                  className="flex items-center gap-2 text-safari-500 font-semibold hover:text-safari-400 transition-colors w-full text-left focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1 -ml-1"
                >
                  <Users size={16} />
                  <span>Voluntourism</span>
                  {isVoluntourismOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                
                {isVoluntourismOpen && (
                  <div 
                    id="voluntourism-dropdown"
                    className="pl-6 space-y-4 border-l border-stone-700 ml-2 animate-fade-in-down text-stone-400 text-xs leading-relaxed"
                  >
                    <div className="space-y-2">
                      <p className="text-safari-500 font-bold uppercase tracking-wider text-[10px]">A Brief Overview</p>
                      <p>
                        <strong className="text-safari-400">Voluntourism</strong> is a form of travel that combines tourism with meaningful volunteer work. Visitors travel to a destination not only to explore its culture, landscapes, and communities, but also to contribute their time and skills to local initiatives that support social or environmental development.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-safari-500 font-bold uppercase tracking-wider text-[10px]">Common Activity</p>
                      <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                        <p className="mb-2">
                          <strong className="text-safari-400">Helping with community development projects</strong> in partnership with organizations such as:
                        </p>
                        <a 
                          href="https://www.instagram.com/xsubasport4developmentuganda/" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-safari-500 hover:text-safari-400 font-bold transition-colors mb-2"
                        >
                          X-Suba Sport for Development Uganda <ExternalLink size={12} />
                        </a>
                        <p className="text-[11px]">
                          Volunteers support youth programs, sports initiatives, education activities, and community empowerment projects.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-safari-500 font-bold uppercase tracking-wider text-[10px]">Benefits</p>
                      <ul className="space-y-1.5 list-disc pl-4">
                        <li><strong className="text-stone-300">Community support:</strong> Provides additional resources, skills, and global exposure to local initiatives.</li>
                        <li><strong className="text-stone-300">Cultural exchange:</strong> Encourages meaningful interaction and learning between volunteers and local communities.</li>
                        <li><strong className="text-stone-300">Personal growth:</strong> Volunteers gain new perspectives while making a positive social impact.</li>
                      </ul>
                    </div>

                    <div className="bg-safari-500/10 border border-safari-500/20 rounded-lg p-3 italic text-[11px]">
                      <p className="text-safari-500 font-bold not-italic mb-1 uppercase tracking-widest text-[9px]">Important Note</p>
                      Responsible voluntourism should always be <strong className="text-safari-400">community-driven and ethically organized</strong>, ensuring that projects genuinely meet local needs and that volunteer contributions support long-term sustainable development.
                    </div>

                    <div className="space-y-2">
                      <p className="text-safari-500 font-bold uppercase tracking-wider text-[10px]">Key Facts in East Africa</p>
                      <ul className="space-y-2">
                        <li className="flex gap-2">
                          <span className="text-safari-500 mt-1">•</span>
                          <span>Community-based programs are growing rapidly across countries like Uganda, Kenya, and Tanzania, particularly in education, youth development, and conservation.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-safari-500 mt-1">•</span>
                          <span>Many voluntourism experiences in East Africa are combined with wildlife safaris and cultural tourism, giving visitors the opportunity to both contribute to communities and explore the region’s natural heritage.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-col gap-3">
                      <a 
                        href="mailto:chakalasafaris@gmail.com?subject=Voluntourism Inquiry&body=Hello Chakala Tours team, I am interested in learning more about your voluntourism programs."
                        className="bg-safari-600 hover:bg-safari-700 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded transition-colors inline-flex items-center justify-center gap-2 w-fit"
                      >
                        <Mail size={12} />
                        Inquire about Voluntourism
                      </a>
                      
                      <button 
                        onClick={() => {
                          setIsVoluntourismOpen(false);
                          const element = document.getElementById('services-header');
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }}
                        aria-label="Minimize Voluntourism overview"
                        className="text-stone-500 hover:text-safari-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 transition-colors focus:outline-none focus:ring-1 focus:ring-safari-500 rounded px-1 w-fit"
                      >
                        <ChevronUp size={12} />
                        Minimize Overview
                      </button>
                    </div>
                  </div>
                )}
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-safari-500">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <a 
                  href="https://maps.app.goo.gl/AsBdWZktRZ5PXuMK9" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-safari-400 transition-colors"
                >
                  Scott Road, Jinja City, Uganda<br/>P. O. Box 903101 Jinja
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:+256752550686" className="hover:text-safari-400 transition-colors">+256 752 550 686</a>
                  <a href="tel:+256706699325" className="hover:text-safari-400 transition-colors">+256 706 699 325</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle size={18} className="flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span>+256 771 908 197</span>
                  <span>+256 770 888 285</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0" />
                <a 
                  href="https://mail.google.com/mail/u/0/#inbox" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-safari-400 transition-colors"
                >
                  chakalasafaris@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Licenses */}
          <div id="licenses" className="scroll-mt-24">
            <h4 className="text-white font-bold mb-4">Licenses & Accreditations</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 bg-white/5 p-2 rounded-lg border border-white/10 hover:border-safari-500/50 transition-colors">
                <CheckCircle size={14} className="text-safari-500 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-wider text-safari-500/70 font-bold mb-0.5">URSB Registration Number</span>
                  <span className="text-xs text-safari-500 font-mono">80034082611674</span>
                </div>
              </li>
              
              <li className="flex items-start gap-2 bg-white/5 p-2 rounded-lg border border-white/10 hover:border-safari-500/50 transition-colors">
                <FileText size={14} className="text-safari-500 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-wider text-safari-500/70 font-bold mb-0.5">Trading Licence</span>
                  <span className="text-xs text-safari-500 font-mono">JCBLR26000004973</span>
                </div>
              </li>

              <li className="flex items-start gap-2 bg-white/5 p-2 rounded-lg border border-white/10 hover:border-safari-500/50 transition-colors">
                <FileText size={14} className="text-safari-500 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-wider text-safari-500/70 font-bold mb-0.5">Tour & Travel Company Licence</span>
                  <span className="text-xs text-safari-500 font-mono break-all">UTB/RTT/TO/2026/102217</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
          <p>&copy; {new Date().getFullYear()} Chakala Tours and Safaris. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;