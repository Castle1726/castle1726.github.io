import React, { useState } from 'react';
import { Menu, X, Terminal as TerminalIcon, FileText, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onToggleTerminal: () => void;
  isTerminalOpen: boolean;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleTerminal,
  isTerminalOpen,
  onOpenResume,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Resume', href: '#resume' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#141715]/90 border-b border-[#262e28] text-[#e8ece9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          className="text-lg font-bold tracking-tight hover:text-[#d47c65] transition-colors font-display"
        >
          {PERSONAL_INFO.name}
        </a>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#9ea9a2] hover:text-[#e8ece9] transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Security Shell Button */}
          <button
            onClick={onToggleTerminal}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-mono font-medium rounded-xl border transition-colors ${
              isTerminalOpen
                ? 'bg-[#5c8268] text-white border-[#5c8268] font-bold shadow-sm'
                : 'bg-[#1d2320] text-[#c0ccc4] border-[#2d3730] hover:bg-[#252c28] hover:text-white'
            }`}
            title="Toggle interactive security shell"
          >
            <TerminalIcon className="w-3.5 h-3.5 text-[#8fb59a]" />
            <span>Security Shell</span>
          </button>

          {/* Resume Modal Trigger */}
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-[#1d2320] text-[#e8ece9] border border-[#2d3730] hover:bg-[#252c28] hover:border-[#3d4b42] transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#d47c65]" />
            <span>Resume</span>
          </button>

          {/* Direct Email */}
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-[#c2654b] hover:bg-[#b05840] text-white transition-colors shadow-sm"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onToggleTerminal}
            className="p-2 rounded-xl bg-[#1d2320] border border-[#2d3730] text-[#8fb59a]"
            aria-label="Security shell"
          >
            <TerminalIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-[#1d2320] border border-[#2d3730] text-[#c0ccc4]"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#262e28] bg-[#171b18] px-4 pt-2 pb-4 space-y-2">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium rounded-lg text-[#c0ccc4] hover:text-[#8fb59a] hover:bg-[#1f2521] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#262e28] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-xl bg-[#1f2521] text-[#e8ece9] border border-[#2d3730]"
            >
              <FileText className="w-4 h-4 text-[#d47c65]" />
              <span>View Full Resume</span>
            </button>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-white bg-[#c2654b] rounded-xl"
            >
              <Mail className="w-4 h-4" />
              <span>Contact via Email</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
