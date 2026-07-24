import React from 'react';
import { CheckCircle2, Loader2, Image, Sparkles, Video, CheckCheck, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const STAGES = [
  { id: 1, name: 'Đang phân tích hình ảnh...', targetProgress: 25, icon: Image },
  { id: 2, name: 'Đang tối ưu mô tả...', targetProgress: 50, icon: Sparkles },
  { id: 3, name: 'Đang tạo video...', targetProgress: 75, icon: Video },
  { id: 4, name: 'Đang hoàn thiện...', targetProgress: 100, icon: CheckCheck },
];

export default function PipelineProgress({ currentStage = 1, progress = 0, statusText = '', error = null }) {
  return (
    <div className="w-full h-full min-h-[450px] flex flex-col justify-between p-6 sm:p-8 border border-slate-800 rounded-2xl bg-slate-900/40 relative overflow-hidden backdrop-blur-md">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
            <span>Đang xử lý tạo video</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Tiến trình được phát trực tiếp qua EventSource (SSE)
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Error state alert if any */}
      {error && (
        <div className="my-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
          <div>
            <p className="font-semibold">Đã xảy ra lỗi trong quá trình xử lý:</p>
            <p className="text-xs text-rose-400/90 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Main 4-Stage Visualizer */}
      <div className="my-8 space-y-4">
        {STAGES.map((stage) => {
          const isCompleted = progress >= stage.targetProgress || currentStage > stage.id;
          const isActive = currentStage === stage.id && progress < 100 && !isCompleted;
          const isPending = !isCompleted && !isActive;

          const StageIcon = stage.icon;

          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: stage.id * 0.1 }}
              className={`p-4 rounded-xl border transition-all flex items-center justify-between ${
                isCompleted
                  ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                  : isActive
                  ? 'bg-indigo-950/40 border-indigo-500/50 text-indigo-200 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500/30'
                  : 'bg-slate-900/20 border-slate-800/60 text-slate-500 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className={`p-2.5 rounded-lg ${
                  isCompleted 
                    ? 'bg-emerald-500/20 text-emerald-400' 
                    : isActive 
                    ? 'bg-indigo-500/20 text-indigo-400 animate-pulse' 
                    : 'bg-slate-800 text-slate-500'
                }`}>
                  <StageIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Bước {stage.id}
                    </span>
                    {isActive && (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 animate-pulse">
                        Đang thực hiện
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold mt-0.5">
                    {stage.name}
                  </p>
                </div>
              </div>

              <div>
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : isActive ? (
                  <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
                ) : (
                  <span className="text-xs font-mono text-slate-600">Chờ...</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Progress Bar & Status Text */}
      <div className="space-y-3 pt-2 border-t border-slate-800">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Trạng thái: <strong className="text-indigo-300 font-medium">{statusText || STAGES[currentStage - 1]?.name || 'Đang xử lý...'}</strong></span>
          <span className="font-mono">{Math.round(progress)}/100%</span>
        </div>

        {/* Progress Bar Track */}
        <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full shadow-lg shadow-indigo-500/50"
            initial={{ width: '0%' }}
            animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  );
}
