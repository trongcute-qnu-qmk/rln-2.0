import React, { useRef, useState } from 'react';
import { UploadCloud, X, Image as ImageIcon, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ImageUploader({ images, setImages, maxImages = 5 }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFiles = (files) => {
    const fileList = Array.from(files);
    const validImages = fileList.filter(file => file.type.startsWith('image/'));

    if (images.length + validImages.length > maxImages) {
      alert(`Bạn chỉ có thể tải lên tối đa ${maxImages} hình ảnh!`);
    }

    const availableSlots = maxImages - images.length;
    const filesToAdd = validImages.slice(0, availableSlots);

    const newImageObjs = filesToAdd.map(file => ({
      id: Math.random().toString(36).substring(2, 9),
      file,
      previewUrl: URL.createObjectURL(file),
      name: file.name
    }));

    setImages(prev => [...prev, ...newImageObjs]);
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

  const removeImage = (idToRemove) => {
    setImages(prev => {
      const target = prev.find(img => img.id === idToRemove);
      if (target && target.previewUrl) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter(img => img.id !== idToRemove);
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-200 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-indigo-400" />
          <span>Hình ảnh đầu vào</span>
        </label>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
          images.length >= maxImages 
            ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
            : 'bg-slate-800 text-slate-400 border-slate-700'
        }`}>
          {images.length}/{maxImages} ảnh
        </span>
      </div>

      {/* Drag and Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => images.length < maxImages && fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-4 transition-all cursor-pointer text-center ${
          isDragging
            ? 'border-indigo-400 bg-indigo-500/10 shadow-lg shadow-indigo-500/10 scale-[1.01]'
            : images.length >= maxImages
            ? 'border-slate-800 bg-slate-900/30 opacity-60 cursor-not-allowed'
            : 'border-slate-700/80 hover:border-indigo-500/50 bg-slate-900/40 hover:bg-slate-900/60'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          disabled={images.length >= maxImages}
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center py-2 space-y-2">
          <div className={`p-3 rounded-full bg-slate-800/80 text-indigo-400 ${isDragging ? 'animate-bounce' : ''}`}>
            <UploadCloud className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">
              {images.length >= maxImages 
                ? 'Đã đạt giới hạn 5 ảnh' 
                : 'Kéo & thả hình ảnh vào đây hoặc click để chọn'}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Hỗ trợ PNG, JPG, WEBP (Tối đa {maxImages} ảnh)
            </p>
          </div>
        </div>
      </div>

      {/* Image Preview Grid */}
      <AnimatePresence>
        {images.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="grid grid-cols-5 gap-2 pt-2"
          >
            {images.map((img) => (
              <motion.div
                key={img.id}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative group aspect-square rounded-lg overflow-hidden border border-slate-700 bg-slate-950"
              >
                <img
                  src={img.previewUrl}
                  alt={img.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(img.id);
                  }}
                  className="absolute top-1 right-1 p-1 rounded-full bg-slate-950/80 text-slate-300 hover:text-red-400 hover:bg-slate-900 transition-colors shadow-md"
                  title="Xóa ảnh"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
            
            {images.length < maxImages && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square rounded-lg border border-dashed border-slate-700 hover:border-indigo-500/50 bg-slate-900/30 flex flex-col items-center justify-center text-slate-400 hover:text-indigo-400 transition-colors"
                title="Thêm ảnh"
              >
                <Plus className="w-5 h-5" />
                <span className="text-[10px] mt-0.5">Thêm</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
