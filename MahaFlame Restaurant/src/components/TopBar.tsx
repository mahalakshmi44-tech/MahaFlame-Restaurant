/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Utensils, Phone, ShoppingCart } from 'lucide-react';

interface TopBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export default function TopBar({ activeTab, setActiveTab, cartCount, onOpenCart }: TopBarProps) {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#121411] border-b border-[#4d4635]/30 shadow-[0_4px_20px_rgba(212,175,55,0.15)] transition-all duration-300">
      <div className="flex justify-between items-center px-4 md:px-8 h-16 w-full max-w-7xl mx-auto">
        
        {/* Brand Logo & Icon */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setActiveTab('home')}
          id="brand-logo"
        >
          <div className="p-2 rounded-lg bg-[#f2ca50]/10 group-hover:bg-[#f2ca50]/20 transition-all">
            <Utensils className="h-5 w-5 text-[#f2ca50] transition-transform duration-300 group-hover:rotate-12" />
          </div>
          <h1 className="font-serif text-2xl font-medium tracking-tight text-[#f2ca50] hover:text-[#ffe088] transition-colors">
            MahaFlame
          </h1>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex gap-8 items-center" id="desktop-nav">
          {[
            { id: 'home', label: 'Home' },
            { id: 'menu', label: 'Menu' },
            { id: 'book', label: 'Book' },
            { id: 'info', label: 'Info' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:text-[#f2ca50] relative py-2 ${
                activeTab === item.id 
                  ? 'text-[#f2ca50]' 
                  : 'text-[#d0c5af]'
              }`}
              id={`nav-link-${item.id}`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#f2ca50] animate-pulse" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-4" id="header-actions">
          {/* Cart Icon (Visible on all sizes in the header) */}
          <button 
            onClick={onOpenCart}
            className="p-2 text-[#f2ca50] hover:bg-[#f2ca50]/10 rounded-full relative transition-all active:scale-95"
            aria-label="Shopping Cart"
            id="cart-trigger-header"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#121411]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Hotline Call Button */}
          <a
            href="tel:+919876543210"
            className="p-2 text-[#f2ca50] hover:bg-[#f2ca50]/10 rounded-full transition-all active:scale-95"
            aria-label="Call Hotline"
            id="hotline-call"
          >
            <Phone className="h-5 w-5" />
          </a>
        </div>

      </div>
    </header>
  );
}
