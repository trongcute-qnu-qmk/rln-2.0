import React from 'react';
import { Rocket, Loader2 } from 'lucide-react';

export default function GenerateButton({ isGenerating, onGenerate, disabled }) {
  return (
    <button
      type="button"
      onClick={onGenerate}
      disabled={disabled || isGenerating}
      className={`w-full py-4 px-6 rounded-2xl font-black text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-2.5 shadow-2xl relative overflow-hidden group ${
        isGenerating
          ? 'bg-cosmic-purple/60 text-purple-200 cursor-not-allowed shadow-purple-900/40 border border-purple-500/30'
          : disabled
          ? 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/5'
          : 'bg-gradient-to-r from-blue-600 via-purple-600 to-cosmic-pink text-white hover:from-cyan-500 hover:via-purple-500 hover:to-pink-500 shadow-cosmic-cyan/40 hover:shadow-cosmic-cyan/60 hover:scale-[1.02] active:scale-[0.98] border border-cyan-400/50'
      }`}
    >
      {/* Background glowing animation overlay */}
      {!disabled && !isGenerating && (
        <span className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-pink-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      )}

      {isGenerating ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin text-cyan-300" />
          <span>⚡ ĐANG TẠO VIDEO AI...</span>
        </>
      ) : (
        <>
          <Rocket className="w-5 h-5 text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          <span className="drop-shadow-md">🚀 TẠO VIDEO AI</span>
        </>
      )}
    </button>
  );
}

