import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { AboutStatItem } from '../../../types';
import { initialAboutStats } from '../../../services/seedData';
import { BarChart3, Save, Sparkles } from 'lucide-react';

export const AdminAboutImpactManager: React.FC = () => {
  const [stats, setStats] = useState<AboutStatItem[]>(initialAboutStats);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutStats', 'main'), (snap) => {
      if (snap.exists() && snap.data().stats) {
        setStats(snap.data().stats);
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  const handleChange = (idx: number, field: keyof AboutStatItem, val: any) => {
    const copy = [...stats];
    copy[idx] = { ...copy[idx], [field]: val };
    setStats(copy);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'aboutStats', 'main'), { stats }, { merge: true });
      setSuccess('Our Impact statistics updated successfully!');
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
          <BarChart3 className="w-5 h-5 text-emerald-600" />
          Our Impact / Statistics Editor
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage key statistics (4+ Years of Service, 64+ Events & Initiatives, 1754+ People Reached, & 17 Awards).
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Statistics...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <div key={stat.id || idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full">
                    Stat Metric #{idx + 1}
                  </span>
                  <span className="text-xs font-bold text-slate-400">Order: {stat.displayOrder || idx + 1}</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Numeric Value *</label>
                    <input
                      type="number"
                      value={stat.value}
                      onChange={(e) => handleChange(idx, 'value', Number(e.target.value))}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-extrabold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Suffix Symbol</label>
                    <input
                      type="text"
                      value={stat.suffix}
                      onChange={(e) => handleChange(idx, 'suffix', e.target.value)}
                      placeholder="e.g. +"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Metric Label *</label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => handleChange(idx, 'label', e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Icon</label>
                    <select
                      value={stat.iconName}
                      onChange={(e) => handleChange(idx, 'iconName', e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs font-medium"
                    >
                      <option value="Calendar">Calendar (Years)</option>
                      <option value="Award">Award (Events)</option>
                      <option value="Users">Users (People Reached)</option>
                      <option value="Trophy">Trophy (Awards)</option>
                      <option value="Sparkles">Sparkles</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Display Order</label>
                    <input
                      type="number"
                      value={stat.displayOrder || idx + 1}
                      onChange={(e) => handleChange(idx, 'displayOrder', Number(e.target.value))}
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs font-medium"
                    />
                  </div>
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
              {saving ? 'Saving...' : 'Save Statistics'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
