import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

interface HeaderProps {
  activeNav: string;
  setActiveNav: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeNav, setActiveNav }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { id: 'home', label: 'ГЛАВНАЯ' },
    { id: 'about', label: 'О НАС' },
    { id: 'tours', label: 'ТУРЫ' },
    { id: 'gallery', label: 'ГАЛЕРЕЯ' },
    { id: 'reviews', label: 'ОТЗЫВЫ' },
    { id: 'contacts', label: 'КОНТАКТЫ' },
  ];

  return (
    <header className="w-full bg-black text-white sticky top-0 z-50 border-b border-white/10 transition-colors">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer select-none">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E85D35] inline-block shadow-[0_0_8px_rgba(232,93,53,0.6)]"></span>
          <span className="text-xl md:text-2xl font-black tracking-widest text-white uppercase font-['DM_Sans']">
            TRAVEL
          </span>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className="relative py-2 text-xs xl:text-sm font-medium tracking-wider text-white hover:text-white/80 transition-colors uppercase cursor-pointer"
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E85D35] rounded-full transition-all duration-300" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Search Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-white hover:text-[#E85D35] transition-colors cursor-pointer rounded-full hover:bg-white/5"
            aria-label="Search"
            title="Поиск"
          >
            <Search className="w-5 h-5 stroke-[1.8]" />
          </button>
        </div>
      </div>

      {/* Search Overlay Dialog */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-black border border-white/20 p-6 md:p-8 rounded-lg shadow-2xl relative">
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white p-2"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-lg font-semibold text-white mb-4 uppercase tracking-wider">Поиск туров и информации</h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Введите название тура или место..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full bg-white/5 border border-white/20 text-white placeholder-white/40 px-4 py-3 rounded-md focus:outline-none focus:border-[#E85D35]"
              />
              <Search className="absolute right-3 top-3.5 text-white/40 w-5 h-5" />
            </div>
            {searchQuery && (
              <div className="mt-4 p-4 bg-white/5 rounded border border-white/10 text-sm text-white/70">
                Результаты поиска для: <span className="text-white font-semibold">"{searchQuery}"</span>...
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
