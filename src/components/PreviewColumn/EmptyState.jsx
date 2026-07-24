import React from 'react';
import { Film, PlayCircle, Sparkles } from 'lucide-react';

export default function EmptyState({ aspectRatio, onQuickDemo }) {
  return (
    <div className="h-full min-h-[550px] flex flex-col items-center justify-center p-6 lg:p-8 rounded-2xl glass-panel text-center relative overflow-hidden border border-white/10 shadow-2xl">
      {/* Background Ambient Cosmic Glows */}
      <div className="absolute w-96 h-96 rounded-full bg-cosmic-cyan/10 blur-[130px] pointer-events-none -top-20 -left-20" />
      <div className="absolute w-96 h-96 rounded-full bg-cosmic-purple/15 blur-[130px] pointer-events-none -bottom-20 -right-20" />

      {/* Visual Canvas Placeholder Box */}
      <div
        className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cosmic-cyan/40 bg-black/50 p-6 transition-all duration-500 shadow-2xl ${
          aspectRatio === '9:16'
            ? 'w-[270px] h-[480px]'
            : 'w-full max-w-[620px] h-[348px]'
        }`}
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cosmic-cyan/20 via-cosmic-purple/20 to-cosmic-pink/20 border border-cosmic-cyan/40 flex items-center justify-center mb-4 shadow-xl shadow-cosmic-cyan/20 animate-pulse">
          <Film className="w-8 h-8 text-cosmic-cyan" />
        </div>

        <h3 className="text-lg font-bold text-white mb-2 tracking-wide">
          Chưa tạo video nào
        </h3>
        <p className="text-xs text-gray-400 max-w-xs mb-6 leading-relaxed">
          Tải ảnh tham chiếu hoặc chọn kịch bản mẫu, sau đó nhấn{' '}
          <span className="text-cosmic-cyan font-bold">'🚀 TẠO VIDEO AI'</span> để bắt đầu tạo video khung hình {aspectRatio}.
        </p>

        <button
          type="button"
          onClick={onQuickDemo}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cosmic-cyan/20 to-cosmic-purple/20 hover:from-cosmic-cyan/30 hover:to-cosmic-purple/30 text-cosmic-cyan border border-cosmic-cyan/40 text-xs font-bold transition-all hover:scale-105 shadow-lg active:scale-95"
        >
          <PlayCircle className="w-4 h-4 text-cyan-300" />
          <span>🎬 Xem video mẫu thử nghiệm (Demo)</span>
        </button>
      </div>

      <div className="mt-6 flex items-center space-x-4 text-xs text-gray-400 font-mono bg-black/40 px-4 py-1.5 rounded-full border border-white/10">
        <span className="flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-cosmic-cyan" /> Tỷ lệ: <strong className="text-white">{aspectRatio}</strong>
        </span>
        <span>•</span>
        <span>Độ phân giải: <strong className="text-white">{aspectRatio === '9:16' ? '1080x1920 (Dọc)' : '1920x1080 (Ngang)'}</strong></span>
        <span>•</span>
        <span>Tốc độ: <strong className="text-emerald-400">60 FPS</strong></span>
      </div>
    </div>
  );
}

