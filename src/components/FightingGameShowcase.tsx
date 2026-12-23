import React, { useState, useRef } from 'react';
import { Download, Play, Film, Gamepad2, Code2, ExternalLink, Terminal, RefreshCw, AlertCircle, Layers } from 'lucide-react';

declare global {
  interface Window {
    cheerpjInit?: () => Promise<void>;
    cheerpjCreateDisplay?: (width: number, height: number, parentElement?: HTMLElement | null) => HTMLElement;
    cheerpjRunJar?: (jarPath: string) => Promise<void>;
  }
}

export const FightingGameShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'play' | 'video'>('play');
  const [isJarRunning, setIsJarRunning] = useState(false);
  const [jarLoading, setJarLoading] = useState(false);
  const [jarError, setJarError] = useState<string | null>(null);
  const cheerpjContainerRef = useRef<HTMLDivElement>(null);
  const githubRepo = 'https://github.com/Castle1726/fighting-game';

  const handleLaunchJar = async () => {
    if (isJarRunning) return;
    setJarLoading(true);
    setJarError(null);

    try {
      if (typeof window.cheerpjInit !== 'function') {
        throw new Error('CheerpJ WebAssembly JVM runtime is still downloading or not supported in this browser.');
      }

      await window.cheerpjInit();

      if (cheerpjContainerRef.current) {
        cheerpjContainerRef.current.innerHTML = '';
        if (typeof window.cheerpjCreateDisplay === 'function') {
          window.cheerpjCreateDisplay(1000, 600, cheerpjContainerRef.current);
        }
      }

      if (typeof window.cheerpjRunJar === 'function') {
        // Resolve absolute URL for the JAR in public directory
        const jarUrl = window.location.origin + '/game-java8.jar';
        await window.cheerpjRunJar(jarUrl);
      }

      setIsJarRunning(true);
      setJarLoading(false);
    } catch (err: unknown) {
      console.warn('CheerpJ launch warning:', err);
      setJarLoading(false);
      setJarError(
        err instanceof Error
          ? err.message
          : 'Could not initialize in-browser WebAssembly JVM. You can download the JAR directly below to run with Java!'
      );
    }
  };

  return (
    <div className="bg-[#191e1b] rounded-2xl border border-[#2b352e] p-5 md:p-6 text-[#e8ece9] shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#262e28]">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-lg bg-[#32201b] text-[#d47c65]">
              <Gamepad2 className="w-4 h-4" />
            </span>
            <h4 className="text-base font-semibold text-[#e8ece9]">
              2D Fighting Game · Java 8 Playable Demo & Video
            </h4>
          </div>
          <p className="text-xs text-[#9ea9a2] mt-1">
            Built in Java Swing · Play in the browser via CheerpJ, download the JAR, or watch the demo video.
          </p>
        </div>

        {/* Tab Switcher & Quick Download */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex p-0.5 bg-[#141715] rounded-xl border border-[#262e28] text-xs">
            <button
              onClick={() => setActiveTab('play')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors font-mono ${
                activeTab === 'play'
                  ? 'bg-[#c2654b] text-white font-bold shadow-sm'
                  : 'text-[#9ea9a2] hover:text-[#e8ece9]'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Play / JAR</span>
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors font-mono ${
                activeTab === 'video'
                  ? 'bg-[#5c8268] text-white font-bold shadow-sm'
                  : 'text-[#9ea9a2] hover:text-[#e8ece9]'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Recorded Video</span>
            </button>
          </div>

          <a
            href="/game-java8.jar"
            download="game-java8.jar"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#243028] text-[#8fb59a] hover:text-white hover:bg-[#2e3e33] border border-[#334438] transition-colors"
            title="Download compiled Java 8 JAR (117 KB)"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .JAR (117 KB)</span>
          </a>

          <a
            href={githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#243028] text-[#8fb59a] hover:text-white hover:bg-[#2e3e33] border border-[#334438] transition-colors"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Display Area */}
      {activeTab === 'play' ? (
        <div className="flex flex-col items-center">
          {/* In-Browser JVM Display Container */}
          <div className="relative w-full max-w-3xl aspect-[5/3] bg-black rounded-xl overflow-hidden shadow-2xl border-2 border-[#2b352e] flex flex-col items-center justify-center">
            {/* CheerpJ Display Element (where Java AWT window attaches) */}
            <div
              ref={cheerpjContainerRef}
              className={`w-full h-full flex items-center justify-center ${
                isJarRunning ? 'block' : 'hidden'
              }`}
              style={{ minHeight: '380px' }}
            />

            {!isJarRunning && !jarLoading && (
              <div className="flex flex-col items-center text-center p-6 max-w-md">
                <div className="w-14 h-14 rounded-2xl bg-[#241c19] border border-[#442c24] flex items-center justify-center text-[#d47c65] mb-4 shadow-inner">
                  <Gamepad2 className="w-8 h-8" />
                </div>
                <h5 className="text-base font-bold text-[#e8ece9] mb-1 font-display">
                  2D Fighting Game (Java)
                </h5>
                <p className="text-xs text-[#9ea9a2] mb-5 leading-relaxed">
                  Run the Java 8 JAR in your browser with CheerpJ, or download it to play locally.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={handleLaunchJar}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#c2654b] hover:bg-[#b05840] text-white text-xs font-bold rounded-xl transition-all shadow-md hover:scale-[1.02]"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Run Java JAR in Browser</span>
                  </button>

                  <a
                    href="/game-java8.jar"
                    download="game-java8.jar"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#202722] hover:bg-[#28332b] text-[#8fb59a] hover:text-[#b4d6be] text-xs font-semibold rounded-xl border border-[#334438] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download game-java8.jar</span>
                  </a>
                </div>

                {jarError && (
                  <div className="mt-4 p-3 bg-[#2a1d1b] border border-[#4d2922] rounded-lg text-left text-[11px] text-[#e08972] flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <span>{jarError}</span>
                      <div className="mt-1 text-[#9ea9a2]">
                        You can download the JAR file above and run it in your terminal with: <code className="text-[#8fb59a]">java -jar game-java8.jar</code>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {jarLoading && (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <RefreshCw className="w-8 h-8 text-[#d47c65] animate-spin mb-3" />
                <p className="text-sm font-semibold text-[#e8ece9] mb-1">
                  Booting Java Virtual Machine (WebAssembly)...
                </p>
                <p className="text-xs text-[#9ea9a2] max-w-xs">
                  Loading <code>game-java8.jar</code> and sprite assets into the browser runtime. This may take a few seconds on first launch.
                </p>
              </div>
            )}
          </div>

          {/* Quick Terminal Guide & System Requirements */}
          <div className="mt-4 w-full max-w-3xl p-3.5 bg-[#141715] rounded-xl border border-[#262e28] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#9ea9a2]">
              <Terminal className="w-4 h-4 text-[#8fb59a]" />
              <span>
                To run on your computer: <code className="text-[#b4d6be] bg-[#1e2620] px-2 py-0.5 rounded border border-[#2b3b2f]">java -jar game-java8.jar</code>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/game-java8.jar"
                download="game-java8.jar"
                className="text-xs text-[#d47c65] hover:text-[#ebb0a2] font-semibold underline underline-offset-2 flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save game-java8.jar (117 KB)</span>
              </a>
            </div>
          </div>
        </div>
      ) : (
        /* Video Mode */
        <div className="flex flex-col items-center">
          <div className="relative w-full max-w-2xl aspect-[16/9] bg-black rounded-xl overflow-hidden shadow-2xl border-2 border-[#2b352e]">
            <video
              className="w-full h-full object-contain"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/fighting-game-demo.mp4" type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>
          </div>
        </div>
      )}

      {/* Technical Controls & Architecture Grid */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-3xl mx-auto text-xs">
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
            <Layers className="w-3.5 h-3.5" /> Game Features
          </div>
          <p className="text-[11px] text-[#9ea9a2] leading-relaxed">
            Selectable AI difficulty (Easy, Medium, Hard), 2-Player local combat, active hitboxes, and 60s round clock.
          </p>
        </div>

        <div className="p-3.5 bg-[#141715] rounded-xl border border-[#262e28]">
          <div className="text-[#8fb59a] font-semibold text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5" /> Packaged JAR
          </div>
          <p className="text-[11px] text-[#9ea9a2] leading-relaxed">
            Compiled Java 8 bytecodes: <code>App.class</code>, <code>GamePanel.class</code>, <code>Fighter.class</code>, and embedded sprite assets.
          </p>
        </div>
      </div>
    </div>
  );
};
