import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useServicesProcess } from '../../../hooks/useServicesCMSContent';
import { ServicesProcessStep } from '../../../types';
import { Save, ArrowLeft, CheckCircle, ListOrdered, Plus, Trash2 } from 'lucide-react';

interface AdminServicesProcessManagerProps {
  onBack: () => void;
}

export const AdminServicesProcessManager: React.FC<AdminServicesProcessManagerProps> = ({ onBack }) => {
  const { steps } = useServicesProcess();
  const [items, setItems] = useState<ServicesProcessStep[]>(steps);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    setItems(steps);
  }, [steps]);

  const handleStepChange = (index: number, field: keyof ServicesProcessStep, value: any) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const handleAddStep = () => {
    const nextNum = (items.length + 1).toString().padStart(2, '0');
    setItems([
      ...items,
      {
        id: `prc-${Date.now()}`,
        stepNumber: nextNum,
        title: 'New Step',
        description: 'Description of the step...',
        iconName: 'Sparkles',
        displayOrder: items.length + 1,
      },
    ]);
  };

  const handleDeleteStep = (index: number) => {
    if (items.length <= 1) {
      alert('At least one process step is required.');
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
      await setDoc(doc(db, 'servicesProcess', 'main'), { steps: items }, { merge: true });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving Services Process steps:', err);
      alert('Failed to save How We Help steps.');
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
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
              <ListOrdered className="w-3 h-3" />
              Process Timeline
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">How We Help Editor</h2>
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
          How We Help process steps updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-bold text-slate-900 text-base">Process Steps ({items.length})</h3>
            <button
              type="button"
              onClick={handleAddStep}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Step
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((st, idx) => (
              <div key={st.id || idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full uppercase">
                    Step {st.stepNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteStep(idx)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100 transition-colors"
                    title="Delete Step"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      Step Number
                    </label>
                    <input
                      type="text"
                      value={st.stepNumber}
                      onChange={(e) => handleStepChange(idx, 'stepNumber', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-800"
                      placeholder="01"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      Icon Name
                    </label>
                    <select
                      value={st.iconName}
                      onChange={(e) => handleStepChange(idx, 'iconName', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800"
                    >
                      <option value="Search">Search (Identify)</option>
                      <option value="Users">Users (Mobilize)</option>
                      <option value="Gift">Gift (Deliver Support)</option>
                      <option value="TrendingUp">TrendingUp (Impact)</option>
                      <option value="Sparkles">Sparkles (General)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Step Title
                  </label>
                  <input
                    type="text"
                    value={st.title}
                    onChange={(e) => handleStepChange(idx, 'title', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-800"
                    placeholder="e.g. Identify Needs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Step Description
                  </label>
                  <textarea
                    rows={2}
                    value={st.description}
                    onChange={(e) => handleStepChange(idx, 'description', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800"
                    placeholder="Step narrative..."
                    required
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
};
