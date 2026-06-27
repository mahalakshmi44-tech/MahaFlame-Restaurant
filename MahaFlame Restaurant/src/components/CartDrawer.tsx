/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle, Receipt, Sparkles } from 'lucide-react';
import { CartItem, MenuItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, change: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'success'>('cart');
  const [fullName, setFullName] = useState('');
  const [tableNumber, setTableNumber] = useState('Table 12 (Heritage Room)');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05); // 5% GST on Restaurant bills
  const grandTotal = subtotal + gst;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      alert('Please fill out all billing credentials.');
      return;
    }
    setCheckoutStep('success');
  };

  const handleResetCheckout = () => {
    setCheckoutStep('cart');
    setFullName('');
    setPhone('');
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-100 flex justify-end" id="cart-drawer-overlay">
      
      {/* Backdrop overlay blur */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => {
          if (checkoutStep !== 'success') onClose();
        }}
      />

      {/* Cart Panel Container */}
      <div 
        className="relative w-full max-w-md h-full bg-[#121411] border-l border-[#4d4635]/35 shadow-2xl flex flex-col justify-between z-10 fade-in"
        id="cart-panel"
      >
        
        {/* Header bar */}
        <div className="p-6 border-b border-[#4d4635]/20 flex justify-between items-center bg-[#1e201d]/50">
          <h3 className="font-serif text-xl text-[#f2ca50] font-medium flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            {checkoutStep === 'cart' && 'Your Order'}
            {checkoutStep === 'details' && 'Billing Summary'}
            {checkoutStep === 'success' && 'Order Confirmed!'}
          </h3>
          {checkoutStep !== 'success' && (
            <button 
              onClick={onClose}
              className="p-1 text-[#d0c5af] hover:text-[#f2ca50] hover:bg-[#f2ca50]/10 rounded-full transition-all"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Dynamic Content scroll */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 no-scrollbar">
          
          {/* STEP 1: Main Shopping Cart Tray */}
          {checkoutStep === 'cart' && (
            <>
              {cartItems.length === 0 ? (
                <div className="h-[300px] flex flex-col items-center justify-center text-center space-y-4 text-[#d0c5af] font-sans">
                  <div className="p-4 rounded-full bg-[#f2ca50]/5 border border-[#f2ca50]/10 text-[#f2ca50]">
                    <Receipt className="h-8 w-8 animate-pulse" />
                  </div>
                  <p className="text-sm font-semibold">Your dining basket is currently empty.</p>
                  <p className="text-xs">Explore our majestic menu to add signature culinary delights.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div 
                      key={item.menuItem.id}
                      className="flex gap-4 p-3 bg-[#1e201d] rounded-xl border border-[#4d4635]/15 hover:border-[#f2ca50]/20 transition-all items-center"
                      id={`cart-row-${item.menuItem.id}`}
                    >
                      <img 
                        src={item.menuItem.image} 
                        alt={item.menuItem.name} 
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                      />
                      
                      <div className="flex-grow min-w-0">
                        <h4 className="font-serif text-sm font-semibold text-white truncate">
                          {item.menuItem.name}
                        </h4>
                        <p className="text-[#f2ca50] text-xs font-semibold mt-0.5">
                          ₹{item.menuItem.price}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2.5 bg-[#121411] px-2 py-1 rounded-lg border border-[#4d4635]/30">
                        <button 
                          onClick={() => onUpdateQuantity(item.menuItem.id, -1)}
                          className="text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-white text-xs font-sans font-bold w-4 text-center">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => onUpdateQuantity(item.menuItem.id, 1)}
                          className="text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Remove button */}
                      <button 
                        onClick={() => onRemoveItem(item.menuItem.id)}
                        className="text-[#99907c] hover:text-red-500 p-1.5 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* STEP 2: Checkout Form details */}
          {checkoutStep === 'details' && (
            <form onSubmit={handleCheckoutSubmit} className="space-y-6" id="checkout-form">
              <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-[#f2ca50] uppercase tracking-widest">
                    Full Name *
                  </label>
                  <input 
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="bg-[#1e201d] border border-[#4d4635] focus:border-[#f2ca50] rounded-xl px-4 py-3 text-white text-xs outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-[#f2ca50] uppercase tracking-widest">
                    Contact Phone *
                  </label>
                  <input 
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="bg-[#1e201d] border border-[#4d4635] focus:border-[#f2ca50] rounded-xl px-4 py-3 text-white text-xs outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-[#f2ca50] uppercase tracking-widest">
                    Dining Table / Delivery Location
                  </label>
                  <select 
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="bg-[#1e201d] border border-[#4d4635] focus:border-[#f2ca50] rounded-xl px-4 py-3 text-white text-xs outline-none cursor-pointer"
                  >
                    <option value="Table 12 (Heritage Room)">Table 12 (Heritage Room)</option>
                    <option value="Table 04 (Main Hall Window)">Table 04 (Main Hall Window)</option>
                    <option value="Table 21 (Private Lounge)">Table 21 (Private Lounge)</option>
                    <option value="Express Home Delivery (7km Chennai Radius)">Express Home Delivery</option>
                  </select>
                </div>
              </div>

              {/* Invoice Breakdown */}
              <div className="p-4 rounded-xl bg-[#1e201d] border border-[#4d4635]/20 space-y-3 font-sans text-xs">
                <div className="flex justify-between text-[#d0c5af]">
                  <span>Subtotal:</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#d0c5af]">
                  <span>GST & Service Charge (5%):</span>
                  <span>₹{gst}</span>
                </div>
                <div className="flex justify-between font-bold text-white text-sm border-t border-[#4d4635]/25 pt-2">
                  <span>Grand Total:</span>
                  <span className="text-[#f2ca50]">₹{grandTotal}</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="flex-1 bg-transparent border border-[#4d4635] hover:border-white text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#f2ca50] hover:bg-[#ffe088] text-[#3c2f00] py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md"
                >
                  Confirm Order
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Complete Success confirmation invoice details */}
          {checkoutStep === 'success' && (
            <div className="text-center py-12 space-y-6 fade-in" id="order-success-screen">
              <div className="p-4 rounded-full bg-[#f2ca50]/15 border border-[#f2ca50]/30 text-[#f2ca50] w-fit mx-auto">
                <CheckCircle className="h-16 w-16" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-white font-medium">Order Placed Successfully!</h3>
                <p className="text-[#d0c5af] text-xs leading-relaxed max-w-sm mx-auto">
                  Thank you for dining at MahaFlame. Your kitchen ticket has been dispatched immediately. The chef is preparing your hand-fired masterpieces.
                </p>
              </div>

              {/* Styled digital invoice summary receipt card */}
              <div className="p-6 rounded-2xl bg-[#1e201d] border border-[#f2ca50]/20 text-left space-y-4 font-sans text-xs relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 text-[#f2ca50]/10">
                  <Receipt className="h-16 w-16" />
                </div>
                
                <h4 className="font-serif text-sm font-semibold text-[#f2ca50] uppercase tracking-widest border-b border-[#4d4635]/25 pb-2">
                  DIGITAL RECEIPT
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-[#d0c5af]">
                    <span>Guest Name:</span>
                    <span className="text-white font-semibold">{fullName}</span>
                  </div>
                  <div className="flex justify-between text-[#d0c5af]">
                    <span>Destination:</span>
                    <span className="text-white font-semibold">{tableNumber}</span>
                  </div>
                  <div className="flex justify-between text-[#d0c5af]">
                    <span>Bill Reference:</span>
                    <span className="text-[#f2ca50] font-bold">#RS-{Math.floor(1000 + Math.random() * 9000)}</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-[#4d4635]/25 pt-3 space-y-1.5">
                  {cartItems.map((item) => (
                    <div key={item.menuItem.id} className="flex justify-between text-white">
                      <span>{item.menuItem.name} x {item.quantity}</span>
                      <span>₹{item.menuItem.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#4d4635]/25 pt-3 flex justify-between font-bold text-sm">
                  <span className="text-white">Amount Settled:</span>
                  <span className="text-[#f2ca50]">₹{grandTotal}</span>
                </div>
              </div>

              <button
                onClick={handleResetCheckout}
                className="w-full bg-[#f2ca50] hover:bg-[#ffe088] text-[#3c2f00] py-3.5 rounded-xl font-sans text-xs font-bold uppercase tracking-widest transition-all shadow-md"
              >
                Done
              </button>
            </div>
          )}

        </div>

        {/* Footer actions for step 1 */}
        {checkoutStep === 'cart' && cartItems.length > 0 && (
          <div className="p-6 border-t border-[#4d4635]/20 bg-[#1e201d]/30 space-y-4">
            <div className="flex justify-between items-center font-sans">
              <span className="text-xs text-[#d0c5af] uppercase tracking-wider font-bold">Total Bill:</span>
              <span className="text-[#f2ca50] font-serif text-2xl font-semibold">₹{subtotal}</span>
            </div>
            <button
              onClick={() => setCheckoutStep('details')}
              className="w-full bg-[#f2ca50] hover:bg-[#ffe088] text-[#3c2f00] py-4 rounded-xl font-sans text-xs font-bold uppercase tracking-widest transition-all shadow-lg active:scale-95"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
