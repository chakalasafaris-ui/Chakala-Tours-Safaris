import React, { useState, useEffect } from 'react';
import { Star, User } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  country: string;
  rating: number;
  text: string;
  date: string;
}

interface RecentReviewsProps {
  itemId: string;
  itemType: 'destination' | 'tour';
}

const RecentReviews: React.FC<RecentReviewsProps> = ({ itemId, itemType }) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    // Try to fetch from local storage first
    const storageKey = `reviews_${itemType}_${itemId}`;
    const existing = localStorage.getItem(storageKey);
    
    if (existing) {
      try {
        const parsed = JSON.parse(existing);
        if (parsed && parsed.length > 0) {
          setReviews(parsed.slice(0, 3)); // Show up to 3 recent reviews
          return;
        }
      } catch (e) {
        console.error("Failed to parse reviews", e);
      }
    }
    
    // Fallback to static placeholders if no local storage data
    const locationName = itemId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    
    setReviews([
      {
        id: '1',
        author: 'Sarah Jenkins',
        country: 'United Kingdom',
        rating: 5,
        text: `Absolutely breathtaking experience at ${locationName}. The wildlife viewing was beyond our expectations and the guides were incredibly knowledgeable.`,
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toLocaleDateString() // 12 days ago
      },
      {
        id: '2',
        author: 'Michael Chen',
        country: 'Canada',
        rating: 5,
        text: `A trip of a lifetime! The accommodations were perfect and seeing the animals in their natural habitat at ${locationName} is something I'll never forget.`,
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 28).toLocaleDateString() // 28 days ago
      }
    ]);
  }, [itemId, itemType]);

  if (reviews.length === 0) return null;

  return (
    <div className="mt-10 mb-6">
      <h4 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-6 flex items-center gap-2">
        <Star className="text-amber-500 fill-amber-500" size={20} />
        Recent Guest Reviews
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-stone-50 dark:bg-stone-800/50 p-5 rounded-xl border border-stone-200 dark:border-stone-700">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={14} 
                  className={i < review.rating ? "text-amber-500 fill-amber-500" : "text-stone-300 dark:text-stone-600"} 
                />
              ))}
            </div>
            <p className="text-stone-600 dark:text-stone-300 text-sm italic mb-4 line-clamp-3">"{review.text}"</p>
            <div className="flex items-center gap-3 mt-auto">
              <div className="w-8 h-8 bg-stone-200 dark:bg-stone-700 rounded-full flex items-center justify-center text-stone-500 dark:text-stone-400">
                <User size={16} />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-900 dark:text-white">{review.author}</p>
                <p className="text-xs text-stone-500 dark:text-stone-400">{review.country} • {review.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentReviews;
