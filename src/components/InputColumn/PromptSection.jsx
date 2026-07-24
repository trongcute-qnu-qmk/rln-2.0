import React, { useState } from 'react';
import { Sparkles, MessageSquare } from 'lucide-react';

export default function PromptSection({ description, setDescription }) {
  const [isEnhancing, setIsEnhancing] = useState(false);

  const handleEnhance = () => {
    setIsEnhancing(true);

    setTimeout(() => {
      if (!description.trim()) {
        setDescription(
          'Quảng cáo video điện ảnh 4K sắc nét, góc quay slow-motion ấn tượng, ánh sáng studio sang trọng bừng sáng không gian, hiệu ứng ánh kim lấp lánh và chuyển động mượt mà 60fps.'
        );
      } else {
        const enhancements = [
          ', góc quay điện ảnh 4K Ultra HD sắc nét, ánh sáng studio nghệ thuật bừng sáng không gian, hiệu ứng slow-motion mượt mà 60fps, chi tiết chân thực.',
          ', ánh sáng neon lung linh huyền ảo, chuyển động ống kính mượt mà chuyên nghiệp, màu sắc rực rỡ thu hút mọi ánh nhìn, chất lượng 4K đỉnh cao.',
          ', phong cách phim điện ảnh ấn tượng, hiệu ứng ánh sáng mềm mại bối cảnh cao cấp, chuyển động tự nhiên 60fps chân thực đến từng chi tiết.'
        ];
        const randomSuffix = enhancements[Math.floor(Math.random() * enhancements.length)];
        // Avoid duplicating suffixes if already enhanced
        if (!description.includes('4K') && !description.includes('điện ảnh')) {
          setDescription((prev) => prev.trim() + randomSuffix);
        } else {
          setDescription(
            (prev) =>
              prev.trim() +
              ', ánh sáng studio chuyên nghiệp, góc quay slow-motion 60fps mượt mà và sắc nét.'
          );
        }
      }
      setIsEnhancing(false);
    }, 600);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-200 flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-cosmic-purple" />
          <span>Bạn muốn AI tạo video gì?</span>
        </label>
        <button
          type="button"
          onClick={handleEnhance}
          disabled={isEnhancing}
          className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-purple-600/30 to-pink-600/30 hover:from-purple-600/50 hover:to-pink-600/50 text-purple-200 border border-purple-400/40 shadow-sm transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          title="Tự động tối ưu mô tả video bằng AI"
        >
          <Sparkles className={`w-3.5 h-3.5 text-pink-300 ${isEnhancing ? 'animate-spin' : 'animate-pulse'}`} />
          <span>{isEnhancing ? 'Đang tối ưu...' : '✨ Làm video đẹp hơn'}</span>
        </button>
      </div>

      <div className="relative">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Mô tả ý tưởng video của bạn (VD: Quảng cáo son môi sang trọng trên nền lụa đỏ, ánh sáng studio lung linh...)"
          rows={4}
          className="w-full rounded-xl bg-dark-bg/90 border border-white/15 focus:border-cosmic-purple focus:ring-1 focus:ring-cosmic-purple/50 p-3 text-xs text-gray-100 placeholder-gray-500 focus:outline-none resize-none transition-all leading-relaxed shadow-inner"
        />
        <div className="absolute bottom-2.5 right-3 text-[10px] text-gray-400 font-mono bg-black/60 px-1.5 py-0.5 rounded border border-white/10">
          {description.length} ký tự
        </div>
      </div>
    </div>
  );
}

