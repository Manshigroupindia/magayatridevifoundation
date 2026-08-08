import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useEventsImpact } from '../../../hooks/useEventsCMSContent';
import { ImpactMetric } from '../../../types';
import { Save, ArrowLeft, CheckCircle, BarChart3, Info } from 'lucide-react';

interface AdminEventsImpactManagerProps {
  onBack: () => void;
}

export const AdminEventsImpactManager: React.FC<AdminEventsImpactManagerProps> = ({ onBack }) => {
  const { stats } = useEventsImpact();
  const [formData, setFormData] = useState<ImpactMetric[]>(stats);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    setFormData(stats);
  }, [stats]);

  const handleChange = (index: number, field: keyof ImpactMetric, value: any) => {
    const updated = [...formData];
    updated[index] = { ...updated[index], [field]: value };
    setFormData(updated);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      // Save to centralized aboutStats/main doc so ALL pages update synchronously!
      await setDoc(doc(db, 'aboutStats', 'main'), { stats: formData }, { merge: true });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving central impact stats:', err);
      alert('Failed to save impact statistics.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-2xl bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-colors"
            title="Back to Section Selector"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
              <BarChart3 className="w-3 h-3 text-amber-600" />
              Centralized Statistics
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Events Impact / Statistics</h2>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary px-6 py-2.5 text-sm font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200/80 text-blue-900 text-xs sm:text-sm font-medium flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Single Source of Truth:</span> Updating these statistics updates the impact counters across the <strong>Events</strong>, <strong>About Us</strong>, <strong>Services</strong>, and <strong>Home</strong> pages synchronously.
        </div>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          Centralized Impact Statistics updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {formData.map((st, idx) => (
            <div key={st.id || idx} className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Metric #{idx + 1}
                </span>
                <span className="text-lg font-black text-amber-600 font-display">
                  {st.value}{st.suffix}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Number Value
                  </label>
                  <input
                    type="number"
                    value={st.value}
                    onChange={(e) => handleChange(idx, 'value', Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-extrabold text-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Suffix (e.g. +)
                  </label>
                  <input
                    type="text"
                    value={st.suffix}
                    onChange={(e) => handleChange(idx, 'suffix', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-bold text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Metric Label / Title
                </label>
                <input
                  type="text"
                  value={st.label}
                  onChange={(e) => handleChange(idx, 'label', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-bold text-slate-900"
                  required
                />
              </div>
            </div>
          ))}
        </div>
      </form>
    </div>
  );
};
