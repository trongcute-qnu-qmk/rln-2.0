import React, { useState } from 'react';
import { Settings2, ChevronDown, Sliders, Camera, ShieldAlert, KeyRound } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdvancedSettings({ options, setOptions }) {
  const [isOpen, setIsOpen] = useState(false);

  const updateOption = (key, value) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="border border-slate-800/80 rounded-xl bg-slate-900/30 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/30 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-cyan-400" />
          <span>⚙ Chế độ nâng cao</span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-800/80 p-4 space-y-4 bg-slate-950/40 text-xs"
          >
            {/* Motion Intensity */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-slate-300">
                <label className="flex items-center gap-1.5 font-medium">
                  <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Cường độ chuyển động (Motion):</span>
                </label>
                <span className="font-semibold text-indigo-400">{options.motion || 5}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={options.motion || 5}
                onChange={(e) => updateOption('motion', parseInt(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Camera Motion */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-medium text-slate-300">
                <Camera className="w-3.5 h-3.5 text-purple-400" />
                <span>Góc quay Camera:</span>
              </label>
              <select
                value={options.camera || 'auto'}
                onChange={(e) => updateOption('camera', e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="auto">Tự động (AI Choice)</option>
                <option value="pan_right">Pan Phải (Trượt ngang)</option>
                <option value="zoom_in">Zoom In (Cận cảnh)</option>
                <option value="orbit">Orbit (Xoay tròn 360)</option>
                <option value="static">Static (Cố định góc)</option>
              </select>
            </div>

            {/* Negative Prompt */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-medium text-slate-300">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                <span>Negative Prompt (Yếu tố loại trừ):</span>
              </label>
              <input
                type="text"
                value={options.negativePrompt || ''}
                onChange={(e) => updateOption('negativePrompt', e.target.value)}
                placeholder="Blurry, low quality, distortion, bad anatomy..."
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Seed */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-medium text-slate-300">
                <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                <span>Seed (Mã ngẫu nhiên):</span>
              </label>
              <input
                type="number"
                value={options.seed || ''}
                onChange={(e) => updateOption('seed', e.target.value)}
                placeholder="-1 (Ngẫu nhiên)"
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
