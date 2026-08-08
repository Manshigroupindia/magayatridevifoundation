import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useServicesImpact } from '../../../hooks/useServicesCMSContent';
import { ServicesImpactItem } from '../../../types';
import { Save, ArrowLeft, CheckCircle, BarChart3, Plus, Trash2 } from 'lucide-react';

interface AdminServicesImpactManagerProps {
  onBack: () => void;
}

export const AdminServicesImpactManager: React.FC<AdminServicesImpactManagerProps> = ({ onBack }) => {
  const { stats } = useServicesImpact();
  const [items, setItems] = useState<ServicesImpactItem[]>(stats);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    setItems(stats);
  }, [stats]);

  const handleItemChange = (index: number, field: keyof ServicesImpactItem, value: any) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        id: `simp-${Date.now()}`,
        value: 100,
        suffix: '+',
        label: 'New Statistic',
        iconName: 'Award',
        displayOrder: items.length + 1,
      },
    ]);
  };

  const handleDeleteItem = (index: number) => {
    if (items.length <= 1) {
      alert('At least one impact statistic is required.');
      return;
    }
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      await setDoc(doc(db, 'servicesImpact', 'main'), { stats: items }, { merge: true });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving Services Impact metrics:', err);
      alert('Failed to save Services Impact data.');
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
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
              <BarChart3 className="w-3 h-3" />
              Verified Metrics
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Services Impact Editor</h2>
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

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          Impact statistics updated successfully! Real-time counters updated.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-bold text-slate-900 text-base">Impact Counter Metrics ({items.length})</h3>
            <button
              type="button"
              onClick={handleAddItem}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Metric
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((st, idx) => (
              <div key={st.id || idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4 relative group">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Metric #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteItem(idx)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100 transition-colors"
                    title="Delete Metric"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      Numerical Value
                    </label>
                    <input
                      type="number"
                      value={st.value}
                      onChange={(e) => handleItemChange(idx, 'value', Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-800"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      Suffix Symbol
                    </label>
                    <input
                      type="text"
                      value={st.suffix}
                      onChange={(e) => handleItemChange(idx, 'suffix', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-800"
                      placeholder="e.g. +"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Metric Label
                  </label>
                  <input
                    type="text"
                    value={st.label}
                    onChange={(e) => handleItemChange(idx, 'label', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-800"
                    placeholder="e.g. People Reached"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Icon Name
                  </label>
                  <select
                    value={st.iconName}
                    onChange={(e) => handleItemChange(idx, 'iconName', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800"
                  >
                    <option value="Calendar">Calendar (Years)</option>
                    <option value="Award">Award (Events)</option>
                    <option value="Users">Users (People Reached)</option>
                    <option value="Trophy">Trophy (Awards)</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
};
