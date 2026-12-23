import React from 'react';
import { ExternalLink, Play, Music, Film } from 'lucide-react';
import { POP_CULTURE_PICKS } from '../data/portfolioData';
import { PopCulturePick } from '../types';

interface PopCultureSectionProps {
  onPlayMedia: (pick: PopCulturePick) => void;
}

export const PopCultureSection: React.FC<PopCultureSectionProps> = ({ onPlayMedia }) => {
  return (
    <section id="pop-culture" className="py-12 md:py-16 border-t border-[#262e28]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-mono text-[#8fb59a] mb-1.5">
            <span>Chill Rotation</span>
            <span className="text-[#515c55]">·</span>
            <span>Soundtracks & Cinema</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#e8ece9] tracking-tight font-display">
            Pop Culture Picks
          </h2>
          <p className="text-[#9ea9a2] text-sm sm:text-base mt-1">
            Current rotation of favorite media, music, and films.
          </p>
        </div>

        {/* Media Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {POP_CULTURE_PICKS.map((pick) => {
            const isMovie = pick.category === 'Movie';
            return (
              <div
                key={pick.id}
                className="bg-[#1b201d] rounded-2xl border border-[#2a342d] hover:border-[#3d4b42] p-5 flex flex-col justify-between shadow-sm transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#9ea9a2] mb-3">
                    <span className="flex items-center gap-1.5 font-semibold text-[#8fb59a]">
                      {isMovie ? <Film className="w-3.5 h-3.5 text-[#d47c65]" /> : <Music className="w-3.5 h-3.5 text-[#8fb59a]" />}
                      <span>{pick.category}</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#78857c]">{pick.vibe}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#e8ece9] group-hover:text-[#d47c65] transition-colors font-display">
                    {pick.title}
                  </h3>
                  <div className="text-xs font-medium text-[#9ea9a2] mt-0.5">
                    {pick.artistOrYear}
                  </div>

                  <p className="text-xs text-[#c0ccc4] mt-3 leading-relaxed italic bg-[#141715] p-3 rounded-xl border border-[#262e28]">
                    "{pick.note}"
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#262e28] flex items-center justify-between">
                  <button
                    onClick={() => onPlayMedia(pick)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-[#c2654b] hover:bg-[#b05840] rounded-lg transition-colors shadow-sm"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Watch / Listen</span>
                  </button>

                  <a
                    href={pick.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#9ea9a2] hover:text-[#e8ece9] transition-colors"
                  >
                    <span className="font-mono text-[11px]">YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
