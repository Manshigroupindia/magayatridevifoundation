import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { Target, Save, Sparkles } from 'lucide-react';

export interface MissionData {
  sectionTag: string;
  title: string;
  description: string;
  missionTitle: string;
  missionDesc: string;
  visionTitle: string;
  visionDesc: string;
  valuesTitle: string;
  valuesDesc: string;
}

const initialMission: MissionData = {
  sectionTag: 'MISSION & VISION',
  title: 'Guiding Principles Behind Every Ground Initiative',
  description: 'We believe that true community upliftment requires a dual focus: restoring ecological health and providing dignified healthcare and education to every rural family.',
  missionTitle: 'Our Mission',
  missionDesc: 'To eliminate rural poverty and illiteracy while restoring natural eco-systems through sustainable community-led afforestation, mobile medical outreach, and digital educational tools.',
  visionTitle: 'Our Vision',
  visionDesc: 'A prosperous, green, and equitable India where every child in even the most remote hamlet has access to quality digital education, clean environment, and top-tier healthcare.',
  valuesTitle: 'Core Values',
  valuesDesc: 'Compassion, 100% Financial Transparency, Environmental Integrity, and Unwavering Commitment to Ground Action.',
};

export const AdminMissionManager: React.FC = () => {
  const [data, setData] = useState<MissionData>(initialMission);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const docRef = doc(db, 'mission', 'main');
    const unsubscribe = onSnapshot(docRef, (snapshot) => {
      if (snapshot.exists()) {
        setData((prev) => ({ ...prev, ...snapshot.data() }));
      }
      setLoading(false);
    }, (err) => {
      console.warn('Mission listener error:', err);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'mission', 'main'), data, { merge: true });
      setSuccess('Mission & Vision content updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to update mission data');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Target className="w-5 h-5 text-emerald-600" />
          Mission & Vision Editor
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage foundation mission statements, long-term vision goals, and core values displayed on the homepage.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Mission Data...</div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Section Tag Badge</label>
              <input
                type="text"
                value={data.sectionTag}
                onChange={(e) => setData({ ...data, sectionTag: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Main Heading</label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Section Overview Subtext</label>
            <textarea
              rows={2}
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Mission Box */}
            <div className="space-y-3 bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100">
              <h3 className="font-bold text-sm text-emerald-900">Mission Statement</h3>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Title</label>
                <input
                  type="text"
                  value={data.missionTitle}
                  onChange={(e) => setData({ ...data, missionTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Description</label>
                <textarea
                  rows={4}
                  value={data.missionDesc}
                  onChange={(e) => setData({ ...data, missionDesc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            </div>

            {/* Vision Box */}
            <div className="space-y-3 bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
              <h3 className="font-bold text-sm text-blue-900">Vision Statement</h3>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Title</label>
                <input
                  type="text"
                  value={data.visionTitle}
                  onChange={(e) => setData({ ...data, visionTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Description</label>
                <textarea
                  rows={4}
                  value={data.visionDesc}
                  onChange={(e) => setData({ ...data, visionDesc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            </div>

            {/* Core Values Box */}
            <div className="space-y-3 bg-amber-50/50 p-5 rounded-2xl border border-amber-100">
              <h3 className="font-bold text-sm text-amber-900">Core Values</h3>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Title</label>
                <input
                  type="text"
                  value={data.valuesTitle}
                  onChange={(e) => setData({ ...data, valuesTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Description</label>
                <textarea
                  rows={4}
                  value={data.valuesDesc}
                  onChange={(e) => setData({ ...data, valuesDesc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Mission & Vision'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
