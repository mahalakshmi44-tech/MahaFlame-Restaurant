/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { MapPin, Phone, Clock, Calendar, Users, Sparkles, CheckCircle } from 'lucide-react';
import { Reservation } from '../types';

interface BookViewProps {
  onAddReservation: (res: Reservation) => void;
}

export default function BookView({ onAddReservation }: BookViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2 Persons');
  const [specialRequest, setSpecialRequest] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date || !time) {
      alert('Please fill in all required reservation fields.');
      return;
    }

    const newReservation: Reservation = {
      id: `res-${Date.now()}`,
      name,
      phone,
      date,
      time,
      guests,
      specialRequest,
      status: 'confirmed'
    };

    onAddReservation(newReservation);
    setSuccess(true);

    // Reset Form
    setName('');
    setPhone('');
    setDate('');
    setTime('');
    setGuests('2 Persons');
    setSpecialRequest('');
  };

  return (
    <div className="space-y-12 pb-24 px-4 md:px-8 animate-fade-in" id="book-view-container">
      
      {/* 1. Header Hero section */}
      <section className="max-w-7xl mx-auto text-center md:text-left space-y-4">
        <h2 className="font-serif text-3xl md:text-5xl text-[#f2ca50] font-medium tracking-tight">
          Secure Your Table
        </h2>
        <p className="font-sans text-[#d0c5af] text-sm md:text-base max-w-2xl leading-relaxed">
          Experience the fine art of MahaFlame dining. Join us for a journey of authentic Chennai spices and soulful, heritage-led hospitality in an environment of quiet elegance.
        </p>
      </section>

      {/* 2. Form & Info Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
        
        {/* Reservation Form Column */}
        <div className="lg:col-span-7 bg-[#1e201d] border border-[#4d4635]/30 rounded-xl p-8 gold-glow relative overflow-hidden">
          
          {/* Subtle background graphics */}
          <div className="absolute -top-20 -right-20 opacity-5 pointer-events-none text-[#f2ca50] select-none">
            <Calendar className="h-48 w-48" />
          </div>

          {success ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-6 fade-in" id="booking-success-message">
              <div className="p-4 rounded-full bg-[#f2ca50]/15 border border-[#f2ca50]/30 text-[#f2ca50]">
                <CheckCircle className="h-16 w-16 animate-bounce" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-white font-medium">Table Reserved Successfully!</h3>
                <p className="text-[#d0c5af] text-xs max-w-md">
                  Thank you for booking with us. We have locked in your MahaFlame seating details. A confirmation SMS summary has been dispatched.
                </p>
              </div>
              <button 
                onClick={() => setSuccess(false)}
                className="bg-[#f2ca50] hover:bg-[#ffe088] text-[#3c2f00] px-8 py-3 rounded-lg font-sans text-xs font-bold uppercase tracking-widest transition-all"
              >
                BOOK ANOTHER TABLE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10" id="booking-form">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] font-bold text-[#f2ca50] uppercase tracking-widest">
                    Full Name *
                  </label>
                  <input 
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="bg-transparent border-b border-[#4d4635] focus:border-[#f2ca50] py-2 text-white font-sans text-sm outline-none transition-colors placeholder:text-[#99907c]/50"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] font-bold text-[#f2ca50] uppercase tracking-widest">
                    Phone Number *
                  </label>
                  <input 
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="bg-transparent border-b border-[#4d4635] focus:border-[#f2ca50] py-2 text-white font-sans text-sm outline-none transition-colors placeholder:text-[#99907c]/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Date */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] font-bold text-[#f2ca50] uppercase tracking-widest">
                    Date *
                  </label>
                  <input 
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-transparent border-b border-[#4d4635] focus:border-[#f2ca50] py-2 text-white font-sans text-sm outline-none transition-colors"
                  />
                </div>

                {/* Time */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] font-bold text-[#f2ca50] uppercase tracking-widest">
                    Preferred Time *
                  </label>
                  <input 
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="bg-transparent border-b border-[#4d4635] focus:border-[#f2ca50] py-2 text-white font-sans text-sm outline-none transition-colors"
                  />
                </div>

                {/* Guest Count */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] font-bold text-[#f2ca50] uppercase tracking-widest">
                    Number of Guests *
                  </label>
                  <select 
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="bg-[#1e201d] border-b border-[#4d4635] focus:border-[#f2ca50] py-2 text-white font-sans text-sm outline-none cursor-pointer transition-colors"
                  >
                    <option value="2 Persons">2 Persons</option>
                    <option value="4 Persons">4 Persons</option>
                    <option value="6 Persons">6 Persons</option>
                    <option value="8+ Persons">8+ Persons</option>
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div className="flex flex-col gap-2">
                <label className="font-sans text-[10px] font-bold text-[#f2ca50] uppercase tracking-widest">
                  Special Request
                </label>
                <textarea 
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder="e.g., Birthday, Anniversary celebration, Allergen info, table placement preferences..."
                  rows={3}
                  className="bg-transparent border-b border-[#4d4635] focus:border-[#f2ca50] py-2 text-white font-sans text-sm outline-none transition-colors resize-none placeholder:text-[#99907c]/50"
                />
              </div>

              {/* CTA */}
              <div className="pt-6">
                <button 
                  type="submit"
                  className="w-full md:w-auto px-12 py-4 bg-[#f2ca50] hover:bg-[#ffe088] text-[#3c2f00] font-sans text-xs font-bold uppercase tracking-widest rounded-lg transition-all active:scale-95 gold-glow"
                >
                  Book Now
                </button>
              </div>

            </form>
          )}

        </div>

        {/* Contact & Visual Column */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          
          {/* Info Card */}
          <div className="bg-[#292a27] border border-[#4d4635]/30 rounded-xl p-8 gold-glow flex-1">
            <h3 className="font-serif text-xl text-[#f2ca50] mb-6 font-medium">Contact & Location</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#f2ca50] shrink-0" />
                <div>
                  <p className="font-sans text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest">Find Us</p>
                  <p className="font-sans text-sm text-white mt-1">123 Food Street, Anna Nagar, Chennai, TN 600040</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#f2ca50] shrink-0" />
                <div>
                  <p className="font-sans text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest">Call Us</p>
                  <p className="font-sans text-sm text-white mt-1">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-[#f2ca50] shrink-0" />
                <div>
                  <p className="font-sans text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest">Dining Hours</p>
                  <p className="font-sans text-sm text-white mt-1">Mon - Sun: 12:00 PM - 11:30 PM</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder Image */}
            <div className="mt-8 rounded-lg overflow-hidden h-44 relative border border-[#4d4635]/30 shadow-md group">
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
                <button 
                  onClick={() => alert('Opening maps location for MahaFlame Anna Nagar...')}
                  className="px-4 py-2 bg-[#121411]/80 hover:bg-[#f2ca50] hover:text-[#3c2f00] text-[#f2ca50] backdrop-blur-md rounded-full font-sans text-[10px] font-bold tracking-widest uppercase transition-all shadow-lg active:scale-95"
                >
                  Open in Maps
                </button>
              </div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV7MgCabZA-2zka6akd2PnDcu7WighSgDd6jXwM0vaTcy6kBC3NjLtQD0ClzYqpPVLBJX-l5UDDxcGA-P8EW-JFth5yzUaT15_P7zf0j64FNKPhNR--chgr0hJVPAhvhOjZpCBUE6QTYHemUaWvZ1CsppxYviPDOZWnaGTqEoB91kf04jVQoBV47k6EWCeJdFMacOQ5lDJqu6XQMOWa-mODaD1gakKL8SPl0zch-XOVqvehyHBYk3zipqdPtFUc2wUZ2LMdK7Uup0"
                alt="Map of Chennai Anna Nagar district"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

          </div>

          {/* Atmospheric Image Card */}
          <div className="h-64 rounded-xl overflow-hidden border border-[#4d4635]/30 relative gold-glow shadow-md">
            <div className="absolute inset-0 bg-gradient-to-t from-[#121411] via-transparent to-transparent z-10" />
            <div className="absolute bottom-6 left-6 z-20">
              <p className="font-serif text-2xl text-[#f2ca50] italic font-medium">MahaFlame Restaurant</p>
              <p className="font-sans text-[10px] text-[#d0c5af] uppercase tracking-widest mt-1">Since 1982</p>
            </div>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0bnRl1DauPuHBTx37zdLtk62KpGc1cYMeVK6PT5ydeOf81htBpiaZS8HTEhuBvT-pcwXxwyshZ34uIruiaU5t3epF64GOpSTHfFKTvNmVbRiO3aOKC5J789ufHZAldl1PcIp4b12iJuA93KBEYIQMvT4eDmifhvqxftnR0TKQXhUMGzTB4_pUU2nukZE-PA_FEKvNlsLGd55U3Cc_ctnC9o_jtK5oC3lZOWstxjo7m65NnuzDFlsTR5MBcRTaacVp9cs-XQwT0E0"
              alt="Candle lit traditional table setup"
              className="w-full h-full object-cover"
            />
          </div>

        </div>

      </div>

    </div>
  );
}
