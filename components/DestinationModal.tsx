import React, { useState, useEffect } from 'react';
import { 
  X, MapPin, Camera, Binoculars, Sunrise, Users, Info, 
  ThermometerSun, Image as ImageIcon, Moon, Utensils, 
  Wine, Footprints, Flame, Sparkles, CloudSun, Mountain, Bird, Car, Bike, Tent, Waves, Sun,
  Anchor, Wind, Fish, Plane, Music, Palmtree, Ship, Ticket, Landmark, ShoppingBag, Leaf, Building2, Turtle, Coffee, Search, Trees, Pickaxe, CalendarCheck, Heart
} from 'lucide-react';
import { Destination } from '../types';

interface DestinationModalProps {
  destination: Destination;
  onClose: () => void;
  initialTab?: string;
}

const TravelTipsSection: React.FC<{ countryId: string; destinationId: string }> = ({ countryId, destinationId }) => {
  const countryTips = {
    kenya: {
      bestTime: "July to October (Great Migration) or January to March (Dry season).",
      packing: ["Lightweight neutral clothing", "Warm fleece for early morning drives", "High SPF sunscreen & hat", "Good binoculars"],
      visa: "All visitors require an Electronic Travel Authorisation (eTA) obtained online before travel."
    },
    tanzania: {
      bestTime: "June to October for general wildlife; January to February for the Serengeti calving season.",
      packing: ["Breathable safari wear", "Comfortable walking shoes", "Effective insect repellent", "Universal power adapter"],
      visa: "Most visitors need an e-Visa (apply online) or can obtain a visa on arrival at major ports."
    },
    uganda: {
      bestTime: "June to August and December to February are the best dry months for gorilla trekking.",
      packing: ["Sturdy waterproof hiking boots", "Long-sleeved shirts & trousers", "Lightweight rain jacket", "Garden gloves for trekking"],
      visa: "Uganda requires all visitors to apply for an E-Visa online prior to arrival."
    },
    rwanda: {
      bestTime: "June to September is the main dry season, ideal for gorilla trekking and wildlife viewing.",
      packing: ["Waterproof gear", "Gaiters for forest walks", "Warm layers for high altitudes", "Neutral colored clothing"],
      visa: "Visa on arrival is available for many citizens. The East Africa Tourist Visa is recommended for multi-country trips."
    }
  }[countryId as keyof typeof countryTips] || {
    bestTime: "Dry seasons are generally best for wildlife viewing (June-Oct, Dec-Feb).",
    packing: ["Neutral clothing", "Sun protection", "Comfortable shoes", "Camera & Binoculars"],
    visa: "Check with your local embassy for the most up-to-date visa requirements."
  };

  const destinationTips: Record<string, { bestTime?: string; packing?: string[]; visa?: string }> = {
    // Kenya
    'nairobi': {
      bestTime: "Year-round, but dry seasons (Jan-Feb, June-Sept) offer the best city and park exploration.",
      packing: ["Smart casual for city dining", "Light jacket for cool evenings", "Comfortable walking shoes"]
    },
    'mombasa': {
      bestTime: "December to March and July to October for the best beach weather.",
      packing: ["Swimwear & beach cover-ups", "Light cotton clothing", "Sandals", "Sun protection"]
    },
    'diani': {
      bestTime: "December to March and July to October for clear skies and calm waters.",
      packing: ["Snorkeling gear (optional)", "Flip flops", "Lightweight beachwear"]
    },
    'maasai-mara': {
      bestTime: "July to October for the Great Migration; January to March for resident wildlife viewing.",
      packing: ["Neutral-colored safari gear", "Binoculars", "Camera with zoom lens"]
    },
    'amboseli': {
      bestTime: "June to October and January to February for clear views of Mt. Kilimanjaro.",
      packing: ["Dust mask or scarf", "Wide-brimmed hat", "Telephoto lens for elephant photography"]
    },
    'nakuru': {
      bestTime: "Year-round, but July to March is best for birdwatching and rhino sightings.",
      packing: ["Binoculars for birding", "Warm layers for early mornings"]
    },
    'naivasha': {
      bestTime: "Year-round, but dry months (June-Oct) are best for boat trips and walking safaris.",
      packing: ["Sun hat", "Comfortable walking shoes for Hell's Gate", "Light jacket for boat rides"]
    },
    'mount-kenya': {
      bestTime: "January to February and July to September for the clearest climbing conditions.",
      packing: ["Thermal layers", "High-altitude climbing gear", "Waterproof trekking boots"]
    },
    'tsavo': {
      bestTime: "June to October and January to February for the best wildlife visibility around waterholes.",
      packing: ["Dust-proof bags for electronics", "Lightweight breathable clothing"]
    },
    'kilifi': {
      bestTime: "December to March for deep-sea fishing and water sports.",
      packing: ["Boat shoes", "Rash guard for water activities"]
    },
    'nyali': {
      bestTime: "December to March for the warmest beach weather.",
      packing: ["Evening wear for coastal resorts", "Sunscreen"]
    },
    'hells-gate': {
      bestTime: "Dry season (June-Oct) for the best hiking and cycling conditions in the gorge.",
      packing: ["Cycling shorts/comfortable pants", "Refillable water bottle", "Sturdy sneakers"]
    },

    // Tanzania
    'serengeti': {
      bestTime: "June to October for the Great Migration; January to February for the calving season in the south.",
      packing: ["Safari hat", "Binoculars", "Power bank for long game drives"]
    },
    'zanzibar': {
      bestTime: "June to October and December to February for the best beach and diving conditions.",
      packing: ["Modest clothing for Stone Town", "Reef-safe sunscreen", "Waterproof bag"]
    },
    'stone-town': {
      bestTime: "June to October when the weather is cooler and less humid.",
      packing: ["Shoulder-covering tops", "Comfortable walking shoes for narrow alleys", "Camera"]
    },
    'nungwi': {
      bestTime: "Year-round swimming, but July to March offers the clearest waters for diving.",
      packing: ["Snorkeling mask", "Beach towel", "Light evening wear"]
    },
    'ngorongoro': {
      bestTime: "Year-round, but June to October offers the best wildlife viewing on the crater floor.",
      packing: ["Warm jacket (rim is cold at night)", "Binoculars", "Closed-toe shoes"]
    },
    'arusha': {
      bestTime: "June to October for clear views of Mt. Meru and Kilimanjaro.",
      packing: ["Light layers", "Walking shoes"]
    },
    'tarangire': {
      bestTime: "June to October when elephants congregate around the Tarangire River.",
      packing: ["Insect repellent (tsetse fly protection)", "Neutral colors"]
    },
    'manyara': {
      bestTime: "June to October for mammals; November to July for birdwatching (flamingos).",
      packing: ["Binoculars", "Camera with good zoom"]
    },
    'prison-island': {
      bestTime: "Morning visits (9 AM - 12 PM) to avoid the midday heat and crowds.",
      packing: ["Swimwear", "Camera for giant tortoises"]
    },

    // Uganda
    'bwindi': {
      bestTime: "June to August and December to February (Dry seasons) for easier trekking.",
      packing: ["Garden gloves", "Gaiters", "Energy snacks", "Waterproof backpack"]
    },
    'kibale': {
      bestTime: "Year-round, but dry months (June-Sept, Dec-Feb) are best for chimp tracking.",
      packing: ["Long trousers to tuck into socks", "Insect repellent", "Rain poncho"]
    },
    'murchison': {
      bestTime: "December to February when animals congregate at the Nile.",
      packing: ["Wide-brimmed hat", "Lightweight cotton clothes", "Sunscreen"]
    },
    'jinja': {
      bestTime: "Year-round, but dry seasons are best for white-water rafting.",
      packing: ["Quick-dry clothing", "Secure sandals (Tevas/Chacos)", "Change of clothes"]
    },
    'kampala': {
      bestTime: "Year-round, but June to August is slightly cooler and drier.",
      packing: ["Smart casual for city life", "Umbrella for sudden showers"]
    },
    'queen-elizabeth': {
      bestTime: "January to February and June to July (Dry seasons) for wildlife viewing.",
      packing: ["Lightweight safari wear", "Binoculars for Kazinga Channel"]
    },
    'kidepo': {
      bestTime: "September to March for the best wildlife sightings in the Narus Valley.",
      packing: ["Plenty of water", "Sun protection", "Dust-proof gear"]
    },
    'mount-elgon': {
      bestTime: "Dry seasons (June-August, December-March) for hiking.",
      packing: ["Waterproof hiking gear", "Warm sleeping bag", "Trekking poles"]
    },
    'mgahinga': {
      bestTime: "Dry seasons for gorilla and golden monkey tracking.",
      packing: ["Hiking boots with good grip", "Rain jacket", "Long sleeves"]
    },
    'rwenzori': {
      bestTime: "June to August and December to February for the clearest climbing weather.",
      packing: ["Professional mountaineering gear", "Heavy-duty waterproofs", "Thermal base layers"]
    },

    // Rwanda
    'volcanoes-np': {
      bestTime: "June to September (Dry season) for the best gorilla trekking conditions.",
      packing: ["Waterproof hiking boots", "Long-sleeved shirts", "Garden gloves"]
    },
    'nyungwe': {
      bestTime: "Year-round, but June to September is best for the canopy walk and chimp tracking.",
      packing: ["Rain jacket (it's a rainforest!)", "Non-slip hiking shoes", "Binoculars"]
    },
    'akagera': {
      bestTime: "June to September for wildlife viewing; March to May for birding.",
      packing: ["Safari hat", "Sunscreen", "Neutral clothing"]
    },
    'kigali': {
      bestTime: "Year-round, but June to September is the most pleasant dry season.",
      packing: ["Smart casual attire", "Comfortable walking shoes for city hills"]
    },
    'lake-kivu': {
      bestTime: "June to September for the best beach and boat weather.",
      packing: ["Swimwear", "Light jacket for evening lake breezes", "Sun hat"]
    },
    'mount-bisoke': {
      bestTime: "Dry season (June-Sept) for a less muddy climb to the crater lake.",
      packing: ["Sturdy hiking boots", "Rain gear", "Energy bars"]
    },
    'olduvai': {
      bestTime: "June to October (Dry season) for the best conditions to explore the gorge and museum.",
      packing: ["Sun hat", "Comfortable walking shoes", "Water bottle", "Camera"]
    },
    'ellen-campus': {
      bestTime: "Year-round, but dry seasons (June-Sept, Dec-Feb) are best for outdoor campus exploration.",
      packing: ["Comfortable walking shoes", "Light jacket", "Camera", "Notebook"]
    },
    'genocide-memorial': {
      bestTime: "Year-round; morning visits are recommended for a quieter, more reflective experience.",
      packing: ["Respectful, modest attire", "Tissues", "Comfortable walking shoes"]
    },
    'kimironko': {
      bestTime: "Year-round; mornings (8 AM - 11 AM) are best for the freshest produce and less crowd.",
      packing: ["Small denominations of local currency", "Reusable shopping bag", "Comfortable shoes"]
    },
    'kings-palace': {
      bestTime: "Year-round, but dry seasons offer the best conditions for viewing the Inyambo cattle outdoors.",
      packing: ["Sun hat", "Camera", "Comfortable walking shoes"]
    }
  };

  const finalTips = {
    bestTime: destinationTips[destinationId]?.bestTime || countryTips.bestTime,
    packing: destinationTips[destinationId]?.packing || countryTips.packing,
    visa: destinationTips[destinationId]?.visa || countryTips.visa
  };

  return (
    <div className="bg-stone-50 rounded-2xl p-8 border border-stone-200 shadow-sm my-10">
        <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 flex items-center gap-2">
            <Sparkles className="text-safari-600" size={24} /> Travel Tips
        </h3>
        <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
                <h4 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
                    <CalendarCheck size={18} className="text-safari-600" /> Best Time
                </h4>
                <p className="text-sm text-stone-600 leading-relaxed">
                    {finalTips.bestTime}
                </p>
            </div>
            <div>
                <h4 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
                    <ShoppingBag size={18} className="text-safari-600" /> Packing
                </h4>
                <ul className="text-sm text-stone-600 space-y-1 list-disc pl-4">
                    {finalTips.packing.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
                    <Ticket size={18} className="text-safari-600" /> Visa
                </h4>
                <p className="text-sm text-stone-600 leading-relaxed">
                    {finalTips.visa}
                </p>
            </div>
        </div>
    </div>
  );
};

const DestinationModal: React.FC<DestinationModalProps> = ({ destination, onClose: originalOnClose, initialTab }) => {
  const [scrollAmount, setScrollAmount] = useState(0);
  const isKenya = destination.id === 'kenya';
  const isTanzania = destination.id === 'tanzania';
  const isUganda = destination.id === 'uganda';
  const isRwanda = destination.id === 'rwanda';
  
  const [activeTab, setActiveTab] = useState(initialTab || (isKenya ? 'maasai-mara' : (isTanzania ? 'serengeti' : (isUganda ? 'bwindi' : (isRwanda ? 'akagera' : 'overview')))));

  const getTabName = (tabId: string) => {
    if (tabId === 'overview') return destination.name;
    const specialCases: Record<string, string> = {
      'maasai-mara': 'Maasai Mara',
      'hells-gate': "Hell's Gate",
      'mount-kenya': 'Mount Kenya',
      'queen-elizabeth': 'Queen Elizabeth',
      'mount-elgon': 'Mt. Elgon & Coffee',
      'ellen-campus': 'Ellen DeGeneres Campus',
      'genocide-memorial': 'Kigali Genocide Memorial',
      'kings-palace': "King's Palace Museum",
      'lake-kivu': 'Lake Kivu',
      'mount-bisoke': 'Mount Bisoke',
      'volcanoes-np': 'Volcanoes NP',
      'stone-town': 'Stone Town',
      'prison-island': 'Prison Island',
      'lake-manyara': 'Lake Manyara',
      'ngorongoro': 'Ngorongoro Crater',
      'bwindi': 'Bwindi Impenetrable',
      'kibale': 'Kibale Forest',
      'murchison': 'Murchison Falls',
      'jinja': 'Jinja City',
      'kidepo': 'Kidepo Valley',
      'mgahinga': 'Mount Mgahinga',
      'rwenzori': 'Mount Rwenzori',
      'diani': 'Diani Beach',
      'kilifi': 'Kilifi Beach',
      'nyali': 'Nyali Beach',
      'nungwi': 'Nungwi Beach',
      'olduvai': 'Olduvai Gorge'
    };
    if (specialCases[tabId]) return specialCases[tabId];
    return tabId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('safari_wishlist') || '[]');
    const targetId = activeTab !== 'overview' ? activeTab : destination.id;
    setIsWishlisted(wishlist.includes(targetId));
  }, [destination.id, activeTab]);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    const targetId = activeTab !== 'overview' ? activeTab : destination.id;
    const wishlist = JSON.parse(localStorage.getItem('safari_wishlist') || '[]');
    let newWishlist;
    if (isWishlisted) {
      newWishlist = wishlist.filter((id: string) => id !== targetId);
    } else {
      newWishlist = [...wishlist, targetId];
    }
    localStorage.setItem('safari_wishlist', JSON.stringify(newWishlist));
    setIsWishlisted(!isWishlisted);
  };

  const handlePlanTripClick = (e: React.MouseEvent) => {
    e.preventDefault();
    originalOnClose();
    setTimeout(() => {
      const element = document.querySelector('#planner');
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const onClose = (e?: React.MouseEvent) => {
    if (e && e.currentTarget instanceof HTMLAnchorElement && e.currentTarget.getAttribute('href') === '#planner') {
      handlePlanTripClick(e);
    } else {
      originalOnClose();
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollAmount(e.currentTarget.scrollTop);
  };

  // Calculate dynamic header values
  const maxHeaderHeight = 320; // sm:h-80
  const minHeaderHeight = 80;
  const shrinkThreshold = 180;
  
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
      
      <div className="relative bg-white w-full max-w-6xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-fade-in-up">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 bg-black/30 hover:bg-black/50 text-white rounded-full transition-all backdrop-blur-md hover:scale-105"
        >
          <X size={20} strokeWidth={2.5} />
        </button>

        {/* Hero Header */}
        <div 
          className="relative flex-shrink-0 overflow-hidden transition-all duration-75 ease-out"
          style={{ height: `${headerHeight}px` }}
        >
          <img 
            src={destination.image} 
            alt={destination.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
          
          <div 
            className="absolute bottom-6 left-6 sm:left-10 text-white z-20 transition-all duration-75 ease-out origin-left"
            style={{ 
              opacity: opacity,
              transform: `translateY(${titleTranslateY}px) scale(${titleScale})`
            }}
          >
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-2">{destination.name}</h2>
            <div className="flex items-center gap-2 text-stone-300">
                <MapPin size={18} className="text-safari-500" />
                <span className="text-lg tracking-wide">East Africa</span>
            </div>
          </div>

          {/* Compact Title (shown when shrunk) */}
          <div 
            className="absolute inset-x-0 bottom-0 h-20 flex items-center px-6 sm:px-10 text-white z-20 pointer-events-none transition-opacity duration-300"
            style={{ opacity: 1 - opacity }}
          >
            <h2 className="text-2xl font-serif font-bold truncate pr-16">{destination.name}</h2>
          </div>
        </div>

        {/* Content Container */}
        <div 
            className="flex-1 overflow-y-auto custom-scrollbar bg-white"
            onScroll={handleScroll}
        >
            <div className="p-6 sm:p-10">
                
                {/* Kenya Specific Tabs */}
                {isKenya && (
                    <div className="relative mb-10 border-b border-stone-200 pb-4">
                        <div className="flex overflow-x-auto custom-scrollbar gap-3 pb-2 pr-8">
                         <button 
                            onClick={() => setActiveTab('maasai-mara')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'maasai-mara' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Maasai Mara
                         </button>
                         <button 
                            onClick={() => setActiveTab('amboseli')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'amboseli' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Amboseli
                         </button>
                         <button 
                            onClick={() => setActiveTab('nakuru')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'nakuru' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Lake Nakuru
                         </button>
                         <button 
                            onClick={() => setActiveTab('naivasha')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'naivasha' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Naivasha
                         </button>
                         <button 
                            onClick={() => setActiveTab('hells-gate')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'hells-gate' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Hell's Gate
                         </button>
                         <button 
                            onClick={() => setActiveTab('mount-kenya')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'mount-kenya' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Mount Kenya
                         </button>
                         <button 
                            onClick={() => setActiveTab('tsavo')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'tsavo' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Tsavo
                         </button>
                         <button 
                            onClick={() => setActiveTab('nairobi')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'nairobi' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Nairobi
                         </button>
                         <button 
                            onClick={() => setActiveTab('mombasa')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'mombasa' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Mombasa
                         </button>
                         <button 
                            onClick={() => setActiveTab('diani')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'diani' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Diani Beach
                         </button>
                         <button 
                            onClick={() => setActiveTab('kilifi')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'kilifi' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Kilifi Beach
                         </button>
                         <button 
                            onClick={() => setActiveTab('nyali')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'nyali' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Nyali Beach
                         </button>
                        </div>
                        <div className="absolute top-0 right-0 bottom-4 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
                    </div>
                )}

                {/* Uganda Specific Tabs */}
                {isUganda && (
                    <div className="relative mb-10 border-b border-stone-200 pb-4">
                        <div className="flex overflow-x-auto custom-scrollbar gap-3 pb-2 pr-8">
                         <button 
                            onClick={() => setActiveTab('bwindi')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'bwindi' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Bwindi Impenetrable
                         </button>
                         <button 
                            onClick={() => setActiveTab('kibale')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'kibale' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Kibale Forest
                         </button>
                         <button 
                            onClick={() => setActiveTab('murchison')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'murchison' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Murchison Falls
                         </button>
                         <button 
                            onClick={() => setActiveTab('jinja')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'jinja' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Jinja City
                         </button>
                         <button 
                            onClick={() => setActiveTab('kampala')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'kampala' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Kampala
                         </button>
                         <button 
                            onClick={() => setActiveTab('queen-elizabeth')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'queen-elizabeth' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Queen Elizabeth
                         </button>
                         <button 
                            onClick={() => setActiveTab('kidepo')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'kidepo' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Kidepo Valley
                         </button>
                         <button 
                            onClick={() => setActiveTab('mount-elgon')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'mount-elgon' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Mt. Elgon & Coffee
                         </button>
                         <button 
                            onClick={() => setActiveTab('mgahinga')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'mgahinga' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Mount Mgahinga
                         </button>
                         <button 
                            onClick={() => setActiveTab('rwenzori')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'rwenzori' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Mount Rwenzori
                         </button>
                        </div>
                        <div className="absolute top-0 right-0 bottom-4 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
                    </div>
                )}

                {/* Rwanda Specific Tabs */}
                {isRwanda && (
                    <div className="relative mb-10 border-b border-stone-200 pb-4">
                        <div className="flex overflow-x-auto custom-scrollbar gap-3 pb-2 pr-8">
                         <button 
                            onClick={() => setActiveTab('akagera')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'akagera' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Akagera
                         </button>
                         <button 
                            onClick={() => setActiveTab('nyungwe')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'nyungwe' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Nyungwe
                         </button>
                         <button 
                            onClick={() => setActiveTab('ellen-campus')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'ellen-campus' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Ellen DeGeneres Campus
                         </button>
                         <button 
                            onClick={() => setActiveTab('kigali')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'kigali' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Kigali
                         </button>
                         <button 
                            onClick={() => setActiveTab('genocide-memorial')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'genocide-memorial' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Kigali Genocide Memorial
                         </button>
                         <button 
                            onClick={() => setActiveTab('kimironko')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'kimironko' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Kimironko
                         </button>
                         <button 
                            onClick={() => setActiveTab('kings-palace')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'kings-palace' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            King's Palace Museum
                         </button>
                         <button 
                            onClick={() => setActiveTab('lake-kivu')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'lake-kivu' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Lake Kivu
                         </button>
                         <button 
                            onClick={() => setActiveTab('mount-bisoke')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'mount-bisoke' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Mount Bisoke
                         </button>
                         <button 
                            onClick={() => setActiveTab('volcanoes-np')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'volcanoes-np' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                         >
                            Volcanoes NP
                         </button>
                        </div>
                        <div className="absolute top-0 right-0 bottom-4 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
                    </div>
                )}

                {/* Tanzania Specific Tabs */}
                {isTanzania && (
                    <div className="relative mb-10 border-b border-stone-200 pb-4">
                        <div className="flex overflow-x-auto custom-scrollbar gap-3 pb-2 pr-8">
                        <button 
                            onClick={() => setActiveTab('serengeti')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'serengeti' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Serengeti
                        </button>
                        <button 
                            onClick={() => setActiveTab('arusha')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'arusha' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Arusha
                        </button>
                        <button 
                            onClick={() => setActiveTab('tarangire')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'tarangire' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Tarangire
                        </button>
                        <button 
                            onClick={() => setActiveTab('manyara')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'manyara' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Lake Manyara
                        </button>
                         <button 
                            onClick={() => setActiveTab('ngorongoro')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'ngorongoro' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Ngorongoro Crater
                        </button>
                        <button 
                            onClick={() => setActiveTab('zanzibar')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'zanzibar' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Zanzibar
                        </button>
                        <button 
                            onClick={() => setActiveTab('stone-town')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'stone-town' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Stone Town
                        </button>
                        <button 
                            onClick={() => setActiveTab('nungwi')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'nungwi' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Nungwi Beach
                        </button>
                        <button 
                            onClick={() => setActiveTab('olduvai')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'olduvai' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Olduvai Gorge
                        </button>
                        <button 
                            onClick={() => setActiveTab('prison-island')}
                            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                                activeTab === 'prison-island' 
                                ? 'bg-safari-600 text-white shadow-lg ring-2 ring-safari-200 ring-offset-2' 
                                : 'bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 border border-stone-200'
                            }`}
                        >
                            Prison Island
                        </button>
                        </div>
                        <div className="absolute top-0 right-0 bottom-4 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
                    </div>
                )}

                {/* Wishlist Action Bar */}
                {activeTab !== 'overview' && (
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-stone-50 p-4 rounded-xl border border-stone-200">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-full shadow-sm">
                                <MapPin size={20} className="text-safari-600" />
                            </div>
                            <div>
                                <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Currently Viewing</p>
                                <h4 className="font-bold text-stone-900 text-lg">{getTabName(activeTab)}</h4>
                            </div>
                        </div>
                        <button 
                            onClick={toggleWishlist}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-sm w-full sm:w-auto justify-center ${isWishlisted ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100' : 'bg-white text-stone-700 hover:bg-stone-50 border border-stone-200'}`}
                        >
                            <Heart size={18} className={isWishlisted ? "fill-red-600" : ""} />
                            {isWishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}
                        </button>
                    </div>
                )}

                {/* Maasai Mara Content (Kenya) */}
                {isKenya && activeTab === 'maasai-mara' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Maasai Mara National Reserve
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Jewel of Kenya's Wildlife</h4>
                                <div className="prose prose-stone prose-lg max-w-none text-stone-900">
                                    <p className="leading-relaxed">
                                        The Maasai Mara National Reserve is widely regarded as the jewel of Kenya’s wildlife viewing areas. The reserve involves 1,510 square kilometers of outstanding wilderness in southwestern Kenya.
                                    </p>
                                    <p>
                                        There is no better place to witness the true spirit of Africa. The Mara offers arguably the most concentrated safari experience on the continent, with a density of wildlife that is hard to fathom until you see it with your own eyes. It is the northern extension of the Serengeti ecosystem and plays host to the world-famous Great Migration.
                                    </p>
                                    <p>
                                        The landscape is one of rolling savannahs sprinkled with acacia trees and teeming with wildlife. The Mara River cuts through the reserve, providing life to the region and setting the stage for the dramatic river crossings of the migration.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">1,510 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Altitude</span> <span className="font-semibold text-right">1,500-2,170m</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Province</span> <span className="font-semibold text-right">Rift Valley</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Main Gates</span> <span className="font-semibold text-right">Sekenani, Talek, Oloololo</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        The Maasai Mara hosts one of the highest lion densities in Africa and shares an unfenced ecosystem with the Serengeti, allowing wildlife to roam freely across borders.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1FLNsg20OkXt1FokgEjdLkEUKTTf9Vwga" alt="Maasai Mara Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1gOOQqHkw9NyNzK4Woniog1CuPdk8jqTf" alt="Wildlife in Mara" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in the Mara</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Sunrise size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sunrise & Sunset Drives</h5>
                                        <p className="text-sm text-stone-500">Big Five game drives during peak activity hours.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Great Migration</h5>
                                        <p className="text-sm text-stone-500">Witness the dramatic river crossings (Seasonal).</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 flex-shrink-0">
                                        <CloudSun size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Balloon Safaris</h5>
                                        <p className="text-sm text-stone-500">Aerial views followed by a champagne bush breakfast.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Bush Walks</h5>
                                        <p className="text-sm text-stone-500">Explore flora and fauna on foot in private conservancies.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Visits</h5>
                                        <p className="text-sm text-stone-500">Visit Maasai villages and learn about their heritage.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Moon size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Night Game Drives</h5>
                                        <p className="text-sm text-stone-500">Spot elusive nocturnal wildlife in conservancies.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photographic Safaris</h5>
                                        <p className="text-sm text-stone-500">Capture stunning wildlife moments with expert guides.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                                        <Wine size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sundowners</h5>
                                        <p className="text-sm text-stone-500">Drinks overlooking the vast plains at dusk.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Flame size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Bush Dinners</h5>
                                        <p className="text-sm text-stone-500">Dine under the stars in the wild.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Start Your Mara Adventure</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Whether you want a luxury tented camp or a family-friendly lodge, we create bespoke itineraries for the ultimate safari experience.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan Your Trip
                                    </a>
                                    <a 
                                        href="https://api.whatsapp.com/send/?phone=256771908197&text=Hello%21+I+am+interested+in+booking+a+safari+with+Chakala+Tours+and+Safaris.&type=phone_number&app_absent=0" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors"
                                    >
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Amboseli Content (Kenya) */}
                {isKenya && activeTab === 'amboseli' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Amboseli National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Land of Giants & Kilimanjaro Views</h4>
                                <div className="prose prose-stone prose-lg max-w-none text-stone-900">
                                    <p className="leading-relaxed">
                                        The Amboseli National Park is one of Kenya’s most scenic safari destinations, famed for its vast elephant herds and breathtaking views of Mount Kilimanjaro — Africa’s highest peak. Its open plains, swamps, and acacia woodlands make wildlife viewing easy and incredibly photogenic year-round.
                                    </p>
                                    <p>
                                        Amboseli is especially ideal for travellers seeking close-up elephant encounters, dramatic landscapes, and shorter safari extensions from Nairobi.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Southern Kenya</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">392 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Key Feature</span> <span className="font-semibold text-right">Mt. Kilimanjaro Views</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Large Elephant Herds</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Amboseli’s elephants are among the most studied in the world, thanks to decades of research by the Amboseli Elephant Research Project — making sightings here both spectacular and scientifically significant.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1g5XWSGycQ19JBd3njsRmwgQpM_wWLQg7" alt="Amboseli Elephants with Kilimanjaro" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1_Vcok2C9hiRmCNx9UbBO7-gJVoectI02" alt="Wildlife in Amboseli" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Amboseli</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Elephant Sightings</h5>
                                        <p className="text-sm text-stone-500">Close encounters with large herds and iconic tuskers.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Big Five Game Drives</h5>
                                        <p className="text-sm text-stone-500">Spot lion, elephant, buffalo, leopard, and rhino.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography</h5>
                                        <p className="text-sm text-stone-500">Capture iconic shots with Mount Kilimanjaro backdrop.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Over 400 species including waterbirds in the swamps.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Maasai Cultural Visits</h5>
                                        <p className="text-sm text-stone-500">Visit local villages to learn about Maasai traditions.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Observation Hill</h5>
                                        <p className="text-sm text-stone-500">Panoramic views of the park and Kilimanjaro.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Wine size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sundowners</h5>
                                        <p className="text-sm text-stone-500">Drinks with a view of Kilimanjaro at sunset.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 flex-shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Bush Breakfasts</h5>
                                        <p className="text-sm text-stone-500">Private picnic experiences in the wild.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Moon size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Night Game Drives</h5>
                                        <p className="text-sm text-stone-500">Available in select conservancies and lodges.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Witness the Giants of Africa</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    With its postcard-perfect scenery and reliable wildlife encounters, Amboseli offers one of Africa’s most iconic safari experiences.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Lake Nakuru Content (Kenya) */}
                {isKenya && activeTab === 'nakuru' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Lake Nakuru National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Kenya’s Compact Wildlife Gem</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Lake Nakuru is one of Kenya’s most scenic and wildlife-rich parks, perfect for short safaris or as part of a longer circuit including Masai Mara and Lake Naivasha. It’s compact, meaning excellent wildlife sightings in a short time.
                                    </p>
                                    <p>
                                        The park is famous for its alkaline lake, acacia woodland, waterfalls, and escarpment views. It is a sanctuary for both Black and White Rhinos and was once famous for hosting over one million flamingos, creating a breathtaking pink shoreline.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Central Kenya</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Access</span> <span className="font-semibold text-right">2.5–3 hrs from Nairobi</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Landscape</span> <span className="font-semibold text-right">Alkaline Lake & Woodland</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Best For</span> <span className="font-semibold text-right">Rhinos & Flamingos</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Lake Nakuru was once famous for hosting over one million flamingos at a time, creating a breathtaking pink shoreline visible even from the sky!
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1IGH40mTU-V_43ONy8bUoarJY9E7_FBuF" alt="Lake Nakuru Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1z9089YI2KNkCkoHfgFsOnI7jz0Gl3mZb" alt="Rhino in Nakuru" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular Activities in the Park</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Game Drives</h5>
                                        <p className="text-sm text-stone-500">Morning & afternoon drives to spot lions, leopards, and buffalo.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Rhino Tracking</h5>
                                        <p className="text-sm text-stone-500">One of Kenya’s best sanctuaries for Black & White Rhinos.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Bird Watching</h5>
                                        <p className="text-sm text-stone-500">Spot flamingos and over 400 other bird species.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Baboon Cliff</h5>
                                        <p className="text-sm text-stone-500">Visit the viewpoint for panoramic views of the lake.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Makalia Waterfalls</h5>
                                        <p className="text-sm text-stone-500">A scenic stopover within the park.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Picnic Experiences</h5>
                                        <p className="text-sm text-stone-500">Enjoy a meal surrounded by nature inside the park.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Sunrise size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Scenic Drives</h5>
                                        <p className="text-sm text-stone-500">Sunset drives along the lake shore are unforgettable.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Discover the Pink Lake</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    From rhinos to flamingos, Lake Nakuru offers a concentrated and diverse wildlife experience just a short drive from Nairobi.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan Your Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Diani Beach Content (Kenya) */}
                {isKenya && activeTab === 'diani' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Diani Beach
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Kenya’s Idyllic Indian Ocean Escape</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Diani Beach is widely described as pristine, palm-fringed, and tranquil, offering a perfect balance of relaxation and adventure. The coral reef just offshore forms a natural lagoon, creating calm, crystal-clear waters ideal for swimming year-round. Its atmosphere blends tropical serenity with vibrant Swahili coastal culture.
                                    </p>
                                    <p>
                                        Located on the South Coast of Mombasa, it features approximately 17 km of white, powdery sand bordered by lush coastal vegetation and the warm, turquoise waters of the Indian Ocean.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">South Coast, Mombasa</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Coastline</span> <span className="font-semibold text-right">~17 km</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Vibe</span> <span className="font-semibold text-right">Pristine & Tranquil</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Coral Reef Lagoon</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Diani Beach has repeatedly won Africa’s Leading Beach Destination at the World Travel Awards, earning global recognition for its natural beauty and exceptional hospitality.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/123_9icQ6w6YWvwnEXcVkKYcP0_seq0nk" alt="Diani Beach Aerial View" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1H6-5buVOyA4yCLnjJi8rCNQFd9rWjcXN" alt="Relaxing at Diani Beach" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Key & Popular Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Snorkeling & Diving</h5>
                                        <p className="text-sm text-stone-500">Explore colorful coral reefs teeming with marine life.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dolphin Safaris</h5>
                                        <p className="text-sm text-stone-500">Excursions to Wasini Island and Kisite-Mpunguti Marine Park.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Sunrise size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sunset Dhow Cruises</h5>
                                        <p className="text-sm text-stone-500">Traditional sailing experience with stunning sunset views.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Wind size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Water Sports</h5>
                                        <p className="text-sm text-stone-500">Jet skiing, kite surfing, and paddleboarding adventures.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Deep-Sea Fishing</h5>
                                        <p className="text-sm text-stone-500">Challenge yourself with big game fishing excursions.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Glass-Bottom Boat</h5>
                                        <p className="text-sm text-stone-500">View the underwater world without getting wet.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Plane size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Skydiving</h5>
                                        <p className="text-sm text-stone-500">Spectacular aerial views over the coastline.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Trees size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Colobus Conservation</h5>
                                        <p className="text-sm text-stone-500">Visit the center dedicated to protecting Angolan Colobus monkeys.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Beach Horse Riding</h5>
                                        <p className="text-sm text-stone-500">Ride along the sandy shores at sunrise or sunset.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                                        <Sparkles size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Spa & Wellness</h5>
                                        <p className="text-sm text-stone-500">Luxury treatments to rejuvenate your body and mind.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Swahili Cooking</h5>
                                        <p className="text-sm text-stone-500">Learn to cook traditional coastal dishes.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 flex-shrink-0">
                                        <Music size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nightlife & Dining</h5>
                                        <p className="text-sm text-stone-500">Enjoy beachfront dining and vibrant evening entertainment.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Escape to Paradise</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Experience the award-winning beauty of Diani Beach, where white sands meet turquoise waters for the ultimate tropical getaway.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Hell's Gate Content (Kenya) */}
                {isKenya && activeTab === 'hells-gate' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Hell's Gate National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Kenya’s Walk-Through Wilderness</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Hell’s Gate is one of the few parks in Kenya where guests can walk and cycle among wildlife without a safari vehicle. Dramatic cliffs, volcanic gorges, geothermal steam vents, and wide-open plains make it both adventurous and photogenic.
                                    </p>
                                    <p>
                                        Located near Naivasha (about 2 hours from Nairobi), it offers a unique safari experience with safe, guided walking safaris and no large predators like lions. The stunning volcanic landscapes and close proximity to Lake Naivasha make it a perfect day trip or overnight adventure.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Near Naivasha</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Altitude</span> <span className="font-semibold text-right">1,900m+</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Best Time</span> <span className="font-semibold text-right">All Year</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Walking & Cycling Safaris</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Hell’s Gate inspired the landscape of Disney’s The Lion King and is one of the very few national parks in Africa where visitors can safely explore on foot or by bicycle.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1bCnyqk4X5mEpNFVQwBQ_NRMNbDF1ajFX" alt="Hell's Gate Gorge" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1BjoSsTwF08YYuHnChclnU8ZPuDBIhVTq" alt="Cycling in Hell's Gate" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular & Must-Do Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Bike size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cycling Safari</h5>
                                        <p className="text-sm text-stone-500">Ride alongside zebra, giraffe, buffalo, and gazelles on open plains.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Gorge Walk</h5>
                                        <p className="text-sm text-stone-500">Explore narrow canyons, hot springs, and dramatic rock formations in Ol Njorowa Gorge.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-300 flex items-center justify-center text-stone-700 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Rock Climbing</h5>
                                        <p className="text-sm text-stone-500">Fischer’s Tower is perfect for beginner climbers.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Trees size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Scenic Hiking</h5>
                                        <p className="text-sm text-stone-500">Trails through volcanic terrain and panoramic viewpoints.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Wildlife Viewing</h5>
                                        <p className="text-sm text-stone-500">Spot elands, hartebeest, baboons, and over 100 bird species.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography Tours</h5>
                                        <p className="text-sm text-stone-500">Ideal for landscape and adventure photography.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Geothermal Spa Visit</h5>
                                        <p className="text-sm text-stone-500">Optional relaxation at nearby Olkaria geothermal spa.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Tent size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Camping Experience</h5>
                                        <p className="text-sm text-stone-500">For adventurous travelers wanting a raw nature stay.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Walk on the Wild Side</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for adventure seekers, families, and travelers wanting an active safari experience in Kenya.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Kilifi Beach Content (Kenya) */}
                {isKenya && activeTab === 'kilifi' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Kilifi Beach
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">A Serene, Tropical Escape on Kenya’s Coast</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located along the warm waters of the Indian Ocean, near Kilifi, Kilifi Beach is known for its white sandy shores, swaying palm trees, turquoise waters, and calm tidal creeks. The area blends coastal Swahili culture, coral reefs, and laid-back charm, making it ideal for relaxation and soft adventure.
                                    </p>
                                    <p>
                                        Kilifi sits beside the scenic Kilifi Creek, a sheltered inlet famous for its tranquil waters, dhow sailing, and spectacular sunsets.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Kilifi, North Coast</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Vibe</span> <span className="font-semibold text-right">Laid-back & Cultural</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Key Feature</span> <span className="font-semibold text-right">Kilifi Creek</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Beneath the Baobabs Festival</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Kilifi Creek is one of the most picturesque natural inlets along the Kenyan coast. Kilifi also hosts the Beneath the Baobabs Festival, East Africa’s premier alternative music and arts festival celebrating blends of underground music, immersive art, and environmental sustainability.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1i62PAzY-jy3ldiwNKX-FV5z46ZVeyD7r" alt="Kilifi Beach and Creek" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1OoIJpSH4hG5TQfqEWBwhv6Mylf--F66e" alt="Beneath the Baobabs Festival" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular & Must-Do Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 flex-shrink-0">
                                        <Sun size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Beach Relaxation</h5>
                                        <p className="text-sm text-stone-500">Sunbathing on soft white sand with ocean breeze.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dhow Sailing</h5>
                                        <p className="text-sm text-stone-500">Traditional wooden boat cruises along Kilifi Creek at sunset.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Snorkeling & Diving</h5>
                                        <p className="text-sm text-stone-500">Explore vibrant coral reefs and marine life.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Anchor size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Deep-Sea Fishing</h5>
                                        <p className="text-sm text-stone-500">Target marlin, sailfish, and tuna (seasonal).</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Kayaking & Paddleboarding</h5>
                                        <p className="text-sm text-stone-500">Calm creek waters are ideal for paddling.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Turtle size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Watamu Marine Park</h5>
                                        <p className="text-sm text-stone-500">Visit nearby protected marine ecosystem.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Tours</h5>
                                        <p className="text-sm text-stone-500">Discover local Swahili villages and cuisine.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dining & Nightlife</h5>
                                        <p className="text-sm text-stone-500">Relaxed ocean-view restaurants and bars.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Experience Coastal Magic</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for honeymooners, families, and travelers seeking a peaceful coastal retreat with authentic Swahili charm.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Mombasa Content (Kenya) */}
                {isKenya && activeTab === 'mombasa' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Mombasa
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Kenya’s Historic Coastal & Cultural Gateway</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Situated along the Indian Ocean, Mombasa is Kenya’s oldest and second-largest city, known for its white sandy beaches, coral reefs, natural harbor, and rich Swahili culture. The city blends African, Arab, Portuguese, and British influences, visible in its architecture, cuisine, and centuries-old trade history. Its strategic coastal location made it a key center in the Indian Ocean trade network.
                                    </p>
                                    <p>
                                        At the heart of the city lies Old Town, characterized by narrow winding streets, carved wooden doors, ornate balconies, and ancient mosques — a living reflection of Swahili heritage.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Coast (Indian Ocean)</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Status</span> <span className="font-semibold text-right">2nd Largest City</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Fort Jesus & Old Town</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Vibe</span> <span className="font-semibold text-right">Historic & Cultural</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Mombasa’s Fort Jesus was built in 1593 and has changed hands multiple times between Portuguese and Omani rulers — a symbol of the city’s strategic global importance.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1BwUN-eb2fhENWg5gK5YJYEF3ffDe6lcw" alt="Mombasa Old Town" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1Ldb8x3UMM9-Ny4hZTmC4jR3GX4Q-X6-L" alt="Fort Jesus" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular & Must-Do Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Visit Fort Jesus</h5>
                                        <p className="text-sm text-stone-500">16th-century Portuguese fort and UNESCO World Heritage Site.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Explore Old Town</h5>
                                        <p className="text-sm text-stone-500">Cultural walking tours and Swahili cuisine tasting.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 flex-shrink-0">
                                        <Sun size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Beach Escapes</h5>
                                        <p className="text-sm text-stone-500">Relax at Nyali, Bamburi, or Shanzu beaches.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Snorkeling & Diving</h5>
                                        <p className="text-sm text-stone-500">Coral reefs at nearby marine parks.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dhow Sunset Cruises</h5>
                                        <p className="text-sm text-stone-500">Sail along Tudor Creek or the open ocean.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Visit Haller Park</h5>
                                        <p className="text-sm text-stone-500">Nature reserve with giraffes and hippos.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <ShoppingBag size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Local Markets Tour</h5>
                                        <p className="text-sm text-stone-500">Spice markets and handicrafts shopping.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Music size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nightlife & Dining</h5>
                                        <p className="text-sm text-stone-500">Vibrant clubs and seafood restaurants.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Discover Coastal History</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for travelers seeking history, culture, beach relaxation, and coastal adventure in one destination.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Mount Kenya Content (Kenya) */}
                {isKenya && activeTab === 'mount-kenya' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Mount Kenya
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Africa’s Second-Highest Peak & UNESCO World Heritage Site</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Rising to 5,199 meters, Mount Kenya is an extinct stratovolcano and the second-highest mountain in Africa after Kilimanjaro. Located just south of the equator, it features rugged glacier-clad summits, dramatic alpine scenery, dense montane forest, bamboo zones, and Afro-alpine moorlands. Its highest peaks — Batian and Nelion — are jagged and technical, while Point Lenana offers a popular trekking summit.
                                    </p>
                                    <p>
                                        Mount Kenya National Park surrounds the mountain, protecting its unique ecosystems and crystal-clear mountain streams that feed major Kenyan rivers.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Central Kenya</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Height</span> <span className="font-semibold text-right">5,199m (Batian)</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Status</span> <span className="font-semibold text-right">UNESCO Site</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Glaciers & Trekking</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Despite being on the equator, Mount Kenya has permanent glaciers — though they are rapidly retreating due to climate change.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1buTIX_h_2uUuL1p8LZ8va_dXBLIxODuF" alt="Mount Kenya Peaks" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1PL9KEGvzsiQha-EuHXAqYCbQqtQYH3it" alt="Mount Kenya Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular & Must-Do Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Mountain Trekking</h5>
                                        <p className="text-sm text-stone-500">Multi-day hikes via Sirimon, Chogoria, or Naro Moru routes.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-300 flex items-center justify-center text-stone-700 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Summit Point Lenana</h5>
                                        <p className="text-sm text-stone-500">Accessible trekking peak at 4,985m.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-400 flex items-center justify-center text-stone-800 flex-shrink-0">
                                        <Pickaxe size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Technical Climbing</h5>
                                        <p className="text-sm text-stone-500">For experienced climbers on Batian & Nelion peaks.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Wildlife Viewing</h5>
                                        <p className="text-sm text-stone-500">Elephants, buffaloes, colobus monkeys in lower forests.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">High-altitude and forest bird species.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Tent size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Camping & Lodges</h5>
                                        <p className="text-sm text-stone-500">Scenic overnight stays on the mountain.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography Expeditions</h5>
                                        <p className="text-sm text-stone-500">Glaciers, tarn lakes, and giant lobelias.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Trout Fishing</h5>
                                        <p className="text-sm text-stone-500">In clear mountain streams (regulated).</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Conquer the Mountain</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Ideal for adventure seekers, trekkers, and nature lovers wanting dramatic alpine beauty in the heart of Kenya.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Nairobi Content (Kenya) */}
                {isKenya && activeTab === 'nairobi' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Nairobi
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Green City in the Sun</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Nairobi, Kenya’s capital and largest city, lies at about 1,795 meters above sea level and is uniquely known for its cosmopolitan atmosphere, modern skyline, and expansive green spaces. Founded in 1899 as a railway depot, it has grown into East Africa’s economic and diplomatic hub, hosting the United Nations headquarters in Africa.
                                    </p>
                                    <p>
                                        What makes Nairobi extraordinary is its rare blend of urban energy and untamed wilderness — the only capital city in the world with a national park on its doorstep.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Central Kenya</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Altitude</span> <span className="font-semibold text-right">~1,795m</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Status</span> <span className="font-semibold text-right">Capital City & UN Hub</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">National Park in City</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Nairobi is the only capital city in the world with a fully-fledged national park within its boundaries — offering safari experiences just minutes from the city center.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1h9dhrsCFjwrNwVDY1_YFRLuh4PyZRjG8" alt="Nairobi Skyline" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1p5OyIqD-R0FIbOFodtpsy3HBGk2UJgNq" alt="Giraffe Centre Nairobi" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular & Must-Do Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nairobi National Park</h5>
                                        <p className="text-sm text-stone-500">Game drives with lions and rhinos against a city skyline.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Giraffe Centre</h5>
                                        <p className="text-sm text-stone-500">Feed endangered Rothschild’s giraffes.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">David Sheldrick Trust</h5>
                                        <p className="text-sm text-stone-500">Visit the famous elephant orphanage.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-300 flex items-center justify-center text-stone-700 flex-shrink-0">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Karen Blixen Museum</h5>
                                        <p className="text-sm text-stone-500">Explore the historic colonial farmhouse.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <ShoppingBag size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">City & Cultural Tours</h5>
                                        <p className="text-sm text-stone-500">Markets, craft centers, and local cuisine.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nairobi National Museum</h5>
                                        <p className="text-sm text-stone-500">Kenya’s natural and cultural history.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dining & Nightlife</h5>
                                        <p className="text-sm text-stone-500">Trendy restaurants and rooftop lounges.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Trees size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Karura Forest Walks</h5>
                                        <p className="text-sm text-stone-500">Nature trails and waterfalls within the city.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Experience the Green City</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for travelers seeking culture, wildlife, and modern African city life in one destination.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Nyali Beach Content (Kenya) */}
                {isKenya && activeTab === 'nyali' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Nyali Beach
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">A Vibrant, Palm-Fringed Coastal Paradise</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located north of Mombasa Island, Nyali Beach stretches along the warm waters of the Indian Ocean and is known for its white sandy beaches, fringing coral reefs, tropical climate, and crystal-clear waters. The shoreline is lined with coconut palms, beachfront resorts, and lively entertainment spots, making it one of Kenya’s most accessible and cosmopolitan beach destinations.
                                    </p>
                                    <p>
                                        The protective coral reef creates relatively calm waters, ideal for swimming and marine activities.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">North Coast, Mombasa</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Vibe</span> <span className="font-semibold text-right">Vibrant & Cosmopolitan</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Best For</span> <span className="font-semibold text-right">Beach & Nightlife</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Coral Reefs</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Nyali is one of Mombasa’s most upscale residential areas, known for its modern resorts while still preserving its classic Swahili coastal charm.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/13qELGXTLrr18cz0Ur_YtgDYXs1eTNCgQ" alt="Nyali Beach Coastline" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1FpufSXrrMuAUJBezKNmfeBZXpl87-AAH" alt="Nyali Beach Resort" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular & Must-Do Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 flex-shrink-0">
                                        <Sun size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Beach Relaxation</h5>
                                        <p className="text-sm text-stone-500">Soft sand and ocean breeze.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Snorkeling & Diving</h5>
                                        <p className="text-sm text-stone-500">Explore coral reefs and colorful marine life.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Jet Skiing & Sports</h5>
                                        <p className="text-sm text-stone-500">Popular along the beachfront.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Anchor size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Deep-Sea Fishing</h5>
                                        <p className="text-sm text-stone-500">Seasonal big-game fishing excursions.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Visit Haller Park</h5>
                                        <p className="text-sm text-stone-500">Nature trails and wildlife sanctuary.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-300 flex items-center justify-center text-stone-700 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Explore Fort Jesus</h5>
                                        <p className="text-sm text-stone-500">UNESCO-listed 16th-century Portuguese fort.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Music size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dining & Nightlife</h5>
                                        <p className="text-sm text-stone-500">Ocean-view restaurants, clubs, and lounges.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Tours</h5>
                                        <p className="text-sm text-stone-500">Discover Swahili, Arab, and Portuguese influences.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Relax in Paradise</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for travelers seeking a mix of beach relaxation, marine adventure, history, and nightlife in one destination.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Naivasha Content (Kenya) */}
                {isKenya && activeTab === 'naivasha' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Naivasha
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">A Freshwater Lake Haven in the Great Rift Valley</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located northwest of Nairobi within the dramatic Great Rift Valley, Naivasha sits on the shores of Lake Naivasha, a freshwater lake fringed by papyrus and acacia woodland. At an elevation of about 1,884 meters, the area enjoys a mild, temperate climate and is surrounded by volcanic landscapes, escarpments, and dormant cones.
                                    </p>
                                    <p>
                                        Lake Naivasha is famous for its abundant birdlife and thriving hippo population, making it one of Kenya’s most scenic and relaxing safari extensions.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Great Rift Valley</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Elevation</span> <span className="font-semibold text-right">~1,884m</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Feature</span> <span className="font-semibold text-right">Freshwater Lake</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Hippos & Birdlife</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Lake Naivasha’s name comes from the Maasai word “Nai’posha,” meaning “rough water,” due to sudden afternoon winds that create dramatic waves.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1hl3ThojY3Ubt9JdgsKUhRMK2k6IwCi1_" alt="Lake Naivasha Boat Safari" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/11qBe8p8VTfflLJuBaw2T9QkeX2YfyMk3" alt="Naivasha Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular & Must-Do Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Boat Safari</h5>
                                        <p className="text-sm text-stone-500">Glide past hippos and fish eagles on the lake.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Crescent Island Walk</h5>
                                        <p className="text-sm text-stone-500">Walk among giraffes, zebras, and antelope.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Bike size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Visit Hell's Gate</h5>
                                        <p className="text-sm text-stone-500">Cycling, hiking, and exploring dramatic gorges nearby.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-300 flex items-center justify-center text-stone-700 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Mount Longonot</h5>
                                        <p className="text-sm text-stone-500">Hike a dormant stratovolcano with panoramic crater views.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Over 400 bird species recorded in the area.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Horse Riding Safaris</h5>
                                        <p className="text-sm text-stone-500">Unique wildlife encounters on horseback.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Geothermal Spa</h5>
                                        <p className="text-sm text-stone-500">Relax in naturally heated pools nearby.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Flower Farm Tours</h5>
                                        <p className="text-sm text-stone-500">Discover Kenya’s global horticulture industry.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Escape to the Lake</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for nature lovers, families, and travelers seeking soft adventure near Nairobi.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Tsavo Content (Kenya) */}
                {isKenya && activeTab === 'tsavo' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Tsavo East & West National Parks
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">A Vast, Semi-Arid & Dramatic Kenyan Wilderness</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Stretching between Nairobi and Mombasa, Tsavo forms one of the largest protected areas in the world, covering about 22,000 km². The landscape is famously semi-arid and open, dotted with acacia-commiphora bushland, savannah grasslands, riverine vegetation, volcanic hills, and lava flows — creating a raw, untamed safari atmosphere.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                                        <div className="bg-stone-50 p-4 rounded-lg border border-stone-100">
                                            <h5 className="font-bold text-stone-900 mb-2 flex items-center gap-2"><Sun size={16} className="text-orange-500"/> Tsavo East</h5>
                                            <ul className="text-sm space-y-2 list-disc list-inside text-stone-600">
                                                <li>Flat, arid plains & wide horizons</li>
                                                <li>Home to iconic “Red Elephants”</li>
                                                <li>Galana River & Yatta Plateau</li>
                                                <li>Less crowded, classic game drives</li>
                                            </ul>
                                        </div>
                                        <div className="bg-stone-50 p-4 rounded-lg border border-stone-100">
                                            <h5 className="font-bold text-stone-900 mb-2 flex items-center gap-2"><Mountain size={16} className="text-stone-600"/> Tsavo West</h5>
                                            <ul className="text-sm space-y-2 list-disc list-inside text-stone-600">
                                                <li>Rugged volcanic terrain & springs</li>
                                                <li>Mzima Springs (hippos & crocs)</li>
                                                <li>Shetani Lava Flow & Rhino Sanctuary</li>
                                                <li>Lusher, topographically varied</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Between Nairobi & Mombasa</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">~22,000 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Feature</span> <span className="font-semibold text-right">Red Elephants & Lava</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Mzima Springs</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Tsavo’s legendary “Man-Eaters of Tsavo” lions in 1898 reportedly halted railway construction, making the park one of Africa’s most historically famous safari destinations.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1PPg0jwZNoq-MSzV4QHEJOWsx2YWnMvbX" alt="Tsavo Red Elephants" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1JDmY6c17e07eca6pL-G7qFiyt_El-M-v" alt="Tsavo Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular & Must-Do Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Sunrise size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Game Drives</h5>
                                        <p className="text-sm text-stone-500">Sunrise & sunset drives across vast plains.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Big Five Tracking</h5>
                                        <p className="text-sm text-stone-500">Rhinos mainly found in Tsavo West.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Mzima Springs</h5>
                                        <p className="text-sm text-stone-500">Underwater viewing chamber for hippos.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center text-stone-300 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Shetani Lava Flow</h5>
                                        <p className="text-sm text-stone-500">Explore dramatic black volcanic landscapes.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Over 500 bird species recorded.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography</h5>
                                        <p className="text-sm text-stone-500">Stunning landscape & wildlife shots.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Bush Walks</h5>
                                        <p className="text-sm text-stone-500">Available in select areas for close encounters.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Wine size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sundowners</h5>
                                        <p className="text-sm text-stone-500">Drinks with views from scenic viewpoints.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA Banner */}
                        <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Explore the Wilderness</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for travelers seeking vastness, dramatic scenery, and authentic wilderness solitude.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Serengeti Content (Tanzania) */}
                {isTanzania && activeTab === 'serengeti' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Serengeti National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Endless Plains & Great Migration</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in northern Tanzania, Serengeti National Park is one of Africa’s most iconic wildlife destinations, renowned for its vast, endless plains (the word “Serengeti” comes from the Maasai word Siringet, meaning “endless plains”). Covering about 14,750 square kilometers, it features sweeping savanna grasslands, acacia woodlands, and riverine forests that create one of the most spectacular ecosystems on Earth.
                                    </p>
                                    <p>
                                        The park is globally famous for the Great Migration, the largest terrestrial mammal migration in the world, where over 1.5 million wildebeest, accompanied by hundreds of thousands of zebras and gazelles, move in a dramatic, seasonal cycle in search of fresh grazing. Serengeti is also home to the “Big Five” — lion, leopard, elephant, buffalo, and rhino — and boasts one of the highest predator densities in Africa.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Northern Tanzania</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">~14,750 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Meaning</span> <span className="font-semibold text-right">"Endless Plains"</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Great Migration & Big 5</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Serengeti National Park is a UNESCO World Heritage Site and supports the largest remaining unaltered mammal migration on the planet.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1BzPP_oruIPWKN8jagqPBmTFG2VtZfJvi" alt="Serengeti Plains" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1ejktgIybRaWPA97E5UlWmxW2ommx07LU" alt="Wildlife in Serengeti" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Serengeti</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Classic Game Drives</h5>
                                        <p className="text-sm text-stone-500">Safaris across open plains to witness lions, cheetahs, and herds.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Great Migration Viewing</h5>
                                        <p className="text-sm text-stone-500">Tracking wildebeest crossings and predator encounters.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 flex-shrink-0">
                                        <Plane size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Hot Air Balloon Safari</h5>
                                        <p className="text-sm text-stone-500">Sunrise flight followed by a champagne bush breakfast.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Maasai Cultural Visits</h5>
                                        <p className="text-sm text-stone-500">Authentic interaction to learn about traditions and lifestyle.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Over 500 bird species in a photographer's paradise.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography Safaris</h5>
                                        <p className="text-sm text-stone-500">Capture breathtaking landscapes and dramatic wildlife moments.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Witness the Great Migration</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    The Serengeti delivers raw wilderness, dramatic wildlife encounters, and truly unforgettable safari moments.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a 
                                        href="https://api.whatsapp.com/send/?phone=256771908197&text=Hello%21+I+am+interested+in+booking+a+safari+with+Chakala+Tours+and+Safaris.&type=phone_number&app_absent=0" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors"
                                    >
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Arusha Content (Tanzania) */}
                {isTanzania && activeTab === 'arusha' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Arusha
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Safari Capital of Northern Tanzania</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Nestled at the foot of Mount Meru, Arusha is a vibrant city surrounded by rolling highlands, fertile volcanic soils, and scenic landscapes. Often called the gateway to Tanzania’s northern safari circuit, it serves as the starting point for adventures to Serengeti, Ngorongoro, and Kilimanjaro. The city enjoys a mild climate due to its altitude (about 1,400 meters above sea level).
                                    </p>
                                    <p>
                                        Arusha blends cosmopolitan energy with Maasai culture, lively markets, coffee estates, and sweeping mountain views.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Northern Tanzania</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Altitude</span> <span className="font-semibold text-right">~1,400m</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Role</span> <span className="font-semibold text-right">Safari Capital & Diplomatic Hub</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Mt. Meru & Arusha NP</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Arusha is often referred to as the “Geneva of Africa” because it hosts international diplomatic events and tribunals, highlighting its regional importance.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/102mH3VQehY4rR1KcgAEOrmA9U2_z6OG7" alt="Arusha City & Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/18HCuJ4kavI7QND7b-Ol2olP98qW12Wnx" alt="Mount Meru View" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Arusha</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Arusha National Park</h5>
                                        <p className="text-sm text-stone-500">Canoeing, walking safaris, giraffes, and flamingos.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Climb Mount Meru</h5>
                                        <p className="text-sm text-stone-500">Tanzania’s second-highest peak.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Tours</h5>
                                        <p className="text-sm text-stone-500">Maasai village visits and local market exploration.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Coffee Plantation Tours</h5>
                                        <p className="text-sm text-stone-500">Learn about Tanzania’s Arabica coffee production.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Explore Lake Duluti</h5>
                                        <p className="text-sm text-stone-500">Canoeing and nature walks.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Sparkles size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Heritage Centre</h5>
                                        <p className="text-sm text-stone-500">Art, gemstones, and Tanzanite discovery.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Ngorongoro & Serengeti</h5>
                                        <p className="text-sm text-stone-500">Day trips to world-famous wildlife reserves.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">City Dining & Nightlife</h5>
                                        <p className="text-sm text-stone-500">Rooftop restaurants and safari lodges.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Discover the Gateway</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for safari travelers seeking culture, scenery, and adventure in one dynamic destination.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Tarangire Content (Tanzania) */}
                {isTanzania && activeTab === 'tarangire' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Tarangire National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Home of Giants: Elephants & Baobabs</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in northern Tanzania, Tarangire National Park is famous for its vast savanna landscapes, seasonal swamps, and the life-giving Tarangire River that flows through the park. Covering approximately 2,850 square kilometers, it is especially renowned for its large elephant herds and iconic ancient baobab trees that dominate the horizon.
                                    </p>
                                    <p>
                                        During the dry season (June–October), the park becomes a vital refuge for wildlife as animals migrate toward the Tarangire River, creating dense concentrations of zebra, wildebeest, buffalo, giraffe, and antelope. Tarangire is also known for its impressive predator sightings, including lions, leopards, and cheetahs, as well as over 500 recorded bird species, making it a premier birdwatching destination.
                                    </p>
                                    <p>
                                        Compared to other northern circuit parks, Tarangire offers a more peaceful, uncrowded, and authentic safari atmosphere, ideal for travelers seeking raw wilderness beauty.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Northern Tanzania</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">~2,850 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Elephants & Baobabs</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Best Time</span> <span className="font-semibold text-right">June–October</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Tarangire hosts one of the largest elephant populations in northern Tanzania, with herds sometimes numbering over 300 individuals during peak season.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1CA5cHeoONKenn9KG5Bny9OoyiQyPpzv2" alt="Elephants in Tarangire" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1g5XWSGycQ19JBd3njsRmwgQpM_wWLQg7" alt="Baobab Trees Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Tarangire</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Game Drives by the River</h5>
                                        <p className="text-sm text-stone-500">Prime wildlife viewing during dry season as herds gather at water sources.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Elephant Tracking</h5>
                                        <p className="text-sm text-stone-500">Observe multi-generational elephant families in high density.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching Safaris</h5>
                                        <p className="text-sm text-stone-500">Spot colorful species such as yellow-collared lovebirds and hornbills.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Walking Safaris</h5>
                                        <p className="text-sm text-stone-500">Experience the bush on foot for a close-up look at flora and tracks.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography Safaris</h5>
                                        <p className="text-sm text-stone-500">Capture dramatic baobab silhouettes and golden grasslands.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Maasai Cultural Visits</h5>
                                        <p className="text-sm text-stone-500">Engage with Maasai traditions and pastoral lifestyles nearby.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Experience Raw Wilderness</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Tarangire offers scenic beauty, extraordinary elephant encounters, and classic African wilderness charm.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Lake Manyara Content (Tanzania) */}
                {isTanzania && activeTab === 'manyara' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Lake Manyara National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">A Scenic Rift Valley Gem with Diverse Ecosystems</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Nestled at the base of the Great Rift Valley escarpment, Lake Manyara National Park is known for its dramatic setting, groundwater forests, acacia woodland, open grasslands, and alkaline (soda) lake. Though relatively small (about 330 km²), nearly two-thirds of the park is covered by the shallow Lake Manyara, creating a rich habitat for wildlife and birdlife.
                                    </p>
                                    <p>
                                        The park is often described as having remarkable ecological diversity in a compact area, making it ideal for a short yet rewarding safari.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">~330 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Rift Valley Escarpment</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Ecosystem</span> <span className="font-semibold text-right">Groundwater Forest & Lake</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Famous For</span> <span className="font-semibold text-right">Tree-Climbing Lions</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Ernest Hemingway once described Lake Manyara as “the loveliest I had seen in Africa,” highlighting its breathtaking scenery and tranquil beauty.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1xCxv4FAN0gUgwkbwpt_E4G3FJo8khvrR" alt="Lake Manyara Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1yo7A69gGMk1YiHCr1WL0u-W0pTblX_UR" alt="Tree Climbing Lions" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Lake Manyara</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Game Drives</h5>
                                        <p className="text-sm text-stone-500">Spot elephants, giraffes, buffaloes, hippos, and baboons.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Tree-Climbing Lions</h5>
                                        <p className="text-sm text-stone-500">Search for this rare and iconic wildlife behavior.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Flamingo Viewing</h5>
                                        <p className="text-sm text-stone-500">Seasonal pink flocks along the alkaline lake.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Over 400 recorded species in diverse habitats.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Canoeing (Seasonal)</h5>
                                        <p className="text-sm text-stone-500">Guided excursions on the lake (water levels permitting).</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-lime-100 flex items-center justify-center text-lime-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Treetop Walkway</h5>
                                        <p className="text-sm text-stone-500">Elevated forest canopy experience.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Tours</h5>
                                        <p className="text-sm text-stone-500">Visit nearby Mto wa Mbu village for local insights.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography Safaris</h5>
                                        <p className="text-sm text-stone-500">Capture forest, lake, and escarpment contrasts.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Experience Ecological Diversity</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for travelers seeking diverse landscapes, birdlife, and unique wildlife encounters in a compact park.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Ngorongoro Content (Tanzania) */}
                {isTanzania && activeTab === 'ngorongoro' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Ngorongoro Crater
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The World’s Largest Intact Volcanic Caldera</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located within the Ngorongoro Conservation Area, the Ngorongoro Crater is a vast, unbroken and unflooded volcanic caldera formed about two to three million years ago when a giant volcano collapsed. Covering roughly 260 km² and with walls rising about 600 meters high, it creates a natural wildlife enclosure often described as Africa’s “Garden of Eden.”
                                    </p>
                                    <p>
                                        The crater floor features grasslands, swamps, acacia woodland, and soda lakes, supporting an extraordinary concentration of wildlife year-round.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Type</span> <span className="font-semibold text-right">Volcanic Caldera</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Depth</span> <span className="font-semibold text-right">~600m</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">~260 km²</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Black Rhinos & Big 5</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Ngorongoro Crater is often called “Africa’s Eden” because its enclosed ecosystem allows wildlife to live and thrive within the protective crater walls year-round.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1-DpeCXFpA2QFSEOGQ3yDGqlW-0dxwpJS" alt="Ngorongoro Crater View" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1oiFBHzfFm5VK0iNIHO1NAPVu0APnGKEb" alt="Wildlife in Crater" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Ngorongoro</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Crater Floor Game Drive</h5>
                                        <p className="text-sm text-stone-500">Exceptional Big Five sightings in one day.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Rhino Tracking</h5>
                                        <p className="text-sm text-stone-500">One of the best places to see endangered black rhino.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Visit Lake Magadi</h5>
                                        <p className="text-sm text-stone-500">Seasonal flamingos and hippos.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Crater Rim Photography</h5>
                                        <p className="text-sm text-stone-500">Dramatic sunrise and misty landscapes.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Visits</h5>
                                        <p className="text-sm text-stone-500">Maasai boma experiences within the conservation area.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Nature Walks</h5>
                                        <p className="text-sm text-stone-500">In designated highland areas.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Olduvai Gorge Excursion</h5>
                                        <p className="text-sm text-stone-500">Visit the “Cradle of Mankind” archaeological site.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Visit Africa's Eden</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for travelers seeking dramatic scenery, dense wildlife populations, and one of Africa’s most iconic safari experiences.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Zanzibar Content (Tanzania) */}
                {isTanzania && activeTab === 'zanzibar' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Zanzibar
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Spice Island</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Zanzibar is a semi-autonomous archipelago in the Indian Ocean, off the coast of Tanzania, celebrated for its white-sand beaches, turquoise waters, and rich cultural heritage. Often called the “Spice Island,” it has a fascinating history shaped by African, Arab, Persian, Indian, and European influences.
                                    </p>
                                    <p>
                                        At the heart of Zanzibar lies Stone Town, a UNESCO World Heritage Site known for its narrow winding streets, carved wooden doors, coral stone buildings, and bustling bazaars. The island’s atmosphere is a vibrant blend of Swahili culture, historic trade routes, and tropical island serenity.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Indian Ocean</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Capital</span> <span className="font-semibold text-right">Zanzibar City</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Famous For</span> <span className="font-semibold text-right">Spices & Beaches</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Culture</span> <span className="font-semibold text-right">Swahili</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Zanzibar was once one of the world’s leading producers of cloves and remains globally famous as the historic “Spice Island.”
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/19LRKNuUuzlAwpoGGqs5YezFOru2SXtWz" alt="Zanzibar Beaches" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1pvrz11RsFWWE2vaqY0eSp11TIySHP4jX" alt="Stone Town Architecture" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Zanzibar</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Spice Farm Experience</h5>
                                        <p className="text-sm text-stone-500">Smell, taste, and learn about cloves, nutmeg, cinnamon, vanilla, and tropical fruits.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Beach Relaxation</h5>
                                        <p className="text-sm text-stone-500">Unwind on the pristine beaches of Nungwi, Kendwa, Paje, and Jambiani.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dolphin & Marine Tours</h5>
                                        <p className="text-sm text-stone-500">Swim with dolphins (seasonal), explore coral reefs, or visit Mnemba Atoll.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Night Markets</h5>
                                        <p className="text-sm text-stone-500">Taste fresh seafood, Zanzibari pizza, and aromatic dishes at Forodhani Gardens.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dhow Sunset Cruises</h5>
                                        <p className="text-sm text-stone-500">Enjoy traditional sailing experiences as the sun sets over the ocean.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Stone Town Tour</h5>
                                        <p className="text-sm text-stone-500">Explore narrow streets, carved doors, and historic sites of the UNESCO World Heritage Site.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Escape to the Spice Island</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Zanzibar perfectly combines history, culture, marine adventure, and barefoot luxury—an unforgettable Indian Ocean escape.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Stone Town Content (Tanzania) */}
                {isTanzania && activeTab === 'stone-town' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Stone Town
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">A UNESCO World Heritage Site of Swahili Coastal Culture</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located on the western coast of Unguja, Stone Town is the historic heart of Zanzibar City and a fine example of Swahili coastal trading towns. It is renowned for its narrow winding streets, coral stone buildings, carved wooden doors, ornate balconies, and bustling bazaars. The town reflects a unique blend of African, Arab, Persian, Indian, and European influences, shaped by centuries of Indian Ocean trade.
                                    </p>
                                    <p>
                                        Its architecture and urban fabric remain largely intact, preserving the atmosphere of a 19th-century trading port.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Western coast of Unguja</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Status</span> <span className="font-semibold text-right">UNESCO World Heritage Site</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Swahili Architecture & Culture</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Vibe</span> <span className="font-semibold text-right">Historic & Bustling</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Stone Town’s intricately carved wooden doors were historically designed to display the wealth and status of the homeowner — the more elaborate the carving, the higher the prestige.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1kotBInqNPstnui7j1wuJGbC1h35C964e" alt="Stone Town Architecture" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1HvF9b2MlhxzTD0AsCJQX80CUt2y8pCxi" alt="Stone Town Streets" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Stone Town</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Walking Tour of Old Town</h5>
                                        <p className="text-sm text-stone-500">Explore maze-like alleys and historic landmarks.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Visit House of Wonders</h5>
                                        <p className="text-sm text-stone-500">Iconic former sultan’s palace.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Explore Old Fort</h5>
                                        <p className="text-sm text-stone-500">17th-century Omani fort.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Music size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Freddie Mercury House</h5>
                                        <p className="text-sm text-stone-500">Birthplace of the Queen singer.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Spice Tour Excursion</h5>
                                        <p className="text-sm text-stone-500">Discover Zanzibar’s famous spice heritage.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Forodhani Gardens</h5>
                                        <p className="text-sm text-stone-500">Taste local seafood and Swahili dishes at the night market.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dhow Sunset Cruise</h5>
                                        <p className="text-sm text-stone-500">Sail along the historic waterfront.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Former Slave Market Site</h5>
                                        <p className="text-sm text-stone-500">Insight into East Africa’s history.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Discover Swahili Heritage</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for culture lovers, history enthusiasts, and travelers seeking authentic Swahili heritage experiences.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Nungwi Beach Content (Tanzania) */}
                {isTanzania && activeTab === 'nungwi' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Nungwi Beach
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Zanzibar’s Lively Tropical Paradise</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located at the northern tip of Unguja (commonly known as Zanzibar Island), Nungwi Beach is famous for its powdery white sand, turquoise waters, swaying palm trees, and vibrant beach atmosphere. Unlike much of Zanzibar’s coastline, Nungwi experiences minimal tidal variation, meaning visitors can swim in the warm Indian Ocean waters throughout the day.
                                    </p>
                                    <p>
                                        Once a traditional fishing and dhow-building village, Nungwi has grown into one of Zanzibar’s most popular beach destinations while still preserving elements of its Swahili coastal heritage.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Northern Tip of Zanzibar</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Minimal Tidal Variation</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Vibe</span> <span className="font-semibold text-right">Lively & Tropical</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Best For</span> <span className="font-semibold text-right">Swimming & Sunsets</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Nungwi is one of the few beaches in Zanzibar where you can swim comfortably at any time of day due to its limited tidal change — a rare advantage on the island.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1VOyJ816jNqqxhDyS1mQOef2P22_PW_2e" alt="Nungwi Beach" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1U7uG-4-oVy_cmW9MWvrbY8hDbUMFF4o7" alt="Nungwi Sunset" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Nungwi</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Beach Relaxation & Swimming</h5>
                                        <p className="text-sm text-stone-500">Enjoy uninterrupted ocean access all day.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Anchor size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Snorkeling & Scuba Diving</h5>
                                        <p className="text-sm text-stone-500">Explore vibrant coral reefs and tropical fish.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dhow Sunset Cruises</h5>
                                        <p className="text-sm text-stone-500">Traditional wooden sailing experience.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dolphin Tours</h5>
                                        <p className="text-sm text-stone-500">Marine excursions along the northern coast.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Anchor size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Deep-Sea Fishing</h5>
                                        <p className="text-sm text-stone-500">Target tuna, marlin, and sailfish (seasonal).</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Turtle Conservation</h5>
                                        <p className="text-sm text-stone-500">Visit Mnarani Marine Turtles Conservation Pond.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                                        <Wine size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dining & Nightlife</h5>
                                        <p className="text-sm text-stone-500">Lively bars and ocean-view restaurants.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Village Walks</h5>
                                        <p className="text-sm text-stone-500">Discover local fishing and boat-building traditions.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Relax in Paradise</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for honeymooners, beach lovers, and travelers seeking both relaxation and vibrant coastal energy.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Olduvai Gorge Content (Tanzania) */}
                {isTanzania && activeTab === 'olduvai' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Olduvai Gorge
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The “Cradle of Mankind” in the Great Rift Valley</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located within the eastern Serengeti plains and the Ngorongoro Conservation Area, Olduvai Gorge is one of the world’s most important paleoanthropological sites. Often called the “Cradle of Mankind,” this steep-sided ravine stretches about 48 km long and has yielded some of the earliest evidence of human ancestors.
                                    </p>
                                    <p>
                                        The gorge exposes stratified rock layers that preserve millions of years of history, including fossils of early hominins such as Homo habilis. Groundbreaking discoveries by the Leakey family in the 20th century placed Olduvai at the center of human evolutionary research.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Eastern Serengeti / Ngorongoro</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Significance</span> <span className="font-semibold text-right">Paleoanthropological Site</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Early Human Fossils</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Period</span> <span className="font-semibold text-right">~2 Million Years</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Some of the earliest known stone tools — dating back nearly 2 million years — were discovered at Olduvai Gorge, helping scientists understand the origins of human technology.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1igTgVXwBCzmHBTl2hE8zYggO8MRf8btS" alt="Olduvai Gorge Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1cw3dYtqoKAi7Kyp8L-YIWH-_ooNvTsXB" alt="Olduvai Excavation Site" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Olduvai</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Olduvai Gorge Museum</h5>
                                        <p className="text-sm text-stone-500">Learn about fossil discoveries and early stone tools.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Gorge Tour</h5>
                                        <p className="text-sm text-stone-500">Walk along the rim and view exposed sediment layers.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Archaeological Site Visit</h5>
                                        <p className="text-sm text-stone-500">See excavation points where hominin fossils were found.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography Stops</h5>
                                        <p className="text-sm text-stone-500">Capture sweeping Rift Valley plains.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Combine with Ngorongoro Safari</h5>
                                        <p className="text-sm text-stone-500">Perfect stop en route to crater game drives.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Encounters</h5>
                                        <p className="text-sm text-stone-500">Learn about Maasai heritage in surrounding areas.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Discover Human Origins</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for history enthusiasts and safari travelers seeking a deeper connection to humanity’s ancient past.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Prison Island Content (Tanzania) */}
                {isTanzania && activeTab === 'prison-island' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Prison Island (Changuu Island)
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">A Historical & Natural Gem off Stone Town</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Prison Island, officially known as Changuu Island, lies about 5–6 km northwest of Stone Town. This small, picturesque island is surrounded by crystal-clear turquoise waters, white sandy shores, and vibrant coral reefs.
                                    </p>
                                    <p>
                                        Originally intended in the 1890s as a prison (though never actually used to house inmates), the island later functioned as a quarantine station for yellow fever cases. Today, it is one of Zanzibar’s most popular half-day excursions, blending history, nature, and marine beauty in one unforgettable experience.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">~5km off Stone Town</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Famous For</span> <span className="font-semibold text-right">Giant Tortoises</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>History</span> <span className="font-semibold text-right">Prison/Quarantine</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Activity</span> <span className="font-semibold text-right">Snorkeling & History</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Some of the Aldabra tortoises on Prison Island were a gift from the Seychelles in 1919, and a few are believed to be over 120 years old!
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1syoJTpNE4Zque031Zpqb8baDJcr72DcX" alt="Prison Island Tortoises" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1I78W0C_ZYO8lrHW8Nl6vaH_xCMFDH68Z" alt="Prison Island Beach" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences on Prison Island</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Turtle size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Meet Giant Tortoises</h5>
                                        <p className="text-sm text-stone-500">Feed and photograph Aldabra giant tortoises, some over 100 years old.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Snorkeling</h5>
                                        <p className="text-sm text-stone-500">Explore colorful coral reefs and tropical fish in pristine waters.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Palmtree size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Relax on the Beach</h5>
                                        <p className="text-sm text-stone-500">Enjoy swimming and sunbathing on quiet sandy shores.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Historic Ruins Tour</h5>
                                        <p className="text-sm text-stone-500">Walk through old prison and quarantine station buildings.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Scenic Photography</h5>
                                        <p className="text-sm text-stone-500">Capture views of Stone Town’s coastline and lush greenery.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Experience History & Nature</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Prison Island offers a perfect blend of heritage, wildlife encounters, and tropical relaxation—an essential Zanzibar experience.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Kibale Forest Content (Uganda) */}
                {isUganda && activeTab === 'kibale' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Kibale National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Primate Capital of the World</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in western Uganda, Kibale National Park is a lush tropical rainforest renowned for its exceptional biodiversity and the highest concentration of primates in Africa. Covering approximately 795 km², the park features moist evergreen forest, swamp wetlands, and grassland clearings, creating a rich and vibrant ecosystem.
                                    </p>
                                    <p>
                                        Kibale is most famous for its population of over 1,500 chimpanzees, alongside 12 other primate species including red colobus monkeys, L’Hoest’s monkeys, and grey-cheeked mangabeys. The forest canopy is alive with bird calls, butterflies, and diverse plant life, making it a paradise for nature lovers.
                                    </p>
                                    <h5 className="text-lg font-bold text-stone-900 mt-6 mb-2">Chimpanzee Tracking Experience</h5>
                                    <p>
                                        Chimpanzee tracking is Kibale’s signature activity. Guided by expert rangers, visitors trek through dense forest trails in search of habituated chimp families. Once located, you spend one unforgettable hour observing their human-like behavior—grooming, playing, feeding, and communicating with loud pant-hoots echoing through the forest. It’s an intimate, thrilling, and educational wildlife encounter.
                                    </p>
                                    <p>
                                        For deeper immersion, the Chimpanzee Habituation Experience allows up to four hours with researchers and chimps in their natural habitat.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Western Uganda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">~795 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">13 Primate Species</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Famous For</span> <span className="font-semibold text-right">Chimpanzees</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Kibale is the only protected area in Uganda that serves as a home to the endangered Uganda Mangabey (Lophocebus ugandae), a unique, endemic primate species identified in 2007.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80" alt="Chimpanzee in Kibale" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=800&q=80" alt="Kibale Forest" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Kibale</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Chimpanzee Tracking</h5>
                                        <p className="text-sm text-stone-500">Trek through dense forest to meet habituated chimp families.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Bigodi Wetland Walk</h5>
                                        <p className="text-sm text-stone-500">Guided nature walk in a sanctuary rich with birds and primates.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Spot over 350 bird species including the Green-breasted Pitta.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Forest Hikes</h5>
                                        <p className="text-sm text-stone-500">Explore diverse trails and discover rare plant life.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Moon size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nocturnal Forest Walks</h5>
                                        <p className="text-sm text-stone-500">Search for bushbabies, pottos, and other night creatures.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Community Tours</h5>
                                        <p className="text-sm text-stone-500">Engage with local communities and learn about their culture.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Crater Lakes Exploration</h5>
                                        <p className="text-sm text-stone-500">Visit the scenic crater lakes near the park.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Meet Our Closest Relatives</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Experience the thrill of tracking chimpanzees in their natural habitat in the Primate Capital of the World.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Bwindi Impenetrable Content (Uganda) */}
                {isUganda && activeTab === 'bwindi' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Bwindi Impenetrable National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Ultimate Gorilla Trekking Experience</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in southwestern Uganda along the edge of the Albertine Rift, Bwindi Impenetrable National Park is an ancient, biodiverse rainforest famous for its dense, impenetrable vegetation and mist-covered hills. This UNESCO World Heritage Site protects one of the richest ecosystems in East Africa and is home to nearly half of the world’s remaining mountain gorillas.
                                    </p>
                                    <p>
                                        Bwindi’s dramatic terrain of steep valleys, tangled vines, and thick canopy creates a truly wild and untouched atmosphere. The park hosts over 120 mammal species, 350 bird species, and countless butterflies, making it a biodiversity hotspot.
                                    </p>
                                    <h5 className="text-lg font-bold text-stone-900 mt-6 mb-2">Gorilla Tracking Experience</h5>
                                    <p>
                                        Gorilla tracking is the park’s flagship activity — a once-in-a-lifetime wildlife encounter. Guided by experienced rangers, visitors trek through the forest to locate a habituated gorilla family. Once found, guests spend one magical hour observing these gentle giants as they feed, groom, and interact.
                                    </p>
                                    <p>
                                        The experience is intimate, emotional, and deeply moving — standing just meters away from a dominant silverback in his natural habitat is unforgettable.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Southwestern Uganda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Status</span> <span className="font-semibold text-right">UNESCO World Heritage Site</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Mountain Gorillas</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Biodiversity</span> <span className="font-semibold text-right">120+ Mammals, 350+ Birds</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        The park houses over 450 of the 1,063+ mountain gorillas found in the wild, making it the premier location for gorilla trekking. The park also features an incredibly dense, ancient forest with over 160 tree species and 100+ types of ferns, often referred to as "a place full of darkness."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1TsZWsJEsAo88pKerO-Ngn3y1jLLrpmrF" alt="Bwindi Gorilla" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1CduYJ7vSmD1m5tQ8dehLAWxPOy3UQVCj" alt="Bwindi Forest" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Bwindi</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Gorilla Tracking</h5>
                                        <p className="text-sm text-stone-500">Trek through dense forest to meet a habituated mountain gorilla family.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Gorilla Habituation</h5>
                                        <p className="text-sm text-stone-500">Spend up to four hours with researchers and trackers for deeper insight.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Nature Walks</h5>
                                        <p className="text-sm text-stone-500">Explore waterfalls, birdlife, and forest trails.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Spot rare Albertine Rift endemics in one of Africa’s top birding destinations.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Batwa Cultural Experience</h5>
                                        <p className="text-sm text-stone-500">Learn from the indigenous Batwa community about traditional forest life.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Encounter the Gentle Giants</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    A journey to Bwindi is more than a safari; it’s a life-changing encounter with our closest relatives in the wild.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a 
                                        href="https://api.whatsapp.com/send/?phone=256771908197&text=Hello%21+I+am+interested+in+booking+a+safari+with+Chakala+Tours+and+Safaris.&type=phone_number&app_absent=0" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors"
                                    >
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Murchison Falls Content (Uganda) */}
                {isUganda && activeTab === 'murchison' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Murchison Falls National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Uganda’s Most Powerful Wilderness</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in northwestern Uganda, Murchison Falls National Park is the country’s largest and oldest conservation area, covering vast savannah plains, riverine forests, and woodlands. The park is dramatically split by the mighty Nile River, which explodes through a narrow 7-metre gorge before plunging 43 metres below at the spectacular Murchison Falls—creating what many describe as the “world’s most powerful waterfall.”
                                    </p>
                                    <p>
                                        This breathtaking landscape offers a true African safari atmosphere: golden grasslands dotted with acacia trees, large elephant herds, towering giraffes, lions, buffaloes, leopards, and one of Uganda’s largest populations of hippos and Nile crocodiles along the riverbanks. Bird lovers can spot over 450 bird species, including the rare shoebill stork.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Northwestern Uganda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Status</span> <span className="font-semibold text-right">Largest National Park</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Murchison Falls</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Wildlife</span> <span className="font-semibold text-right">Big 4, Hippos, Crocs</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        The Nile at Murchison Falls forces millions of litres of water per second through a gorge only about 7 metres wide—creating a thunderous roar and permanent rainbow mist visible from afar.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/18ZPiwxD7KV88aTCz2nHhF2ZN3dxdnTAQ" alt="Murchison Falls" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1leiAzbsW_1P4PJ_lgJH2Rx6BzFujvE-Y" alt="Wildlife in Murchison" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Murchison Falls</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Game Drives</h5>
                                        <p className="text-sm text-stone-500">Search for lions, Rothschild’s giraffes, elephants, and hartebeests.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Boat Cruise to the Falls</h5>
                                        <p className="text-sm text-stone-500">Sail upstream on the Nile surrounded by hippos and crocodiles.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Top of the Falls Hike</h5>
                                        <p className="text-sm text-stone-500">Feel the thunder, mist, and raw power of the Nile.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Delta Boat Safari</h5>
                                        <p className="text-sm text-stone-500">Excellent for shoebill tracking and bird photography.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Chimpanzee Trekking</h5>
                                        <p className="text-sm text-stone-500">Encounter habituated chimpanzees in Budongo Forest.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 flex-shrink-0">
                                        <CloudSun size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Hot Air Balloon Safari</h5>
                                        <p className="text-sm text-stone-500">A sunrise aerial view of the vast wilderness.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nature Walks</h5>
                                        <p className="text-sm text-stone-500">Guided exploration of unique ecosystems.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sport Fishing</h5>
                                        <p className="text-sm text-stone-500">Challenge yourself with the legendary Nile perch.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Feel the Power of the Nile</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Perfect for wildlife lovers, photographers, and adventure seekers alike.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Jinja City Content (Uganda) */}
                {isUganda && activeTab === 'jinja' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Jinja City
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Adventure Capital of East Africa</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located on the northern shores of Lake Victoria, Jinja is a historic riverside town and one of Uganda’s most exciting tourism hubs. Once an important industrial center, today it is celebrated for its scenic river landscapes, tropical climate, and vibrant adventure scene.
                                    </p>
                                    <h5 className="text-lg font-bold text-stone-900 mt-6 mb-2">Source of the Nile</h5>
                                    <p>
                                        Jinja is globally renowned as the historic source of the River Nile, the longest river in the world, which begins its remarkable 6,650 km journey from Lake Victoria to the Mediterranean Sea. The source is marked by calm, shimmering waters, small islands, and lush greenery—offering peaceful boat rides and iconic photo opportunities. Nearby, the Nile transforms into powerful white-water rapids, creating one of Africa’s top adventure destinations.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Lake Victoria Shores</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Status</span> <span className="font-semibold text-right">Adventure Capital</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Source of the Nile</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Vibe</span> <span className="font-semibold text-right">Historic & Adrenaline</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Jinja city is famously located at the source of the Nile, the world's longest river, making it a major tourist destination.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/15xWi0GCKgCamDL7zLc0zRdD1DFuVS35b" alt="Jinja Source of the Nile" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1Walr9pumNcuRge2ExxAoCUGyQmodwfL8" alt="Adventure in Jinja" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Jinja</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">White-Water Rafting</h5>
                                        <p className="text-sm text-stone-500">World-class Grade 3–5 rapids on the Nile.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Kayaking</h5>
                                        <p className="text-sm text-stone-500">Both extreme rapid runs and gentle sunset paddles.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Boat Cruise to Source</h5>
                                        <p className="text-sm text-stone-500">Relaxed exploration with birdwatching.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Wind size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Bungee Jumping</h5>
                                        <p className="text-sm text-stone-500">44-metre leap over the Nile River.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Quad Biking</h5>
                                        <p className="text-sm text-stone-500">Guided rides through rural villages and river trails.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Horseback Riding</h5>
                                        <p className="text-sm text-stone-500">Scenic rides along the Nile banks.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                                        <Sunrise size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sunset Cruises</h5>
                                        <p className="text-sm text-stone-500">Spectacular golden-hour views.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sport Fishing</h5>
                                        <p className="text-sm text-stone-500">Nile perch and other freshwater species.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Tours</h5>
                                        <p className="text-sm text-stone-500">Experience local Basoga traditions.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Seek Adventure at the Source</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Jinja perfectly blends serenity and adrenaline—ideal for both relaxation and high-energy adventure seekers.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Kampala Content (Uganda) */}
                {isUganda && activeTab === 'kampala' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Kampala
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The City of Seven Hills</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Kampala, the capital and largest city of Uganda, is a vibrant metropolis built on a series of rolling hills near the northern shores of Lake Victoria. Known for its energetic atmosphere, bustling markets, and cultural diversity, Kampala blends modern urban life with deep historical and spiritual heritage.
                                    </p>
                                    <p>
                                        Originally a hunting ground for the Kabaka (King) of Buganda—where impalas grazed—the city has grown into Uganda’s political, economic, and cultural heart. Its skyline features mosques, cathedrals, royal palaces, and lively nightlife districts.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Lake Victoria Shores</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Status</span> <span className="font-semibold text-right">Capital City</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Culture & History</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Vibe</span> <span className="font-semibold text-right">Energetic & Diverse</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Kampala is often called the “City of Seven Hills,” though modern expansion now spreads across many more.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1GAurfiVPYlC6BImRZti_1GXIFsdodcPJ" alt="Kampala City View" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1hfkPhRwcalrHmzLT07qt8uTb0HHl-mVg" alt="Kampala Landmark" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Kampala</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural & Historical Tours</h5>
                                        <p className="text-sm text-stone-500">Visit Kasubi Tombs, Uganda Museum, and Kabaka’s Palace.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Religious Landmarks</h5>
                                        <p className="text-sm text-stone-500">Explore Namugongo Shrine, Gaddafi Mosque, and Rubaga Cathedral.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <ShoppingBag size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Local Market Experiences</h5>
                                        <p className="text-sm text-stone-500">Discover fabrics and crafts at Owino Market.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Lake Victoria Excursions</h5>
                                        <p className="text-sm text-stone-500">Enjoy boat cruises and lakeside relaxation in Munyonyo.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                                        <Wine size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nightlife & Culinary</h5>
                                        <p className="text-sm text-stone-500">Experience rooftop lounges and authentic Ugandan cuisine.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Music size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Art & Music Scene</h5>
                                        <p className="text-sm text-stone-500">Visit galleries and enjoy live Afrobeat performances.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Experience the Heart of Uganda</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Kampala offers a dynamic mix of heritage, spirituality, lakeside relaxation, and vibrant city energy.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Queen Elizabeth Content (Uganda) */}
                {isUganda && activeTab === 'queen-elizabeth' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Queen Elizabeth National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Uganda’s Most Visited Protected Area</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in western Uganda, Queen Elizabeth National Park is Uganda’s most visited protected area, celebrated for its diverse ecosystems, sprawling savanna, humid forests, sparkling lakes, and fertile wetlands. Established in 1952 and renamed to commemorate a visit by Queen Elizabeth II, the park stretches between Lake George and Lake Edward, connected by the famous Kazinga Channel.
                                    </p>
                                    <p>
                                        The park is renowned for its remarkable biodiversity, hosting over 95 mammal species and more than 600 bird species. It is especially famous for its rare tree-climbing lions in the Ishasha sector, large herds of elephants, buffalo, hippos, and the dramatic backdrop of the Rwenzori Mountains.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Western Uganda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Established</span> <span className="font-semibold text-right">1952</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Tree-Climbing Lions</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Wildlife</span> <span className="font-semibold text-right">Big 4, Chimps, Hippos</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Queen Elizabeth National Park contains one of the highest biodiversity ratings of any game park in the world. Originally named Kazinga National Park, it was renamed in 1954 to commemorate the visit of Queen Elizabeth II.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1L9zWnzCcHXDyr_V4qs8-P1kpiF3nd2Uq" alt="Queen Elizabeth National Park Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1I0eER4vH8gaSMgQjrrkZ2coKN2gs7KXw" alt="Wildlife in Queen Elizabeth Park" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Queen Elizabeth</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Game Drives</h5>
                                        <p className="text-sm text-stone-500">Spot lions, elephants, and leopards in Kasenyi & Ishasha.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Kazinga Channel Cruise</h5>
                                        <p className="text-sm text-stone-500">Cruise past hippos, crocodiles, and buffalo.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Chimpanzee Tracking</h5>
                                        <p className="text-sm text-stone-500">Trek into Kyambura Gorge to observe habituated chimps.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching Safaris</h5>
                                        <p className="text-sm text-stone-500">A paradise for bird lovers with over 600 species.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nature Walks</h5>
                                        <p className="text-sm text-stone-500">Discover scenic explosion craters and viewpoints.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Tours</h5>
                                        <p className="text-sm text-stone-500">Engage with local communities for traditional experiences.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Discover a Safari Gem</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    This park delivers classic savanna wildlife, rare tree-climbing lions, and unforgettable boat safari experiences.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Kidepo Valley Content (Uganda) */}
                {isUganda && activeTab === 'kidepo' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Kidepo Valley National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Africa’s True Wilderness</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in the remote northeastern corner of Uganda, bordering South Sudan and Kenya, Kidepo Valley National Park is widely described as one of Africa’s most spectacular, rugged, and semi-arid savanna wilderness areas. Covering about 1,442 square kilometers, the park features rolling grasslands, rocky outcrops, seasonal rivers, and distant mountain ranges, creating dramatic, untouched landscapes.
                                    </p>
                                    <p>
                                        The Narus and Kidepo Valleys form the heart of the park, attracting large concentrations of wildlife, especially during the dry season. Kidepo is known for its unique species not commonly seen elsewhere in Uganda, including cheetahs, ostriches, and large buffalo herds.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Northeastern Uganda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">~1,442 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Remote Wilderness</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Wildlife</span> <span className="font-semibold text-right">Cheetahs, Ostriches</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Kidepo hosts over 77 mammal species and nearly 500 bird species. It is the exclusive home to cheetahs and ostriches in Uganda and boasts a large population of lions, elephants, and buffaloes.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1gK-_G5Q-fSgiMDXJC7J5mxdh4215Ho6C" alt="Kidepo Valley Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1GfmVCdNrGP-OwtIiHxNkRKwgNbAsXVTO" alt="Wildlife in Kidepo" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Kidepo</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Classic Game Drives</h5>
                                        <p className="text-sm text-stone-500">Spot lions, elephants, and massive buffalo herds in Narus Valley.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cheetah Tracking</h5>
                                        <p className="text-sm text-stone-500">One of the best places in Uganda to see cheetahs in the wild.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Nature Walks</h5>
                                        <p className="text-sm text-stone-500">Explore the wilderness on foot with rangers for an intimate experience.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching Safaris</h5>
                                        <p className="text-sm text-stone-500">Over 470 bird species, including ostriches and rare raptors.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Mount Morungole Hike</h5>
                                        <p className="text-sm text-stone-500">Adventure trek offering panoramic views of the vast plains.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Experiences</h5>
                                        <p className="text-sm text-stone-500">Visit Karamojong and Ik communities for authentic cultural immersion.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Explore the Untouched North</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Kidepo offers a raw, rugged, and exclusive safari experience unlike any other in East Africa.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Mount Elgon Content (Uganda) */}
                {isUganda && activeTab === 'mount-elgon' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Mount Elgon National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Ancient Volcano & Coffee Heritage</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in eastern Uganda along the Kenya border, Mount Elgon National Park protects Mount Elgon, an extinct shield volcano with one of the largest volcanic bases in the world. The park covers a spectacular landscape of mountain forests, bamboo zones, moorlands, waterfalls, caves, and dramatic cliffs. At its summit lies Wagagai Peak (4,321m), offering sweeping views across Uganda and Kenya.
                                    </p>
                                    <p>
                                        The park is known for its cool climate, scenic hiking trails, and rich biodiversity, including elephants, buffalo, primates, and over 300 bird species. Unlike steeper mountains, Mount Elgon offers gentle slopes, making it ideal for trekkers seeking a less strenuous but equally rewarding highland adventure.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Eastern Uganda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Peak</span> <span className="font-semibold text-right">Wagagai (4,321m)</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Largest Volcanic Base</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Specialty</span> <span className="font-semibold text-right">Hiking & Coffee</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Mount Elgon is the oldest solitary volcanic mountain in East Africa, estimated to have first erupted over 20 million years ago. It features one of the largest intact calderas in the world and caves like Kitum where elephants mine for salt.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1pTzEVIiK4TB1CwIlCjxX37RTYlRMl4rY" alt="Mount Elgon Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1V4peQxO9pxDyiB8cPy60ARcFvupH8TSo" alt="Coffee Tour Experience" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Mount Elgon</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Mountain Hiking</h5>
                                        <p className="text-sm text-stone-500">Multi-day hikes to Wagagai Peak through lush forests and moorlands.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sipi Falls Exploration</h5>
                                        <p className="text-sm text-stone-500">Visit the stunning three-tiered waterfalls, perfect for photography.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cave Exploration</h5>
                                        <p className="text-sm text-stone-500">Discover Kitum Cave and other ancient caves carved by elephants.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Coffee size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Coffee Tour Experience</h5>
                                        <p className="text-sm text-stone-500">Farm-to-cup process of premium Arabica coffee with local communities.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Spot rare species and enjoy guided forest walks.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Wildlife Viewing</h5>
                                        <p className="text-sm text-stone-500">Observe forest elephants, buffalo, colobus monkeys, and antelope.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Climb, Explore, Taste</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Mount Elgon offers cool mountain air, scenic adventure, and authentic coffee heritage.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Mount Mgahinga Content (Uganda) */}
                {isUganda && activeTab === 'mgahinga' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Mount Mgahinga
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Where Gold Meets Silver</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Mgahinga offers an intimate and less-crowded gorilla trekking experience. Guided by expert rangers, visitors hike through bamboo-covered slopes to locate a habituated gorilla family. Once found, guests spend one unforgettable hour observing their natural behavior — from playful juveniles to the powerful silverback guarding his group.
                                    </p>
                                    <p>
                                        The open terrain and scenic volcanic backdrop often make photography here exceptional. Mgahinga delivers volcanic scenery, rare primate encounters, and rich cultural heritage in one compact wilderness experience.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Southwestern Uganda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Ecosystem</span> <span className="font-semibold text-right">Virunga Volcanoes</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Gorillas & Golden Monkeys</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Vibe</span> <span className="font-semibold text-right">Intimate & Scenic</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Mgahinga is the only park in Uganda where you can track both mountain gorillas and golden monkeys in the same destination.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1cUY-uzi8kweSA2ziPc3Ids2F1_ExtQe2" alt="Gorilla in Mgahinga" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1rtJ9DtrntlxhI1BX3hCOAEe7jodwmgN8" alt="Mgahinga Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Mgahinga</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Gorilla Tracking</h5>
                                        <p className="text-sm text-stone-500">A rare opportunity to encounter endangered mountain gorillas in a serene setting.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Golden Monkey Tracking</h5>
                                        <p className="text-sm text-stone-500">Track the lively and endangered golden monkeys in bamboo forests.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Volcano Hiking</h5>
                                        <p className="text-sm text-stone-500">Summit Mount Gahinga or Mount Muhabura for panoramic views across three countries.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Batwa Cultural Trail</h5>
                                        <p className="text-sm text-stone-500">Experience the traditions of the indigenous Batwa people, original forest dwellers.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching & Nature Walks</h5>
                                        <p className="text-sm text-stone-500">Spot Albertine Rift endemics and enjoy scenic forest trails.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Meet the Gentle Giants</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Mgahinga offers a unique blend of primate encounters, volcanic hiking, and cultural immersion.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Mount Rwenzori Content (Uganda) */}
                {isUganda && activeTab === 'rwenzori' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Mount Rwenzori
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Fabled “Mountains of the Moon”</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Straddling the Uganda–DR Congo border, Mount Rwenzori is a spectacular snow-capped mountain range rising dramatically from the Albertine Rift Valley. Often called the “Mountains of the Moon,” it features glacier-carved valleys, jagged peaks, alpine meadows, and giant lobelias that create one of Africa’s most surreal landscapes.
                                    </p>
                                    <p>
                                        Its highest summit, Margherita Peak (5,109m) on Mount Stanley, is the third-highest mountain in Africa. Unlike volcanic mountains such as Kilimanjaro, the Rwenzoris are a block mountain range, known for their rugged terrain and mist-covered slopes. A UNESCO World Heritage Site, the park protects montane forest, bamboo forest, heather moorland, and afro-alpine vegetation zones rich in biodiversity.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Uganda–DR Congo Border</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Peak</span> <span className="font-semibold text-right">Margherita (5,109m)</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Type</span> <span className="font-semibold text-right">Block Mountain Range</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Glaciers on Equator</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Despite being located just north of the Equator, the Rwenzori Mountains have permanent glaciers—making it possible to trek from tropical rainforest to snow-covered peaks within days.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1XnVlcjMTHn9Fj368zU7Dq_gjFtV3NCNM" alt="Rwenzori Mountains Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1sta3akWs-AM6QZprtXQbwpxmptYVnrQe" alt="Trekking in Rwenzori" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Rwenzori</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Mountain Climbing</h5>
                                        <p className="text-sm text-stone-500">Multi-day expeditions on the Central Circuit & Kilembe Trail.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <ThermometerSun size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Summit Trek</h5>
                                        <p className="text-sm text-stone-500">Technical ice and glacier climb to Margherita Peak.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nature & Scenic Hikes</h5>
                                        <p className="text-sm text-stone-500">Day hikes through bamboo and heather zones.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Spot Albertine Rift endemics like the Rwenzori turaco.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography Tours</h5>
                                        <p className="text-sm text-stone-500">Capture glaciers, waterfalls, and unique flora.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Encounters</h5>
                                        <p className="text-sm text-stone-500">Engage with the Bakonzo community and learn their traditions.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Conquer the Mountains of the Moon</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Rwenzori offers a challenging yet rewarding adventure through one of Africa’s most surreal landscapes.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}



                {/* Nyungwe Forest Content (Rwanda) */}
                {isRwanda && activeTab === 'nyungwe' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Nyungwe Forest National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Ancient Rainforest & Primate Paradise</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in southwestern Rwanda, Nyungwe Forest National Park is one of Africa’s oldest and most biologically rich montane rainforests, stretching across mist-covered mountains along the Albertine Rift. This vast, lush, dense tropical rainforest covers over 1,000 square kilometers and is recognized for its exceptional biodiversity and pristine wilderness.
                                    </p>
                                    <p>
                                        Nyungwe is home to over 13 primate species, including chimpanzees and large troops of colobus monkeys, as well as more than 300 bird species. The forest canopy, waterfalls, orchids, and winding trails create a dramatic and immersive nature experience. Its cool highland climate and elevated terrain offer breathtaking views across rolling hills and tea plantations.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Southwestern Rwanda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">~1,000 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Chimps & Canopy Walk</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Biodiversity</span> <span className="font-semibold text-right">13 Primate Species</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Nyungwe is considered one of the most important conservation areas in Africa and forms part of a major watershed feeding both the Nile and Congo river systems.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1sUge0K5RGj-u-WNBxK5Uc481FlG-OStw" alt="Nyungwe Forest Canopy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1HQNjzGCCseYf57x-3uWVoPTpmUCthiUs" alt="Chimpanzee in Nyungwe" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Nyungwe</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Chimpanzee Trekking</h5>
                                        <p className="text-sm text-stone-500">Track habituated chimpanzees through thick forest as they swing and call.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Canopy Walkway</h5>
                                        <p className="text-sm text-stone-500">Walk along a suspended bridge 50 meters above the forest floor.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Colobus Monkey Tracking</h5>
                                        <p className="text-sm text-stone-500">Observe large groups of Angolan colobus monkeys in their natural habitat.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nature & Waterfall Walks</h5>
                                        <p className="text-sm text-stone-500">Explore scenic trails leading to hidden waterfalls and rich plant life.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching Safaris</h5>
                                        <p className="text-sm text-stone-500">Spot Albertine Rift endemic species in a top birding destination.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Coffee size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Tea Plantation Tours</h5>
                                        <p className="text-sm text-stone-500">Visit nearby tea estates for scenic views and cultural insights.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Walk Above the Canopy</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Nyungwe offers ancient rainforest beauty, thrilling primate encounters, and breathtaking canopy adventures.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Akagera Content (Rwanda) */}
                {isRwanda && activeTab === 'akagera' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Akagera National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Rwanda’s Classic Savannah Safari</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in eastern Rwanda along the Tanzania border, Akagera National Park is a scenic savannah reserve known for its rolling grasslands, acacia woodlands, papyrus swamps, and shimmering lakes. Covering over 1,100 km², it is Rwanda’s largest protected area and the only park where you can experience a traditional Big Five safari.
                                    </p>
                                    <p>
                                        The park is named after the Akagera River, which feeds a network of lakes including Lake Ihema—one of the richest wildlife-viewing areas in the country. Once heavily depleted, Akagera is now a powerful conservation success story, with lions and black rhinos successfully reintroduced.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Eastern Rwanda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Area</span> <span className="font-semibold text-right">1,122 km²</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Big Five Safari</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Ecosystem</span> <span className="font-semibold text-right">Savannah & Wetlands</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Akagera is now home to all of Africa’s Big Five—making Rwanda one of the few countries where you can track mountain gorillas and enjoy a classic savannah safari in the same trip.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1KH3Iu8Ti_WEDMWxQ7z8xhSg_Sn6vM-o6" alt="Akagera Savannah" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1jjEkDulRTgPKDBz-BsRI3nOMeqoDlxvU" alt="Wildlife in Akagera" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Top Experiences in Akagera</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Game Drives</h5>
                                        <p className="text-sm text-stone-500">Spot the Big Five—lion, elephant, buffalo, leopard, and rhino.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Boat Safari</h5>
                                        <p className="text-sm text-stone-500">Cruise past large pods of hippos and Nile crocodiles on Lake Ihema.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Over 500 bird species including the rare shoebill stork.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Walking Safaris</h5>
                                        <p className="text-sm text-stone-500">Explore the savannah on foot with armed rangers.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Conservation Tours</h5>
                                        <p className="text-sm text-stone-500">Learn about rhino and lion reintroduction projects.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sport Fishing</h5>
                                        <p className="text-sm text-stone-500">Catch-and-release tilapia on Lake Shakani.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Experience the Big Five</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Akagera offers a rare blend of open plains, wetland ecosystems, and dramatic landscapes.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a 
                                        href="https://api.whatsapp.com/send/?phone=256771908197&text=Hello%21+I+am+interested+in+booking+a+safari+with+Chakala+Tours+and+Safaris.&type=phone_number&app_absent=0" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors"
                                    >
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Ellen DeGeneres Campus Content (Rwanda) */}
                {isRwanda && activeTab === 'ellen-campus' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Ellen DeGeneres Campus
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Dian Fossey Gorilla Fund</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in Kinigi near Volcanoes National Park, the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund is a world-class conservation, research, and education center dedicated to protecting endangered mountain gorillas. Opened in 2022, the campus honors the legacy of Dian Fossey, the pioneering primatologist who devoted her life to studying and conserving gorillas in the Virunga Mountains.
                                    </p>
                                    <p>
                                        Set against a breathtaking backdrop of volcanic peaks, the campus features state-of-the-art laboratories, interactive exhibits, forested walking trails, and sustainable architecture designed to blend with the natural environment. It serves as both a scientific hub and an inspiring visitor experience focused on conservation and community engagement.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Kinigi, Rwanda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Opened</span> <span className="font-semibold text-right">2022</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Focus</span> <span className="font-semibold text-right">Gorilla Conservation</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Interactive Exhibits</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        The campus was supported by Ellen DeGeneres as a tribute to Dian Fossey’s lifelong mission to save mountain gorillas from extinction.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1jQJZVk6LJP2MV6vh1TxMWIzHj38BzIcG" alt="Ellen DeGeneres Campus Architecture" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1Al1txYCrTytRzb0bmAW4a_xYR744MnLN" alt="Campus Interior Exhibit" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Key & Popular Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Binoculars size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Conservation Exhibitions</h5>
                                        <p className="text-sm text-stone-500">Explore immersive displays detailing mountain gorilla behavior and research.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Research & Science</h5>
                                        <p className="text-sm text-stone-500">View working laboratories where scientists study gorilla ecology.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Educational Tours</h5>
                                        <p className="text-sm text-stone-500">Learn about Dian Fossey’s groundbreaking fieldwork and initiatives.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nature Trails</h5>
                                        <p className="text-sm text-stone-500">Walk scenic pathways with views of the Virunga volcanoes.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Sparkles size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Community Programs</h5>
                                        <p className="text-sm text-stone-500">Engage in discussions about sustainable tourism and local empowerment.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography</h5>
                                        <p className="text-sm text-stone-500">Capture stunning architectural design framed by volcanic landscapes.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Visit the Campus</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    The Ellen DeGeneres Campus offers a powerful blend of science, conservation, inspiration, and breathtaking scenery.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Kigali Content (Rwanda) */}
                {isRwanda && activeTab === 'kigali' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Kigali
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Rwanda’s Clean & Vibrant Capital</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Kigali, the capital and largest city of Rwanda, is often described as one of Africa’s cleanest, safest, and most orderly cities. Built across a series of rolling hills and valleys, Kigali offers panoramic views, tree-lined streets, and a calm, modern atmosphere. It serves as Rwanda’s political, economic, and cultural heart, blending contemporary development with powerful historical heritage.
                                    </p>
                                    <p>
                                        The city is internationally recognized for its remarkable transformation and strong commitment to sustainability and urban organization.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Central Rwanda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Role</span> <span className="font-semibold text-right">Capital City</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Vibe</span> <span className="font-semibold text-right">Clean, Safe, Modern</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Genocide Memorial & Art</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Kigali has banned single-use plastic bags since 2008, contributing to its reputation as one of Africa’s cleanest cities.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1U7uG-4-oVy_cmW9MWvrbY8hDbUMFF4o7" alt="Kigali Cityscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1P7YhxTVwL62CYm0PNbTj1O1k-lh32GYr" alt="Kigali Convention Centre" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Key & Popular Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">City & Cultural Tours</h5>
                                        <p className="text-sm text-stone-500">Explore vibrant neighborhoods, art galleries, craft markets, and local design centers.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Sparkles size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Inema Arts Center</h5>
                                        <p className="text-sm text-stone-500">Engage with contemporary African art and meet local artists.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Coffee size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Culinary & Coffee</h5>
                                        <p className="text-sm text-stone-500">Enjoy Rwanda’s specialty Arabica coffee and dine in stylish rooftop restaurants.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nyamirambo Cultural Walk</h5>
                                        <p className="text-sm text-stone-500">Experience authentic local life, traditional cuisine, and community storytelling.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Discover Kigali</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Kigali offers a peaceful atmosphere, powerful history, vibrant culture, and modern African elegance—the perfect gateway to Rwanda’s gorilla and wildlife adventures.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Kigali Genocide Memorial Content (Rwanda) */}
                {isRwanda && activeTab === 'genocide-memorial' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Kigali Genocide Memorial
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">A Place of Remembrance & Peace</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in Gisozi, Kigali, the Kigali Genocide Memorial is a place of remembrance, education, and reflection honoring the victims of the 1994 Genocide against the Tutsi. Opened in 2004, the memorial serves as the final resting place for over 250,000 victims, making it one of the most significant genocide memorial sites in Rwanda.
                                    </p>
                                    <p>
                                        The center features permanent exhibitions, mass graves, memorial gardens, and powerful photographic displays that document the history leading up to the genocide, the tragic events of 1994, and Rwanda’s journey toward reconciliation and unity. The exhibitions are described as deeply moving, informative, and thoughtfully curated to promote peace and human rights awareness.
                                    </p>
                                    <p>
                                        The serene landscaped gardens provide a quiet space for contemplation, offering visitors a respectful environment to reflect on the resilience and rebuilding of the Rwandan people.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Gisozi, Kigali</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Opened</span> <span className="font-semibold text-right">2004</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Significance</span> <span className="font-semibold text-right">Final Resting Place</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Focus</span> <span className="font-semibold text-right">Remembrance & Education</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        The memorial is not only a burial site but also an international center for genocide prevention and peace education.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1Mup-el1mo-LanG7ogqihf4vf7wf5WbSQ" alt="Kigali Genocide Memorial Gardens" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1tce8PTJve9U1ssv0xcGWmlG6pb2NzHOE" alt="Memorial Exhibition" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Key & Popular Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Historical Exhibition</h5>
                                        <p className="text-sm text-stone-500">Learn about pre-colonial Rwanda, the causes of division, and the events of 1994.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Memorial Gardens</h5>
                                        <p className="text-sm text-stone-500">Walk through peaceful gardens and pay respects at the mass burial sites.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Sparkles size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Children’s Memorial</h5>
                                        <p className="text-sm text-stone-500">A touching tribute dedicated to the youngest victims of the genocide.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Educational Programs</h5>
                                        <p className="text-sm text-stone-500">Engage with materials focused on peace-building and prevention.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Tours</h5>
                                        <p className="text-sm text-stone-500">Professional guides provide in-depth explanations and personal stories.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">A Journey of Remembrance</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    The Kigali Genocide Memorial offers a powerful, emotional, and educational experience, essential for understanding Rwanda’s history and remarkable recovery.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Kimironko Content (Rwanda) */}
                {isRwanda && activeTab === 'kimironko' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Kimironko Market
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Kigali’s Vibrant Cultural Hub</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in one of Kigali’s busiest neighborhoods, Kimironko Market is the city’s largest and most vibrant public market, known for its colorful stalls, lively atmosphere, and authentic local trade. This bustling marketplace offers visitors a true taste of everyday Rwandan life, where farmers, traders, and artisans gather to sell fresh produce and handmade goods.
                                    </p>
                                    <p>
                                        The market is famous for its abundance of fresh fruits and vegetables, spices, grains, fabrics, and handcrafted items. The scent of tropical pineapples and passion fruits blends with aromatic spices, while neatly arranged displays of beans, cassava flour, and sweet potatoes reflect Rwanda’s rich agricultural heritage.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Kigali, Rwanda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Type</span> <span className="font-semibold text-right">Public Market</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Vibe</span> <span className="font-semibold text-right">Bustling & Colorful</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Fabrics & Crafts</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Kimironko Market plays a central role in Kigali’s daily food supply, serving thousands of residents and businesses every day.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/16YC1ufQoZwhSHuNthzrPYUbWHAQoRiZT" alt="Kimironko Market Stalls" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1vg_hQoK2pNy67uaeMRrleuZmcuSUOQzI" alt="Fresh Produce Display" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Key & Popular Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Fresh Produce</h5>
                                        <p className="text-sm text-stone-500">Walk through vibrant sections filled with avocados, mangoes, and seasonal vegetables.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <ShoppingBag size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Fabric Shopping</h5>
                                        <p className="text-sm text-stone-500">Browse colorful kitenge fabrics and have custom outfits tailored on-site.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Local Food Discovery</h5>
                                        <p className="text-sm text-stone-500">Taste traditional snacks, roasted maize, samosas, and fresh tropical juices.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Sparkles size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Artisan Crafts</h5>
                                        <p className="text-sm text-stone-500">Purchase handmade baskets, woven goods, beadwork, and souvenirs.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Photography</h5>
                                        <p className="text-sm text-stone-500">Capture the vivid colors, organized displays, and daily life scenes.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Market Tours</h5>
                                        <p className="text-sm text-stone-500">Join a local guide for insight into Rwandan food culture and bargaining traditions.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Taste of Rwanda</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Kimironko Market offers an immersive cultural experience, authentic shopping, and a lively glimpse into Rwanda’s local lifestyle.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* King's Palace Museum Content (Rwanda) */}
                {isRwanda && activeTab === 'kings-palace' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    King's Palace Museum
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Rwanda’s Royal Heritage</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in Nyanza, southern Rwanda, the King’s Palace Museum is a beautifully preserved site that showcases Rwanda’s pre-colonial monarchy and royal traditions. Nyanza was the historic seat of the Rwandan kingdom, and the museum offers a vivid glimpse into the life and authority of the Mwami (King).
                                    </p>
                                    <p>
                                        The site features a reconstruction of the traditional royal residence — a thatched, beehive-shaped palace built using natural materials and traditional techniques. Inside, visitors discover royal regalia, historical artifacts, and exhibits detailing Rwanda’s dynastic history. Nearby stands a more modern colonial-era palace built for King Mutara III Rudahigwa, reflecting a transition period in Rwanda’s political history.
                                    </p>
                                    <p>
                                        One of the most iconic highlights is the presence of the majestic Inyambo (royal long-horned cattle), known for their enormous curved horns and ceremonial significance in Rwandan culture.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Nyanza, Rwanda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Type</span> <span className="font-semibold text-right">Cultural Museum</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Inyambo Cattle</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Focus</span> <span className="font-semibold text-right">Royal History</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        The Inyambo cattle were traditionally trained to respond to songs and were treated with exceptional honor in the royal court.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1v2IeHVEZg7wTbkh3faBTTWc6kDHXJUB6" alt="Traditional Royal Palace" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1-4GDoC40LaYPdMVQ3ekahTTT5e833T5i" alt="Inyambo Cattle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Key & Popular Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Traditional Palace Tour</h5>
                                        <p className="text-sm text-stone-500">Step inside the reconstructed royal residence and learn about ancient court customs.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Inyambo Cattle</h5>
                                        <p className="text-sm text-stone-500">Observe and photograph the sacred long-horned cows, often accompanied by traditional songs.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Royal History Exhibition</h5>
                                        <p className="text-sm text-stone-500">Explore artifacts, royal regalia, and stories of Rwanda’s former kings.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Music size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Performances</h5>
                                        <p className="text-sm text-stone-500">Experience traditional dance and music (on arranged visits).</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Guided Historical Tours</h5>
                                        <p className="text-sm text-stone-500">Gain deeper insight into Rwanda’s monarchy, governance, and cultural identity.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Discover Royal Rwanda</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    The King’s Palace Museum offers a rich cultural immersion, royal heritage experience, and authentic insight into Rwanda’s historic kingdom.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Lake Kivu Content (Rwanda) */}
                {isRwanda && activeTab === 'lake-kivu' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Lake Kivu
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Rwanda’s Scenic Inland Sea</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Lake Kivu is one of Africa’s Great Lakes, lying along the border between Rwanda and the Democratic Republic of Congo within the Albertine Rift of the Great Rift Valley. Surrounded by lush green hills, sandy beaches, and deep blue waters, it is considered one of the most scenic freshwater lakes in East Africa.
                                    </p>
                                    <p>
                                        On the northern shore lies Gisenyi (also known as Rubavu), famous for its palm-lined beaches and relaxed resort atmosphere. Further south, Kibuye offers tranquil bays, forested islands, and panoramic viewpoints. The lake’s calm waters and mild climate make it ideal for relaxation after gorilla trekking or safari adventures.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Western Rwanda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Type</span> <span className="font-semibold text-right">Freshwater Lake</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Towns</span> <span className="font-semibold text-right">Gisenyi, Kibuye</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Beaches & Islands</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Lake Kivu is one of the world’s few “exploding lakes,” containing large amounts of dissolved methane gas beneath its surface — yet it remains perfectly safe for swimming and recreation.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1CH4fFrxabhwWbIOjPf4j0cQg7Spmagt7" alt="Lake Kivu Scenery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1UNop8sps1S3h95h4yCCgSfGd4PzffMeU" alt="Lakeside Relaxation" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Key & Popular Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Waves size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Beach Relaxation</h5>
                                        <p className="text-sm text-stone-500">Swim, sunbathe, and unwind on sandy shores with stunning mountain backdrops.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                                        <Ship size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Boat Cruises</h5>
                                        <p className="text-sm text-stone-500">Explore scenic islands such as Napoleon Island, known for fruit bats and dramatic views.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
                                        <Wind size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Kayaking</h5>
                                        <p className="text-sm text-stone-500">Glide across calm waters while enjoying uninterrupted views of surrounding hills.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Coffee size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Coffee Tours</h5>
                                        <p className="text-sm text-stone-500">Visit nearby coffee washing stations and local fishing communities.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Hiking & Viewpoints</h5>
                                        <p className="text-sm text-stone-500">Enjoy elevated trails with breathtaking lake panoramas in Kibuye.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                                        <Fish size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Sport Fishing</h5>
                                        <p className="text-sm text-stone-500">Join traditional fishermen at sunset and learn about local lake life.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Relax by the Lake</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Lake Kivu offers serenity, scenic beauty, and authentic lakeside culture—a peaceful highlight of any Rwanda itinerary.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Mount Bisoke Content (Rwanda) */}
                {isRwanda && activeTab === 'mount-bisoke' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Mount Bisoke
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">The Crater Lake Volcano of Rwanda</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Rising to about 3,711 metres, Mount Bisoke (also called Visoke) is a dormant volcano in the Virunga Mountains along the Rwanda–DR Congo border. It is part of the larger Virunga Mountains, a chain of dramatic volcanic peaks famous for their mist-covered slopes and mountain gorillas.
                                    </p>
                                    <p>
                                        Bisoke is best known for its stunning crater lake at the summit, formed after past volcanic eruptions. The mountain features afro-alpine vegetation, bamboo forests, and montane rainforest, creating a scenic and diverse hiking environment. The trek to the top is moderately challenging, passing through dense forest where golden monkeys and other wildlife may be spotted.
                                    </p>
                                    <p>
                                        The panoramic views from the summit are spectacular—overlooking Rwanda’s rolling hills and neighboring volcanoes in the Virunga range.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Virunga Mountains</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Elevation</span> <span className="font-semibold text-right">~3,711 m</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Type</span> <span className="font-semibold text-right">Dormant Volcano</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Highlight</span> <span className="font-semibold text-right">Summit Crater Lake</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Mount Bisoke’s crater lake sits dramatically at the summit—making it one of the few volcanoes in East Africa where hikers can stand at the rim of a high-altitude volcanic lake after just a day’s trek.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1nLqvkJfbaUIzXcaTDZqApchgnMHL4FNE" alt="Mount Bisoke Crater Lake" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1oqLhD4gFJ7dAHOL5rhzUPsqxr1kXeyQK" alt="Hiking Mount Bisoke" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Popular & Must-Do Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Summit Hike</h5>
                                        <p className="text-sm text-stone-500">A full-day trek (6–7 hours round trip) to the stunning crater lake.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Gorilla Trekking</h5>
                                        <p className="text-sm text-stone-500">Combine your hike with mountain gorilla tracking in Volcanoes National Park.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Golden Monkey Tracking</h5>
                                        <p className="text-sm text-stone-500">Encounter playful primates in the bamboo zone.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Spot Albertine Rift endemic species along the trail.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Camera size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Photography Tours</h5>
                                        <p className="text-sm text-stone-500">Capture misty volcanic landscapes and crater views.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Nature Walks</h5>
                                        <p className="text-sm text-stone-500">Explore lower forest trails with experienced guides.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Conquer the Crater</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Mount Bisoke offers a powerful blend of adventure, wildlife, and breathtaking volcanic scenery.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Volcanoes National Park Content (Rwanda) */}
                {isRwanda && activeTab === 'volcanoes-np' && (
                    <div className="space-y-10 animate-fade-in">
                        {/* Overview & Facts Grid */}
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <h3 className="text-3xl font-serif font-bold text-stone-900">
                                    Volcanoes National Park
                                </h3>
                                <h4 className="text-xl font-medium text-safari-600">Home of the Mountain Gorillas</h4>
                                <div className="prose prose-stone max-w-none text-stone-700">
                                    <p className="text-lg leading-relaxed">
                                        Located in northwestern Rwanda, Volcanoes National Park is part of the majestic Virunga Mountains, a chain of steep volcanic peaks, bamboo forests, and afro-alpine vegetation stretching across Rwanda, Uganda, and the DRC. Established in 1925, it is one of Africa’s oldest national parks and a globally significant conservation area.
                                    </p>
                                    <p>
                                        The park is best known as a sanctuary for the endangered mountain gorilla and was the research base of renowned primatologist Dian Fossey. Its dramatic landscape of mist-covered slopes and fertile volcanic soil creates a breathtaking setting for wildlife encounters.
                                    </p>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-safari-50 p-6 rounded-xl border border-safari-100 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-safari-600" /> At a Glance
                                    </h4>
                                    <ul className="space-y-3 text-sm text-stone-700">
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Location</span> <span className="font-semibold text-right">Northwest Rwanda</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Established</span> <span className="font-semibold text-right">1925</span>
                                        </li>
                                        <li className="flex justify-between border-b border-safari-200 pb-2">
                                            <span>Highlight</span> <span className="font-semibold text-right">Mountain Gorillas</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Landscape</span> <span className="font-semibold text-right">Volcanic Mountains</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="bg-gradient-to-br from-stone-900 to-stone-800 text-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold mb-3 flex items-center gap-2 text-safari-400">
                                        <Sparkles size={18} /> Did You Know?
                                    </h4>
                                    <p className="text-sm text-stone-300 italic leading-relaxed">
                                        Volcanoes National Park is part of the only mountain gorilla habitat in the world, shared by just three countries.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-96 md:h-80">
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1CZn0RFnWEaz495SbqpmGpQgO-QWjXxHi" alt="Mountain Gorilla" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <div className="h-full rounded-xl overflow-hidden relative group">
                                <img src="https://lh3.googleusercontent.com/d/1TsZWsJEsAo88pKerO-Ngn3y1jLLrpmrF" alt="Volcanoes National Park Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                             <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 text-center">Key & Popular Activities</h3>
                             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 flex-shrink-0">
                                        <Footprints size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Gorilla Trekking</h5>
                                        <p className="text-sm text-stone-500">Hike through dense forest to spend one unforgettable hour with a habituated gorilla family.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                                        <Search size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Golden Monkey Tracking</h5>
                                        <p className="text-sm text-stone-500">Observe playful, endangered golden monkeys in the bamboo zones.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <Mountain size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Volcano Hiking</h5>
                                        <p className="text-sm text-stone-500">Climb Mount Bisoke or Mount Karisimbi for panoramic views across the Virungas.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                        <Landmark size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Dian Fossey Hike</h5>
                                        <p className="text-sm text-stone-500">Visit the historic site where Dian Fossey conducted groundbreaking gorilla research.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                                        <Music size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Cultural Village</h5>
                                        <p className="text-sm text-stone-500">Engage in traditional Rwandan music, dance, and storytelling at Iby’Iwacu.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                        <Bird size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-stone-900 mb-1">Birdwatching</h5>
                                        <p className="text-sm text-stone-500">Spot Albertine Rift endemic species in lush montane habitats.</p>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* CTA */}
                         <div className="bg-stone-900 rounded-2xl p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                <h3 className="text-3xl font-serif font-bold mb-4 relative z-10">Encounter the Giants</h3>
                                <p className="text-stone-300 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                                    Volcanoes National Park offers dramatic volcanic scenery, rare primate encounters, and powerful conservation history—the crown jewel of Rwanda’s wildlife tourism.
                                </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                                    <a href="#planner" onClick={onClose} className="bg-safari-600 hover:bg-safari-700 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg hover:shadow-safari-500/30">
                                        Plan My Trip
                                    </a>
                                    <a href="#contact" onClick={onClose} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-4 rounded-full font-bold transition-colors">
                                        Speak to an Expert
                                    </a>
                                </div>
                        </div>
                    </div>
                )}

                {/* Default View for other destinations/tabs (Tsavo or general country overview) */}
                {(!isKenya || (isKenya && activeTab !== 'maasai-mara' && activeTab !== 'amboseli' && activeTab !== 'nakuru' && activeTab !== 'hells-gate' && activeTab !== 'tsavo' && activeTab !== 'diani' && activeTab !== 'kilifi' && activeTab !== 'mombasa' && activeTab !== 'nairobi' && activeTab !== 'mount-kenya' && activeTab !== 'naivasha')) && (!isTanzania || (isTanzania && activeTab !== 'zanzibar' && activeTab !== 'arusha' && activeTab !== 'manyara' && activeTab !== 'ngorongoro' && activeTab !== 'nungwi' && activeTab !== 'olduvai' && activeTab !== 'prison-island' && activeTab !== 'serengeti' && activeTab !== 'stone-town' && activeTab !== 'tarangire')) && (!isUganda || (isUganda && activeTab !== 'bwindi' && activeTab !== 'kibale' && activeTab !== 'murchison' && activeTab !== 'jinja' && activeTab !== 'kampala' && activeTab !== 'queen-elizabeth' && activeTab !== 'kidepo' && activeTab !== 'mount-elgon' && activeTab !== 'mgahinga' && activeTab !== 'rwenzori')) && (!isRwanda || (isRwanda && activeTab !== 'akagera' && activeTab !== 'nyungwe' && activeTab !== 'ellen-campus' && activeTab !== 'kigali' && activeTab !== 'genocide-memorial' && activeTab !== 'kimironko' && activeTab !== 'kings-palace' && activeTab !== 'lake-kivu' && activeTab !== 'mount-bisoke' && activeTab !== 'volcanoes-np')) && (
                    <div className="animate-fade-in">
                        <div className="prose prose-lg prose-stone max-w-none mb-10">
                            <p>{destination.description}</p>
                            <p>
                                Experience the raw beauty of {destination.name}, where every day brings a new adventure. 
                                Whether you are seeking close encounters with wildlife, breathtaking landscapes, or deep cultural immersions, 
                                {destination.name} offers it all.
                            </p>
                        </div>

                        <h3 className="text-xl font-bold text-stone-900 mb-6 flex items-center gap-2">
                            <Sunrise className="text-safari-500" /> Key Highlights
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            {destination.highlights.map((highlight, idx) => (
                                <div key={idx} className="flex flex-col p-6 bg-white rounded-xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="w-12 h-12 rounded-full bg-safari-50 flex items-center justify-center text-safari-600 mb-4">
                                        <Camera size={24} />
                                    </div>
                                    <span className="font-bold text-stone-900 text-lg mb-2">{highlight}</span>
                                    <p className="text-sm text-stone-500">Explore one of the most iconic locations in {destination.name}.</p>
                                </div>
                            ))}
                        </div>

                        <TravelTipsSection countryId={destination.id} destinationId={activeTab} />

                        {/* Gallery Section */}
                        {destination.images && destination.images.length > 0 && (
                          <div className="animate-fade-in">
                            <h3 className="text-xl font-bold text-stone-900 mb-6 flex items-center gap-2">
                                <ImageIcon className="text-safari-500" /> Photo Gallery
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {destination.images.map((img, idx) => (
                                <div key={idx} className="overflow-hidden rounded-xl shadow-sm h-64 group">
                                  <img 
                                    src={img} 
                                    alt={`${destination.name} gallery ${idx + 1}`} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationModal;