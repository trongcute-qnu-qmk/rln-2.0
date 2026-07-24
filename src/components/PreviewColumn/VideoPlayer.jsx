import React, { useRef, useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Download,
  Smartphone,
  Monitor,
  Sparkles,
  Share2,
  PlusCircle
} from 'lucide-react';
import { VideoCanvasEngine } from '../../utils/dynamicVideoCanvas';
import confetti from 'canvas-confetti';

export default function VideoPlayer({ aspectRatio = '16:9', onAspectRatioChange, onReset }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(15);
  const [isMuted, setIsMuted] = useState(false);
  const [activeRatio, setActiveRatio] = useState(aspectRatio);
  const [shareToast, setShareToast] = useState(false);

  // Synchronize internal ratio state with props
  useEffect(() => {
    setActiveRatio(aspectRatio);
  }, [aspectRatio]);

  // Initialize Canvas Video Engine
  useEffect(() => {
    if (!canvasRef.current) return;

    const engine = new VideoCanvasEngine(canvasRef.current, {
      aspectRatio: activeRatio,
      duration: 15,
      onTimeUpdate: (t) => setCurrentTime(t),
      onEnded: () => {
        setIsPlaying(false);
        try {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 }
          });
        } catch (e) {
          // ignore if canvas-confetti environment issue
        }
      }
    });

    engineRef.current = engine;
    engine.play();
    setIsPlaying(true);

    return () => {
      if (engineRef.current) {
        engineRef.current.destroy();
      }
    };
  }, [activeRatio]);

  const togglePlay = () => {
    if (!engineRef.current) return;
    if (isPlaying) {
      engineRef.current.pause();
      setIsPlaying(false);
    } else {
      engineRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (engineRef.current) {
      engineRef.current.seek(time);
    }
  };

  const handleRestart = () => {
    if (engineRef.current) {
      engineRef.current.seek(0);
      engineRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleRatio = (newRatio) => {
    setActiveRatio(newRatio);
    if (onAspectRatioChange) {
      onAspectRatioChange(newRatio);
    }
  };

  const triggerDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `rick-ly-pro-v3-video-${activeRatio.replace(':', 'x')}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2500);
  };

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.warn('Error enabling fullscreen:', err);
      });
    } else {
      document.exitFullscreen().catch((err) => {
        console.warn('Error exiting fullscreen:', err);
      });
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div
      ref={containerRef}
      className="h-full flex flex-col items-center justify-center p-4 lg:p-6 rounded-2xl glass-panel-glow relative overflow-hidden border border-cosmic-cyan/30 shadow-2xl bg-[#040714]"
    >
      {/* Toast notification for sharing */}
      {shareToast && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-cosmic-cyan text-black px-4 py-2 rounded-xl text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 fill-black" />
          <span>Đã sao chép liên kết chia sẻ video!</span>
        </div>
      )}

      {/* Top Bar Controls */}
      <div className="w-full flex items-center justify-between mb-3 z-10">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            Video AI hoàn tất
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cosmic-cyan/20 text-cosmic-cyan border border-cosmic-cyan/40">
            60 FPS 4K
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {/* Aspect Ratio Switcher */}
          <div className="flex items-center space-x-1 bg-black/60 p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => toggleRatio('9:16')}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                activeRatio === '9:16'
                  ? 'bg-cosmic-cyan text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>9:16</span>
            </button>
            <button
              type="button"
              onClick={() => toggleRatio('16:9')}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                activeRatio === '16:9'
                  ? 'bg-cosmic-cyan text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>16:9</span>
            </button>
          </div>

          {/* Reset / Create New Video button */}
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cosmic-pink/20 to-purple-600/20 hover:from-cosmic-pink/40 hover:to-purple-600/40 text-pink-300 border border-cosmic-pink/40 text-xs font-bold transition-all shadow-md active:scale-95"
              title="Tạo video mới khác"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>✨ Tạo video mới</span>
            </button>
          )}
        </div>
      </div>

      {/* Video Canvas Container */}
      <div className="relative flex items-center justify-center w-full flex-1 min-h-[380px] max-h-[560px]">
        <div
          className={`relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-black transition-all duration-300 flex items-center justify-center ${
            activeRatio === '9:16'
              ? 'h-[490px] w-[275px] aspect-[9/16]'
              : 'w-full max-w-[850px] aspect-[16/9]'
          }`}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain cursor-pointer"
            onClick={togglePlay}
          />

          {/* Center Play Overlay when Paused */}
          {!isPlaying && (
            <div
              onClick={togglePlay}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center cursor-pointer transition-opacity"
            >
              <div className="w-16 h-16 rounded-full bg-cosmic-cyan text-black flex items-center justify-center shadow-2xl shadow-cosmic-cyan/50 hover:scale-110 transition-transform">
                <Play className="w-8 h-8 fill-black ml-1" />
              </div>
            </div>
          )}

          {/* Watermark Tag */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[10px] font-mono text-gray-200 border border-white/10 flex items-center gap-1.5 pointer-events-none shadow-md">
            <Sparkles className="w-3 h-3 text-cosmic-cyan" />
            <span className="font-bold">RICK LY PRO V3</span>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Controls Bar */}
      <div className="w-full max-w-[850px] mt-4 bg-dark-bg/95 border border-white/15 rounded-xl p-3 space-y-2 z-10 shadow-xl">
        {/* Progress Bar Slider */}
        <div className="flex items-center space-x-3">
          <span className="text-[11px] font-mono text-cosmic-cyan w-10 text-right font-bold">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min="0"
            max={duration}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            className="flex-1 accent-cosmic-cyan bg-white/10 h-1.5 rounded-lg cursor-pointer"
          />
          <span className="text-[11px] font-mono text-gray-400 w-10">
            {formatTime(duration)}
          </span>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {/* Play/Pause */}
            <button
              type="button"
              onClick={togglePlay}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all active:scale-95"
              title={isPlaying ? 'Tạm dừng' : 'Phát'}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 text-cosmic-cyan fill-cosmic-cyan" />
              ) : (
                <Play className="w-4 h-4 text-cosmic-cyan fill-cosmic-cyan" />
              )}
            </button>

            {/* Replay */}
            <button
              type="button"
              onClick={handleRestart}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-200 transition-all active:scale-95 flex items-center gap-1 text-xs"
              title="Phát lại video từ đầu"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline text-[11px]">Phát lại</span>
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-200 transition-all active:scale-95"
              title={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-red-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-400" />
              )}
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {/* Fullscreen */}
            <button
              type="button"
              onClick={handleFullscreen}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-200 transition-all active:scale-95 flex items-center gap-1 text-xs"
              title="Toàn màn hình"
            >
              <Maximize2 className="w-4 h-4 text-cyan-300" />
              <span className="hidden sm:inline text-[11px]">Toàn màn hình</span>
            </button>

            {/* Share */}
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-purple-300 border border-purple-400/30 text-xs font-semibold transition-all active:scale-95"
              title="Chia sẻ video"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Chia sẻ</span>
            </button>

            {/* Download */}
            <button
              type="button"
              onClick={triggerDownload}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cosmic-cyan/20 hover:bg-cosmic-cyan/30 text-cosmic-cyan border border-cosmic-cyan/40 text-xs font-bold transition-all shadow-md active:scale-95"
              title="Tải video về máy"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Tải video</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

