import React, { useState } from 'react';
import { Upload, X, RefreshCw, AlertCircle, Images } from 'lucide-react';
import { uploadToCloudinary } from '../../services/cloudinary';
import { MediaLibraryModal } from './MediaLibraryModal';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  category?: string;
  label?: string;
  helpText?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  folder = 'magayatri-foundation/general',
  category = 'general',
  label = 'Image Upload',
  helpText = 'Supports JPG, PNG, WEBP up to 8MB',
}) => {
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState<boolean>(false);

  const handleFile = async (file: File) => {
    setError(null);
    setIsUploading(true);
    setProgress(0);

    try {
      const res = await uploadToCloudinary(file, folder, (p) => setProgress(p));
      onChange(res.url);
    } catch (err: any) {
      setError(err.message || 'Image upload failed.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full space-y-2 font-sans">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
          {label}
        </label>
      )}

      {value ? (
        <div className="space-y-3">
          {/* Current Image Preview */}
          <div className="relative group rounded-2xl overflow-hidden border border-emerald-200 bg-slate-900 shadow-sm max-w-md">
            <img src={value} alt="Uploaded asset" className="w-full h-48 object-cover" />
            <div className="absolute inset-0 bg-slate-950/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-wrap items-center justify-center gap-2 p-4">
              {/* Replace via Upload New */}
              <label className="cursor-pointer bg-white text-slate-900 px-3 py-2 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors flex items-center gap-1.5 shadow-md">
                <RefreshCw className="w-3.5 h-3.5 text-emerald-600" />
                Upload New
                <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              </label>

              {/* Select Existing from Library */}
              <button
                type="button"
                onClick={() => setIsMediaModalOpen(true)}
                className="bg-emerald-600 text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors flex items-center gap-1.5 shadow-md"
              >
                <Images className="w-3.5 h-3.5" />
                Select Existing
              </button>

              {/* Remove */}
              <button
                type="button"
                onClick={() => onChange('')}
                className="bg-red-600 text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-red-700 transition-colors flex items-center gap-1.5 shadow-md"
              >
                <X className="w-3.5 h-3.5" />
                Remove
              </button>
            </div>
          </div>

          {/* Persistent Action Bar below preview for mobile accessibility */}
          <div className="flex flex-wrap items-center gap-2 sm:hidden">
            <label className="cursor-pointer bg-slate-100 text-slate-800 border border-slate-300 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-emerald-600" />
              Upload New
              <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            </label>
            <button
              type="button"
              onClick={() => setIsMediaModalOpen(true)}
              className="bg-emerald-50 text-emerald-800 border border-emerald-300 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Images className="w-3.5 h-3.5 text-emerald-600" />
              Select Existing
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3 max-w-md">
          {/* Dual Action Options Container */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-2xl p-5 text-center transition-all ${
              isDragOver
                ? 'border-emerald-500 bg-emerald-50/50'
                : 'border-slate-300 hover:border-emerald-400 bg-slate-50'
            }`}
          >
            <input
              type="file"
              accept="image/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              onChange={handleFileChange}
              disabled={isUploading}
            />
            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100/80 text-emerald-700 flex items-center justify-center">
                {isUploading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <Upload className="w-5 h-5" />
                )}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">
                  {isUploading
                    ? `Uploading image... ${progress}%`
                    : 'Option 1: Upload New Image (Drag & drop or click)'}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{helpText}</p>
              </div>
            </div>
          </div>

          {/* Option 2: Select Existing Image Button */}
          <div className="flex items-center gap-2">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">OR</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <button
            type="button"
            onClick={() => setIsMediaModalOpen(true)}
            className="w-full py-2.5 px-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-xs"
          >
            <Images className="w-4 h-4 text-emerald-600" />
            <span>Option 2: Select Existing Image from Library</span>
          </button>
        </div>
      )}

      {isUploading && (
        <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden max-w-md">
          <div
            className="bg-emerald-600 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-red-600 font-medium max-w-md">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Global Media Library Selector Modal */}
      <MediaLibraryModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        mode="single"
        existingUrls={value ? [value] : []}
        initialCategory={category}
        onSelectSingle={(selectedMedia) => {
          onChange(selectedMedia.secureUrl);
        }}
      />
    </div>
  );
};
