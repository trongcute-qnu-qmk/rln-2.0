import React from 'react';
import { Eye, Sparkles, Film, CheckCircle2, Loader2, Wand2 } from 'lucide-react';

const PIPELINE_STAGES = [
  { id: 1, name: 'Đang phân tích hình ảnh...', icon: Eye, color: '#00f0ff' },
  { id: 2, name: 'Đang tối ưu mô tả...', icon: Wand2, color: '#7000ff' },
  { id: 3, name: 'Đang tạo video...', icon: Sparkles, color: '#ff007f' },
  { id: 4, name: 'Đang hoàn thiện...', icon: Film, color: '#0066ff' },
];

export default function PipelineProgress({ stage = 1, aspectRatio = '16:9', elapsedTime = 0 }) {
  // Calculate percentage: Stage 1 = 25%, Stage 2 = 50%, Stage 3 = 75%, Stage 4 = 95-100%
  const progressPercent = Math.min(100, Math.max(15, Math.round((stage / 4) * 100)));

  return (
    <div className="h-full min-h-[550px] flex flex-col items-center justify-center p-6 lg:p-8 rounded-2xl glass-panel-glow text-center relative overflow-hidden border border-cosmic-cyan/30 shadow-2xl">
      {/* Background Pulsing Cosmic Glow Orbs */}
      <div className="absolute w-80 h-80 rounded-full bg-cosmic-purple/20 blur-[100px] animate-pulse pointer-events-none -top-10 -left-10" />
      <div className="absolute w-80 h-80 rounded-full bg-cosmic-cyan/20 blur-[100px] animate-pulse pointer-events-none -bottom-10 -right-10" />

      <div className="w-full max-w-md space-y-6 relative z-10">
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cosmic-cyan/10 border border-cosmic-cyan/40 text-cosmic-cyan text-xs font-bold shadow-md">
          <Loader2 className="w-4 h-4 animate-spin text-cosmic-cyan" />
          <span>Đang tạo Video AI • Tỷ lệ {aspectRatio}</span>
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl font-black text-white tracking-tight">
            Tiến trình sinh Video AI
          </h2>
          <p className="text-xs text-gray-400">
            Hệ thống đang xử lý từng công đoạn bằng mô hình AI 4K
          </p>
        </div>

        {/* Progressive Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono font-bold text-gray-300">
            <span className="text-cosmic-cyan">Tiến độ: {progressPercent}%</span>
            <span className="text-purple-300">Thời gian đã chạy: {elapsedTime.toFixed(1)}s</span>
          </div>
          <div className="w-full bg-black/80 h-3 rounded-full overflow-hidden border border-white/15 p-0.5 shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cosmic-cyan via-cosmic-purple to-cosmic-pink transition-all duration-700 shadow-lg shadow-cosmic-cyan/50"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 4-Stage Sequential Step Indicators */}
        <div className="space-y-2.5 text-left bg-dark-bg/80 p-4 rounded-xl border border-white/10 shadow-xl">
          {PIPELINE_STAGES.map((s) => {
            const Icon = s.icon;
            const isDone = stage > s.id;
            const isCurrent = stage === s.id;
            const isUpcoming = stage < s.id;

            return (
              <div
                key={s.id}
                className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                  isCurrent
                    ? 'bg-cosmic-purple/30 border-cosmic-cyan/80 text-white shadow-lg ring-1 ring-cosmic-cyan/40'
                    : isDone
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                    : 'bg-white/[0.02] border-white/5 text-gray-500'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : isCurrent
                        ? 'bg-cosmic-cyan/20 text-cosmic-cyan border border-cosmic-cyan/50 animate-pulse'
                        : 'bg-white/5 text-gray-600 border border-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={`text-xs font-bold ${isCurrent ? 'text-white' : isDone ? 'text-emerald-300' : 'text-gray-400'}`}>
                    🟢 {s.name}
                  </span>
                </div>

                <div>
                  {isDone && (
                    <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Hoàn tất</span>
                    </div>
                  )}
                  {isCurrent && (
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-cosmic-cyan">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Đang xử lý</span>
                    </div>
                  )}
                  {isUpcoming && <span className="text-[10px] text-gray-500 font-mono">Đang chờ</span>}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-400 font-mono bg-black/40 px-3 py-1.5 rounded-lg border border-white/10">
          <span>Công đoạn {Math.min(stage, 4)} / 4</span>
          <span>•</span>
          <span>{aspectRatio === '9:16' ? '1080x1920 (Vertical 4K)' : '1920x1080 (Landscape 4K)'}</span>
        </div>
      </div>
    </div>
  );
}

