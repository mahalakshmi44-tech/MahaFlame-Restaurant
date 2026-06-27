/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mail, Compass, HelpCircle, ChevronDown, ChevronUp, Clock, Award, Sparkles, Search, Heart, ShieldCheck, Star } from 'lucide-react';
import { GuestProfile } from '../types';
import { FREQUENTLY_ASKED_QUESTIONS } from '../data';

interface InfoViewProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
  guestProfiles: GuestProfile[];
}

export default function InfoView({ onExploreMenu, onBookTable, guestProfiles }: InfoViewProps) {
  // Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Profile directory states
  const [profileSearch, setProfileSearch] = useState('');
  const [profileFavFilter, setProfileFavFilter] = useState('All');

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Get unique list of favorite dishes for filter chips
  const uniqueFavDishes = ['All', ...new Set(guestProfiles.map(p => p.favoriteDish))];

  // Filter profiles based on search query and favorite dish
  const filteredProfiles = guestProfiles.filter(profile => {
    const matchesSearch = profile.name.toLowerCase().includes(profileSearch.toLowerCase()) || 
                          profile.bio.toLowerCase().includes(profileSearch.toLowerCase());
    const matchesFav = profileFavFilter === 'All' || profile.favoriteDish === profileFavFilter;
    return matchesSearch && matchesFav;
  });

  return (
    <div className="space-y-24 pb-24 px-4 md:px-8 animate-fade-in" id="info-view-container">
      
      {/* 1. Heritage Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto" id="heritage-story">
        <div className="order-2 lg:order-1 space-y-6">
          <span className="font-sans text-xs font-bold text-[#f2ca50] tracking-[0.2em] block">
            ESTABLISHED 2012
          </span>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-white font-medium">
            Heritage Meets <span className="text-[#f2ca50] italic">Soulful</span> Spice
          </h2>
          <p className="font-sans text-base text-[#d0c5af] leading-relaxed max-w-xl">
            Located in the heart of Anna Nagar, MahaFlame is more than just a restaurant; it’s a modern tribute to Chennai's rich culinary legacy. We believe in the power of "Happy Moments," where every spice is curated to evoke nostalgia while embracing contemporary family dining.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={onBookTable}
              className="bg-[#f2ca50] hover:bg-[#ffe088] text-[#3c2f00] px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-widest rounded-lg transition-all active:scale-95 shadow-md gold-glow"
            >
              RESERVE A TABLE
            </button>
            <button 
              onClick={onExploreMenu}
              className="border border-[#f2ca50] text-[#f2ca50] px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-[#f2ca50]/10 transition-all active:scale-95"
            >
              VIEW MENU
            </button>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative group">
          <div className="absolute -inset-4 bg-[#f2ca50]/5 rounded-2xl -z-10 group-hover:bg-[#f2ca50]/10 transition-all duration-500" />
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4dHpCD1k4EMSG7jNnUkrXYV9AXa4FTELc6dwkQ12jx_xEafX8blzqFIWEuWx_BQsarqE38GVUOoS-7H-WVACY-f9Zu8qL3sfP9cQSuMdhOK5t7aFVLHnkfDSh342fdvjCKAnnkwe9JfSen-ZhlSKonwrScmPHf4vDnfbcBAeCfQDrqQdv9KMvc87Er0T8WdfmSL-TT57BAZjcw83gbW_Qx5IT2pk5USx1NzsRwxlMA98rwxD-X1mqmRnJI8tLCP1QvW8m7JD_vGg" 
            alt="MahaFlame restaurant interior"
            className="w-full aspect-[4/5] object-cover rounded-xl shadow-2xl transition-all duration-700"
          />
        </div>
      </section>

      {/* 2. Bento Grid Services & Info */}
      <section className="max-w-7xl mx-auto" id="services-bento">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Services Offered Card */}
          <div className="md:col-span-2 bg-[#1e201d]/60 border border-[#4d4635]/20 p-8 rounded-xl flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl text-[#f2ca50] mb-8 font-medium">Our Services</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-8 gap-x-4">
                {[
                  { label: 'Dine-In', icon: '🍽️' },
                  { label: 'Takeaway', icon: '🛍️' },
                  { label: 'Home Delivery', icon: '🛵' },
                  { label: 'Family Dining', icon: '👨‍👩‍👧‍👦' },
                  { label: 'Private Events', icon: '🎉' }
                ].map((serv) => (
                  <div key={serv.label} className="flex flex-col items-start gap-2 group">
                    <span className="text-2xl p-2 rounded-lg bg-[#f2ca50]/10 group-hover:bg-[#f2ca50]/20 transition-colors">
                      {serv.icon}
                    </span>
                    <span className="font-sans text-xs font-bold uppercase tracking-widest text-white">
                      {serv.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-[#4d4635]/15">
              <p className="text-[#d0c5af] text-sm italic">
                "Exquisite Authentic flavors tailored seamlessly for your family's most precious celebrations."
              </p>
            </div>
          </div>

          {/* Operating Hours Card */}
          <div className="bg-[#f2ca50]/5 p-8 rounded-xl border border-[#f2ca50]/20 relative overflow-hidden flex flex-col justify-between">
            <Clock className="absolute -right-8 -bottom-8 text-[#f2ca50]/5 h-48 w-48 pointer-events-none select-none" />
            
            <div className="space-y-6 relative z-10">
              <h3 className="font-serif text-2xl text-[#f2ca50] font-medium">Operating Hours</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between border-b border-[#4d4635]/20 pb-2">
                  <span className="font-sans text-xs font-bold text-[#d0c5af] uppercase tracking-widest">
                    Monday - Sunday
                  </span>
                  <span className="font-sans text-sm text-white font-semibold">10:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-sans text-xs font-bold text-[#f2ca50] uppercase tracking-widest">
                    Closing Time
                  </span>
                  <span className="font-sans text-sm text-[#f2ca50] font-bold">11:00 PM</span>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-[#d0c5af] uppercase tracking-widest leading-loose mt-8 relative z-10">
              Open 365 days a year for your convenience and authentic gourmet cravings.
            </p>
          </div>

        </div>
      </section>

      {/* 3. EFFORTLESS UPLOADING AND DISPLAYING OF USER PROFILES: The Guest Circle Registry! */}
      <section className="bg-[#0d0f0c] py-20 border-y border-[#4d4635]/20" id="guest-profiles-directory">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="font-sans text-xs font-bold text-[#f2ca50] tracking-[0.25em] uppercase block">
              COMMUNITY DIRECTORY
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">
              MahaFlamel Circle VIP Guest Gallery
            </h2>
            <p className="font-sans text-[#d0c5af] text-sm">
              Discover the culinary curators, local food critics, and gastronomy aficionados that make up our stately neighborhood circle.
            </p>
          </div>

          {/* Directory Search & Filters */}
          <div className="bg-[#1e201d] p-6 rounded-2xl border border-[#4d4635]/30 flex flex-col md:flex-row gap-4 items-center">
            {/* Search Input */}
            <div className="relative w-full md:w-1/2">
              <Search className="h-4 w-4 text-[#99907c] absolute left-4 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Search VIP members by name or bio..."
                value={profileSearch}
                onChange={(e) => setProfileSearch(e.target.value)}
                className="w-full bg-[#121411] border border-[#4d4635] focus:border-[#f2ca50] rounded-xl pl-11 pr-4 py-3 text-white text-xs outline-none font-sans"
              />
            </div>

            {/* Favorite Dish Filters */}
            <div className="w-full md:w-1/2 flex items-center gap-3 overflow-x-auto no-scrollbar">
              <span className="text-[#d0c5af] text-[10px] font-bold uppercase tracking-widest shrink-0">
                Favorite:
              </span>
              {uniqueFavDishes.map((dish) => (
                <button
                  key={dish}
                  onClick={() => setProfileFavFilter(dish)}
                  className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all border ${
                    profileFavFilter === dish
                      ? 'bg-[#f2ca50] text-[#3c2f00] border-[#f2ca50]'
                      : 'bg-[#121411] text-[#d0c5af] border-[#4d4635] hover:border-[#f2ca50]/50'
                  }`}
                >
                  {dish}
                </button>
              ))}
            </div>
          </div>

          {/* Guest profiles grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProfiles.map((profile) => (
              <div 
                key={profile.id}
                className="bg-[#1e201d] border border-[#4d4635]/20 rounded-2xl p-6 hover:border-[#f2ca50]/30 transition-all duration-300 relative group flex flex-col justify-between"
                id={`guest-card-${profile.id}`}
              >
                <div>
                  {/* Stately crown emblem for VIP profiles */}
                  <div className="absolute top-4 right-4 text-[#f2ca50]/30 group-hover:text-[#f2ca50]/80 transition-colors">
                    <Sparkles className="h-4 w-4" />
                  </div>

                  <div className="flex gap-4 items-start">
                    {/* User profile image uploader display */}
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#f2ca50]/30 shrink-0 shadow-md">
                      <img 
                        src={profile.avatar} 
                        alt={profile.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-serif text-lg text-white font-medium flex items-center gap-1.5">
                        {profile.name}
                      </h4>
                      <p className="text-[#ffe088] font-sans text-[9px] font-bold uppercase tracking-widest bg-[#f2ca50]/10 px-2 py-0.5 rounded-md w-fit">
                        {profile.favoriteDish}
                      </p>
                    </div>
                  </div>

                  {/* Member Bio */}
                  <p className="text-[#d0c5af] text-xs leading-relaxed mt-4 italic">
                    "{profile.bio}"
                  </p>
                </div>

                {/* Footer stats */}
                <div className="flex justify-between items-center border-t border-[#4d4635]/15 pt-4 mt-6 text-[9px] text-[#99907c] uppercase font-sans font-bold tracking-widest">
                  <span className="flex items-center gap-1 text-[#f2ca50]">
                    <Star className="h-3 w-3 fill-[#f2ca50]" /> VIP Member
                  </span>
                  <span>Joined {profile.joinedDate}</span>
                </div>

              </div>
            ))}

            {filteredProfiles.length === 0 && (
              <div className="col-span-full text-center py-12 text-[#d0c5af] font-sans text-xs animate-pulse">
                No VIP profiles match your search criteria. Be the first to create one!
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 4. Visit Us & Interactive Styled Map */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto" id="visit-us">
        <div className="space-y-6">
          <h3 className="font-serif text-3xl text-white font-medium">Visit Us</h3>
          <p className="text-[#d0c5af] font-sans text-sm md:text-base leading-relaxed">
            42, 2nd Avenue, Block Z, Anna Nagar West,<br />
            Chennai, Tamil Nadu 600040
          </p>
          
          <div className="flex flex-col gap-4">
            <a 
              href="mailto:info@MahaFlame.in" 
              className="flex items-center gap-3 text-[#f2ca50] hover:underline font-sans text-xs font-bold tracking-widest uppercase"
            >
              <Mail className="h-4 w-4" />
              info@MahaFlame.in
            </a>
            <button 
              onClick={() => alert('Launching step-by-step coordinates to Anna Nagar...')}
              className="flex items-center gap-3 text-[#f2ca50] hover:underline font-sans text-xs font-bold tracking-widest uppercase text-left cursor-pointer"
            >
              <Compass className="h-4 w-4" />
              Get Directions
            </button>
          </div>
        </div>

        {/* Dynamic Map Placement */}
        <div className="h-[400px] rounded-xl overflow-hidden gold-glow border border-[#4d4635]/30 relative shadow-2xl">
          <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none" />
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ8_MuJ1zhqRhcHGWdrCm5t2bkNooqwXzUEJmpJazmTrutLa5uFsLRZ0ptiOJbgPzV6VISlzsVF1X5ySI9Xj0HKXgTd3CwzM8WtMQuJgH52tHZEOjpLdOo-ssP1DNge9pVMdB981SNF4ka-DKhlP8NQ2dVE5q-CUiWMLMUuNFZh05LBwuQt0P4TkAHxiDu6iGuDIQy5tZiJdikp17Q4H_SUW72wUfYR11j5j2uNXFoz6gXgNTQO-H172frD-Zf0R2o4uzWms8e8_E" 
            alt="Anna Nagar map"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 5. Frequently Asked Questions Expandable Accordions */}
      <section className="max-w-3xl mx-auto" id="faqs">
        <h3 className="font-serif text-2xl md:text-3xl text-center text-[#f2ca50] mb-10 font-medium">
          Frequently Asked Questions
        </h3>
        
        <div className="space-y-4">
          {FREQUENTLY_ASKED_QUESTIONS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div 
                key={index} 
                className="bg-[#1e201d]/70 rounded-lg overflow-hidden border border-[#4d4635]/25 transition-all"
                id={`faq-item-${index}`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex justify-between items-center w-full p-6 text-left cursor-pointer hover:bg-[#f2ca50]/5 transition-colors focus:outline-none"
                >
                  <span className="font-sans text-xs md:text-sm font-bold text-white uppercase tracking-wider">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-[#f2ca50]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#f2ca50]" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-[#d0c5af] font-sans text-xs md:text-sm leading-relaxed border-t border-[#4d4635]/15 pt-4 fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
