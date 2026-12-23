import React from 'react';
import { ExternalLink, Film, Gamepad2, Code2 } from 'lucide-react';

export const FightingGameVideoPlayer: React.FC = () => {
  const githubRepo = 'https://github.com/Castle1726/fighting-game';

  return (
    <div className="bg-[#191e1b] rounded-2xl border border-[#2b352e] p-5 md:p-6 text-[#e8ece9] shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#262e28]">
        <div>
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-[#d47c65]" />
            <h4 className="text-base font-semibold text-[#e8ece9]">
              2D Fighting Game · Gameplay Demo Video
            </h4>
          </div>
          <p className="text-xs text-[#9ea9a2] mt-1">
            Official recorded demonstration of Dyson Castillo's Java 2D arcade fighting game.
          </p>
        </div>

        {/* GitHub Link */}
        <div className="flex items-center gap-2">
          <a
            href={githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#243028] text-[#8fb59a] hover:text-white hover:bg-[#2e3e33] border border-[#334438] transition-colors"
          >
            <span>GitHub Repository</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Direct HTML5 Video Player Display */}
      <div className="flex flex-col items-center">
        <div className="relative w-full max-w-2xl aspect-[16/9] bg-black rounded-xl overflow-hidden shadow-2xl border-2 border-[#2b352e]">
          <video
            className="w-full h-full object-contain"
            controls
            playsInline
            preload="metadata"
          >
            <source src="/fighting-game-demo.mp4" type="video/mp4" />
            <source src="526378391-b54599dd-b84e-49c9-bc7a-a4d11afc5ba7.mp4" type="video/mp4" />
            Your browser does not support HTML5 video playback.
          </video>
        </div>

        {/* Video Notes & Technical Summary from Dyson's Java codebase */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-2xl text-xs">
          <div className="p-3.5 bg-[#141715] rounded-xl border border-[#262e28]">
            <div className="text-[#8fb59a] font-semibold text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Gamepad2 className="w-3.5 h-3.5" /> Game Controls
            </div>
            <p className="text-[11px] text-[#9ea9a2] leading-relaxed">
              <strong>Player 1:</strong> A/D - Move, W - Jump, R/T - Attack<br />
              <strong>Player 2:</strong> J/L - Move, I - Jump, O/P - Attack
            </p>
          </div>

          <div className="p-3.5 bg-[#141715] rounded-xl border border-[#262e28]">
            <div className="text-[#d47c65] font-semibold text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5" /> Video Demonstration
            </div>
            <p className="text-[11px] text-[#9ea9a2] leading-relaxed">
              Demonstrates active strike hitboxes, jump arcs, damage scaling, AI CPU combat, and win state resolution.
            </p>
          </div>

          <div className="p-3.5 bg-[#141715] rounded-xl border border-[#262e28]">
            <div className="text-[#8fb59a] font-semibold text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" /> Architecture
            </div>
            <p className="text-[11px] text-[#9ea9a2] leading-relaxed">
              Built in Java Swing/AWT: <code>GamePanel.java</code>, <code>Fighter.java</code>, <code>AIFighter.java</code>, and <code>GameFrame.java</code>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
