import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onToggleTerminal: () => void;
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onToggleTerminal, onOpenResume }) => {
  return (
    <footer className="bg-[#101311] py-10 border-t border-[#262e28] text-[#9ea9a2] text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="mb-0 font-medium text-[#e8ece9]">
            &copy; 2026 {PERSONAL_INFO.name}. Computer Science & Cybersecurity.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs">
          <button
            onClick={onOpenResume}
            className="hover:text-[#d47c65] transition-colors"
          >
            Resume
          </button>
          <button
            onClick={onToggleTerminal}
            className="hover:text-[#8fb59a] transition-colors font-mono text-[11px]"
          >
            Security Shell
          </button>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-[#d47c65] transition-colors"
          >
            {PERSONAL_INFO.email}
          </a>
          <a
            href="#about"
            className="hover:text-[#e8ece9] transition-colors"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
