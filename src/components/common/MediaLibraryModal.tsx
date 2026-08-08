import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  X,
  Search,
  Check,
  RefreshCw,
  Images,
  Calendar,
  FileText,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Info,
  Maximize2,
  Loader2,
  Filter,
} from 'lucide-react';
import { MediaItem } from '../../types';
import {
  fetchMediaRecords,
  deleteMediaRecord,
  syncExistingMediaFromCMS,
} from '../../services/mediaService';

export interface MediaLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSingle?: (media: MediaItem) => void;
  onSelectMultiple?: (mediaList: MediaItem[]) => void;
  mode?: 'single' | 'multiple';
  existingUrls?: string[];
  initialCategory?: string;
}

const CATEGORIES = [
  { id: 'all', label: 'All Images' },
  { id: 'hero', label: 'Hero Slides' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'team', label: 'Team' },
  { id: 'services', label: 'Services' },
  { id: 'events', label: 'Events' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'branding', label: 'Branding & Logo' },
  { id: 'general', label: 'General / Other' },
];

export const MediaLibraryModal: React.FC<MediaLibraryModalProps> = ({
  isOpen,
  onClose,
  onSelectSingle,
  onSelectMultiple,
  mode = 'single',
  existingUrls = [],
  initialCategory = 'all',
}) => {
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

  // Selection states
  const [selectedSingle, setSelectedSingle] = useState<MediaItem | null>(null);
  const [selectedMultiple, setSelectedMultiple] = useState<MediaItem[]>([]);

  // Detailed view & delete dialogs
  const [inspectMedia, setInspectMedia] = useState<MediaItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MediaItem | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const items = await fetchMediaRecords();
      setMediaList(items);
    } catch (err) {
      console.error('Failed to load media records:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      loadMedia();
      setSelectedSingle(null);
      setSelectedMultiple([]);
      setWarningMsg(null);
      setSuccessMsg(null);
    }
  }, [isOpen, loadMedia]);

  const handleSyncMedia = async () => {
    setSyncing(true);
    try {
      const count = await syncExistingMediaFromCMS();
      await loadMedia();
      setSuccessMsg(`Synced media library! Imported ${count} existing images.`);
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err) {
      console.error('Failed to sync media:', err);
    } finally {
      setSyncing(false);
    }
  };

  // Filter & Search Logic
  const filteredMedia = useMemo(() => {
    return mediaList.filter((item) => {
      // Category filter
      if (activeCategory !== 'all') {
        const itemCat = (item.category || 'general').toLowerCase();
        if (itemCat !== activeCategory.toLowerCase()) {
          // Allow loose category match from folder
          const itemFolder = (item.folder || '').toLowerCase();
          if (!itemFolder.includes(activeCategory.toLowerCase())) {
            return false;
          }
        }
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const nameMatch = (item.fileName || '').toLowerCase().includes(q);
        const publicIdMatch = (item.cloudinaryPublicId || '').toLowerCase().includes(q);
        const folderMatch = (item.folder || '').toLowerCase().includes(q);
        const urlMatch = (item.secureUrl || '').toLowerCase().includes(q);
        return nameMatch || publicIdMatch || folderMatch || urlMatch;
      }

      return true;
    });
  }, [mediaList, activeCategory, searchQuery]);

  // Check if an image is already used in the section
  const isAlreadyAdded = useCallback(
    (url: string) => {
      if (!existingUrls || existingUrls.length === 0) return false;
      return existingUrls.some((eUrl) => eUrl && eUrl.trim() === url.trim());
    },
    [existingUrls]
  );

  // Single select click
  const handleItemClick = (item: MediaItem) => {
    if (isAlreadyAdded(item.secureUrl)) {
      setWarningMsg(`" ${item.fileName} " is already added to this section.`);
      setTimeout(() => setWarningMsg(null), 3500);
      return;
    }

    if (mode === 'single') {
      setSelectedSingle(item);
    } else {
      // Multiple mode toggle
      const exists = selectedMultiple.some((m) => m.id === item.id);
      if (exists) {
        setSelectedMultiple(selectedMultiple.filter((m) => m.id !== item.id));
      } else {
        setSelectedMultiple([...selectedMultiple, item]);
      }
    }
  };

  // Confirm Selection
  const handleConfirmSelection = () => {
    if (mode === 'single') {
      if (!selectedSingle) return;
      if (onSelectSingle) onSelectSingle(selectedSingle);
      onClose();
    } else {
      if (selectedMultiple.length === 0) return;
      if (onSelectMultiple) onSelectMultiple(selectedMultiple);
      onClose();
    }
  };

  // Delete Media
  const handleDeleteMedia = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteMediaRecord(deleteTarget.id);
      setMediaList((prev) => prev.filter((m) => m.id !== deleteTarget.id));
      if (selectedSingle?.id === deleteTarget.id) setSelectedSingle(null);
      setSelectedMultiple((prev) => prev.filter((m) => m.id !== deleteTarget.id));
      setDeleteTarget(null);
      setInspectMedia(null);
      setSuccessMsg('Media removed from library.');
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      alert('Failed to delete media record.');
    } finally {
      setDeleting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 font-sans">
      <div className="bg-white rounded-3xl w-full max-w-5xl h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200">
        {/* ==================================================
            1. HEADER
           ================================================== */}
        <div className="p-4 sm:p-6 bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <Images className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">Media Library</h2>
              <p className="text-xs text-slate-400">
                Select from previously uploaded Cloudinary media assets.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <button
              type="button"
              onClick={handleSyncMedia}
              disabled={syncing}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5"
              title="Sync existing CMS images into library"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>{syncing ? 'Syncing...' : 'Sync CMS Media'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ==================================================
            2. SEARCH & CATEGORY BAR
           ================================================== */}
        <div className="p-4 bg-slate-50 border-b border-slate-200/80 space-y-3 shrink-0">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by filename, public ID or folder..."
                className="w-full pl-10 pr-4 py-2 rounded-2xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Total Badge */}
            <div className="text-xs text-slate-500 font-bold px-3 py-2 bg-white rounded-xl border border-slate-200/80 shrink-0 text-center">
              Showing {filteredMedia.length} of {mediaList.length} media
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Filter:
            </span>
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-200/60 border border-slate-200/80'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Notifications & Warning Banners */}
        {warningMsg && (
          <div className="px-6 py-2.5 bg-amber-50 border-b border-amber-200 text-amber-800 text-xs font-bold flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{warningMsg}</span>
            </div>
            <button onClick={() => setWarningMsg(null)}>
              <X className="w-3.5 h-3.5 text-amber-600" />
            </button>
          </div>
        )}

        {successMsg && (
          <div className="px-6 py-2.5 bg-emerald-50 border-b border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
            <button onClick={() => setSuccessMsg(null)}>
              <X className="w-3.5 h-3.5 text-emerald-600" />
            </button>
          </div>
        )}

        {/* ==================================================
            3. MAIN MEDIA GRID CONTENT
           ================================================== */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100/60">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center space-y-3 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
              <p className="text-sm font-semibold text-slate-600">Loading media library...</p>
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-3 bg-white rounded-3xl border border-dashed border-slate-300">
              <Images className="w-12 h-12 text-slate-300 mx-auto" />
              <div>
                <h3 className="text-base font-bold text-slate-700">No Media Assets Found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  {searchQuery
                    ? `No images match "${searchQuery}". Try clearing search.`
                    : 'Upload images through the CMS or click "Sync CMS Media" to import assets.'}
                </p>
              </div>
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                >
                  Clear Search
                </button>
              ) : (
                <button
                  onClick={handleSyncMedia}
                  disabled={syncing}
                  className="btn-primary px-5 py-2.5 rounded-xl text-xs font-bold"
                >
                  Sync CMS Media
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {filteredMedia.map((item) => {
                const alreadyAdded = isAlreadyAdded(item.secureUrl);
                const isSelectedSingle = selectedSingle?.id === item.id;
                const isSelectedMulti = selectedMultiple.some((m) => m.id === item.id);
                const isSelected = isSelectedSingle || isSelectedMulti;

                return (
                  <div
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className={`group relative rounded-2xl overflow-hidden bg-white border transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-xs ${
                      isSelected
                        ? 'border-emerald-600 ring-2 ring-emerald-500/40 shadow-md scale-[1.02]'
                        : alreadyAdded
                        ? 'border-amber-300/80 bg-amber-50/30 opacity-75'
                        : 'border-slate-200 hover:border-emerald-400 hover:shadow-md'
                    }`}
                  >
                    {/* Image Thumbnail Container */}
                    <div className="relative aspect-square bg-slate-900 overflow-hidden">
                      <img
                        src={
                          item.secureUrl.includes('cloudinary.com')
                            ? item.secureUrl.replace('/upload/', '/upload/w_300,c_fill,q_auto,f_auto/')
                            : item.secureUrl
                        }
                        alt={item.fileName || 'Media thumbnail'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />

                      {/* Top Checkmark / Selection Overlay */}
                      <div className="absolute top-2 left-2 flex items-center gap-1">
                        {isSelected && (
                          <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md animate-scaleIn">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                        )}
                        {alreadyAdded && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-500 text-white text-[9.5px] font-bold uppercase tracking-wider shadow-sm">
                            Added
                          </span>
                        )}
                      </div>

                      {/* Info & Inspect Icon Trigger */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setInspectMedia(item);
                        }}
                        className="absolute top-2 right-2 p-1.5 rounded-xl bg-black/60 hover:bg-black text-white backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        title="View Details"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Meta info footer */}
                    <div className="p-2.5 bg-white space-y-1">
                      <p className="text-[11px] font-bold text-slate-900 truncate" title={item.fileName}>
                        {item.fileName || 'Image'}
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="uppercase font-semibold">{item.format || 'IMG'}</span>
                        <span className="capitalize">{item.category || 'general'}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ==================================================
            4. FOOTER ACTION BAR
           ================================================== */}
        <div className="p-4 sm:p-5 bg-white border-t border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="text-xs font-semibold text-slate-600">
            {mode === 'single' ? (
              selectedSingle ? (
                <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Selected: {selectedSingle.fileName}
                </span>
              ) : (
                'Select an image from the library'
              )
            ) : (
              <span>
                Selected: <strong className="text-emerald-700">{selectedMultiple.length}</strong> images
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleConfirmSelection}
              disabled={mode === 'single' ? !selectedSingle : selectedMultiple.length === 0}
              className="btn-primary px-6 py-2.5 rounded-2xl text-xs font-bold shadow-md hover:shadow-lg disabled:opacity-50 transition-all flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>
                {mode === 'single'
                  ? 'Select Image'
                  : `Add Selected Images (${selectedMultiple.length})`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================
          5. INSPECT MEDIA DETAILS MODAL
         ================================================== */}
      {inspectMedia && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200 font-sans">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Info className="w-4 h-4 text-emerald-600" />
                Media Details
              </h3>
              <button
                onClick={() => setInspectMedia(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Preview */}
            <div className="aspect-video rounded-2xl bg-slate-900 overflow-hidden border border-slate-200">
              <img
                src={inspectMedia.secureUrl}
                alt={inspectMedia.fileName}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Metadata Fields */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-medium">Filename</span>
                <span className="font-bold text-slate-900 truncate max-w-[240px]">
                  {inspectMedia.fileName}
                </span>
              </div>
              <div className="flex justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-medium">Cloudinary Public ID</span>
                <span className="font-mono text-slate-800 truncate max-w-[240px]">
                  {inspectMedia.cloudinaryPublicId || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-medium">Format</span>
                <span className="font-bold text-slate-900 uppercase">{inspectMedia.format || 'IMG'}</span>
              </div>
              <div className="flex justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-medium">Folder / Category</span>
                <span className="font-bold text-emerald-700 capitalize">{inspectMedia.category || 'general'}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setDeleteTarget(inspectMedia)}
                className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Media</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleItemClick(inspectMedia);
                  setInspectMedia(null);
                }}
                className="btn-primary px-5 py-2 rounded-xl text-xs font-bold"
              >
                Use This Image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================
          6. DELETE MEDIA CONFIRMATION MODAL
         ================================================== */}
      {deleteTarget && (
        <div className="fixed inset-0 z-70 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl border border-slate-200 font-sans">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-slate-900">Delete Media Permanently?</h3>
            <p className="text-xs text-slate-600 leading-relaxed bg-amber-50 p-3 rounded-2xl border border-amber-200">
              ⚠️ <strong>Warning:</strong> Deleting this asset from the Media Library will remove its reference. If this image is currently displayed in any CMS section, it may cause a missing image.
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-5 py-2.5 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteMedia}
                disabled={deleting}
                className="px-6 py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md"
              >
                {deleting ? 'Deleting...' : 'Confirm Permanent Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
