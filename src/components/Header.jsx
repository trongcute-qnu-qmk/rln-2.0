import React from 'react';
import { Sparkles, Video, ShieldCheck, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full bg-[#040714]/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 px-4 lg:px-8 py-3">
      <div className="max-w-[1700px] mx-auto flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cosmic-cyan via-cosmic-purple to-cosmic-pink p-[1.5px] shadow-lg shadow-cosmic-cyan/20">
            <div className="w-full h-full bg-[#040714] rounded-[10px] flex items-center justify-center">
              <Video className="w-5 h-5 text-cosmic-cyan animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-extrabold text-xl tracking-tight text-white">
                RICK LY <span className="cosmic-gradient-text">PRO V3</span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-cosmic-cyan/10 text-cosmic-cyan border border-cosmic-cyan/30">
                ULTRA 4K
              </span>
            </div>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              Next-Gen AI Motion Video Generation Studio
            </p>
          </div>
        </div>

        {/* Right Status / Badge */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">
            <Zap className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span>GPU Accelerated • 60 FPS</span>
          </div>

          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span className="font-medium">System Ready</span>
          </div>
        </div>
      </div>
    </header>
  );
}
