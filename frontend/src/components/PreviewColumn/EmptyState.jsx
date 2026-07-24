import React from 'react';
import { Film, Sparkles, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EmptyState() {
  return (
    <div className="w-full h-full min-h-[450px] flex flex-col items-center justify-center p-8 border border-slate-800/80 rounded-2xl bg-slate-900/20 text-center relative overflow-hidden backdrop-blur-sm">
      {/* Background glow effects */}
      <div className="absolute w-72 h-72 rounded-full bg-indigo-600/10 blur-3xl -top-10 -right-10 pointer-events-none" />
      <div className="absolute w-72 h-72 rounded-full bg-purple-600/10 blur-3xl -bottom-10 -left-10 pointer-events-none" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 flex flex-col items-center max-w-md"
      >
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-indigo-900/50 via-slate-900 to-purple-900/50 border border-slate-700/80 flex items-center justify-center shadow-2xl">
            <Film className="w-12 h-12 text-indigo-400 opacity-80" />
          </div>
          <div className="absolute -top-2 -right-2 p-2 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300">
            <Sparkles className="w-4 h-4 animate-spin-slow" />
          </div>
          <div className="absolute -bottom-2 -left-2 p-2 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300">
            <PlayCircle className="w-4 h-4" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-100 mb-2">
          Khung Xem Trước Video
        </h3>

        <p className="text-sm text-slate-400 leading-relaxed mb-6">
          Chưa có video nào được tạo. Nhập mô tả, chọn tỷ lệ khung hình và nhấn nút <span className="font-semibold text-indigo-300">"🚀 TẠO VIDEO"</span> để bắt đầu tạo video AI của bạn.
        </p>

        <div className="flex items-center gap-3 text-xs text-slate-500 bg-slate-900/80 px-4 py-2 rounded-full border border-slate-800">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Hệ thống sẵn sàng xử lý SSE Live Progress</span>
        </div>
      </motion.div>
    </div>
  );
}
