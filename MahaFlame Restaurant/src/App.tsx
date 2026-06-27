/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import TopBar from './components/TopBar';
import BottomBar from './components/BottomBar';
import HomeView from './components/HomeView';
import MenuView from './components/MenuView';
import BookView from './components/BookView';
import InfoView from './components/InfoView';
import CartDrawer from './components/CartDrawer';
import { CartItem, MenuItem, Reservation, GuestProfile } from './types';
import { INITIAL_GUEST_PROFILES } from './data';

export default function App() {
  // Navigation active tab State ('home' | 'menu' | 'book' | 'info')
  const [activeTab, setActiveTab] = useState<string>('home');

  // Shopping Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('Maha_Flame_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Reservations state
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('Maha_Flame_reservations');
    return saved ? JSON.parse(saved) : [];
  });

  // Guest Circle Profiles state (effortless profile uploading & displaying!)
  const [guestProfiles, setGuestProfiles] = useState<GuestProfile[]>(() => {
    const saved = localStorage.getItem('Maha_Flame_profiles');
    return saved ? JSON.parse(saved) : INITIAL_GUEST_PROFILES;
  });

  // Cart open/close drawer state
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Synchronize localStorage on states changes
  useEffect(() => {
    localStorage.setItem('Maha_Flame_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('Maha_Flame_reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem('Maha_Flame_profiles', JSON.stringify(guestProfiles));
  }, [guestProfiles]);

  // Active items helper dictionary for "Added/Add" labels on cards
  const addedItemsMap = cartItems.reduce<Record<string, boolean>>((acc, item) => {
    acc[item.menuItem.id] = true;
    return acc;
  }, {});

  // 1. Add item to cart
  const handleAddToCart = (menuItem: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItem.id);
      if (existing) {
        // Toggle/Remove if already added in quick-tap, or increment
        return prev.filter((item) => item.menuItem.id !== menuItem.id);
      }
      return [...prev, { menuItem, quantity: 1 }];
    });
  };

  // 2. Update quantity in drawer
  const handleUpdateQuantity = (itemId: string, change: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.menuItem.id === itemId) {
            const newQty = item.quantity + change;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // 3. Remove single item from cart
  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.menuItem.id !== itemId));
  };

  // 4. Clear Cart completely on order success
  const handleClearCart = () => {
    setCartItems([]);
  };

  // 5. Save reservation
  const handleAddReservation = (res: Reservation) => {
    setReservations((prev) => [res, ...prev]);
  };

  // 6. Save new VIP guest profile (effortless user profile uploading & displaying!)
  const handleAddGuestProfile = (profile: GuestProfile) => {
    setGuestProfiles((prev) => [profile, ...prev]);
  };

  // Helper count for shopping cart badge
  const totalCartItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#121411] text-white font-sans selection:bg-[#f2ca50]/30 selection:text-[#ffe088] flex flex-col justify-between">
      
      {/* Elegantly Floating Top AppBar Header */}
      <TopBar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={totalCartItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main Content Body Routing canvas */}
      <main className="pt-24 pb-32 md:pb-16 flex-grow">
        <div className="w-full h-full">
          {activeTab === 'home' && (
            <HomeView 
              onExploreMenu={() => setActiveTab('menu')}
              onBookTable={() => setActiveTab('book')}
              onAddToCart={handleAddToCart}
              addedItems={addedItemsMap}
              guestProfiles={guestProfiles}
              onAddGuestProfile={handleAddGuestProfile}
            />
          )}

          {activeTab === 'menu' && (
            <MenuView 
              onAddToCart={handleAddToCart}
              addedItems={addedItemsMap}
            />
          )}

          {activeTab === 'book' && (
            <BookView 
              onAddReservation={handleAddReservation}
            />
          )}

          {activeTab === 'info' && (
            <InfoView 
              onExploreMenu={() => setActiveTab('menu')}
              onBookTable={() => setActiveTab('book')}
              guestProfiles={guestProfiles}
            />
          )}
        </div>
      </main>

      {/* Persistent Reservation Floating Action Button (FAB) */}
      {/* Rules of engagement: Hide FAB when activeTab is the Reservation Form itself ('book') */}
      {activeTab !== 'book' && (
        <button
          onClick={() => setActiveTab('book')}
          className="fixed right-6 bottom-24 md:bottom-10 z-40 bg-[#f2ca50] hover:bg-[#ffe088] text-[#3c2f00] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 active:scale-95 group hover:rotate-12 hover:scale-105"
          id="persistent-reservation-fab"
          aria-label="Book a table"
        >
          <Calendar className="h-6 w-6" />
          <span className="absolute right-full mr-4 bg-[#1e201d] border border-[#f2ca50]/20 text-[#f2ca50] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-xl">
            Book a Table
          </span>
        </button>
      )}

      {/* Cart Tray Slider overlay drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Desktop Info Footer (Hidden on mobile screen) */}
      <footer className="hidden md:block bg-[#1e201d] border-t border-[#4d4635]/20 py-12 mt-12" id="desktop-footer">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h4 className="font-serif text-xl text-[#f2ca50] font-medium">MahaFlame</h4>
            <p className="text-[#d0c5af] text-xs leading-relaxed">
              Redefining luxury heritage dining in Chennai since 2012. Experience the stately soul of premium Indian hospitality.
            </p>
          </div>
          <div>
            <h5 className="font-sans text-[10px] font-bold text-white uppercase tracking-widest mb-4">Location</h5>
            <p className="text-[#d0c5af] text-xs leading-relaxed">
              123 Food Street, Anna Nagar,<br />
              Chennai, TN 600040
            </p>
          </div>
          <div>
            <h5 className="font-sans text-[10px] font-bold text-white uppercase tracking-widest mb-4">Hotline</h5>
            <p className="text-[#d0c5af] text-xs leading-relaxed">
              +91 98765 43210<br />
              reservations@MahaFlame.in
            </p>
          </div>
          <div>
            <h5 className="font-sans text-[10px] font-bold text-white uppercase tracking-widest mb-4">Elite Club</h5>
            <p className="text-[#d0c5af] text-xs leading-relaxed">
              Join the MahaFlame Circle on Home page to register your own VIP guest profile and connect with Chennai food enthusiasts!
            </p>
          </div>
        </div>
      </footer>

      {/* Native Bottom Navigation Bar (Visible only on mobile screen) */}
      <BottomBar activeTab={activeTab} setActiveTab={setActiveTab} />

    </div>
  );
}
