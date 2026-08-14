import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const PopularTours: React.FC = () => {
  const [activeTour, setActiveTour] = useState<number>(1);

  const tours = [
    {
      id: 1,
      tourNumber: 'ТУР №1',
      subtitle: 'и получите незабываемые эмоции',
      description: 'Исследуйте древние храмы Асакуса и живописные улочки старого Токио.',
    },
    {
      id: 2,
      tourNumber: 'ТУР №2',
      subtitle: 'и получите незабываемые эмоции',
      description: 'Посетите императорские замки, сады сакуры и величественные пагоды.',
    },
    {
      id: 3,
      tourNumber: 'ТУР №3',
      subtitle: 'и получите незабываемые эмоции',
      description: 'Вечерний Токио: неоновые небоскребы Сибуя и традиционная кухня.',
    },
    {
      id: 4,
      tourNumber: 'ТУР №4',
      subtitle: 'и получите незабываемые эмоции',
      description: 'Панорамный вид на Фудзияму и священные ворота Тории у озера Аси.',
    },
  ];

  const handlePrev = () => {
    setActiveTour((prev) => (prev === 1 ? tours.length : prev - 1));
  };

  const handleNext = () => {
    setActiveTour((prev) => (prev === tours.length ? 1 : prev + 1));
  };

  return (
    <section className="w-full bg-black text-white py-20 border-b border-white/10 select-none">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs md:text-sm uppercase tracking-widest text-white/60 mb-2 font-['DM_Sans']">
            и получите незабываемые эмоции
          </p>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider text-white font-['DM_Sans']">
            ПОПУЛЯРНЫЕ ТУРЫ
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour) => {
            const isSelected = activeTour === tour.id;

            return (
              <div
                key={tour.id}
                onClick={() => setActiveTour(tour.id)}
                className={`relative h-[380px] md:h-[440px] bg-black border ${
                  isSelected ? 'border-white shadow-[0_0_20px_rgba(255,255,255,0.15)]' : 'border-white/20'
                } rounded-none p-6 flex flex-col justify-end transition-all duration-300 hover:border-white/60 cursor-pointer group`}
              >
                {/* Clean Inner Frame Accent */}
                <div className="absolute inset-2 border border-white/10 pointer-events-none group-hover:border-white/30 transition-colors" />

                {/* Tour Badge */}
                <div className="absolute top-6 left-6 px-3 py-1 bg-white/10 text-white/80 text-[10px] font-mono tracking-widest uppercase border border-white/10">
                  FEATURED
                </div>

                {/* Card Content at bottom */}
                <div className="relative z-10 text-center pb-4">
                  <h3 className="text-2xl md:text-3xl font-black tracking-wide text-white font-['DM_Sans'] mb-2 uppercase">
                    {tour.tourNumber}
                  </h3>
                  <p className="text-xs text-white/70 font-light tracking-wide font-['DM_Sans']">
                    {tour.subtitle}
                  </p>
                </div>

                {/* Selected Indicator Bar */}
                {isSelected && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#E85D35]" />
                )}
              </div>
            );
          })}
        </div>

        {/* Slider Navigation Track Control Line */}
        <div className="mt-12 flex items-center justify-center gap-8">
          <button
            onClick={handlePrev}
            className="p-2 text-white/60 hover:text-white transition-colors cursor-pointer"
            aria-label="Previous Tour"
          >
            <ArrowLeft className="w-6 h-6 stroke-[1.5]" />
          </button>

          {/* Slider track line */}
          <div className="w-48 sm:w-64 md:w-80 h-[2px] bg-white/20 relative rounded-full overflow-hidden">
            <div
              className="absolute top-0 bottom-0 bg-white transition-all duration-300"
              style={{
                left: `${((activeTour - 1) / tours.length) * 100}%`,
                width: `${100 / tours.length}%`,
              }}
            />
          </div>

          <button
            onClick={handleNext}
            className="p-2 text-white/60 hover:text-white transition-colors cursor-pointer"
            aria-label="Next Tour"
          >
            <ArrowRight className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>

      </div>
    </section>
  );
};
