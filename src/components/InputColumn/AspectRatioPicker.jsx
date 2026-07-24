import React from 'react';
import { Monitor, Smartphone } from 'lucide-react';

export default function AspectRatioPicker({ aspectRatio, setAspectRatio }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-wider text-gray-200 flex items-center gap-1.5">
        <Monitor className="w-4 h-4 text-cosmic-cyan" />
        <span>Tỷ lệ khung hình</span>
      </label>

      <div className="grid grid-cols-2 gap-3">
        {/* 📱 9:16 Vertical Short */}
        <button
          type="button"
          onClick={() => setAspectRatio('9:16')}
          className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
            aspectRatio === '9:16'
              ? 'bg-cosmic-cyan/15 border-cosmic-cyan text-white ring-1 ring-cosmic-cyan/50 shadow-md shadow-cosmic-cyan/10'
              : 'bg-dark-card/60 border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-200'
          }`}
        >
          <div className="flex items-center space-x-2.5">
            <div className="w-6 h-9 rounded border-2 border-current flex items-center justify-center p-0.5 flex-shrink-0">
              <Smartphone className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold flex items-center gap-1">
                <span>📱 9:16</span>
              </div>
              <div className="text-[10px] text-gray-400">Khung dọc</div>
            </div>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-gray-300">
            1080x1920
          </span>
        </button>

        {/* 🖥️ 16:9 Horizontal Widescreen */}
        <button
          type="button"
          onClick={() => setAspectRatio('16:9')}
          className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
            aspectRatio === '16:9'
              ? 'bg-cosmic-cyan/15 border-cosmic-cyan text-white ring-1 ring-cosmic-cyan/50 shadow-md shadow-cosmic-cyan/10'
              : 'bg-dark-card/60 border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-200'
          }`}
        >
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-6 rounded border-2 border-current flex items-center justify-center p-0.5 flex-shrink-0">
              <Monitor className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold flex items-center gap-1">
                <span>🖥️ 16:9</span>
              </div>
              <div className="text-[10px] text-gray-400">Khung ngang</div>
            </div>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-gray-300">
            1920x1080
          </span>
        </button>
      </div>
    </div>
  );
}

