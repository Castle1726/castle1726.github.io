import React, { useState } from 'react';
import { Cpu, Zap, Info, Check, RefreshCw } from 'lucide-react';

type GateType = 'AND' | 'OR' | 'XOR' | 'NAND' | 'NOR' | 'NOT';

export const LogicGateSimulator: React.FC = () => {
  const [selectedGate, setSelectedGate] = useState<GateType>('AND');
  const [inputA, setInputA] = useState<boolean>(true);
  const [inputB, setInputB] = useState<boolean>(false);

  const computeOutput = (gate: GateType, a: boolean, b: boolean): boolean => {
    switch (gate) {
      case 'AND':
        return a && b;
      case 'OR':
        return a || b;
      case 'XOR':
        return a !== b;
      case 'NAND':
        return !(a && b);
      case 'NOR':
        return !(a || b);
      case 'NOT':
        return !a;
      default:
        return false;
    }
  };

  const output = computeOutput(selectedGate, inputA, inputB);

  const truthTable =
    selectedGate === 'NOT'
      ? [
          { a: false, b: null, out: computeOutput(selectedGate, false, false) },
          { a: true, b: null, out: computeOutput(selectedGate, true, false) },
        ]
      : [
          { a: false, b: false, out: computeOutput(selectedGate, false, false) },
          { a: false, b: true, out: computeOutput(selectedGate, false, true) },
          { a: true, b: false, out: computeOutput(selectedGate, true, false) },
          { a: true, b: true, out: computeOutput(selectedGate, true, true) },
        ];

  return (
    <div className="bg-[#191e1b] rounded-2xl border border-[#2b352e] p-5 md:p-6 text-[#e8ece9] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#262e28]">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#8fb59a]" />
            <h4 className="text-base font-semibold text-[#e8ece9]">
              Digital Systems Lab · Logic Gate Sandbox
            </h4>
          </div>
          <p className="text-xs text-[#9ea9a2] mt-1">
            Coursework circuit testing: toggle input signals and observe output states and truth tables in real time.
          </p>
        </div>
        <div className="text-xs font-mono text-[#8fb59a] bg-[#222a24] px-2.5 py-1 rounded-md border border-[#2f3b32] self-start sm:self-auto">
          TTL +5.0V Logic Sandbox
        </div>
      </div>

      {/* Gate Selector */}
      <div className="mb-5">
        <label className="block text-xs font-medium text-[#9ea9a2] mb-2">
          Select Logic Gate Family:
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 p-1.5 bg-[#141715] rounded-xl border border-[#262e28]">
          {(['AND', 'OR', 'XOR', 'NAND', 'NOR', 'NOT'] as GateType[]).map((gate) => (
            <button
              key={gate}
              onClick={() => setSelectedGate(gate)}
              className={`py-2 px-3 text-xs font-mono font-semibold rounded-lg transition-all ${
                selectedGate === gate
                  ? 'bg-[#5c8268] text-white shadow-sm font-bold'
                  : 'text-[#9ea9a2] hover:text-[#e8ece9] hover:bg-[#202722]'
              }`}
            >
              {gate}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Breadboard Visualizer */}
        <div className="lg:col-span-7 bg-[#141715] p-5 rounded-xl border border-[#262e28]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-[#9ea9a2]">Breadboard Stage & Pin Controls</span>
            <button
              onClick={() => {
                setInputA(!inputA);
                setInputB(!inputB);
              }}
              className="flex items-center gap-1.5 text-xs text-[#9ea9a2] hover:text-[#d47c65] transition-colors font-mono"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Invert Inputs</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 py-3">
            {/* Input Toggles */}
            <div className="flex flex-col gap-3.5 w-full sm:w-auto">
              {/* Input A */}
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <span className="font-mono text-xs text-[#c0ccc4] w-14">PIN A</span>
                <button
                  onClick={() => setInputA(!inputA)}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all border ${
                    inputA
                      ? 'bg-[#223126] text-[#9ec4a9] border-[#364d3d] shadow-sm'
                      : 'bg-[#1b211d] text-[#6b776f] border-[#29322c]'
                  }`}
                >
                  {inputA ? 'HIGH (1)' : 'LOW (0)'}
                </button>
                <span
                  className={`w-3 h-3 rounded-full transition-colors ${
                    inputA ? 'bg-[#8fb59a] shadow-sm shadow-[#8fb59a]/50' : 'bg-[#2f3932]'
                  }`}
                />
              </div>

              {/* Input B */}
              {selectedGate !== 'NOT' ? (
                <div className="flex items-center justify-between sm:justify-start gap-3">
                  <span className="font-mono text-xs text-[#c0ccc4] w-14">PIN B</span>
                  <button
                    onClick={() => setInputB(!inputB)}
                    className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all border ${
                      inputB
                        ? 'bg-[#223126] text-[#9ec4a9] border-[#364d3d] shadow-sm'
                        : 'bg-[#1b211d] text-[#6b776f] border-[#29322c]'
                    }`}
                  >
                    {inputB ? 'HIGH (1)' : 'LOW (0)'}
                  </button>
                  <span
                    className={`w-3 h-3 rounded-full transition-colors ${
                      inputB ? 'bg-[#8fb59a] shadow-sm shadow-[#8fb59a]/50' : 'bg-[#2f3932]'
                    }`}
                  />
                </div>
              ) : (
                <div className="text-xs text-[#6b776f] font-mono italic py-1">
                  (Single input inverter mode)
                </div>
              )}
            </div>

            {/* Gate IC Node */}
            <div className="p-4 bg-[#1b211d] border border-[#2f3b32] rounded-xl text-center shadow-sm min-w-[110px]">
              <Zap className={`w-5 h-5 mx-auto mb-1 ${output ? 'text-[#d47c65]' : 'text-[#4e5c52]'}`} />
              <div className="font-mono font-bold text-sm text-[#e8ece9]">{selectedGate}</div>
              <div className="text-[10px] text-[#8fb59a] font-mono">TTL 7400 IC</div>
            </div>

            {/* Output Indicator */}
            <div className="flex flex-col items-center gap-1.5 w-full sm:w-auto">
              <span className="font-mono text-xs text-[#9ea9a2]">OUTPUT (Q)</span>
              <div
                className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center border transition-all duration-200 ${
                  output
                    ? 'bg-[#33221d] border-[#543329] text-[#e5937f] shadow-sm'
                    : 'bg-[#1b211d] border-[#29322c] text-[#58645b]'
                }`}
              >
                <span className="font-mono text-lg font-bold">{output ? '1' : '0'}</span>
                <span className="text-[9px] uppercase tracking-wider">{output ? 'HIGH' : 'LOW'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Truth Table */}
        <div className="lg:col-span-5 bg-[#141715] p-5 rounded-xl border border-[#262e28]">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-4 h-4 text-[#9ea9a2]" />
            <h5 className="text-xs font-semibold text-[#e8ece9] uppercase tracking-wider font-mono">
              Live Truth Table
            </h5>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#262e28]">
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="bg-[#1b211d] text-[#9ea9a2] border-b border-[#262e28]">
                  <th className="py-2 px-3 text-left">IN A</th>
                  {selectedGate !== 'NOT' && <th className="py-2 px-3 text-left">IN B</th>}
                  <th className="py-2 px-3 text-left">OUT (Q)</th>
                  <th className="py-2 px-3 text-right">STATE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#262e28]">
                {truthTable.map((row, idx) => {
                  const isActive =
                    row.a === inputA && (selectedGate === 'NOT' || row.b === inputB);
                  return (
                    <tr
                      key={idx}
                      className={`transition-colors ${
                        isActive
                          ? 'bg-[#223126] text-[#a4d4b2] font-bold'
                          : 'text-[#9ea9a2]'
                      }`}
                    >
                      <td className="py-2 px-3">{row.a ? '1' : '0'}</td>
                      {selectedGate !== 'NOT' && (
                        <td className="py-2 px-3">{row.b ? '1' : '0'}</td>
                      )}
                      <td className="py-2 px-3">
                        <span className={row.out ? 'text-[#d47c65] font-bold' : 'text-[#58645b]'}>
                          {row.out ? '1' : '0'}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-right">
                        {isActive && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#8fb59a]">
                            <Check className="w-3 h-3" /> Active
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
