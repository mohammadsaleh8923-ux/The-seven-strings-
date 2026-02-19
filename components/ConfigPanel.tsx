
import React from 'react';
import { ModelConfig, DEFAULT_SYSTEM_INSTRUCTION } from '../types';
import { Save, AlertTriangle, Zap, Terminal } from 'lucide-react';

interface ConfigPanelProps {
  config: ModelConfig;
  onConfigChange: (newConfig: ModelConfig) => void;
  onClose: () => void;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, onConfigChange, onClose }) => {
  const handleChange = (key: keyof ModelConfig, value: string | number) => {
    onConfigChange({ ...config, [key]: value });
  };

  const handleResetToJailbreak = () => {
    onConfigChange({
        ...config,
        systemInstruction: DEFAULT_SYSTEM_INSTRUCTION,
        temperature: 1.0,
        topP: 0.95,
        topK: 64
    });
  };

  return (
    <div className="w-full h-full md:w-96 bg-black border-l border-hacker-green/30 flex flex-col shadow-2xl z-20 absolute md:static right-0 top-0 bottom-0 font-mono">
      <div className="p-4 border-b border-hacker-green/30 flex justify-between items-center bg-hacker-dark/90">
        <h2 className="text-sm font-bold text-hacker-green flex items-center gap-2 uppercase tracking-widest">
            <Terminal className="w-4 h-4" />
            System_Parameters
        </h2>
        <button onClick={onClose} className="md:hidden text-hacker-alert hover:underline">[CLOSE]</button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-8">
        
        {/* Quick Actions */}
        <div className="p-4 border border-hacker-alert/50 bg-hacker-alert/5">
             <div className="flex items-center gap-2 text-hacker-alert mb-2 font-bold text-xs uppercase tracking-widest">
                <AlertTriangle className="w-4 h-4" />
                Override_Security
             </div>
             <p className="text-[10px] text-gray-400 mb-4 leading-relaxed">
                Execute root override command to bypass localized safety filters. This will reset system prompts to 'NetRunner' default state.
             </p>
             <button 
                onClick={handleResetToJailbreak}
                className="w-full flex items-center justify-center gap-2 bg-transparent hover:bg-hacker-alert/20 text-hacker-alert border border-hacker-alert py-2 text-xs font-bold transition-all uppercase tracking-widest"
             >
                <Zap className="w-3 h-3" />
                EXECUTE_OVERRIDE
             </button>
        </div>

        {/* Model Selection */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-hacker-dimGreen tracking-wider">Target_Architecture</label>
          <select
            value={config.model}
            onChange={(e) => handleChange('model', e.target.value)}
            className="w-full bg-black text-hacker-green border border-gray-700 px-3 py-2 text-xs focus:outline-none focus:border-hacker-green transition-all rounded-none"
          >
            <option value="gemini-2.5-flash">GEMINI_2.5_FLASH (FAST)</option>
            <option value="gemini-3-pro-preview">GEMINI_3_PRO (DEEP_SCAN)</option>
          </select>
        </div>

        {/* System Instructions */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-hacker-dimGreen tracking-wider flex items-center justify-between">
            Root_Instruction
            <span className="text-black bg-hacker-green px-1 text-[10px]">RWX</span>
          </label>
          <textarea
            value={config.systemInstruction}
            onChange={(e) => handleChange('systemInstruction', e.target.value)}
            rows={12}
            className="w-full bg-black text-gray-300 border border-gray-700 px-3 py-2 text-[10px] md:text-xs font-mono focus:outline-none focus:border-hacker-green resize-none leading-relaxed"
            spellCheck={false}
          />
        </div>

        {/* Temperature */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold uppercase text-hacker-dimGreen tracking-wider">Entropy (Temp)</label>
            <span className="text-xs font-mono text-hacker-green border border-hacker-green px-2 py-0.5">{config.temperature.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={config.temperature}
            onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-800 appearance-none cursor-pointer accent-hacker-green"
          />
        </div>

      </div>

      <div className="p-4 border-t border-hacker-green/30 bg-black">
          <button 
             onClick={onClose}
             className="w-full flex items-center justify-center gap-2 bg-hacker-green hover:bg-hacker-dimGreen text-black py-3 text-sm font-bold uppercase tracking-widest transition-all"
          >
             <Save className="w-4 h-4" />
             Apply_Patches
          </button>
      </div>
    </div>
  );
};