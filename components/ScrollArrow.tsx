import React from 'react';
import { ArrowDown } from 'lucide-react';
import { scrollToElement } from '../services/scrollService';

interface ScrollArrowProps {
  targetId: string;
  colorClass?: string;
  className?: string;
}

const ScrollArrow: React.FC<ScrollArrowProps> = ({ targetId, colorClass = 'text-stone-300', className = '' }) => {
  const scrollToSection = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToElement(targetId, 80);
  };

  return (
    <div className={`flex justify-center ${className}`}>
      <a 
        href={targetId} 
        onClick={scrollToSection}
        className={`animate-bounce ${colorClass} hover:text-safari-500 transition-colors cursor-pointer`}
      >
        <ArrowDown size={32} />
      </a>
    </div>
  );
};

export default ScrollArrow;
