import React, { useState } from 'react';
import { Ship, GlassWater, Plane, ArrowRight } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState<number>(3);
  const [activeColumn, setActiveColumn] = useState<number>(1);

  const slides = [1, 2, 3, 4, 5];

  const columnsData = [
    {
      id: 1,
      text: 'Пару предложений текста и еще что-нибудь интересное для читателей',
      linkText: 'ПОДРОБНЕЕ →',
    },
    {
      id: 2,
      text: 'Пару предложений текста и еще что-нибудь интересное для читателей',
      linkText: 'ПОДРОБНЕЕ →',
    },
    {
      id: 3,
      text: 'Пару предложений текста и еще что-нибудь интересное для читателей',
      linkText: 'ПОДРОБНЕЕ →',
    },
  ];

  return (
    <section className="relative w-full bg-black text-white pt-12 md:pt-16 pb-16 border-b border-white/10 overflow-hidden select-none">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* Top Hero Layout: Heading & Icons (Left) + Numeric Pagination (Right) */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center min-h-[380px] md:min-h-[460px] relative">
          
          {/* Left Block: Heading & Icons */}
          <div className="flex flex-col items-start z-10 max-w-2xl">
            {/* Big Bold Headline */}
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-[0.9] text-white font-['DM_Sans'] uppercase">
              VISIT<br />
              TOKYO
            </h1>

            {/* 3 Stroke Outline Icons */}
            <div className="flex items-center gap-8 mt-8 md:mt-10 text-white/90">
              <div className="p-1 hover:text-[#E85D35] transition-colors cursor-pointer" title="Морские прогулки">
                <Ship className="w-6 h-6 md:w-7 md:h-7 stroke-[1.5]" />
              </div>
              <div className="p-1 hover:text-[#E85D35] transition-colors cursor-pointer" title="Гастрономия и напитки">
                <GlassWater className="w-6 h-6 md:w-7 md:h-7 stroke-[1.5]" />
              </div>
              <div className="p-1 hover:text-[#E85D35] transition-colors cursor-pointer" title="Авиаперелеты">
                <Plane className="w-6 h-6 md:w-7 md:h-7 stroke-[1.5]" />
              </div>
            </div>
          </div>

          {/* Right Block: Vertical Slider Numeric Pagination */}
          <div className="absolute right-0 top-0 lg:relative lg:top-auto flex flex-col items-end justify-center py-4 z-10 gap-2">
            {slides.map((num) => {
              const formattedNum = num < 10 ? `0${num}` : `${num}`;
              const isActive = activeSlide === num;

              return (
                <div key={num} className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveSlide(num)}>
                  <span
                    className={`font-mono transition-all duration-300 font-bold ${
                      isActive
                        ? 'text-3xl md:text-4xl text-white'
                        : 'text-sm md:text-base text-white/30 group-hover:text-white/60'
                    }`}
                  >
                    {formattedNum}
                  </span>

                  {/* Horizontal indicator line extending to the right for active slide */}
                  {isActive && (
                    <div className="w-12 sm:w-16 md:w-24 h-[2px] bg-white rounded-full transition-all duration-300" />
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16 md:mt-24 pt-8">
          {columnsData.map((col) => {
            const isColActive = activeColumn === col.id;

            return (
              <div
                key={col.id}
                onClick={() => setActiveColumn(col.id)}
                className="flex flex-col justify-between p-4 -m-4 rounded transition-all cursor-pointer group relative"
              >
                <div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-normal mb-4 font-['DM_Sans']">
                    {col.text}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-white group-hover:text-[#E85D35] transition-colors uppercase font-['DM_Sans'] pt-2">
                  <span>{col.linkText}</span>
                </div>

                {/* Bottom Active Indicator Bar */}
                <div
                  className={`mt-4 h-[2px] w-full transition-all duration-300 ${
                    isColActive ? 'bg-[#E85D35]' : 'bg-white/10 group-hover:bg-white/30'
                  }`}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
