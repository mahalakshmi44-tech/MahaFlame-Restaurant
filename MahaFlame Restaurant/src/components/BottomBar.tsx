/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Menu, Calendar, Info } from 'lucide-react';

interface BottomBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomBar({ activeTab, setActiveTab }: BottomBarProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'menu', label: 'Menu', icon: Menu },
    { id: 'book', label: 'Book', icon: Calendar },
    { id: 'info', label: 'Info', icon: Info }
  ];

  return (
    <footer className="md:hidden fixed bottom-0 w-full z-50 rounded-t-xl border-t border-[#4d4635]/30 bg-[#121411]/90 backdrop-blur-md shadow-[0_-4px_20px_rgba(212,175,55,0.1)] pb-safe">
      <div className="flex justify-around items-center h-20 px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center transition-all duration-300 py-1 px-3 rounded-full active:scale-90 ${
                isActive 
                  ? 'bg-[#f2ca50]/15 text-[#f2ca50] font-semibold' 
                  : 'text-[#d0c5af] hover:text-[#f2ca50]'
              }`}
              id={`mobile-tab-${tab.id}`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-sans text-[10px] mt-1 uppercase tracking-widest">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </footer>
  );
}
