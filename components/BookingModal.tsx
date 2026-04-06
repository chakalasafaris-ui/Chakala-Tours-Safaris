import React, { useState } from 'react';
import { X, Calendar, Users, MapPin, Phone, Mail, MessageSquare, Send, ChevronDown, ChevronUp } from 'lucide-react';
import { DESTINATIONS } from '../constants';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDestination?: string;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, initialDestination }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
    travelDate: '',
    guests: '2',
    destination: initialDestination || '',
    message: '',
    equipmentRental: [] as string[]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isEquipmentOpen, setIsEquipmentOpen] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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

    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'email') setEmailError('');
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateEmail(formData.email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    // Construct email body
    const subject = `New Safari Booking Request from ${formData.name}`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
WhatsApp: ${formData.whatsapp}
Travel Date: ${formData.travelDate}
Number of Persons: ${formData.guests}
Destination: ${formData.destination}
Equipment Rental: ${formData.equipmentRental.length > 0 ? formData.equipmentRental.join(', ') : 'None'}

Additional Information:
${formData.message}
    `;

    // Use mailto as a fallback for direct email sending without a backend
    const mailtoUrl = `mailto:info@chakalasafaris.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Simulate a slight delay for UX
    setTimeout(() => {
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 5000);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      <div className="relative bg-white dark:bg-stone-900 w-full max-w-2xl max-h-[95vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-fade-in-up">
        {/* Header */}
        <div className="bg-safari-600 dark:bg-safari-700 p-6 text-white flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-serif font-bold">Book Your Safari</h2>
            <p className="text-safari-100 text-sm">Tell us about your dream journey</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form Content */}
        <div className="flex-grow overflow-y-auto p-6 sm:p-8 custom-scrollbar">
          {isSuccess ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Send size={40} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-2">Request Sent!</h3>
              <p className="text-stone-600 dark:text-stone-300 mb-8">
                Thank you for choosing Chakala Tours. Your default email client has been opened with your request. We will get back to you within 24 hours.
              </p>
              <button 
                onClick={onClose}
                className="px-8 py-3 bg-stone-900 dark:bg-safari-600 text-white rounded-md font-semibold hover:bg-safari-600 dark:hover:bg-safari-700 transition-colors"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-lg focus:ring-2 focus:ring-safari-500 focus:border-transparent outline-none transition-all"
                    />
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-800 border text-stone-900 dark:text-white rounded-lg focus:ring-2 focus:ring-safari-500 focus:border-transparent outline-none transition-all ${emailError ? 'border-red-500' : 'border-stone-200 dark:border-stone-700'}`}
                    />
                    <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 ${emailError ? 'text-red-400' : 'text-stone-400'}`} size={18} />
                  </div>
                  {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 234 567 890"
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-lg focus:ring-2 focus:ring-safari-500 focus:border-transparent outline-none transition-all"
                    />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-2">
                    WhatsApp Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="+1 234 567 890"
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-lg focus:ring-2 focus:ring-safari-500 focus:border-transparent outline-none transition-all"
                    />
                    <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  </div>
                </div>

                {/* Travel Date */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-2">
                    Travel Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      required
                      type="date"
                      name="travelDate"
                      value={formData.travelDate}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-lg focus:ring-2 focus:ring-safari-500 focus:border-transparent outline-none transition-all"
                    />
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  </div>
                </div>

                {/* Number of Persons */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-2">
                    Number of Persons <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-lg focus:ring-2 focus:ring-safari-500 focus:border-transparent outline-none transition-all appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, '10+'].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'Persons'}</option>
                      ))}
                    </select>
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  </div>
                </div>
              </div>

              {/* Destination */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-2">
                  Preferred Destination <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    required
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-lg focus:ring-2 focus:ring-safari-500 focus:border-transparent outline-none transition-all appearance-none"
                  >
                    <option value="" disabled>Select a destination</option>
                    {DESTINATIONS.map(dest => (
                      <option key={dest.id} value={dest.name}>{dest.name}</option>
                    ))}
                    <option value="Multi-Country">Multi-Country Safari</option>
                    <option value="Other">Other / Not Sure</option>
                  </select>
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-stone-700 dark:text-stone-300">
                  Additional Information / Special Requests
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your interests, dietary requirements, or specific parks you'd like to visit..."
                  className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white rounded-lg focus:ring-2 focus:ring-safari-500 focus:border-transparent outline-none transition-all resize-none"
                ></textarea>
              </div>

              {/* Equipment Rental Dropdown */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setIsEquipmentOpen(!isEquipmentOpen)}
                  className="w-full flex justify-between items-center px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
                >
                  <span className="text-sm font-semibold text-stone-700 dark:text-stone-300">Optional: Equipment Rental</span>
                  {isEquipmentOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                
                {isEquipmentOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg animate-fade-in">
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
                          checked={formData.equipmentRental.includes(item)}
                          onChange={handleChange}
                          className="w-5 h-5 rounded border-stone-300 text-safari-600 focus:ring-safari-500 cursor-pointer"
                        />
                        <span className="text-sm text-stone-600 dark:text-stone-400 group-hover:text-stone-900 dark:group-hover:text-white transition-colors">{item}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 bg-safari-600 text-white rounded-lg font-bold text-lg shadow-lg hover:bg-safari-700 transition-all flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Booking Request
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
