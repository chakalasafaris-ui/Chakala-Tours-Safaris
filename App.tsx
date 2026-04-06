import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import FeaturedTours from './components/FeaturedTours';
import Features from './components/Features';
import AiPlanner from './components/AiPlanner';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import DestinationModal from './components/DestinationModal';
import TourModal from './components/TourModal';
import BookingModal from './components/BookingModal';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollArrow from './components/ScrollArrow';
import CookieConsent from './components/CookieConsent';
import { Destination, TourPackage } from './types';

const App: React.FC = () => {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [initialTab, setInitialTab] = useState<string | undefined>(undefined);
  const [showAllTours, setShowAllTours] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingDestination, setBookingDestination] = useState<string | undefined>(undefined);

  const openDestination = (destination: Destination, tab?: string) => {
    setSelectedDestination(destination);
    setInitialTab(tab);
  };

  const closeDestination = () => {
    setSelectedDestination(null);
    setInitialTab(undefined);
  };

  const openBooking = (destinationName?: string) => {
    setBookingDestination(destinationName);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onBookNow={() => openBooking()} 
        onDestinationClick={openDestination} 
        onTourClick={setSelectedTour}
      />
      <main className="flex-grow">
        <Hero />
        
        <Features />
        <div className="bg-white pb-12">
          <ScrollArrow targetId="#destinations" colorClass="text-stone-300" />
        </div>

        <Destinations onSelect={openDestination} />
        <div className="bg-white pb-12">
          <ScrollArrow targetId="#tours" colorClass="text-stone-300" />
        </div>

        <FeaturedTours 
          showAll={showAllTours} 
          onToggleShowAll={setShowAllTours} 
          onBookNow={openBooking}
          onTourClick={setSelectedTour}
        />
        <div className="bg-stone-50 pb-12">
          <ScrollArrow targetId="#planner" colorClass="text-stone-300" />
        </div>

        <AiPlanner />
        <div className="bg-stone-900 pb-12">
          <ScrollArrow targetId="#testimonials" colorClass="text-white/30" />
        </div>

        <Testimonials />
        <div className="bg-stone-50 pb-12">
          <ScrollArrow targetId="#team" colorClass="text-stone-300" />
        </div>

        <Team />
        <div className="bg-stone-50 pb-12">
          <ScrollArrow targetId="#contact" colorClass="text-stone-300" />
        </div>
      </main>
      <Footer 
        onLinkClick={openDestination} 
        onShowAllTours={() => setShowAllTours(true)} 
        onTourClick={setSelectedTour}
        onBookNow={openBooking}
      />
      <WhatsAppButton />
      <CookieConsent />
      
      {selectedDestination && (
        <DestinationModal 
            destination={selectedDestination} 
            onClose={closeDestination} 
            initialTab={initialTab}
        />
      )}

      {selectedTour && (
        <TourModal 
            tour={selectedTour} 
            onClose={() => setSelectedTour(null)} 
            onBookNow={openBooking}
        />
      )}

      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => {
          setIsBookingModalOpen(false);
          setBookingDestination(undefined);
        }} 
        initialDestination={bookingDestination}
      />
    </div>
  );
};

export default App;