/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Star, Quote, Plus, Check, Upload, User, Sparkles, ChefHat } from 'lucide-react';
import { MenuItem, GuestProfile } from '../types';
import { SPECIAL_OFFERS, CUSTOMER_REVIEWS, MENU_ITEMS } from '../data';

interface HomeViewProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
  onAddToCart: (item: MenuItem) => void;
  addedItems: Record<string, boolean>;
  guestProfiles: GuestProfile[];
  onAddGuestProfile: (profile: GuestProfile) => void;
}

export default function HomeView({
  onExploreMenu,
  onBookTable,
  onAddToCart,
  addedItems,
  guestProfiles,
  onAddGuestProfile,
}: HomeViewProps) {
  // Reviews Slider State
  const [currentReview, setCurrentReview] = useState(0);

  // VIP Guest Profile Creator State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [favDish, setFavDish] = useState(MENU_ITEMS[0].name);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleNextReview = () => {
    setCurrentReview((prev) => (prev + 1) % CUSTOMER_REVIEWS.length);
  };

  const handlePrevReview = () => {
    setCurrentReview((prev) => (prev - 1 + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length);
  };

  // Profile image upload handler
  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size exceeds 2MB. Please upload a smaller image.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !bio) {
      alert('Please fill out all required fields.');
      return;
    }

    const newProfile: GuestProfile = {
      id: `guest-${Date.now()}`,
      name,
      email,
      bio,
      favoriteDish: favDish,
      avatar: imagePreview || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      joinedDate: new Date().toISOString().split('T')[0]
    };

    onAddGuestProfile(newProfile);
    setSuccessMsg(true);
    
    // Clear form
    setName('');
    setEmail('');
    setBio('');
    setImagePreview(null);

    setTimeout(() => {
      setSuccessMsg(false);
      setIsCreating(false);
    }, 3000);
  };

  return (
    <div className="space-y-24 pb-20 animate-fade-in" id="home-view-container">
      
      {/* 1. Hero Section */}
      <section className="relative h-[720px] flex items-center overflow-hidden" id="hero-section">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center brightness-[0.4] scale-105 transition-transform duration-10000"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDCdRVUbv1dUXxRF2aaYjg4aA7_XHk_asjeM8WQRNXxJ3G3LvoJfOS95LNLxoP8B3hWZjm2uu-U8GlmJhgKgCRag89hv4qZ-p8Xxx0c_a2L6qVfkrzRqV5HW0X9tki3KiYcLcdL74iboO1CACq75lt1D80ujQQJ6TvOBRB-DGYjabFexIHasjVm2HnEOTzKzwoOMtdM-GViNA1Q3JeRh1oQpD4-IQtciqMX9ExGsDWoyqLyknNFjut6hxah6TONhTttBQdU4wKRy3w')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121411] via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl space-y-6">
            <span className="font-sans text-xs font-bold text-[#f2ca50] uppercase tracking-[0.3em] block">
              Exquisite Heritage Dining
            </span>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight text-white font-medium">
              Fresh Food, <br />
              <span className="italic font-normal text-gradient-gold">Great Taste,</span><br />
              Happy Moments.
            </h2>
            <p className="font-sans text-base md:text-lg text-[#d0c5af] leading-relaxed max-w-md">
              Experience the soul of Chennai through a curated journey of artisanal spices and Authentic flavors in an atmosphere of timeless elegance.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={onExploreMenu}
                className="bg-[#f2ca50] text-[#3c2f00] px-8 py-4 rounded-xl font-sans text-xs font-bold tracking-widest hover:bg-[#ffe088] transition-all active:scale-95 gold-glow uppercase"
                id="hero-explore-btn"
              >
                EXPLORE MENU
              </button>
              <button 
                onClick={onBookTable}
                className="border border-[#f2ca50] text-[#f2ca50] px-8 py-4 rounded-xl font-sans text-xs font-bold tracking-widest hover:bg-[#f2ca50]/10 transition-all active:scale-95 uppercase"
                id="hero-book-btn"
              >
                BOOK A TABLE
              </button>
            </div>
          </div>
        </div>

        {/* Floating spice box artwork - visual anchor */}
        <div className="absolute right-0 bottom-0 hidden xl:block w-1/3 h-2/3 opacity-30 select-none pointer-events-none">
          <img 
            className="w-full h-full object-contain object-right-bottom" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZyKEuFt_napw9pmlllfPp5hZZpOIhqHp10IQdVUG9mYH9BwPE6oZ8qjn496OqRVqg15ytkfjJ2iK6vCPZ-2HwmG-E52S-PFqVsZ0zkRoD--Dglzvjxurj-mP6q86iIiWIfbgbM24YB1CiacYUOJ3ktl6IjkQC_SfFm2gpuA_2BWAJ8i2hE_A4I2KVTaC1EgzKR2ghpXFpV6S8nkHqkGlnJDg4gUcxUanc8-VpgZIJSZZa3EUcxnGhnCZCy3h7xHVJnHnm1A73Omw"
            alt="Intricately designed golden spice box"
          />
        </div>
      </section>

      {/* 2. Curated Selections - Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8" id="bento-offers">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <span className="font-sans text-xs font-bold text-[#f2ca50] tracking-widest uppercase">
              CURATED SELECTIONS
            </span>
            <h3 className="font-serif text-3xl font-semibold text-white mt-2">
              Limited Time Delights
            </h3>
          </div>
          <div className="h-px flex-grow bg-[#4d4635]/30 mx-8 hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bento Card 1: Family Combo */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl h-80 glass-card">
            <div className="absolute inset-0 z-0">
              <div 
                className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700 opacity-60"
                style={{ backgroundImage: `url('${SPECIAL_OFFERS[0].image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#121411] via-[#121411]/50 to-transparent" />
            </div>
            <div className="relative z-10 p-10 h-full flex flex-col justify-center max-w-sm">
              <h4 className="font-serif text-2xl font-medium text-white mb-2">
                {SPECIAL_OFFERS[0].title}
              </h4>
              <p className="text-[#d0c5af] mb-6 text-sm leading-relaxed">
                {SPECIAL_OFFERS[0].description}
              </p>
              <button 
                onClick={onExploreMenu}
                className="w-fit border-b-2 border-[#f2ca50] text-[#f2ca50] font-sans text-xs font-bold tracking-widest pb-1 hover:tracking-[0.15em] transition-all"
              >
                CLAIM OFFER
              </button>
            </div>
          </div>

          {/* Bento Card 2: Pizza Deal */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl h-80 glass-card flex flex-col items-center justify-center text-center p-8 border border-[#f2ca50]/25">
            <div className="mb-4 w-20 h-20 rounded-full border border-[#f2ca50]/20 flex items-center justify-center group-hover:bg-[#f2ca50]/5 transition-colors duration-300">
              <ChefHat className="h-10 w-10 text-[#f2ca50]" />
            </div>
            <h4 className="font-serif text-2xl font-medium text-white mb-2">
              {SPECIAL_OFFERS[1].title}
            </h4>
            <p className="text-[#d0c5af] text-sm">
              {SPECIAL_OFFERS[1].description}
            </p>
            <div className="absolute top-4 right-4 bg-[#d4af37] text-[#3c2f00] px-3 py-1 rounded-full font-sans text-[10px] font-bold">
              LIMITED
            </div>
          </div>

          {/* Bento Card 3: Family Discount */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl h-80 bg-[#f2ca50]/5 border border-[#f2ca50]/20 p-8 flex flex-col justify-between">
            <div>
              <h4 className="text-6xl font-serif text-[#f2ca50] mb-2 font-semibold">15%</h4>
              <h5 className="font-serif text-xl text-white font-medium">
                {SPECIAL_OFFERS[2].title}
              </h5>
            </div>
            <p className="text-[#d0c5af] text-sm leading-relaxed">
              {SPECIAL_OFFERS[2].description}
            </p>
            <button 
              onClick={onBookTable}
              className="bg-[#1e201d] border border-[#f2ca50]/30 hover:border-[#f2ca50] text-[#f2ca50] w-full py-3 rounded-lg font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#f2ca50]/10 transition-all active:scale-95"
            >
              BOOK NOW
            </button>
          </div>

          {/* Bento Card 4: Culinary Artistry */}
          <div className="md:col-span-8 rounded-xl overflow-hidden h-80 relative">
            <div 
              className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-1000"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCj7GNTnmIYYPsOp0UqTHbbVHTNeX0Y2xmck9caw-_1WfeA4FCD-mDzYCVf-N9Ou5uwPf3Z_JWl7pILeQfaOpd-hr18i-Ilh89mUXz6fwRK1op6sCuKTzVnWL0p4zglFnmOoL7w6hCQ2bd4d85ORi1qqLyiXS-5aArqdL1GqhlsGgANioJQQuImWKa3UByJCAvo-HoCeJeOukfPBIgkUcWdUrzx_JtFzkt_HXEEHfrDRpqRGCgHTQJjCwPIgXkhxbIFMs1i-suHxMA')" }}
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="font-sans text-xs font-bold text-white bg-black/50 px-5 py-3 rounded-full backdrop-blur-md border border-white/10 uppercase tracking-[0.2em]">
                KITCHEN ARTISTRY
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Chef's Signatures */}
      <section className="bg-[#0d0f0c] py-20 border-y border-[#4d4635]/20" id="chef-signatures">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
            <span className="font-sans text-xs font-bold text-[#f2ca50] tracking-widest uppercase block">
              CHEF'S SIGNATURES
            </span>
            <h3 className="font-serif text-3xl md:text-4xl text-white font-medium">
              Culinary Masterpieces
            </h3>
            <p className="font-sans text-[#d0c5af] text-sm">
              Indulge in our sensory highlights, painstakingly developed by generations of tandoor masters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MENU_ITEMS.slice(1, 4).map((item) => (
              <div key={item.id} className="group flex flex-col justify-between" id={`signature-${item.id}`}>
                <div>
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-6 shadow-2xl">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-[#121411]/85 backdrop-blur-md px-3 py-1 rounded-lg border border-[#f2ca50]/20 flex items-center gap-1">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                      <span className="text-[10px] text-white font-bold tracking-widest uppercase">
                        {item.isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-serif text-2xl text-white font-medium">{item.name}</h4>
                  <p className="text-[#d0c5af] text-sm mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-[#4d4635]/20">
                  <span className="text-[#f2ca50] font-serif text-2xl font-semibold">
                    ₹{item.price}
                  </span>
                  <button 
                    onClick={() => onAddToCart(item)}
                    className={`p-3 rounded-full border transition-all active:scale-90 flex items-center gap-1 ${
                      addedItems[item.id]
                        ? 'bg-[#f2ca50] border-[#f2ca50] text-[#3c2f00]'
                        : 'border-[#f2ca50]/30 text-[#f2ca50] hover:bg-[#f2ca50] hover:text-[#3c2f00]'
                    }`}
                    id={`add-signature-${item.id}`}
                  >
                    {addedItems[item.id] ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    <span className="font-sans text-[10px] font-bold tracking-widest uppercase px-1">
                      {addedItems[item.id] ? 'Added' : 'Add'}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Customer Reviews slider */}
      <section className="py-12" id="reviews-slider">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            
            {/* Left Content */}
            <div className="w-full md:w-1/3 space-y-4 text-center md:text-left">
              <span className="font-sans text-xs font-bold text-[#f2ca50] tracking-widest uppercase block">
                TESTIMONIALS
              </span>
              <h3 className="font-serif text-3xl font-semibold text-white">
                What our guests are saying
              </h3>
              <p className="text-[#d0c5af] text-sm leading-relaxed">
                True excellence is found in the smiles of our diners. We are honored to serve the Chennai community with soulful, majestic feasts.
              </p>
              <div className="flex justify-center md:justify-start gap-3 pt-4">
                <button 
                  onClick={handlePrevReview}
                  className="p-3 border border-[#4d4635] rounded-full text-[#f2ca50] hover:bg-[#f2ca50]/10 transition-colors"
                  aria-label="Previous review"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button 
                  onClick={handleNextReview}
                  className="p-3 border border-[#4d4635] rounded-full text-[#f2ca50] hover:bg-[#f2ca50]/10 transition-colors"
                  aria-label="Next review"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Right slider wrapper */}
            <div className="w-full md:w-2/3 min-h-[300px] flex items-center justify-center">
              <div className="w-full glass-card p-8 md:p-12 rounded-2xl relative transition-all duration-500 border border-[#f2ca50]/15">
                <Quote className="text-[#f2ca50]/10 h-16 w-16 absolute top-6 right-6 pointer-events-none" />
                
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: CUSTOMER_REVIEWS[currentReview].rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-[#f2ca50] fill-[#f2ca50]" />
                  ))}
                </div>
                
                <p className="italic text-white text-lg md:text-xl font-serif leading-relaxed mb-8">
                  "{CUSTOMER_REVIEWS[currentReview].text}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#f2ca50]/10 flex items-center justify-center border border-[#f2ca50]/30 text-[#f2ca50] font-serif font-bold text-lg">
                    {CUSTOMER_REVIEWS[currentReview].author[0]}
                  </div>
                  <div>
                    <h5 className="font-sans text-xs font-bold text-[#f2ca50] tracking-widest uppercase">
                      {CUSTOMER_REVIEWS[currentReview].author}
                    </h5>
                    <p className="text-[#d0c5af] text-xs">
                      {CUSTOMER_REVIEWS[currentReview].role}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Newsletter & Member Profile Uploader Creator */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mb-12" id="join-the-circle">
        <div className="bg-[#f2ca50] p-8 md:p-16 rounded-3xl text-center flex flex-col items-center shadow-2xl relative overflow-hidden">
          
          {/* Subtle background decoration */}
          <div className="absolute -left-10 -bottom-10 opacity-5 text-[#3c2f00] pointer-events-none select-none">
            <Sparkles className="h-48 w-48" />
          </div>

          <h3 className="font-serif text-4xl text-[#3c2f00] mb-4 font-semibold">
            Join the MahaFlame Circle
          </h3>
          <p className="text-[#3c2f00]/80 font-sans text-sm md:text-base max-w-lg mb-10 leading-relaxed">
            Subscribe to receive exclusive invites to our wine tasting events, special weekend culinary updates, and VIP membership privileges.
          </p>

          <form 
            className="flex flex-col sm:flex-row w-full max-w-lg gap-4" 
            onSubmit={(e) => { e.preventDefault(); alert('Subscribed to the MahaFlame Circle Newsletter!'); }}
            id="newsletter-form"
          >
            <input 
              className="flex-grow bg-[#3c2f00]/10 border border-[#3c2f00]/25 text-[#3c2f00] placeholder:text-[#3c2f00]/50 rounded-xl px-5 py-4 focus:ring-2 focus:ring-[#3c2f00]/30 focus:border-[#3c2f00] outline-none text-sm transition-all font-sans" 
              placeholder="Your email address" 
              type="email" 
              required
              id="newsletter-email-input"
            />
            <button 
              type="submit"
              className="bg-[#3c2f00] text-[#f2ca50] px-8 py-4 rounded-xl font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#3c2f00]/90 transition-all active:scale-95"
            >
              JOIN NOW
            </button>
          </form>

          {/* Interactive VIP Profile Creator Activator */}
          <div className="mt-10 pt-8 border-t border-[#3c2f00]/15 w-full max-w-lg">
            <p className="text-[#3c2f00]/70 text-xs font-bold uppercase tracking-widest mb-4">
              Want to showcase your profile in our Guest Directory?
            </p>
            {!isCreating ? (
              <button
                type="button"
                onClick={() => setIsCreating(true)}
                className="bg-[#1e201d] text-[#f2ca50] hover:bg-black hover:text-[#ffe088] px-6 py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-widest transition-all active:scale-95 flex items-center gap-2 mx-auto shadow-md"
                id="create-vip-profile-btn"
              >
                <Sparkles className="h-4 w-4 text-[#f2ca50]" />
                Create VIP Guest Profile
              </button>
            ) : (
              <div className="bg-[#1e201d] p-6 rounded-2xl text-left border border-[#f2ca50]/20 shadow-xl fade-in" id="profile-uploader-form">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-serif text-lg text-[#f2ca50] font-medium flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Guest Profile Creator
                  </h4>
                  <button 
                    type="button" 
                    onClick={() => setIsCreating(false)}
                    className="text-[#d0c5af] hover:text-[#f2ca50] text-xs font-bold uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                </div>

                {successMsg ? (
                  <div className="py-8 text-center text-green-400 font-sans text-sm font-semibold animate-pulse">
                    ✨ Your VIP Guest Profile has been created successfully! Check it out in the Info tab Guest Directory.
                  </div>
                ) : (
                  <form onSubmit={handleProfileSubmit} className="space-y-4">
                    {/* Image Drag & Drop / File Uploader */}
                    <div>
                      <label className="block text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest mb-1.5">
                        Profile Picture (Upload JPEG/PNG)
                      </label>
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-[#121411] border border-[#f2ca50]/20 flex items-center justify-center overflow-hidden shrink-0">
                          {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                          ) : (
                            <User className="h-6 w-6 text-[#d0c5af]" />
                          )}
                        </div>
                        <label className="flex-grow flex flex-col items-center justify-center px-4 py-3 border border-dashed border-[#f2ca50]/30 hover:border-[#f2ca50] rounded-xl cursor-pointer bg-[#121411]/50 hover:bg-[#121411] transition-all">
                          <Upload className="h-4 w-4 text-[#f2ca50] mb-1" />
                          <span className="text-[10px] font-bold text-[#ffe088] uppercase tracking-wider">
                            Choose Image file
                          </span>
                          <span className="text-[8px] text-[#d0c5af] mt-0.5">
                            Max 2MB (Square works best)
                          </span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleImageUpload} 
                            className="hidden" 
                          />
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full bg-[#121411] border border-[#4d4635] focus:border-[#f2ca50] rounded-xl px-4 py-3 text-[#e3e3de] text-xs outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your.email@example.com"
                          className="w-full bg-[#121411] border border-[#4d4635] focus:border-[#f2ca50] rounded-xl px-4 py-3 text-[#e3e3de] text-xs outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest mb-1">
                          Favorite Dish *
                        </label>
                        <select
                          value={favDish}
                          onChange={(e) => setFavDish(e.target.value)}
                          className="w-full bg-[#121411] border border-[#4d4635] focus:border-[#f2ca50] rounded-xl px-4 py-3 text-[#e3e3de] text-xs outline-none cursor-pointer"
                        >
                          {MENU_ITEMS.map((item) => (
                            <option key={item.id} value={item.name} className="bg-[#121411]">
                              {item.name} ({item.category})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest mb-1">
                          Short Bio *
                        </label>
                        <input
                          type="text"
                          required
                          value={bio}
                          onChange={(e) => setBio(e.target.value)}
                          placeholder="e.g. Traditional Chennai food enthusiast"
                          maxLength={120}
                          className="w-full bg-[#121411] border border-[#4d4635] focus:border-[#f2ca50] rounded-xl px-4 py-3 text-[#e3e3de] text-xs outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#f2ca50] hover:bg-[#ffe088] text-[#3c2f00] py-3.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all active:scale-95"
                    >
                      Save & Display Profile
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
