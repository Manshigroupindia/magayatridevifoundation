import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { AboutWhyWeExistData, CommitmentPoint } from '../../../types';
import { initialAboutWhyWeExist } from '../../../services/seedData';
import { ImageUploader } from '../../common/ImageUploader';
import { Compass, Save, Sparkles } from 'lucide-react';

export const AdminAboutWhyWeExistManager: React.FC = () => {
  const [data, setData] = useState<AboutWhyWeExistData>(initialAboutWhyWeExist);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutWhyWeExist', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  const handlePointChange = (idx: number, field: keyof CommitmentPoint, val: string) => {
    const copy = [...data.points];
    copy[idx] = { ...copy[idx], [field]: val };
    setData({ ...data, points: copy });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'aboutWhyWeExist', 'main'), data, { merge: true });
      setSuccess('Why We Exist section & commitment points updated successfully!');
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
          <Compass className="w-5 h-5 text-emerald-600" />
          Why We Exist / Our Commitment Editor
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage core headline, narrative description, showcase image, and 3 commitment points (Serve With Compassion, Support Those In Need, & Sustainable Impact).
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Why We Exist...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Section Heading *</label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Commitment Statement *</label>
              <textarea
                rows={4}
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed"
              />
            </div>

            <ImageUploader
              label="Commitment Showcase Photo (Cloudinary)"
              value={data.mainImage}
              onChange={(url) => setData({ ...data, mainImage: url })}
              folder="magayatri-foundation/about"
            />
          </div>

          <h3 className="text-sm font-bold text-slate-900 tracking-wider uppercase">3 Visual Commitment Points</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {data.points.map((pt, idx) => (
              <div key={pt.id || idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full inline-block">
                  Point #{idx + 1}
                </span>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Point Title *</label>
                  <input
                    type="text"
                    value={pt.title}
                    onChange={(e) => handlePointChange(idx, 'title', e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Description *</label>
                  <textarea
                    rows={3}
                    value={pt.description}
                    onChange={(e) => handlePointChange(idx, 'description', e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Icon</label>
                  <select
                    value={pt.iconName}
                    onChange={(e) => handlePointChange(idx, 'iconName', e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs font-medium"
                  >
                    <option value="Heart">Heart (Compassion)</option>
                    <option value="HandHeart">HandHeart (Support)</option>
                    <option value="Sprout">Sprout (Impact)</option>
                    <option value="Sparkles">Sparkles</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Commitment Content'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
