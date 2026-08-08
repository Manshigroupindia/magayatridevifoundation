import React, { useState, useRef } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useGalleryData } from '../../hooks/useCMSContent';
import { GalleryItem, MediaItem } from '../../types';
import { uploadToCloudinary } from '../../services/cloudinary';
import { MediaLibraryModal } from '../common/MediaLibraryModal';
import {
  Upload,
  Plus,
  Edit2,
  Trash2,
  Image as ImageIcon,
  X,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Images,
} from 'lucide-react';

interface UploadItemProgress {
  id: string;
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  error?: string;
  url?: string;
}

export const AdminGalleryManager: React.FC = () => {
  const { gallery, loading } = useGalleryData(false);

  // States
  const [editingItem, setEditingItem] = useState<Partial<GalleryItem> | null>(null);
  const [replacingItem, setReplacingItem] = useState<GalleryItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<GalleryItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Media Library Modal States
  const [isMultiMediaModalOpen, setIsMultiMediaModalOpen] = useState(false);
  const [isReplaceMediaModalOpen, setIsReplaceMediaModalOpen] = useState(false);

  // Multi-file Upload State
  const [uploadQueue, setUploadQueue] = useState<UploadItemProgress[]>([]);
  const [isUploadingQueue, setIsUploadingQueue] = useState(false);

  // File Inputs
  const multiFileInputRef = useRef<HTMLInputElement>(null);
  const replaceFileInputRef = useRef<HTMLInputElement>(null);

  const showNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  // MULTI-FILE UPLOAD HANDLER
  const handleSelectFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const queue: UploadItemProgress[] = files.map((file, idx) => ({
      id: `${Date.now()}-${idx}`,
      file,
      progress: 0,
      status: 'pending',
    }));

    setUploadQueue(queue);
    setIsUploadingQueue(true);

    let nextDisplayOrder = (gallery.length > 0 ? Math.max(...gallery.map(g => g.displayOrder || 0)) : 0) + 1;

    for (let i = 0; i < queue.length; i++) {
      const item = queue[i];
      setUploadQueue(prev => prev.map((q, idx) => idx === i ? { ...q, status: 'uploading', progress: 5 } : q));

      try {
        const res = await uploadToCloudinary(item.file, 'magayatri-foundation/gallery', (pct) => {
          setUploadQueue(prev => prev.map((q, idx) => idx === i ? { ...q, progress: pct } : q));
        });

        const docId = `gal-${Date.now()}-${i}`;
        const titleClean = item.file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');

        const galleryDoc: GalleryItem = {
          id: docId,
          title: titleClean,
          caption: titleClean,
          description: titleClean,
          image: res.url,
          imageUrl: res.url,
          publicId: res.publicId,
          cloudinaryPublicId: res.publicId,
          active: true,
          enabled: true,
          displayOrder: nextDisplayOrder++,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        await setDoc(doc(db, 'gallery', docId), galleryDoc, { merge: true });

        setUploadQueue(prev => prev.map((q, idx) => idx === i ? { ...q, status: 'completed', progress: 100, url: res.url } : q));
      } catch (err: any) {
        setUploadQueue(prev => prev.map((q, idx) => idx === i ? { ...q, status: 'error', error: err.message || 'Upload failed' } : q));
      }
    }

    setIsUploadingQueue(false);
    showNotification('Photo upload processing completed!');
    if (multiFileInputRef.current) multiFileInputRef.current.value = '';
  };

  // MULTI-SELECT EXISTING MEDIA FROM LIBRARY HANDLER
  const handleSelectExistingMediaList = async (selectedList: MediaItem[]) => {
    if (selectedList.length === 0) return;
    setSaving(true);

    let nextDisplayOrder = (gallery.length > 0 ? Math.max(...gallery.map((g) => g.displayOrder || 0)) : 0) + 1;
    let addedCount = 0;
    let skippedCount = 0;

    for (let i = 0; i < selectedList.length; i++) {
      const item = selectedList[i];
      const alreadyInGallery = gallery.some((g) => (g.imageUrl || g.image) === item.secureUrl);
      if (alreadyInGallery) {
        skippedCount++;
        continue;
      }

      const docId = `gal-${Date.now()}-${i}`;
      const titleClean = item.fileName || 'Gallery Image';

      const galleryDoc: GalleryItem = {
        id: docId,
        title: titleClean,
        caption: titleClean,
        description: titleClean,
        image: item.secureUrl,
        imageUrl: item.secureUrl,
        publicId: item.cloudinaryPublicId,
        cloudinaryPublicId: item.cloudinaryPublicId,
        active: true,
        enabled: true,
        displayOrder: nextDisplayOrder++,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'gallery', docId), galleryDoc, { merge: true });
      addedCount++;
    }

    setSaving(false);
    showNotification(
      `Added ${addedCount} photo(s) from media library! ${
        skippedCount > 0 ? `(${skippedCount} skipped as duplicates)` : ''
      }`
    );
  };

  // REPLACE IMAGE HANDLER (Upload New)
  const handleReplaceFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!replacingItem) return;
    const file = e.target.files?.[0];
    if (!file) return;

    setSaving(true);
    try {
      const res = await uploadToCloudinary(file, 'magayatri-foundation/gallery');
      const updatedDoc: Partial<GalleryItem> = {
        image: res.url,
        imageUrl: res.url,
        publicId: res.publicId,
        cloudinaryPublicId: res.publicId,
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'gallery', replacingItem.id), updatedDoc, { merge: true });
      showNotification(`Replaced photo for "${replacingItem.title || 'Image'}"!`);
      setReplacingItem(null);
    } catch (err: any) {
      alert(err.message || 'Failed to replace image');
    } finally {
      setSaving(false);
      if (replaceFileInputRef.current) replaceFileInputRef.current.value = '';
    }
  };

  // REPLACE IMAGE HANDLER (Select Existing)
  const handleReplaceWithExistingMedia = async (selectedMedia: MediaItem) => {
    if (!replacingItem) return;
    setSaving(true);
    try {
      const updatedDoc: Partial<GalleryItem> = {
        image: selectedMedia.secureUrl,
        imageUrl: selectedMedia.secureUrl,
        publicId: selectedMedia.cloudinaryPublicId,
        cloudinaryPublicId: selectedMedia.cloudinaryPublicId,
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'gallery', replacingItem.id), updatedDoc, { merge: true });
      showNotification(`Replaced photo for "${replacingItem.title || 'Image'}"!`);
      setReplacingItem(null);
    } catch (err: any) {
      alert(err.message || 'Failed to replace image');
    } finally {
      setSaving(false);
    }
  };

  // SAVE EDIT MODAL
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.id) return;

    setSaving(true);
    try {
      const payload: Partial<GalleryItem> = {
        title: editingItem.title || 'Untitled Photo',
        caption: editingItem.caption || editingItem.title || '',
        description: editingItem.description || editingItem.caption || '',
        displayOrder: Number(editingItem.displayOrder) || 1,
        active: editingItem.enabled !== false && editingItem.active !== false,
        enabled: editingItem.enabled !== false && editingItem.active !== false,
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'gallery', editingItem.id), payload, { merge: true });
      setEditingItem(null);
      showNotification('Photo details updated!');
    } catch (err: any) {
      alert(err.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  // DELETE HANDLER
  const handleDelete = async () => {
    if (!deleteItem) return;
    setSaving(true);
    try {
      await deleteDoc(doc(db, 'gallery', deleteItem.id));
      showNotification(`Deleted "${deleteItem.title || 'Photo'}" successfully.`);
      setDeleteItem(null);
    } catch (err: any) {
      alert(err.message || 'Failed to delete photo.');
    } finally {
      setSaving(false);
    }
  };

  // VISIBILITY TOGGLE (ENABLE/DISABLE)
  const handleToggleVisibility = async (item: GalleryItem) => {
    const isCurrentlyActive = item.enabled !== false && item.active !== false;
    const newStatus = !isCurrentlyActive;

    try {
      await setDoc(
        doc(db, 'gallery', item.id),
        { active: newStatus, enabled: newStatus, updatedAt: new Date().toISOString() },
        { merge: true }
      );
      showNotification(newStatus ? 'Photo published to public gallery.' : 'Photo hidden from public gallery.');
    } catch (err: any) {
      console.error('Failed to toggle visibility:', err);
    }
  };

  // REORDERING HANDLERS
  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= gallery.length) return;

    const itemA = gallery[index];
    const itemB = gallery[targetIdx];

    const orderA = itemB.displayOrder || targetIdx + 1;
    const orderB = itemA.displayOrder || index + 1;

    try {
      await setDoc(doc(db, 'gallery', itemA.id), { displayOrder: orderA }, { merge: true });
      await setDoc(doc(db, 'gallery', itemB.id), { displayOrder: orderB }, { merge: true });
    } catch (err: any) {
      console.error('Failed to reorder items:', err);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={multiFileInputRef}
        onChange={handleSelectFiles}
        multiple
        accept="image/jpeg,image/png,image/webp,image/jpg"
        className="hidden"
      />
      <input
        type="file"
        ref={replaceFileInputRef}
        onChange={handleReplaceFileSelected}
        accept="image/jpeg,image/png,image/webp,image/jpg"
        className="hidden"
      />

      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <ImageIcon className="w-3.5 h-3.5" />
            Media Management
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Gallery Management</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Upload and manage the photos displayed on the public Gallery page.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => multiFileInputRef.current?.click()}
            disabled={isUploadingQueue}
            className="btn-primary px-5 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 rounded-2xl shadow-md hover:shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Upload New Photos</span>
          </button>

          <button
            onClick={() => setIsMultiMediaModalOpen(true)}
            disabled={saving}
            className="px-5 py-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2"
          >
            <Images className="w-4 h-4 text-emerald-600" />
            <span>Select Existing Photos</span>
          </button>
        </div>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          {successMsg}
        </div>
      )}

      {/* Upload Progress Queue Drawer */}
      {uploadQueue.length > 0 && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Upload className="w-4 h-4 text-emerald-600" />
              Upload Queue ({uploadQueue.filter(q => q.status === 'completed').length}/{uploadQueue.length})
            </h3>
            {!isUploadingQueue && (
              <button
                onClick={() => setUploadQueue([])}
                className="text-xs text-slate-500 hover:text-slate-700 font-bold"
              >
                Clear Queue
              </button>
            )}
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {uploadQueue.map((item) => (
              <div key={item.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-4 text-xs">
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-800 truncate">{item.file.name}</p>
                  <div className="w-full bg-slate-200 h-2 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        item.status === 'error' ? 'bg-red-500' : item.status === 'completed' ? 'bg-emerald-500' : 'bg-emerald-600'
                      }`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  {item.status === 'uploading' && (
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> {item.progress}%
                    </span>
                  )}
                  {item.status === 'completed' && (
                    <span className="text-emerald-600 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Done
                    </span>
                  )}
                  {item.status === 'error' && (
                    <span className="text-red-600 font-bold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> Failed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Admin Gallery Image Cards Grid */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            All Gallery Photos ({gallery.length})
          </h3>
          <span className="text-xs text-slate-500 font-medium">Reorder or edit image captions</span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500 font-medium flex items-center justify-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
            Loading gallery items...
          </div>
        ) : gallery.length === 0 ? (
          <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-slate-500 text-sm space-y-3">
            <ImageIcon className="w-10 h-10 mx-auto text-slate-400" />
            <p className="font-bold text-slate-700">No gallery photos uploaded yet.</p>
            <button
              onClick={() => multiFileInputRef.current?.click()}
              className="btn-primary px-5 py-2.5 text-xs font-bold rounded-2xl"
            >
              + Upload First Photo
            </button>
          </div>
        ) : (
          /* Grid: Desktop 4 cards, Tablet 3 cards, Mobile 1-2 cards */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {gallery.map((item, idx) => {
              const isVisible = item.enabled !== false && item.active !== false;
              const imgSrc = item.imageUrl || item.image;

              return (
                <div
                  key={item.id}
                  className={`bg-slate-50 rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between group ${
                    isVisible ? 'border-slate-200 hover:border-emerald-300 hover:shadow-lg' : 'border-slate-300/60 opacity-60 bg-slate-100'
                  }`}
                >
                  {/* Photo Preview & Overlays */}
                  <div className="relative aspect-4/3 bg-slate-900 overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={item.title || 'Gallery image'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Status Badge */}
                    <div className="absolute top-2 left-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${
                          isVisible ? 'bg-emerald-600/90 text-white' : 'bg-slate-800/90 text-slate-300'
                        }`}
                      >
                        {isVisible ? 'Published' : 'Hidden'}
                      </span>
                    </div>

                    {/* Display Order Badge */}
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-bold backdrop-blur-xs">
                      #{idx + 1}
                    </div>
                  </div>

                  {/* Info Details */}
                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 line-clamp-1">
                        {item.title || 'Untitled Image'}
                      </h4>
                      {(item.caption || item.description) && (
                        <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                          {item.caption || item.description}
                        </p>
                      )}
                    </div>

                    {/* Action Bar */}
                    <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between gap-1">
                      {/* Order Controls */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleMoveOrder(idx, 'up')}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg bg-white hover:bg-slate-200 text-slate-600 disabled:opacity-30 border border-slate-200 shadow-xs"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleMoveOrder(idx, 'down')}
                          disabled={idx === gallery.length - 1}
                          className="p-1.5 rounded-lg bg-white hover:bg-slate-200 text-slate-600 disabled:opacity-30 border border-slate-200 shadow-xs"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Right Action Icons */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleToggleVisibility(item)}
                          className={`p-1.5 rounded-lg transition-colors border shadow-xs ${
                            isVisible
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200'
                              : 'bg-slate-200 text-slate-600 border-slate-300 hover:bg-slate-300'
                          }`}
                          title={isVisible ? 'Click to Hide' : 'Click to Publish'}
                        >
                          {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        </button>

                        <button
                          onClick={() => {
                            setReplacingItem(item);
                            replaceFileInputRef.current?.click();
                          }}
                          className="p-1.5 rounded-lg bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-700 border border-slate-200 shadow-xs"
                          title="Replace Photo"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setEditingItem(item)}
                          className="p-1.5 rounded-lg bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 shadow-xs"
                          title="Edit Details"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setDeleteItem(item)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 shadow-xs"
                          title="Delete Photo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* EDIT PHOTO MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 font-sans">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900">Edit Photo Details</h3>
              <button
                onClick={() => setEditingItem(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              {/* Image Preview */}
              <div className="h-40 rounded-2xl overflow-hidden bg-slate-900 border border-slate-200">
                <img
                  src={editingItem.imageUrl || editingItem.image}
                  alt={editingItem.title || 'Preview'}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Photo Title
                </label>
                <input
                  type="text"
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. Tree Plantation Drive 2026"
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Caption / Description
                </label>
                <textarea
                  rows={3}
                  value={editingItem.caption || editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, caption: e.target.value, description: e.target.value })}
                  placeholder="Enter short caption..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingItem.displayOrder || 1}
                    onChange={(e) => setEditingItem({ ...editingItem, displayOrder: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-sm font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Visibility Status
                  </label>
                  <select
                    value={editingItem.enabled !== false && editingItem.active !== false ? 'published' : 'hidden'}
                    onChange={(e) => setEditingItem({ ...editingItem, enabled: e.target.value === 'published', active: e.target.value === 'published' })}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-sm font-bold text-slate-800"
                  >
                    <option value="published">Published (Visible)</option>
                    <option value="hidden">Hidden (Draft)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-5 py-2.5 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary px-6 py-2.5 text-xs font-bold rounded-2xl shadow-md"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteItem && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl border border-slate-200 font-sans">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-slate-900">Delete Photo?</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Are you sure you want to delete this photo? This will remove the photo from the gallery permanently.
            </p>

            <div className="flex items-center justify-center gap-3 pt-3">
              <button
                onClick={() => setDeleteItem(null)}
                className="px-5 py-2.5 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={saving}
                className="px-6 py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md"
              >
                {saving ? 'Deleting...' : 'Delete Photo'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MULTI-SELECT MEDIA LIBRARY MODAL */}
      <MediaLibraryModal
        isOpen={isMultiMediaModalOpen}
        onClose={() => setIsMultiMediaModalOpen(false)}
        mode="multiple"
        existingUrls={gallery.map((g) => g.imageUrl || g.image).filter(Boolean)}
        initialCategory="gallery"
        onSelectMultiple={(selectedList) => handleSelectExistingMediaList(selectedList)}
      />

      {/* REPLACE SINGLE PHOTO MEDIA LIBRARY MODAL */}
      <MediaLibraryModal
        isOpen={isReplaceMediaModalOpen}
        onClose={() => {
          setIsReplaceMediaModalOpen(false);
          setReplacingItem(null);
        }}
        mode="single"
        existingUrls={gallery.map((g) => g.imageUrl || g.image).filter(Boolean)}
        initialCategory="gallery"
        onSelectSingle={(selectedMedia) => handleReplaceWithExistingMedia(selectedMedia)}
      />
    </div>
  );
};
