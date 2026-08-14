import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { VideoModal } from './VideoModal';

export const VideoSection: React.FC = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeVideoTitle, setActiveVideoTitle] = useState('TRAVEL AND INSPIRE YOUR LIFE');

  const openVideo = (title: string) => {
    setActiveVideoTitle(title);
    setIsVideoOpen(true);
  };

  return (
    <section className="relative w-full bg-black text-white py-20 border-b border-white/10 overflow-hidden select-none">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* Main Section Content: Grid layout with left heading/controls and right video cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          
          {/* Left Column (Span 7) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Big Display Headline */}
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white font-['DM_Sans'] mb-10">
                TRAVEL AND<br />
                INSPIRE YOUR<br />
                LIFE
              </h2>

              {/* Watch Video Button Row with Diagonal Line */}
              <div className="relative inline-flex items-center gap-4 my-6 cursor-pointer group" onClick={() => openVideo('TRAVEL AND INSPIRE YOUR LIFE')}>
                <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
                <span className="text-sm font-semibold uppercase tracking-wider text-white font-['DM_Sans'] group-hover:text-[#E85D35] transition-colors">
                  Смотреть видео
                </span>

                {/* Diagonal Accent Line matching reference design */}
                <div className="hidden sm:block absolute left-48 -top-8 w-24 h-[1px] bg-white/40 rotate-[-35deg] pointer-events-none" />
              </div>
            </div>

            {/* Paragraph Text at bottom left */}
            <div className="mt-16 max-w-md">
              <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed font-['DM_Sans']">
                Здесь будет текст-описание для видео, которое вам предоставлено для запуска и которое очень интересное.
              </p>
            </div>
          </div>

          {/* Right Column (Span 5): 2 Video Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Video Thumbnail Card 1 */}
            <div
              onClick={() => openVideo('Видео 1 - Путешествия по Японии')}
              className="relative aspect-[4/3] bg-black border border-white/20 rounded-none p-4 flex items-center justify-center cursor-pointer group hover:border-white transition-all duration-300"
            >
              <div className="absolute inset-2 border border-white/10 group-hover:border-white/30 transition-colors pointer-events-none" />
              
              <div className="w-12 h-12 rounded-full border border-white/80 bg-black/50 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>

              <span className="absolute bottom-3 left-3 text-[10px] uppercase font-mono tracking-widest text-white/50">
                VIDEO 01
              </span>
            </div>

            {/* Video Thumbnail Card 2 */}
            <div
              onClick={() => openVideo('Видео 2 - Вдохновение и Природа')}
              className="relative aspect-[4/3] bg-black border border-white/20 rounded-none p-4 flex items-center justify-center cursor-pointer group hover:border-white transition-all duration-300"
            >
              <div className="absolute inset-2 border border-white/10 group-hover:border-white/30 transition-colors pointer-events-none" />
              
              <div className="w-12 h-12 rounded-full border border-white/80 bg-black/50 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>

              <span className="absolute bottom-3 left-3 text-[10px] uppercase font-mono tracking-widest text-white/50">
                VIDEO 02
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Video Modal Player */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoTitle={activeVideoTitle}
      />
    </section>
  );
};
