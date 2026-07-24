import React from 'react';
import { Smartphone, Monitor, Ratio } from 'lucide-react';

export default function AspectRatioPicker({ aspectRatio, setAspectRatio }) {
  const options = [
    {
      id: '9:16',
      label: '📱 9:16',
      subtitle: 'Dọc (TikTok / Reels)',
      icon: Smartphone,
    },
    {
      id: '16:9',
      label: '🖥️ 16:9',
      subtitle: 'Ngang (YouTube / TV)',
      icon: Monitor,
    },
  ];

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-200 flex items-center gap-2">
        <Ratio className="w-4 h-4 text-cyan-400" />
        <span>Tỷ lệ khung hình</span>
      </label>

      <div className="grid grid-cols-2 gap-3">
        {options.map((option) => {
          const isSelected = aspectRatio === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setAspectRatio(option.id)}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-500/10 shadow-md shadow-indigo-500/10 text-white font-medium ring-1 ring-indigo-500/50'
                  : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className={`p-2 rounded-lg ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                <option.icon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-semibold">{option.label}</div>
                <div className="text-[11px] text-slate-400">{option.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
