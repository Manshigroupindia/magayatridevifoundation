import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { ImpactMetric } from '../../types';
import { BarChart3, Save, Sparkles } from 'lucide-react';

const initialMetrics: ImpactMetric[] = [
  {
    id: '1',
    value: 5000,
    suffix: '+',
    label: 'Families Supported',
    iconName: 'Users',
    description: 'Provided food, shelter assistance, and sustainable livelihood guidance.',
  },
  {
    id: '2',
    value: 200,
    suffix: '+',
    label: 'Health Camps',
    iconName: 'Stethoscope',
    description: 'Free medical diagnosis, dental checkups, and prescription distribution.',
  },
  {
    id: '3',
    value: 10000,
    suffix: '+',
    label: 'Students Educated',
    iconName: 'GraduationCap',
    description: 'School supplies, digital learning labs, and merit scholarship grants.',
  },
  {
    id: '4',
    value: 1500,
    suffix: '+',
    label: 'Active Volunteers',
    iconName: 'HeartHandshake',
    description: 'Dedicated individuals driving ground actions across 50+ rural districts.',
  },
];

export const AdminImpactManager: React.FC = () => {
  const [metrics, setMetrics] = useState<ImpactMetric[]>(initialMetrics);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const docRef = doc(db, 'impact', 'main');
    const unsubscribe = onSnapshot(docRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (data.metrics && Array.isArray(data.metrics)) {
          setMetrics(data.metrics);
        }
      }
      setLoading(false);
    }, (err) => {
      console.warn('Impact listener error:', err);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleChange = (index: number, field: keyof ImpactMetric, val: any) => {
    const copy = [...metrics];
    copy[index] = { ...copy[index], [field]: val };
    setMetrics(copy);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'impact', 'main'), { metrics }, { merge: true });
      setSuccess('Impact & statistics counters updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to update impact data');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-emerald-600" />
          Impact & Statistics Counters Editor
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage key numbers displayed on the homepage counter bar. Changes instantly update CountUp metrics on the public site.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Impact Data...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {metrics.map((metric, idx) => (
              <div key={metric.id || idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                    Metric Card #{idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">Icon: {metric.iconName}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Counter Value *</label>
                    <input
                      type="number"
                      value={metric.value}
                      onChange={(e) => handleChange(idx, 'value', Number(e.target.value))}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Suffix (e.g. +)</label>
                    <input
                      type="text"
                      value={metric.suffix}
                      onChange={(e) => handleChange(idx, 'suffix', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Metric Title / Label *</label>
                  <input
                    type="text"
                    value={metric.label}
                    onChange={(e) => handleChange(idx, 'label', e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={metric.description}
                    onChange={(e) => handleChange(idx, 'description', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Impact Counters'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
