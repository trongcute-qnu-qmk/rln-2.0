import React, { useState } from 'react';
import { Sparkles, MessageSquare, Loader2 } from 'lucide-react';
import { enhancePromptApi } from '../../services/api';

export default function PromptSection({ prompt, setPrompt }) {
  const [isEnhancing, setIsEnhancing] = useState(false);

  const handleEnhance = async () => {
    setIsEnhancing(true);
    try {
      const enhanced = await enhancePromptApi(prompt);
      setPrompt(enhanced);
    } catch (err) {
      console.error('Enhance failed:', err);
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-200 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-purple-400" />
          <span>Mô tả kịch bản video</span>
        </label>
        
        <button
          type="button"
          onClick={handleEnhance}
          disabled={isEnhancing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md shadow-purple-900/30 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
        >
          {isEnhancing ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          )}
          <span>✨ Làm video đẹp hơn</span>
        </button>
      </div>

      <div className="relative">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Mô tả ý tưởng video của bạn... (Ví dụ: Một chú mèo phi hành gia đang lướt sóng trên dòng sông sao băng bí ẩn trong không gian)"
          rows={4}
          className="w-full px-4 py-3 bg-slate-900/70 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 resize-none text-sm transition-all shadow-inner"
        />
        <div className="absolute bottom-2.5 right-3 text-[11px] text-slate-500">
          {prompt.length} ký tự
        </div>
      </div>
    </div>
  );
}
