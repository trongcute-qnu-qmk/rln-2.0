import React, { useState } from 'react';
import { UploadCloud, X, Image as ImageIcon, Plus } from 'lucide-react';

export default function ImageUploader({ images, setImages }) {
  const maxImages = 5;
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (filesList) => {
    const files = Array.from(filesList || []);
    if (!files.length) return;

    const remainingSlots = maxImages - images.length;
    if (remainingSlots <= 0) return;

    const filesToAdd = files.slice(0, remainingSlots);

    const newImageObjs = filesToAdd.map((file, idx) => ({
      id: `img-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 7)}`,
      name: file.name,
      url: URL.createObjectURL(file),
      file,
    }));

    setImages((prev) => [...prev, ...newImageObjs]);
  };

  const handleFileUpload = (e) => {
    handleFiles(e.target.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const removeImage = (id) => {
    setImages((prev) => {
      const target = prev.find((img) => img.id === id);
      if (target && target.url) {
        URL.revokeObjectURL(target.url);
      }
      return prev.filter((img) => img.id !== id);
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-200 flex items-center gap-1.5">
          <ImageIcon className="w-4 h-4 text-cosmic-cyan" />
          <span>Ảnh tham chiếu</span>
        </label>
        <span className="text-xs text-cosmic-cyan font-mono font-semibold bg-cosmic-cyan/10 px-2 py-0.5 rounded border border-cosmic-cyan/30">
          {images.length}/{maxImages} ảnh
        </span>
      </div>

      {/* Main Drag & Drop Zone when empty or grid view when containing images */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative rounded-xl border-2 transition-all p-3 ${
          isDragging
            ? 'border-cosmic-cyan bg-cosmic-cyan/15 scale-[1.01]'
            : images.length === 0
            ? 'border-dashed border-white/20 bg-white/[0.02] hover:border-cosmic-cyan/60 hover:bg-cosmic-cyan/[0.03]'
            : 'border-white/10 bg-dark-card/40'
        }`}
      >
        {images.length === 0 ? (
          <label className="flex flex-col items-center justify-center py-6 cursor-pointer text-center group">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
            <div className="w-12 h-12 rounded-full bg-cosmic-cyan/10 border border-cosmic-cyan/30 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <UploadCloud className="w-6 h-6 text-cosmic-cyan" />
            </div>
            <p className="text-xs font-semibold text-gray-200 mb-1">
              Kéo & thả ảnh vào đây hoặc <span className="text-cosmic-cyan hover:underline">tải lên</span>
            </p>
            <p className="text-[10px] text-gray-400 font-mono">
              Hỗ trợ tối đa 5 ảnh (PNG, JPG, WEBP)
            </p>
          </label>
        ) : (
          <div className="grid grid-cols-5 gap-2">
            {images.map((img, index) => (
              <div
                key={img.id}
                className="relative aspect-square rounded-lg overflow-hidden border border-cosmic-cyan/40 group bg-dark-card shadow-md"
              >
                <img
                  src={img.url}
                  alt={img.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => removeImage(img.id)}
                    className="p-1 rounded-full bg-red-500/90 text-white hover:bg-red-600 transition-colors shadow-lg hover:scale-110"
                    title="Xóa ảnh"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="absolute bottom-1 left-1 px-1 py-0.5 text-[9px] font-mono font-bold bg-black/80 text-cyan-300 rounded border border-white/10">
                  #{index + 1}
                </span>
              </div>
            ))}

            {images.length < maxImages && (
              <label className="aspect-square rounded-lg border-2 border-dashed border-white/20 hover:border-cosmic-cyan/60 bg-white/[0.02] hover:bg-cosmic-cyan/[0.05] transition-all flex flex-col items-center justify-center cursor-pointer group p-1 text-center">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Plus className="w-5 h-5 text-gray-400 group-hover:text-cosmic-cyan transition-colors mb-0.5" />
                <span className="text-[10px] text-gray-400 group-hover:text-gray-200">
                  Thêm ảnh
                </span>
              </label>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

