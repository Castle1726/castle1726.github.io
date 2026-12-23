import React, { useState } from 'react';
import { Mail, Check, Copy, ArrowDown, Terminal as TerminalIcon, Shield, User, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onToggleTerminal: () => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onToggleTerminal, onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Bio & Intro */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Tagline / Subtitle badge with earthy muted sage */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-[#8fb59a] bg-[#1d2721] border border-[#2b3a31] mb-4">
              <Shield className="w-3.5 h-3.5 text-[#8fb59a]" />
              <span>Computer Science & Cybersecurity · UTRGV</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight font-display text-[#e8ece9]">
              Hi, I'm <span className="text-[#d47c65]">Dyson Castillo</span>
            </h1>

            <p className="text-base sm:text-lg text-[#c5cfc8] font-normal mt-4 leading-relaxed">
              {PERSONAL_INFO.bioLead}
            </p>

            <p className="text-sm sm:text-base text-[#9ea9a2] mt-3 leading-relaxed">
              {PERSONAL_INFO.bioSecondary}
            </p>

            {/* Interest Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-5">
              {PERSONAL_INFO.focusTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-[#1d221f] text-[#c0ccc4] border border-[#2c3530]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-6 mt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#c2654b] hover:bg-[#b05840] shadow-sm transition-colors"
              >
                <span>View Projects</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#e8ece9] bg-[#1d2320] border border-[#2d3730] hover:bg-[#252c28] hover:border-[#3d4b42] transition-colors shadow-sm"
              >
                <FileText className="w-3.5 h-3.5 text-[#d47c65]" />
                <span>Resume & Experience</span>
              </button>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-[#c0ccc4] bg-[#1d2320] border border-[#2d3730] hover:bg-[#252c28] transition-colors shadow-sm"
                title="Copy email address"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#8fb59a]" /> : <Copy className="w-3.5 h-3.5 text-[#727d75]" />}
                <span className="font-mono text-xs">{copied ? 'Copied!' : PERSONAL_INFO.email}</span>
              </button>

              <button
                onClick={onToggleTerminal}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono font-medium text-[#8fb59a] bg-[#1d2721] hover:bg-[#25322b] transition-colors border border-[#2b3a31]"
                title="Launch Security Shell"
              >
                <TerminalIcon className="w-3.5 h-3.5 text-[#8fb59a]" />
                <span>Security Shell</span>
              </button>
            </div>
          </div>

          {/* Right Column: Photo */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="p-3 bg-[#1a201c] rounded-3xl shadow-xl border border-[#2a342d] max-w-sm w-full relative">
              <div className="relative rounded-2xl overflow-hidden bg-[#141715] aspect-[4/5] flex items-center justify-center">
                {!imgError ? (
                  <img
                    src="Me_1.jpg"
                    alt="Dyson Castillo"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#243028] text-[#8fb59a] flex items-center justify-center mb-3">
                      <User className="w-8 h-8" />
                    </div>
                    <span className="font-bold text-[#e8ece9] text-sm">Dyson Castillo</span>
                    <span className="text-xs text-[#9ea9a2] mt-1">Computer Science & Cybersecurity</span>
                  </div>
                )}
              </div>

              {/* Bottom Card Snippet */}
              <div className="mt-3 px-2 flex items-center justify-between text-xs text-[#9ea9a2]">
                <span className="font-medium text-[#e8ece9]">Dyson Castillo</span>
                <span className="font-mono text-[11px] text-[#8fb59a]">Edinburg, TX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
