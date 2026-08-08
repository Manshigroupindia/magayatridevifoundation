import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { AboutWhoWeAreData } from '../../../types';
import { ImageUploader } from '../../common/ImageUploader';
import { Info, Save, Sparkles } from 'lucide-react';

const initial: AboutWhoWeAreData = {
  badge: 'WHO WE ARE',
  title: 'Ma Gayatri Devi Foundation',
  description: 'Our Trust Ma Gayatri Devi Foundation is registered under the Societies Registration Act, 1860.\n\nWe believe that no government or any one person can develop a country alone. Every citizen should contribute positively towards building a stronger and better nation.\n\nDuring the COVID-19 pandemic, our Trust worked tirelessly to support vulnerable communities. As the virus spread across India and affected countless lives, we focused on helping those who needed support the most.\n\nOur efforts included supporting healthcare facilities, spreading awareness, and providing essential supplies such as medicines, hygiene kits and PPE. We believe that without the right support, India\'s most vulnerable communities can continue to be affected the hardest.',
  mainImage: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop',
  secondaryImage: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=600&auto=format&fit=crop',
  buttonText: 'Read More / Our Mission',
  buttonLink: '#mission',
};

export const AdminAboutWhoWeAreManager: React.FC = () => {
  const [data, setData] = useState<AboutWhoWeAreData>(initial);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutWhoWeAre', 'main'), (snap) => {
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
      await setDoc(doc(db, 'aboutWhoWeAre', 'main'), data, { merge: true });
      setSuccess('Who We Are section updated successfully!');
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
          <Info className="w-5 h-5 text-emerald-600" />
          Who We Are Section Editor
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage foundation society registration, COVID-19 pandemic story narrative, showcase photos, and action buttons.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Who We Are...</div>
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
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Main Heading</label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Detailed Story & COVID-19 Relief Narrative *</label>
            <textarea
              rows={8}
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Button Label</label>
              <input
                type="text"
                value={data.buttonText}
                onChange={(e) => setData({ ...data, buttonText: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Button Target Link</label>
              <input
                type="text"
                value={data.buttonLink}
                onChange={(e) => setData({ ...data, buttonLink: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ImageUploader
              label="Main NGO Showcase Photo (Cloudinary)"
              value={data.mainImage}
              onChange={(url) => setData({ ...data, mainImage: url })}
              folder="magayatri-foundation/about"
            />

            <ImageUploader
              label="Secondary Supporting Photo (Cloudinary)"
              value={data.secondaryImage || ''}
              onChange={(url) => setData({ ...data, secondaryImage: url })}
              folder="magayatri-foundation/about"
            />
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Who We Are Content'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
