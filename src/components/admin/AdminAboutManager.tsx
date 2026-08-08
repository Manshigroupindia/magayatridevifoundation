import React, { useState, useEffect } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useAboutData } from '../../hooks/useCMSContent';
import { AboutData } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { Info, Save, Sparkles } from 'lucide-react';

export const AdminAboutManager: React.FC = () => {
  const { about, loading } = useAboutData();
  const [form, setForm] = useState<AboutData>(about);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (about) {
      setForm(about);
    }
  }, [about]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'about', 'main'), form, { merge: true });
      setSuccess('About / Who We Are section updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to update About section');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Info className="w-5 h-5 text-emerald-600" />
          Who We Are / About Section CMS
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage the public website About Section headlines, story narrative, and Cloudinary showcase images
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading About section data...</div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Section Tag / Small Label</label>
              <input
                type="text"
                value={form.sectionTag || ''}
                onChange={(e) => setForm({ ...form, sectionTag: e.target.value })}
                placeholder="WHO WE ARE"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Experience Badge Text</label>
              <input
                type="text"
                value={form.experienceYears || ''}
                onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                placeholder="12+ Years"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Main Heading *</label>
            <input
              type="text"
              value={form.title || ''}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Dedicated To Uplifting Lives & Healing Mother Nature"
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Story Narrative / Description *</label>
            <textarea
              value={form.description || ''}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
              required
              placeholder="Ma Gayatri Devi Foundation is a non-profit organization built on values of compassion..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500 leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <ImageUploader
              label="Main Story Image (Cloudinary) *"
              value={form.mainImage || ''}
              onChange={(url) => setForm({ ...form, mainImage: url })}
              folder="magayatri-foundation/about"
            />

            <ImageUploader
              label="Secondary Overlay Image (Cloudinary) *"
              value={form.secondaryImage || ''}
              onChange={(url) => setForm({ ...form, secondaryImage: url })}
              folder="magayatri-foundation/about"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Button Text</label>
              <input
                type="text"
                value={form.buttonText || ''}
                onChange={(e) => setForm({ ...form, buttonText: e.target.value })}
                placeholder="Read Our Story"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Button Link</label>
              <input
                type="text"
                value={form.buttonLink || ''}
                onChange={(e) => setForm({ ...form, buttonLink: e.target.value })}
                placeholder="#mission"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving Changes...' : 'Save About Section'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
