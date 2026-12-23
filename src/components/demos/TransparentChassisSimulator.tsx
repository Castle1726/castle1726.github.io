import React, { useState } from 'react';
import { Monitor, Wrench, CheckCircle2 } from 'lucide-react';

export const TransparentChassisSimulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bom' | 'progress'>('bom');

  return (
    <div className="bg-[#191e1b] rounded-2xl border border-[#2b352e] p-5 md:p-6 text-[#e8ece9] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#262e28]">
        <div>
          <div className="flex items-center gap-2">
            <Monitor className="w-5 h-5 text-[#d47c65]" />
            <h4 className="text-base font-semibold text-[#e8ece9]">
              Transparent LCD Monitor Prototype
            </h4>
          </div>
          <p className="text-xs text-[#9ea9a2] mt-1">
            Work-in-progress hardware mod using a stripped LCD panel for system stats and custom visuals.
          </p>
        </div>

        <div className="flex p-1 bg-[#141715] rounded-xl border border-[#262e28] self-start sm:self-auto text-xs font-medium">
          <button
            onClick={() => setActiveTab('bom')}
            className={`px-3 py-1 rounded-lg transition-colors ${activeTab === 'bom' ? 'bg-[#c2654b] text-white font-bold' : 'text-[#9ea9a2] hover:text-[#e8ece9]'
              }`}
          >
            Parts & Hardware
          </button>
          <button
            onClick={() => setActiveTab('progress')}
            className={`px-3 py-1 rounded-lg transition-colors ${activeTab === 'progress' ? 'bg-[#c2654b] text-white font-bold' : 'text-[#9ea9a2] hover:text-[#e8ece9]'
              }`}
          >
            Build Progress
          </button>
        </div>
      </div>

      {activeTab === 'bom' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 bg-[#141715] rounded-xl border border-[#262e28] space-y-2">
            <div className="text-[#d47c65] font-bold uppercase text-[11px]">Display & Polarizer Assembly</div>
            <ul className="space-y-1.5 text-[#c0ccc4]">
              <li>· <strong>Donor Panel:</strong> Stripped 15" TFT LCD monitor</li>
              <li>· <strong>Diffuser Layer:</strong> Removed backing to allow light pass-through</li>
              <li>· <strong>Polarizer Film:</strong> Retained original front and rear polarizer</li>
              <li>· <strong>Resolution:</strong> 1024 × 768 native transmissive output</li>
            </ul>
          </div>

          <div className="p-4 bg-[#141715] rounded-xl border border-[#262e28] space-y-2">
            <div className="text-[#8fb59a] font-bold uppercase text-[11px]">Control Board & Power</div>
            <ul className="space-y-1.5 text-[#c0ccc4]">
              <li>· <strong>Controller Board:</strong> Universal LVDS to HDMI driver</li>
              <li>· <strong>Power Supply:</strong> 12V DC converted directly from SATA rail</li>
              <li>· <strong>Illumination:</strong> High-CRI 6500K interior LED backlight strips</li>
              <li>· <strong>Integration:</strong> Flush mount with chassis side tempered glass</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'progress' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 bg-[#141715] rounded-xl border border-[#262e28]">
            <div className="text-[#8fb59a] font-mono font-bold mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Stage 1: Disassembly
            </div>
            <p className="text-[#c0ccc4] leading-relaxed">
              Disassembled donor LCD, safely stripped rear optical reflective backing and CCFL tubes without scratching TFT matrix.
            </p>
          </div>

          <div className="p-4 bg-[#141715] rounded-xl border border-[#262e28]">
            <div className="text-[#8fb59a] font-mono font-bold mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Stage 2: Driver Testing
            </div>
            <p className="text-[#c0ccc4] leading-relaxed">
              Wired LVDS controller board to HDMI video feed, verified pixel clarity with white background backlight illumination.
            </p>
          </div>

          <div className="p-4 bg-[#141715] rounded-xl border border-[#262e28]">
            <div className="text-[#d47c65] font-mono font-bold mb-1 flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5" /> Stage 3: Chassis Mounting (WIP)
            </div>
            <p className="text-[#c0ccc4] leading-relaxed">
              Fabricating side panel bezel brackets, routing 12V SATA power lines, and calibrating internal LED light diffusion.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
