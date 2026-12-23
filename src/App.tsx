import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TerminalDrawer } from './components/TerminalDrawer';
import { ResumeModal } from './components/ResumeModal';
import { Terminal as TerminalIcon } from 'lucide-react';

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#141715] text-[#e8ece9] selection:bg-[#c2654b] selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        onToggleTerminal={() => setTerminalOpen(!terminalOpen)}
        isTerminalOpen={terminalOpen}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* About / Hero Section */}
        <Hero
          onToggleTerminal={() => setTerminalOpen(!terminalOpen)}
          onOpenResume={() => setResumeOpen(true)}
        />

        {/* Featured Projects & Coursework */}
        <Projects />

        {/* Dedicated Resume Section */}
        <ResumeSection onOpenModal={() => setResumeOpen(true)} />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onToggleTerminal={() => setTerminalOpen(!terminalOpen)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Floating Security Shell Quick Trigger */}
      {!terminalOpen && (
        <button
          onClick={() => setTerminalOpen(true)}
          className="fixed bottom-6 right-6 z-30 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1b211d] text-[#8fb59a] hover:text-white border border-[#2d3830] shadow-xl transition-transform hover:scale-105 font-mono text-xs backdrop-blur-sm"
          title="Open Security Shell"
        >
          <TerminalIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline font-semibold">Security Shell</span>
        </button>
      )}

      {/* Security Shell Drawer */}
      <TerminalDrawer
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Full Resume Modal with Print / PDF */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
