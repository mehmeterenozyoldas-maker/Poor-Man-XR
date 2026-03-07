import React from 'react';
import { SimulationParams } from '../types';
import { Sliders, Activity, RotateCcw } from 'lucide-react';

interface ControlPanelProps {
  params: SimulationParams;
  setParams: React.Dispatch<React.SetStateAction<SimulationParams>>;
  onReset: () => void;
}

const PRESETS = [
  { name: 'CLASSIC', n: 1, m: 2 },
  { name: 'GRID', n: 1, m: 3 },
  { name: 'X-CROSS', n: 2, m: 4 },
  { name: 'COMPLEX', n: 3, m: 7 },
  { name: 'MOSAIC', n: 5, m: 9 },
  { name: 'NOISE', n: 12, m: 15 },
];

const ControlPanel: React.FC<ControlPanelProps> = ({ params, setParams, onReset }) => {
  
  const handleChange = (key: keyof SimulationParams, value: number) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  const applyPreset = (n: number, m: number) => {
    setParams(prev => ({ ...prev, n, m }));
  };

  return (
    <div className="flex flex-col h-full font-mono text-xs uppercase tracking-wider bg-black border-l border-neutral-800">
      
      {/* Header Section */}
      <div className="p-6 border-b border-neutral-800 bg-neutral-900/50">
        <h2 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
          <Sliders className="w-4 h-4 text-accent" />
          CONTROL_UNIT_01
        </h2>
        <p className="text-neutral-500">Parameter Configuration</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* Presets Grid */}
        <section>
          <label className="block text-neutral-500 mb-4 border-l-2 border-accent pl-2">
             PATTERN_PRESETS
          </label>
          <div className="grid grid-cols-2 gap-px bg-neutral-800 border border-neutral-800">
            {PRESETS.map((preset) => {
               const isActive = params.n === preset.n && params.m === preset.m;
               return (
                 <button
                   key={preset.name}
                   onClick={() => applyPreset(preset.n, preset.m)}
                   className={`
                     py-3 px-2 text-center transition-colors
                     ${isActive 
                        ? 'bg-accent text-black font-bold' 
                        : 'bg-black text-neutral-400 hover:bg-neutral-900 hover:text-white'}
                   `}
                 >
                   {preset.name}
                 </button>
               );
            })}
          </div>
        </section>

        {/* Sliders */}
        <section className="space-y-6">
          <label className="block text-neutral-500 mb-4 border-l-2 border-neutral-700 pl-2">
            OSCILLATORS
          </label>

          {/* Frequency N */}
          <div className="group">
            <div className="flex justify-between items-end mb-2">
              <span className="text-white">FREQ_N</span>
              <span className="bg-neutral-900 px-2 py-0.5 border border-neutral-800 text-accent">
                {params.n.toFixed(1)} Hz
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="20" 
              step="0.1" 
              value={params.n} 
              onChange={(e) => handleChange('n', parseFloat(e.target.value))}
            />
          </div>

          {/* Frequency M */}
          <div className="group">
            <div className="flex justify-between items-end mb-2">
              <span className="text-white">FREQ_M</span>
              <span className="bg-neutral-900 px-2 py-0.5 border border-neutral-800 text-accent">
                {params.m.toFixed(1)} Hz
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="20" 
              step="0.1"
              value={params.m} 
              onChange={(e) => handleChange('m', parseFloat(e.target.value))}
            />
          </div>
        </section>

        <section className="space-y-6">
          <label className="block text-neutral-500 mb-4 border-l-2 border-neutral-700 pl-2">
            PHYSICS
          </label>

          {/* Vibration Strength */}
          <div>
            <div className="flex justify-between items-end mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-neutral-400" />
                <span>AMPLITUDE</span>
              </div>
              <span className="text-neutral-400">{params.vibrationStrength}</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="50" 
              value={params.vibrationStrength} 
              onChange={(e) => handleChange('vibrationStrength', parseFloat(e.target.value))}
            />
          </div>

          {/* Damping */}
          <div>
            <div className="flex justify-between items-end mb-2">
              <span>DECAY</span>
              <span className="text-neutral-400">{Math.round((1 - params.damping) * 100)}%</span>
            </div>
            <input 
              type="range" 
              min="0.01" 
              max="1" 
              step="0.01"
              value={params.damping} 
              onChange={(e) => handleChange('damping', parseFloat(e.target.value))}
            />
          </div>
        </section>
      </div>

      {/* Footer / Reset */}
      <div className="p-6 border-t border-neutral-800 bg-neutral-900/30">
        <button
          onClick={onReset}
          className="w-full py-4 border border-white hover:bg-white hover:text-black text-white font-bold transition-colors uppercase flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          System_Reset
        </button>
        
        <div className="mt-4 pt-4 border-t border-neutral-800 text-[10px] text-neutral-600 font-mono leading-relaxed">
           FORMULA: cos(nπx)cos(mπy) - cos(mπx)cos(nπy)<br/>
           STATUS: ACTIVE<br/>
           VER: 2.0.4
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;