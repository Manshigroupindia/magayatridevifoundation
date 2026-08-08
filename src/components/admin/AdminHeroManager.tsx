import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useHeroSlides } from '../../hooks/useCMSContent';
import { HeroSlide } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { Plus, Edit2, Trash2, Eye, EyeOff, Layers, Check, X } from 'lucide-react';

export const AdminHeroManager: React.FC = () => {
  const { slides, loading } = useHeroSlides(false);
  const [editingSlide, setEditingSlide] = useState<Partial<HeroSlide> | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleOpenAdd = () => {
    setEditingSlide({
      id: `hero-${Date.now()}`,
      title: '',
      subtitle: '',
      tagline: '',
      bgImage: '',
      primaryCtaText: 'Donate Now',
      primaryCtaLink: '#donation',
      secondaryCtaText: 'Discover More',
      secondaryCtaLink: '#about',
      active: true,
      displayOrder: slides.length + 1,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide || !editingSlide.id || !editingSlide.title || !editingSlide.bgImage) {
      alert('Please fill out the title and upload a background image.');
      return;
    }

    setSaving(true);
    try {
      await setDoc(doc(db, 'heroSlides', String(editingSlide.id)), editingSlide, { merge: true });
      setEditingSlide(null);
    } catch (err: any) {
      alert(err.message || 'Failed to save Hero slide');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (slide: HeroSlide) => {
    try {
      await setDoc(
        doc(db, 'heroSlides', String(slide.id)),
        { active: slide.active === false ? true : false },
        { merge: true }
      );
    } catch (err: any) {
      alert(err.message || 'Failed to update slide status');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteDoc(doc(db, 'heroSlides', deleteId));
      setDeleteId(null);
    } catch (err: any) {
      alert(err.message || 'Failed to delete slide');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-600" />
            Hero Slider Management
          </h2>
          <p className="text-xs text-slate-500 mt-1">Manage public homepage background slides, headlines and CTA buttons</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add New Slide
        </button>
      </div>

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Hero slides...</div>
      ) : slides.length === 0 ? (
        <div className="p-8 bg-slate-50 border border-dashed rounded-3xl text-center text-slate-500">
          No hero slides found. Click "Add New Slide" above to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {slides.map((slide) => (
            <div key={slide.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div className="relative h-48 bg-slate-950 overflow-hidden group">
                <img src={slide.bgImage} alt={slide.title} className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald-900/90 text-emerald-200 text-xs font-bold border border-emerald-500/30">
                  {slide.tagline || 'Hero Banner'}
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${slide.active !== false ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                    {slide.active !== false ? 'Active' : 'Disabled'}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-white font-bold text-lg leading-tight line-clamp-1">{slide.title}</h3>
                </div>
              </div>

              <div className="p-5 space-y-3 flex-grow">
                <p className="text-xs text-slate-600 line-clamp-2">{slide.subtitle}</p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span className="font-semibold text-slate-700">Primary:</span> {slide.primaryCtaText} ({slide.primaryCtaLink || '#'})
                </div>
              </div>

              <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Order: {slide.displayOrder || 1}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(slide)}
                    className={`p-2 rounded-xl text-xs font-bold transition-colors ${
                      slide.active !== false ? 'bg-amber-100 text-amber-800 hover:bg-amber-200' : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                    }`}
                    title={slide.active !== false ? 'Disable Slide' : 'Enable Slide'}
                  >
                    {slide.active !== false ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => setEditingSlide(slide)}
                    className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                    title="Edit Slide"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setDeleteId(String(slide.id))}
                    className="p-2 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                    title="Delete Slide"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Slide Modal */}
      {editingSlide && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingSlide.id && slides.some((s) => String(s.id) === String(editingSlide.id)) ? 'Edit Hero Slide' : 'Add New Hero Slide'}
              </h3>
              <button onClick={() => setEditingSlide(null)} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Tagline / Small Badge</label>
                <input
                  type="text"
                  value={editingSlide.tagline || ''}
                  onChange={(e) => setEditingSlide({ ...editingSlide, tagline: e.target.value })}
                  placeholder="e.g. Empowering Nature & Humanity"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Main Heading (Title) *</label>
                <input
                  type="text"
                  value={editingSlide.title || ''}
                  onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                  placeholder="e.g. Together We Can Build A Better Tomorrow"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Subtitle / Description</label>
                <textarea
                  value={editingSlide.subtitle || ''}
                  onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                  rows={3}
                  placeholder="Fostering education, healthcare, and sustainable communities..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <ImageUploader
                label="Background Hero Image (Cloudinary) *"
                value={editingSlide.bgImage || ''}
                onChange={(url) => setEditingSlide({ ...editingSlide, bgImage: url })}
                folder="magayatri-foundation/hero"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Primary Button Text</label>
                  <input
                    type="text"
                    value={editingSlide.primaryCtaText || ''}
                    onChange={(e) => setEditingSlide({ ...editingSlide, primaryCtaText: e.target.value })}
                    placeholder="Donate Now"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Primary Button Link</label>
                  <input
                    type="text"
                    value={editingSlide.primaryCtaLink || ''}
                    onChange={(e) => setEditingSlide({ ...editingSlide, primaryCtaLink: e.target.value })}
                    placeholder="#donation"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Secondary Button Text</label>
                  <input
                    type="text"
                    value={editingSlide.secondaryCtaText || ''}
                    onChange={(e) => setEditingSlide({ ...editingSlide, secondaryCtaText: e.target.value })}
                    placeholder="Discover More"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Secondary Button Link</label>
                  <input
                    type="text"
                    value={editingSlide.secondaryCtaLink || ''}
                    onChange={(e) => setEditingSlide({ ...editingSlide, secondaryCtaLink: e.target.value })}
                    placeholder="#about"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={editingSlide.displayOrder || 1}
                    onChange={(e) => setEditingSlide({ ...editingSlide, displayOrder: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Status</label>
                  <select
                    value={editingSlide.active !== false ? 'active' : 'inactive'}
                    onChange={(e) => setEditingSlide({ ...editingSlide, active: e.target.value === 'active' })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  >
                    <option value="active">Active (Visible)</option>
                    <option value="inactive">Inactive (Hidden)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingSlide(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 text-sm hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Slide'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Delete Hero Slide?</h3>
            <p className="text-xs text-slate-500">Are you sure you want to delete this hero slide? This action cannot be undone.</p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button onClick={() => setDeleteId(null)} className="px-5 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 text-sm">
                Cancel
              </button>
              <button onClick={handleDelete} className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
