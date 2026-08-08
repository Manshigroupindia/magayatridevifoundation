import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { AboutHeroData } from '../../../types';
import { ImageUploader } from '../../common/ImageUploader';
import { Layers, Save, Sparkles } from 'lucide-react';

const initial: AboutHeroData = {
  badge: 'ABOUT US',
  title: 'Together For A Better Tomorrow',
  description: 'Learn about Ma Gayatri Devi Foundation, our journey, our people and our commitment towards creating positive social change.',
  bgImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop',
  breadcrumbText: 'Home / About Us',
};

export const AdminAboutHeroManager: React.FC = () => {
  const [data, setData] = useState<AboutHeroData>(initial);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutHero', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'aboutHero', 'main'), data, { merge: true });
      setSuccess('About Hero section updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-emerald-600" />
          About Hero Section Editor
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage the inner page hero banner badge, main headline, narrative description, background photo, and breadcrumbs.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading About Hero...</div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Small Label Badge</label>
              <input
                type="text"
                value={data.badge}
                onChange={(e) => setData({ ...data, badge: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Breadcrumb Text</label>
              <input
                type="text"
                value={data.breadcrumbText}
                onChange={(e) => setData({ ...data, breadcrumbText: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Main Heading *</label>
            <input
              type="text"
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Description *</label>
            <textarea
              rows={3}
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed"
            />
          </div>

          <ImageUploader
            label="Hero Background Photo (Cloudinary)"
            value={data.bgImage}
            onChange={(url) => setData({ ...data, bgImage: url })}
            folder="magayatri-foundation/about"
          />

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save About Hero'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
