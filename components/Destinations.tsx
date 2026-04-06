import React from 'react';
import { DESTINATIONS } from '../constants';
import { Destination } from '../types';

interface DestinationsProps {
  onSelect: (destination: Destination) => void;
}

const Destinations: React.FC<DestinationsProps> = ({ onSelect }) => {
  return (
    <section id="destinations" className="py-20 bg-white dark:bg-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-white mb-4">Our Destinations</h2>
          <div className="h-1 w-20 bg-safari-500 mx-auto rounded-full mb-6"></div>
          <p className="text-stone-600 dark:text-stone-300 max-w-2xl mx-auto text-lg mb-8">
            Embark on a journey through East Africa's most iconic landscapes. From the legendary savannahs of the Serengeti and Masai Mara to the mist-shrouded peaks of the gorilla highlands, discover the untamed beauty of our premier destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DESTINATIONS.map((dest) => (
            <div 
                key={dest.id} 
                onClick={() => onSelect(dest)}
                className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer h-[500px] transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-3xl font-serif font-bold text-white drop-shadow-lg">{dest.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;