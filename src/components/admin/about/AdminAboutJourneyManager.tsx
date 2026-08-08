import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { AboutJourneyItem } from '../../../types';
import { initialAboutJourney } from '../../../services/seedData';
import { ImageUploader } from '../../common/ImageUploader';
import { Milestone, Save, Sparkles, Plus, Trash2 } from 'lucide-react';

export const AdminAboutJourneyManager: React.FC = () => {
  const [journey, setJourney] = useState<AboutJourneyItem[]>(initialAboutJourney);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutJourney', 'main'), (snap) => {
      if (snap.exists() && snap.data().journey) {
        setJourney(snap.data().journey);
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  const handleChange = (idx: number, field: keyof AboutJourneyItem, val: any) => {
    const copy = [...journey];
    copy[idx] = { ...copy[idx], [field]: val };
    setJourney(copy);
  };

  const handleAdd = () => {
    const newItem: AboutJourneyItem = {
      id: `j-${Date.now()}`,
      title: 'New Milestone',
      description: 'Describe this foundation milestone...',
      date: '',
      displayOrder: journey.length + 1,
    };
    setJourney([...journey, newItem]);
  };

  const handleDelete = (idx: number) => {
    if (window.confirm('Delete this journey milestone?')) {
      setJourney(journey.filter((_, i) => i !== idx));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'aboutJourney', 'main'), { journey }, { merge: true });
      setSuccess('Our Journey vertical timeline updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Milestone className="w-5 h-5 text-emerald-600" />
            Our Journey Timeline Manager
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage vertical timeline milestones (Foundation Established, COVID Relief, Health Initiatives, & Current Outreach).
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Milestone
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Journey Timeline...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {journey.map((item, idx) => (
              <div key={item.id || idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 relative">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
                    Milestone Node #{idx + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400">Order:</span>
                    <input
                      type="number"
                      value={item.displayOrder || idx + 1}
                      onChange={(e) => handleChange(idx, 'displayOrder', Number(e.target.value))}
                      className="w-16 px-2 py-1 border border-slate-200 rounded-lg text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => handleDelete(idx)}
                      className="p-1.5 rounded-xl bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Milestone Title *</label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => handleChange(idx, 'title', e.target.value)}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Optional Date / Period</label>
                    <input
                      type="text"
                      value={item.date || ''}
                      onChange={(e) => handleChange(idx, 'date', e.target.value)}
                      placeholder="e.g. 2021 or COVID Phase"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Description *</label>
                  <textarea
                    rows={3}
                    value={item.description}
                    onChange={(e) => handleChange(idx, 'description', e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed"
                  />
                </div>

                <ImageUploader
                  label="Optional Milestone Showcase Image (Cloudinary)"
                  value={item.image || ''}
                  onChange={(url) => handleChange(idx, 'image', url)}
                  folder="magayatri-foundation/about"
                />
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
              {saving ? 'Saving...' : 'Save Journey Timeline'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
