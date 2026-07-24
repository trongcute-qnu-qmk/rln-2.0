import React from 'react';
import { PRESET_CARDS } from '../../data/presets';
import { Layers, Check } from 'lucide-react';

export default function PresetCards({ selectedPreset, setSelectedPreset, setDescription }) {
  const handleSelect = (preset) => {
    setSelectedPreset(preset.id);
    if (setDescription) {
      setDescription(preset.promptSnippet);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-wider text-gray-200 flex items-center gap-1.5">
        <Layers className="w-4 h-4 text-cosmic-pink" />
        <span>Kịch bản mẫu nhanh</span>
      </label>

      <div className="grid grid-cols-2 gap-2.5">
        {PRESET_CARDS.map((preset) => {
          const isSelected = selectedPreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelect(preset)}
              className={`relative text-left p-3 rounded-xl border transition-all flex flex-col justify-between h-24 ${
                isSelected
                  ? `bg-gradient-to-br ${preset.bgGradient} ${preset.borderColor} ring-1 ring-cosmic-pink/60 shadow-lg shadow-cosmic-pink/10`
                  : 'bg-dark-card/60 border-white/10 hover:border-white/20 hover:bg-dark-card'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-white tracking-wide truncate pr-1">
                    {preset.title}
                  </span>
                  {isSelected && (
                    <span className="p-0.5 rounded-full bg-cosmic-pink text-white flex-shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed">
                  {preset.description}
                </p>
              </div>

              <div className="flex items-center justify-between mt-2 pt-1 border-t border-white/5">
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-gray-300">
                  {preset.category}
                </span>
                <span
                  className="text-[9px] font-bold px-1.5 py-0.5 rounded text-white"
                  style={{ backgroundColor: `${preset.accentColor}33`, color: preset.accentColor }}
                >
                  {preset.badge}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

