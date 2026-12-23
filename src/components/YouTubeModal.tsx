import React, { useEffect } from 'react';
import { X, ExternalLink, Music, Film } from 'lucide-react';
import { PopCulturePick } from '../types';

interface YouTubeModalProps {
  pick: PopCulturePick | null;
  onClose: () => void;
}

export const YouTubeModal: React.FC<YouTubeModalProps> = ({ pick, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (pick) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [pick, onClose]);

  if (!pick) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-3xl bg-[#1b201d] rounded-2xl shadow-2xl border border-[#2a342d] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#262e28] bg-[#141715]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#243028] text-[#8fb59a] border border-[#314236]">
              {pick.category === 'Movie' ? <Film className="w-5 h-5 text-[#d47c65]" /> : <Music className="w-5 h-5" />}
            </div>
            <div>
              <div className="text-xs text-[#9ea9a2] font-medium">
                {pick.category} · {pick.artistOrYear}
              </div>
              <h3 className="text-base font-bold text-[#e8ece9] leading-tight">
                {pick.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9ea9a2] hover:text-[#e8ece9] hover:bg-[#222a24] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Embed */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${pick.youtubeId}?autoplay=1&rel=0`}
            title={`${pick.title} - ${pick.artistOrYear}`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#141715] border-t border-[#262e28] flex items-center justify-between">
          <span className="text-xs text-[#9ea9a2]">
            Pop Culture Picks
          </span>
          <a
            href={pick.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#e8ece9] bg-[#1d2320] border border-[#2d3730] hover:bg-[#252c28] rounded-lg transition-colors"
          >
            <span>Open in YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
