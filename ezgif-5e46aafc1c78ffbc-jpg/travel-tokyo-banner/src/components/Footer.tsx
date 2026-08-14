import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black text-white/50 py-8 border-t border-white/10 font-['DM_Sans'] text-xs">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#E85D35]" />
          <span className="text-white font-bold tracking-wider uppercase font-['DM_Sans']">TRAVEL TOKYO</span>
          <span className="text-white/40 ml-2">© 2026. All rights reserved.</span>
        </div>
        <div className="text-white/60 font-light">
          DM Sans Typography • Pure Black Background • Pure White Typography
        </div>
      </div>
    </footer>
  );
};
