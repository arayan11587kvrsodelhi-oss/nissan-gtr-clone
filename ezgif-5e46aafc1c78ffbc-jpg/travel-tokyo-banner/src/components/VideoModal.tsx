import React from 'react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoTitle?: string;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  onClose,
  videoTitle = 'TRAVEL AND INSPIRE YOUR LIFE',
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8 animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-black border border-white/20 rounded-lg overflow-hidden shadow-2xl">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10">
          <h3 className="text-sm md:text-base font-bold uppercase tracking-wider text-white font-['DM_Sans']">
            {videoTitle}
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/10"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Video Frame */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center border-b border-white/10">
          <iframe
            className="w-full h-full"
            src="https://www.youtube-nocookie.com/embed/1-SJGQ2HLp8?autoplay=1"
            title="Tokyo Travel Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Modal Footer Description */}
        <div className="p-4 md:p-6 text-xs md:text-sm text-white/70 font-light font-['DM_Sans']">
          Здесь будет текст-описание для видео, которое вам предоставлено для запуска и которое очень интересное.
        </div>
      </div>
    </div>
  );
};
