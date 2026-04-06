import React, { useState } from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote, Send, CheckCircle, Sparkles, Loader2 } from 'lucide-react';
import { generateReview } from '../services/geminiService';

const Testimonials: React.FC = () => {
  const [newReview, setNewReview] = useState({ author: '', country: '', rating: 5, text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleGenerateAI = async () => {
    if (!newReview.text.trim()) {
      alert("Please enter a few keywords or highlights first (e.g., 'saw lions, great guide, amazing food').");
      return;
    }
    setIsGenerating(true);
    const generated = await generateReview(newReview.text);
    if (generated) {
      setNewReview(prev => ({ ...prev, text: generated }));
    } else {
      alert("Failed to generate review. Please try again.");
    }
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author || !newReview.text || !newReview.country) return;
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      setNewReview({ author: '', country: '', rating: 5, text: '' });
      setIsSubmitting(false);
      setSubmitted(true);
      
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    }, 600);
  };

  return (
    <section id="testimonials" className="py-20 bg-stone-50 dark:bg-stone-900 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-white mb-4">What Our Guests Say</h2>
          <div className="h-1 w-20 bg-safari-500 mx-auto rounded-full mb-6"></div>
          <p className="text-stone-600 dark:text-stone-400 max-w-2xl mx-auto text-lg">
            Read about the unforgettable experiences our travelers have had exploring East Africa with Chakala Tours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {TESTIMONIALS.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-white dark:bg-stone-800 p-8 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-700 hover:shadow-md transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 text-stone-100 dark:text-stone-700 w-12 h-12" />
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-safari-400 fill-current" />
                ))}
              </div>
              
              <p className="text-stone-700 dark:text-stone-300 italic mb-6 relative z-10">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-safari-100 dark:bg-safari-900/30 rounded-full flex items-center justify-center text-safari-600 dark:text-safari-400 font-bold text-lg mr-4">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-stone-500 dark:text-stone-400">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Share Your Experience Form */}
        <div className="max-w-2xl mx-auto mt-16">
          <div className="bg-white dark:bg-stone-800 p-6 sm:p-8 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm transition-colors duration-300">
            <h3 className="text-3xl font-serif font-bold text-stone-900 dark:text-white mb-2 text-center">Share Your Experience</h3>
            <p className="text-base text-stone-600 dark:text-stone-400 mb-6 text-center">We'd love to hear about your safari adventure. Your review will be published soon!</p>
            
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-8 text-center animate-fade-in bg-stone-50 dark:bg-stone-900/50 rounded-xl border border-stone-100 dark:border-stone-700">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-4 animate-[bounce_1s_ease-in-out]">
                  <CheckCircle size={24} />
                </div>
                <h4 className="text-xl font-bold text-stone-900 dark:text-white mb-2">Thank You!</h4>
                <p className="text-base text-stone-600 dark:text-stone-400">Your review has been submitted successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={newReview.author}
                      onChange={(e) => setNewReview({...newReview, author: e.target.value})}
                      className="w-full px-4 py-2 text-base rounded-lg border border-stone-200 dark:border-stone-600 focus:border-safari-500 focus:ring-2 focus:ring-safari-200 dark:focus:ring-safari-900/50 outline-none transition-all bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">Country</label>
                    <input 
                      type="text" 
                      required
                      value={newReview.country}
                      onChange={(e) => setNewReview({...newReview, country: e.target.value})}
                      className="w-full px-4 py-2 text-base rounded-lg border border-stone-200 dark:border-stone-600 focus:border-safari-500 focus:ring-2 focus:ring-safari-200 dark:focus:ring-safari-900/50 outline-none transition-all bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-white"
                      placeholder="United States"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({...newReview, rating: star})}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star 
                          className={`w-6 h-6 ${star <= newReview.rating ? 'text-safari-400 fill-current' : 'text-stone-300 dark:text-stone-600'}`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-end mb-2">
                    <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider">Your Review</label>
                    <button 
                      type="button"
                      onClick={handleGenerateAI}
                      disabled={isGenerating}
                      className="text-xs font-bold text-safari-600 dark:text-safari-400 flex items-center gap-1 hover:text-safari-700 dark:hover:text-safari-300 transition-colors bg-safari-50 dark:bg-safari-900/30 px-3 py-1.5 rounded-full"
                    >
                      {isGenerating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                      {isGenerating ? 'Drafting...' : 'Draft with AI'}
                    </button>
                  </div>
                  <textarea 
                    required
                    value={newReview.text}
                    onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                    className="w-full px-4 py-3 text-base rounded-lg border border-stone-200 dark:border-stone-600 focus:border-safari-500 focus:ring-2 focus:ring-safari-200 dark:focus:ring-safari-900/50 outline-none transition-all resize-none h-28 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-white"
                    placeholder="Tell us about your trip, or enter a few keywords..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting || isGenerating}
                  className="w-full py-3 bg-stone-900 dark:bg-safari-600 text-white font-bold rounded-lg hover:bg-safari-600 dark:hover:bg-safari-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 text-base mt-2"
                >
                  {isSubmitting ? 'Submitting...' : <><Send size={18} /> Submit Review</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
