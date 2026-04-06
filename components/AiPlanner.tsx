import React, { useState, useRef, useEffect } from 'react';
import { generateItinerary, ItineraryRequest } from '../services/geminiService';
import { Sparkles, Loader2, Send, ChevronDown, ChevronUp, Check, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const ACTIVITIES = [
  'Bird Watching',
  'Gorilla Trekking',
  'Cultural Immersion',
  'Photography',
  'Relaxation',
  'Adventure Sports'
];

const DESTINATIONS_LIST = [
  'Kenya',
  'Tanzania',
  'Uganda',
  'Rwanda',
  'Zanzibar',
  'East African Circuit'
];

const AiPlanner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [showInterests, setShowInterests] = useState(false);
  const [showDestinations, setShowDestinations] = useState(false);
  const [isEquipmentOpen, setIsEquipmentOpen] = useState(false);
  const [otherInterest, setOtherInterest] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Wildlife', 'Culture']);
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>(['Kenya', 'Tanzania']);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const destDropdownRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<ItineraryRequest>({
    destination: 'Kenya, Tanzania',
    duration: '6-10',
    interests: 'Wildlife, Culture',
    budget: 'Mid Range (Considers convivence and comfort)',
    equipmentRental: []
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowInterests(false);
      }
      if (destDropdownRef.current && !destDropdownRef.current.contains(event.target as Node)) {
        setShowDestinations(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleInterest = (interest: string) => {
    const updated = selectedInterests.includes(interest)
      ? selectedInterests.filter(i => i !== interest)
      : [...selectedInterests, interest];
    
    setSelectedInterests(updated);
    setFormData({ ...formData, interests: updated.join(', ') + (otherInterest ? `, ${otherInterest}` : '') });
  };

  const toggleDestination = (dest: string) => {
    const updated = selectedDestinations.includes(dest)
      ? selectedDestinations.filter(d => d !== dest)
      : [...selectedDestinations, dest];
    
    setSelectedDestinations(updated);
    setFormData({ ...formData, destination: updated.join(', ') });
  };

  const handleOtherChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setOtherInterest(val);
    setFormData({ ...formData, interests: selectedInterests.join(', ') + (val ? `, ${val}` : '') });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      const equipment = name;
      setFormData(prev => {
        const currentRental = prev.equipmentRental || [];
        const updatedRental = checked 
          ? [...currentRental, equipment]
          : currentRental.filter(item => item !== equipment);
        return { ...prev, equipmentRental: updatedRental };
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const response = await generateItinerary(formData);
    
    setResult(response);
    setLoading(false);
  };

  const handleSaveAndQuote = () => {
    if (!result) return;

    const subject = `AI Generated Safari Itinerary - ${formData.destination}`;
    const body = `
Hello Chakala Tours,

I have generated an AI itinerary for my dream safari and would like a quote.

Trip Details:
- Destination: ${formData.destination}
- Duration: ${formData.duration} Days
- Interests: ${formData.interests}
- Budget: ${formData.budget}
- Equipment Rental: ${formData.equipmentRental && formData.equipmentRental.length > 0 ? formData.equipmentRental.join(', ') : 'None'}

Generated Itinerary:
${result}

Looking forward to hearing from you!
    `;

    const mailtoUrl = `mailto:chakalasafaris@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="planner" className="py-24 relative overflow-hidden bg-stone-900 dark:bg-stone-950">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
         <div className="absolute -top-20 -left-20 w-96 h-96 bg-safari-500 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-nature-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left Column: Intro */}
          <div className="lg:w-1/3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-safari-600/30 text-safari-200 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-safari-500/30">
              <Sparkles size={14} />
              AI Powered
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-6">
              Design Your Dream Safari
            </h2>
            <p className="text-stone-300 text-lg mb-8 leading-relaxed">
              Not sure where to start? Tell our AI Assistant what you love, and we'll craft a preliminary itinerary tailored specifically for you instantly, grounded with real-time travel data.
            </p>
            
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h4 className="text-white font-bold mb-2">Why customize?</h4>
              <ul className="text-stone-400 text-sm space-y-2">
                <li className="flex items-center gap-2">✓ Match your exact travel dates</li>
                <li className="flex items-center gap-2">✓ Focus on animals you want to see</li>
                <li className="flex items-center gap-2">✓ Stay within your comfortable budget</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Form & Result */}
          <div className="lg:w-2/3 w-full">
            <div className="bg-white dark:bg-stone-900 rounded-2xl shadow-2xl overflow-hidden">
              <div className="p-1 bg-gradient-to-r from-safari-500 via-safari-400 to-nature-500"></div>
              
              <div className="p-8">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="relative" ref={destDropdownRef}>
                    <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">Destinations</label>
                    <div 
                      onClick={() => setShowDestinations(!showDestinations)}
                      className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-700 focus:border-safari-500 focus:ring-2 focus:ring-safari-200 dark:focus:ring-safari-900/50 outline-none transition-all bg-stone-50 dark:bg-stone-800 cursor-pointer flex justify-between items-center min-h-[50px]"
                    >
                      <div className="flex flex-wrap gap-1">
                        {selectedDestinations.length === 0 ? (
                          <span className="text-stone-400 dark:text-stone-500">Select destinations...</span>
                        ) : (
                          selectedDestinations.map(dest => (
                            <span key={dest} className="bg-safari-100 dark:bg-safari-900/30 text-safari-700 dark:text-safari-400 px-2 py-0.5 rounded text-xs font-medium flex items-center gap-1">
                              {dest}
                              <X size={10} className="cursor-pointer" onClick={(e) => { e.stopPropagation(); toggleDestination(dest); }} />
                            </span>
                          ))
                        )}
                      </div>
                      <ChevronDown size={18} className={`text-stone-400 transition-transform ${showDestinations ? 'rotate-180' : ''}`} />
                    </div>

                    {showDestinations && (
                      <div className="absolute z-50 w-full mt-1 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg shadow-xl p-2 max-h-60 overflow-y-auto">
                        {DESTINATIONS_LIST.map(dest => (
                          <div 
                            key={dest}
                            onClick={() => toggleDestination(dest)}
                            className="flex items-center justify-between px-3 py-2 hover:bg-stone-50 dark:hover:bg-stone-700 rounded cursor-pointer transition-colors"
                          >
                            <span className="text-sm text-stone-700 dark:text-stone-300">{dest}</span>
                            {selectedDestinations.includes(dest) && <Check size={16} className="text-safari-600 dark:text-safari-400" />}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">Trip Duration</label>
                    <select 
                      name="duration" 
                      value={formData.duration} 
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-700 focus:border-safari-500 focus:ring-2 focus:ring-safari-200 dark:focus:ring-safari-900/50 outline-none transition-all bg-stone-50 dark:bg-stone-800 dark:text-white"
                    >
                      <option value="3-5">3 - 5 Days (Short Break)</option>
                      <option value="6-10">6 - 10 Days (Classic Safari)</option>
                      <option value="11-15">11 - 15 Days (In-depth Adventure)</option>
                      <option value="16+">16+ Days (Grand Circuit)</option>
                    </select>
                  </div>

                  <div className="relative" ref={dropdownRef}>
                    <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">Preferred Activities</label>
                    <div 
                      onClick={() => setShowInterests(!showInterests)}
                      className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-700 focus:border-safari-500 focus:ring-2 focus:ring-safari-200 dark:focus:ring-safari-900/50 outline-none transition-all bg-stone-50 dark:bg-stone-800 cursor-pointer flex justify-between items-center min-h-[50px]"
                    >
                      <div className="flex flex-wrap gap-1">
                        {selectedInterests.length === 0 && !otherInterest ? (
                          <span className="text-stone-400 dark:text-stone-500">Select interests...</span>
                        ) : (
                          <>
                            {selectedInterests.map(interest => (
                              <span key={interest} className="bg-safari-100 dark:bg-safari-900/30 text-safari-700 dark:text-safari-400 px-2 py-0.5 rounded text-xs font-medium flex items-center gap-1">
                                {interest}
                                <X size={10} className="cursor-pointer" onClick={(e) => { e.stopPropagation(); toggleInterest(interest); }} />
                              </span>
                            ))}
                            {otherInterest && (
                              <span className="bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-300 px-2 py-0.5 rounded text-xs font-medium flex items-center gap-1">
                                {otherInterest}
                                <X size={10} className="cursor-pointer" onClick={(e) => { e.stopPropagation(); setOtherInterest(''); }} />
                              </span>
                            )}
                          </>
                        )}
                      </div>
                      <ChevronDown size={18} className={`text-stone-400 transition-transform ${showInterests ? 'rotate-180' : ''}`} />
                    </div>

                    {showInterests && (
                      <div className="absolute z-50 w-full mt-1 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg shadow-xl p-2 max-h-60 overflow-y-auto">
                        {ACTIVITIES.map(activity => (
                          <div 
                            key={activity}
                            onClick={() => toggleInterest(activity)}
                            className="flex items-center justify-between px-3 py-2 hover:bg-stone-50 dark:hover:bg-stone-700 rounded cursor-pointer transition-colors"
                          >
                            <span className="text-sm text-stone-700 dark:text-stone-300">{activity}</span>
                            {selectedInterests.includes(activity) && <Check size={16} className="text-safari-600 dark:text-safari-400" />}
                          </div>
                        ))}
                        <div className="border-t border-stone-100 dark:border-stone-700 mt-2 pt-2 px-3">
                          <label className="text-[10px] uppercase tracking-wider text-stone-400 dark:text-stone-500 font-bold block mb-1">Other Interest</label>
                          <input 
                            type="text"
                            value={otherInterest}
                            onChange={handleOtherChange}
                            onClick={(e) => e.stopPropagation()}
                            placeholder="Type here..."
                            className="w-full text-sm border-none bg-stone-100 dark:bg-stone-700 rounded px-2 py-1 focus:ring-1 focus:ring-safari-500 outline-none dark:text-white"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">Accommodation / Lodging</label>
                    <select 
                      name="budget" 
                      value={formData.budget} 
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-700 focus:border-safari-500 focus:ring-2 focus:ring-safari-200 dark:focus:ring-safari-900/50 outline-none transition-all bg-stone-50 dark:bg-stone-800 dark:text-white"
                    >
                      <option value="Budget (Considers affordability & Basic amenities)">Budget (Considers affordability & Basic amenities)</option>
                      <option value="Mid Range (Considers convivence and comfort)">Mid Range (Considers convivence and comfort)</option>
                      <option value="Luxury (Considers premium service & exclusivity)">Luxury (Considers premium service & exclusivity)</option>
                    </select>
                  </div>

                  {/* Equipment Rental Dropdown */}
                  <div className="md:col-span-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => setIsEquipmentOpen(!isEquipmentOpen)}
                      className="w-full flex justify-between items-center px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
                    >
                      <span className="text-sm font-medium text-stone-700 dark:text-stone-300">Optional: Equipment Rental</span>
                      {isEquipmentOpen ? <ChevronUp size={18} className="dark:text-stone-400" /> : <ChevronDown size={18} className="dark:text-stone-400" />}
                    </button>
                    
                    {isEquipmentOpen && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 p-4 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg animate-fade-in">
                        {[
                          'Binoculars', 
                          'Sleeping bags', 
                          'Tents', 
                          'Bicycles', 
                          'Motorcycles', 
                          'Hiking boots', 
                          'Bluetooth speakers'
                        ].map((item) => (
                          <label key={item} className="flex items-center gap-3 cursor-pointer group">
                            <input
                              type="checkbox"
                              name={item}
                              checked={formData.equipmentRental?.includes(item)}
                              onChange={handleChange}
                              className="w-5 h-5 rounded border-stone-300 dark:border-stone-600 text-safari-600 focus:ring-safari-500 cursor-pointer dark:bg-stone-900"
                            />
                            <span className="text-sm text-stone-600 dark:text-stone-400 group-hover:text-stone-900 dark:group-hover:text-white transition-colors">{item}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-4 bg-stone-900 dark:bg-safari-600 text-white font-bold rounded-lg hover:bg-safari-600 dark:hover:bg-safari-500 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin" /> Generating Plan...
                        </>
                      ) : (
                        <>
                          <Sparkles size={18} /> Generate My Itinerary
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Loading Skeleton */}
                {loading && (
                  <div className="mt-8 pt-8 border-t border-dashed border-stone-200 dark:border-stone-700 animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                      <div className="h-7 bg-stone-200 dark:bg-stone-700 rounded-md w-48 animate-pulse"></div>
                      <div className="h-5 bg-stone-200 dark:bg-stone-700 rounded-md w-24 animate-pulse"></div>
                    </div>
                    <div className="bg-stone-50 dark:bg-stone-800 p-6 rounded-lg border border-stone-100 dark:border-stone-700">
                      <div className="space-y-4">
                        <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-3/4 animate-pulse"></div>
                        <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-full animate-pulse"></div>
                        <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-5/6 animate-pulse"></div>
                      </div>
                      
                      <div className="mt-8 space-y-3">
                        <div className="h-5 bg-stone-200 dark:bg-stone-700 rounded w-1/4 animate-pulse mb-4"></div>
                        <div className="flex gap-3">
                          <div className="w-2 h-2 mt-1.5 bg-stone-300 dark:bg-stone-600 rounded-full animate-pulse"></div>
                          <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-full animate-pulse"></div>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-2 h-2 mt-1.5 bg-stone-300 dark:bg-stone-600 rounded-full animate-pulse"></div>
                          <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-5/6 animate-pulse"></div>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-2 h-2 mt-1.5 bg-stone-300 dark:bg-stone-600 rounded-full animate-pulse"></div>
                          <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-4/6 animate-pulse"></div>
                        </div>
                      </div>

                      <div className="mt-8 space-y-3">
                        <div className="h-5 bg-stone-200 dark:bg-stone-700 rounded w-1/3 animate-pulse mb-4"></div>
                        <div className="flex gap-3">
                          <div className="w-2 h-2 mt-1.5 bg-stone-300 dark:bg-stone-600 rounded-full animate-pulse"></div>
                          <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-full animate-pulse"></div>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-2 h-2 mt-1.5 bg-stone-300 dark:bg-stone-600 rounded-full animate-pulse"></div>
                          <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-5/6 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-center mt-6">
                      <div className="h-3 bg-stone-200 dark:bg-stone-700 rounded w-2/3 animate-pulse"></div>
                    </div>
                  </div>
                )}

                {/* Results Area */}
                {!loading && result && (
                  <div className="mt-8 pt-8 border-t border-dashed border-stone-200 dark:border-stone-700 animate-fade-in">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-white">Suggested Itinerary</h3>
                      <button 
                        onClick={handleSaveAndQuote}
                        className="text-safari-600 dark:text-safari-400 text-sm font-semibold flex items-center gap-1 hover:text-safari-700 dark:hover:text-safari-300"
                      >
                         <Send size={14}/> Save & Quote
                      </button>
                    </div>
                    <div className="prose prose-stone dark:prose-invert prose-sm max-w-none bg-stone-50 dark:bg-stone-800 p-6 rounded-lg border border-stone-100 dark:border-stone-700">
                         <ReactMarkdown>{result}</ReactMarkdown>
                    </div>
                    <p className="text-center text-xs text-stone-400 mt-4">
                      *This is an AI-generated suggestion. Our human experts will refine this to perfection.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiPlanner;
