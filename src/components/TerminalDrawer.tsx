import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft } from 'lucide-react';
import {
  PERSONAL_INFO,
  PROJECTS,
  WORK_EXPERIENCE,
  TECHNICAL_SKILLS,
  POP_CULTURE_PICKS,
} from '../data/portfolioData';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume?: () => void;
}

interface CommandOutput {
  id: string;
  command: string;
  response: React.ReactNode;
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({
  isOpen,
  onClose,
  onOpenResume,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      id: 'init-1',
      command: 'sysinfo',
      response: (
        <div className="text-[#c7d1ca] space-y-1">
          <div className="text-[#8fb59a] font-bold">Dyson Castillo · Portfolio Shell</div>
          <div>CS & Cybersecurity Minor · UTRGV</div>
          <div>Type <span className="text-[#e5b3a4] font-bold">help</span> to see commands.</div>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let res: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        res = (
          <div className="space-y-1 text-[#c7d1ca]">
            <div className="text-[#8fb59a] font-semibold">Available Commands:</div>
            <div>· <span className="text-[#e5b3a4] font-mono">whoami</span> — Display bio, university, and major</div>
            <div>· <span className="text-[#e5b3a4] font-mono">resume</span> — Open full official resume document</div>
            <div>· <span className="text-[#e5b3a4] font-mono">projects</span> — List active coursework, mods & projects</div>
            <div>· <span className="text-[#e5b3a4] font-mono">experience</span> — View university operations & work history</div>
            <div>· <span className="text-[#e5b3a4] font-mono">skills</span> — Languages, tools & certifications</div>
            <div>· <span className="text-[#e5b3a4] font-mono">favorites</span> — Songs and movies in rotation</div>
            <div>· <span className="text-[#e5b3a4] font-mono">contact</span> — Email, phone, and location</div>
            <div>· <span className="text-[#e5b3a4] font-mono">clear</span> — Clear terminal output</div>
          </div>
        );
        break;

      case 'whoami':
        res = (
          <div className="text-[#c7d1ca] space-y-1">
            <div className="text-white font-bold">{PERSONAL_INFO.name}</div>
            <div className="text-[#8fb59a]">{PERSONAL_INFO.role} · {PERSONAL_INFO.minor}</div>
            <div className="text-[#a2aca5]">{PERSONAL_INFO.institution}</div>
            <p className="mt-1 text-[#c7d1ca]">{PERSONAL_INFO.bioLead}</p>
          </div>
        );
        break;

      case 'resume':
        if (onOpenResume) onOpenResume();
        res = (
          <div className="text-[#8fb59a]">
            Opening Dyson Castillo Official Resume modal...
          </div>
        );
        break;

      case 'projects':
        res = (
          <div className="space-y-2 text-[#c7d1ca]">
            {PROJECTS.map((p, idx) => (
              <div key={idx} className="border-l-2 border-[#8fb59a] pl-2">
                <div className="text-white font-bold">{p.title} <span className="text-xs text-[#a2aca5]">({p.category})</span></div>
                <div className="text-[#c7d1ca] text-xs">{p.description}</div>
                {p.githubUrl && (
                  <div className="text-[11px] text-[#8fb59a] mt-0.5">
                    Repo: <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="underline">{p.githubUrl}</a>
                  </div>
                )}
              </div>
            ))}
          </div>
        );
        break;

      case 'experience':
        res = (
          <div className="space-y-2 text-[#c7d1ca]">
            {WORK_EXPERIENCE.map((w, idx) => (
              <div key={idx} className="border-l-2 border-[#e5b3a4] pl-2">
                <div className="text-white font-bold">{w.role} — {w.organization}</div>
                <div className="text-[#a2aca5] text-xs">{w.period} · {w.location}</div>
                <div className="text-[#c7d1ca] text-xs mt-0.5">{w.responsibilities[0]}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'skills':
        res = (
          <div className="space-y-1 text-[#c7d1ca]">
            <div><span className="text-[#8fb59a] font-semibold">Languages:</span> {TECHNICAL_SKILLS.languages.join(', ')}</div>
            <div><span className="text-[#8fb59a] font-semibold">Developer Tools:</span> {TECHNICAL_SKILLS.tools.join(', ')}</div>
            <div><span className="text-[#8fb59a] font-semibold">Certifications:</span> {TECHNICAL_SKILLS.certifications.join(', ')}</div>
          </div>
        );
        break;

      case 'favorites':
        res = (
          <div className="space-y-2 text-[#c7d1ca]">
            {POP_CULTURE_PICKS.map((pick) => (
              <div key={pick.id} className="border-l-2 border-[#8fb59a] pl-2">
                <div className="text-white font-bold">
                  {pick.title} <span className="text-xs text-[#a2aca5]">— {pick.artistOrYear} ({pick.category})</span>
                </div>
                <div className="text-[11px] text-[#8fb59a]">
                  <a href={pick.youtubeUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    {pick.youtubeUrl}
                  </a>
                </div>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        res = (
          <div className="text-[#c7d1ca] space-y-0.5">
            <div>Email: <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#8fb59a] underline">{PERSONAL_INFO.email}</a></div>
            <div>Phone: {PERSONAL_INFO.phone}</div>
            <div>Location: {PERSONAL_INFO.location}</div>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        res = (
          <div className="text-[#e5b3a4]">
            bash: {cmd}: command not found. Type <span className="text-[#8fb59a] font-bold">help</span> to view available commands.
          </div>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: inputVal,
        response: res,
      },
    ]);
    setInputVal('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#1e2320] border-t border-[#38433d] shadow-2xl transition-all duration-300 font-mono text-xs max-h-[50vh] flex flex-col">
      {/* Shell Title Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#272e29] border-b border-[#38433d] text-[#a2aca5]">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-3.5 h-3.5 text-[#8fb59a]" />
          <span className="font-semibold text-[#e8ece9]">
            dyson@utrgv: ~ (security shell)
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-[#7d8880] hidden sm:inline">
            Type 'help' for command manual
          </span>
          <button
            onClick={onClose}
            className="p-1 hover:text-white rounded hover:bg-[#323d37] transition-colors"
            title="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Terminal History */}
      <div className="p-4 overflow-y-auto space-y-2.5 flex-1 min-h-[160px] text-[#c7d1ca]">
        {history.map((item) => (
          <div key={item.id} className="space-y-1">
            <div className="flex items-center gap-2 text-white font-semibold">
              <span className="text-[#8fb59a]">dyson@utrgv:~$</span>
              <span>{item.command}</span>
            </div>
            <div className="pl-4">{item.response}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Terminal Input Line */}
      <form onSubmit={handleCommand} className="flex items-center px-4 py-2.5 bg-[#272e29] border-t border-[#38433d]">
        <span className="text-[#8fb59a] font-bold mr-2">dyson@utrgv:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="help, resume, projects, experience, skills, favorites, contact..."
          className="flex-1 bg-transparent border-0 outline-none text-[#e8ece9] placeholder-[#6b766e] font-mono text-xs focus:ring-0"
        />
        <button
          type="submit"
          className="p-1 text-[#8fb59a] hover:text-white transition-colors"
          title="Execute command"
        >
          <CornerDownLeft className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
