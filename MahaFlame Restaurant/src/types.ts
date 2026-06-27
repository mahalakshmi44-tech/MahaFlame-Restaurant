/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  tag?: string;
  spicyLevel?: number;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequest?: string;
  status: 'pending' | 'confirmed';
}

export interface GuestProfile {
  id: string;
  name: string;
  email: string;
  bio: string;
  favoriteDish: string;
  avatar: string; // Data URL or Image Hotlink
  joinedDate: string;
}
