import React from 'react';
import { Sliders, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';

export default function AdvancedSettings({
  isAdvancedOpen,
  setIsAdvancedOpen,
  advancedSettings,
  setAdvancedSettings,
}) {
  const handleChange = (field, value) => {
    setAdvancedSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const randomizeSeed = () => {
    const randomSeed = Math.floor(Math.random() * 999999999);
    handleChange('seed', randomSeed);
  };

  return (
    <div className="rounded-xl border border-white/10 bg-dark-card/40 overflow-hidden transition-all shadow-md">
      <button
        type="button"
        onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
        className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-gray-200 hover:text-white hover:bg-white/[0.04] transition-colors"
      >
        <div className="flex items-center space-x-2">
          <Sliders className="w-4 h-4 text-cosmic-purple" />
          <span>⚙ Chế độ nâng cao</span>
        </div>
        {isAdvancedOpen ? (
          <ChevronUp className="w-4 h-4 text-cosmic-cyan" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {isAdvancedOpen && (
        <div className="p-4 border-t border-white/10 space-y-4 bg-dark-bg/80">
          {/* Mã khởi tạo (Seed) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-semibold text-gray-300">
                Mã khởi tạo (Seed)
              </label>
              <button
                type="button"
                onClick={randomizeSeed}
                className="flex items-center space-x-1 text-[10px] font-semibold text-cosmic-cyan hover:text-cyan-300 hover:underline"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Tạo ngẫu nhiên</span>
              </button>
            </div>
            <input
              type="number"
              value={advancedSettings.seed}
              onChange={(e) => handleChange('seed', parseInt(e.target.value) || 0)}
              className="w-full rounded-lg bg-black/60 border border-white/15 px-3 py-1.5 text-xs text-cyan-300 font-mono focus:border-cosmic-cyan focus:outline-none"
            />
            <p className="text-[10px] text-gray-400 mt-1">
              Giữ cùng mã Seed để tạo video có phong cách hình ảnh nhất quán.
            </p>
          </div>

          {/* Mức độ tuân thủ (CFG Scale) */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-semibold text-gray-300">
                Mức độ tuân thủ (CFG Scale):{' '}
                <span className="text-cosmic-cyan font-mono font-bold">{advancedSettings.cfg}</span>
              </label>
              <span className="text-[9px] font-mono text-gray-400">1.0 - 20.0</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="0.5"
              value={advancedSettings.cfg}
              onChange={(e) => handleChange('cfg', parseFloat(e.target.value))}
              className="w-full accent-cosmic-cyan bg-white/10 h-1.5 rounded-lg cursor-pointer"
            />
            <p className="text-[10px] text-gray-400 mt-1">
              Giá trị cao giúp AI bám sát chính xác mô tả của bạn.
            </p>
          </div>

          {/* Mức độ chuyển động (Motion) */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-semibold text-gray-300">
                Mức độ chuyển động (Motion):{' '}
                <span className="text-cosmic-purple font-mono font-bold">{advancedSettings.motion}</span>
              </label>
              <span className="text-[9px] font-mono text-gray-400">1 - 127</span>
            </div>
            <input
              type="range"
              min="1"
              max="127"
              step="1"
              value={advancedSettings.motion}
              onChange={(e) => handleChange('motion', parseInt(e.target.value))}
              className="w-full accent-cosmic-purple bg-white/10 h-1.5 rounded-lg cursor-pointer"
            />
            <p className="text-[10px] text-gray-400 mt-1">
              Điều chỉnh độ nhanh chậm và biên độ di chuyển của vật thể trong video.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

