import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white dark:bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-white">Why Travel With Chakala?</h2>
          <p className="mt-4 text-stone-600 dark:text-stone-300">We don't just sell tours; we create memories that last a lifetime.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors duration-300">
              <div className="w-16 h-16 bg-safari-100 dark:bg-safari-900/30 text-safari-600 dark:text-safari-400 rounded-full flex items-center justify-center mb-6">
                <feature.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-3">{feature.title}</h3>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
