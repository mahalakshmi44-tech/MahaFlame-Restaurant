/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, Star, Leaf, Plus, Check } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuViewProps {
  onAddToCart: (item: MenuItem) => void;
  addedItems: Record<string, boolean>;
}

export default function MenuView({ onAddToCart, addedItems }: MenuViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'South Indian',
    'North Indian',
    'Chinese',
    'Pizza',
    'Desserts'
  ];

  // Filter logic
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Split into Favorites and Normal List
  const favorites = filteredItems.filter(item => 
    item.id === 'mutton-biryani' || item.id === 'veg-fried-rice' || item.id === 'margherita-pizza'
  );

  const mains = filteredItems.filter(item => 
    item.category !== 'Desserts' && 
    item.id !== 'mutton-biryani' && 
    item.id !== 'veg-fried-rice' && 
    item.id !== 'margherita-pizza'
  );

  const desserts = filteredItems.filter(item => item.category === 'Desserts');

  return (
    <div className="space-y-12 pb-24 px-4 md:px-8 animate-fade-in" id="menu-view-container">
      
      {/* 1. Search & Filter Cluster */}
      <section className="max-w-7xl mx-auto space-y-6" id="search-filter-section">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-[#99907c]" />
          </div>
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for delicacies..."
            className="w-full bg-[#292a27] border-b-2 border-[#4d4635] focus:border-[#f2ca50] text-white py-4 pl-12 pr-4 transition-all duration-300 outline-none font-sans placeholder:text-[#99907c]"
            id="menu-search-input"
          />
        </div>

        {/* Categories Horizontal Scroll */}
        <div className="flex gap-3 overflow-x-auto pb-3 no-scrollbar" id="menu-categories-scroll">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-6 py-2 rounded-full border font-sans text-[10px] font-bold uppercase tracking-widest transition-all active:scale-95 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#f2ca50]/20 text-[#f2ca50] border-[#f2ca50]/35'
                  : 'bg-[#292a27] text-[#d0c5af] border-[#4d4635] hover:border-[#f2ca50]/50'
              }`}
              id={`category-chip-${cat.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 2. Authentic Favorites (Visible when matching filters) */}
      {favorites.length > 0 && (
        <section className="max-w-7xl mx-auto" id="favorites-section">
          <h2 className="font-serif text-2xl text-[#f2ca50] mb-8 flex items-center gap-2 font-medium">
            <Star className="h-5 w-5 fill-[#f2ca50] text-[#f2ca50]" />
            Authentic Favorites
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((item) => (
              <div 
                key={item.id}
                className="group relative aspect-[4/5] rounded-xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_8px_30px_rgba(212,175,55,0.15)]"
                id={`favorite-card-${item.id}`}
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121411] via-[#121411]/30 to-transparent z-10" />

                {/* Top Badge tag */}
                <div className="absolute top-4 right-4 z-20 flex gap-2">
                  <span className={`px-3 py-1 rounded-full font-sans text-[9px] font-bold border ${
                    item.isVeg 
                      ? 'bg-green-950/80 text-green-400 border-green-500/30' 
                      : 'bg-red-950/80 text-red-400 border-red-500/30'
                  }`}>
                    {item.isVeg ? 'VEG' : 'NON-VEG'}
                  </span>
                </div>

                {/* Bottom Content Area */}
                <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                  {item.tag && (
                    <p className="text-[#f2ca50] font-sans text-[10px] font-bold uppercase tracking-[0.15em] mb-1">
                      {item.tag}
                    </p>
                  )}
                  <h3 className="font-serif text-2xl text-white mb-2 font-medium">
                    {item.name}
                  </h3>
                  <p className="text-[#d0c5af] text-xs line-clamp-2 mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-serif text-2xl font-semibold text-[#f2ca50]">
                      ₹{item.price}
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(item);
                      }}
                      className={`px-6 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-widest transition-all active:scale-90 shadow-md ${
                        addedItems[item.id]
                          ? 'bg-[#d4af37] text-[#3c2f00]'
                          : 'bg-[#f2ca50] hover:bg-[#ffe088] text-[#3c2f00]'
                      }`}
                      id={`add-favorite-btn-${item.id}`}
                    >
                      {addedItems[item.id] ? 'Added' : 'Add'}
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. North Indian / Mains (List View Items) */}
      {mains.length > 0 && (
        <section className="max-w-7xl mx-auto" id="mains-section">
          <div className="flex justify-between items-end mb-8">
            <div>
              <p className="font-sans text-xs font-bold text-[#f2ca50] uppercase tracking-widest mb-1">
                Aromatic Heritage
              </p>
              <h2 className="font-serif text-2xl text-white font-medium">
                North Indian & Main Courses
              </h2>
            </div>
          </div>

          <div className="space-y-4">
            {mains.map((item) => (
              <div 
                key={item.id}
                className="group flex flex-col sm:flex-row gap-4 p-4 rounded-xl bg-[#1e201d] hover:bg-[#292a27] transition-all duration-300 border border-[#4d4635]/20 hover:border-[#f2ca50]/20"
                id={`main-item-${item.id}`}
              >
                {/* Left image thumbnail */}
                <div className="w-full sm:w-24 h-48 sm:h-24 rounded-lg overflow-hidden shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Right detailed row */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-serif text-xl text-white font-medium">
                        {item.name}
                      </h4>
                      <span className="text-[#f2ca50] font-serif text-lg font-semibold shrink-0">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-[#d0c5af] text-xs line-clamp-1 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4 pt-2 border-t border-[#4d4635]/15">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#d0c5af]">
                      <Leaf className={`h-4.5 w-4.5 ${item.isVeg ? 'text-green-500' : 'text-red-500'}`} />
                      {item.isVeg ? 'VEG' : 'NON-VEG'}
                    </span>
                    <button 
                      onClick={() => onAddToCart(item)}
                      className={`px-5 py-1.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider border transition-all active:scale-95 ${
                        addedItems[item.id]
                          ? 'bg-[#f2ca50] border-[#f2ca50] text-[#3c2f00]'
                          : 'border-[#f2ca50]/50 text-[#f2ca50] hover:bg-[#f2ca50] hover:text-[#3c2f00]'
                      }`}
                      id={`add-main-btn-${item.id}`}
                    >
                      {addedItems[item.id] ? 'Added' : 'Add'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Desserts Section (Bento grid style display cards) */}
      {desserts.length > 0 && (
        <section className="max-w-7xl mx-auto" id="desserts-section">
          <div className="flex justify-between items-end mb-8">
            <div>
              <p className="font-sans text-xs font-bold text-[#f2ca50] uppercase tracking-widest mb-1">
                Sweet Decadence
              </p>
              <h2 className="font-serif text-2xl text-white font-medium">
                Desserts
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {desserts.map((item) => (
              <div 
                key={item.id}
                className="bg-[#1a1c19] rounded-xl overflow-hidden border border-[#4d4635]/20 hover:border-[#f2ca50]/20 transition-all duration-300"
                id={`dessert-card-${item.id}`}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-[#121411]/80 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold text-green-400 border border-green-500/20">
                    VEG
                  </div>
                </div>
                <div className="p-5 flex flex-col justify-between min-h-[140px]">
                  <div>
                    <h4 className="font-serif text-lg text-white mb-1 font-medium">
                      {item.name}
                    </h4>
                    <p className="text-[#d0c5af] text-xs line-clamp-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-[#4d4635]/15 mt-3">
                    <span className="text-[#f2ca50] font-serif text-lg font-semibold">
                      ₹{item.price}
                    </span>
                    <button 
                      onClick={() => onAddToCart(item)}
                      className={`p-2 rounded-full border transition-all active:scale-90 flex items-center justify-center ${
                        addedItems[item.id]
                          ? 'bg-[#f2ca50] border-[#f2ca50] text-[#3c2f00]'
                          : 'border-[#f2ca50]/30 text-[#f2ca50] hover:bg-[#f2ca50]/20'
                      }`}
                      id={`add-dessert-btn-${item.id}`}
                    >
                      {addedItems[item.id] ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Fallback empty search results */}
      {filteredItems.length === 0 && (
        <div className="text-center py-16 text-[#d0c5af] font-sans text-sm animate-pulse">
          No delicacies match your search query. Please try searching for another authentic dish!
        </div>
      )}

    </div>
  );
}
