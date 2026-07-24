import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import ImageUploader from './components/InputColumn/ImageUploader';
import PromptSection from './components/InputColumn/PromptSection';
import PresetCards from './components/InputColumn/PresetCards';
import AspectRatioPicker from './components/InputColumn/AspectRatioPicker';
import AdvancedSettings from './components/InputColumn/AdvancedSettings';
import GenerateButton from './components/InputColumn/GenerateButton';

import EmptyState from './components/PreviewColumn/EmptyState';
import PipelineProgress from './components/PreviewColumn/PipelineProgress';
import VideoPlayer from './components/PreviewColumn/VideoPlayer';

export default function App() {
  // Core Application State
  const [images, setImages] = useState([]);
  const [description, setDescription] = useState('');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [advancedSettings, setAdvancedSettings] = useState({
    seed: 4829104,
    cfg: 7.5,
    motion: 65,
  });

  // Generation Pipeline State
  const [pipelineStage, setPipelineStage] = useState(0); // 0: idle, 1..4: in progress, 5: completed
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoResultUrl, setVideoResultUrl] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  const timerRef = useRef(null);

  // Clear timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Trigger AI Generation Pipeline
  const handleGenerate = () => {
    setIsGenerating(true);
    setVideoResultUrl(null);
    setPipelineStage(1);
    setElapsedTime(0);

    const startTime = Date.now();
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setElapsedTime((Date.now() - startTime) / 1000);
    }, 100);

    // 4-Stage Sequential Transitions (1200ms per stage)
    const stageDuration = 1200;

    setTimeout(() => setPipelineStage(2), stageDuration);
    setTimeout(() => setPipelineStage(3), stageDuration * 2);
    setTimeout(() => setPipelineStage(4), stageDuration * 3);
    setTimeout(() => {
      setPipelineStage(5);
      setIsGenerating(false);
      setVideoResultUrl('synthetic-canvas-stream');
      if (timerRef.current) clearInterval(timerRef.current);
    }, stageDuration * 4);
  };

  // Reset pipeline to create another video
  const handleReset = () => {
    setIsGenerating(false);
    setPipelineStage(0);
    setVideoResultUrl(null);
    setElapsedTime(0);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // Launch instant quick demo in Vietnamese
  const handleQuickDemo = () => {
    setDescription(
      'Quảng cáo cận cảnh hũ kem dưỡng da cao cấp bừng sáng ánh kim, các giọt tinh chất serum lấp lánh đọng trên cánh hoa hồng mềm mại, ánh sáng studio sang trọng, góc quay slow-motion 60fps sắc nét.'
    );
    setAspectRatio('9:16');
    setSelectedPreset('cosmetics');
    handleGenerate();
  };

  return (
    <div className="min-h-screen bg-[#040714] text-gray-100 flex flex-col font-sans selection:bg-cosmic-cyan selection:text-black">
      <Header />

      {/* Main Workspace Layout: 35% Input / 65% Preview */}
      <main className="flex-1 max-w-[1700px] w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Input Column (35% -> lg:col-span-4) */}
        <section className="lg:col-span-4 space-y-5 glass-panel p-5 rounded-2xl border border-white/10 shadow-2xl">
          <div className="border-b border-white/10 pb-3">
            <h2 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cosmic-cyan animate-pulse" />
              <span>Thông số sinh Video AI</span>
            </h2>
            <p className="text-xs text-gray-400">
              Tải ảnh, chọn kịch bản mẫu và tùy chỉnh các tham số tạo video.
            </p>
          </div>

          <ImageUploader images={images} setImages={setImages} />

          <PromptSection
            description={description}
            setDescription={setDescription}
          />

          <PresetCards
            selectedPreset={selectedPreset}
            setSelectedPreset={setSelectedPreset}
            setDescription={setDescription}
          />

          <AspectRatioPicker
            aspectRatio={aspectRatio}
            setAspectRatio={setAspectRatio}
          />

          <AdvancedSettings
            isAdvancedOpen={isAdvancedOpen}
            setIsAdvancedOpen={setIsAdvancedOpen}
            advancedSettings={advancedSettings}
            setAdvancedSettings={setAdvancedSettings}
          />

          <GenerateButton
            isGenerating={isGenerating}
            onGenerate={handleGenerate}
            disabled={!description.trim() && images.length === 0 && !selectedPreset}
          />
        </section>

        {/* Right Preview Column (65% -> lg:col-span-8) */}
        <section className="lg:col-span-8 h-full min-h-[600px]">
          {pipelineStage === 0 && (
            <EmptyState
              aspectRatio={aspectRatio}
              onQuickDemo={handleQuickDemo}
            />
          )}

          {isGenerating && (
            <PipelineProgress
              stage={pipelineStage}
              aspectRatio={aspectRatio}
              elapsedTime={elapsedTime}
            />
          )}

          {!isGenerating && pipelineStage === 5 && (
            <VideoPlayer
              aspectRatio={aspectRatio}
              onAspectRatioChange={(newRatio) => setAspectRatio(newRatio)}
              onReset={handleReset}
            />
          )}
        </section>
      </main>
    </div>
  );
}

