import React from 'react';
import { Rocket, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function GenerateButton({ onClick, isLoading, disabled }) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-full py-4 px-6 rounded-xl font-bold text-base shadow-xl flex items-center justify-center gap-3 transition-all relative overflow-hidden ${
        disabled || isLoading
          ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
          : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:via-purple-500 hover:to-cyan-400 text-white shadow-indigo-500/25 border border-indigo-400/30 glow-effect'
      }`}
    >
      {/* Background shimmer animation */}
      {!disabled && !isLoading && (
        <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-12 -translate-x-full animate-shimmer" />
      )}

      {isLoading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin text-white" />
          <span>ĐANG TẠO VIDEO...</span>
        </>
      ) : (
        <>
          <Rocket className="w-5 h-5 text-amber-300 animate-pulse" />
          <span>🚀 TẠO VIDEO</span>
        </>
      )}
    </motion.button>
  );
}
