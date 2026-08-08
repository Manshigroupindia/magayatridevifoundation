import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useServicesCommitment } from '../../../hooks/useServicesCMSContent';
import { CommitmentPoint } from '../../../types';
import { ImageUploader } from '../../common/ImageUploader';
import { Save, ArrowLeft, CheckCircle, Compass, Plus, Trash2 } from 'lucide-react';

interface AdminServicesCommitmentManagerProps {
  onBack: () => void;
}

export const AdminServicesCommitmentManager: React.FC<AdminServicesCommitmentManagerProps> = ({ onBack }) => {
  const { commitment } = useServicesCommitment();
  const [formData, setFormData] = useState(commitment);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    setFormData(commitment);
  }, [commitment]);

  const handlePointChange = (index: number, field: keyof CommitmentPoint, value: string) => {
    const updatedPoints = [...formData.points];
    updatedPoints[index] = { ...updatedPoints[index], [field]: value };
    setFormData({ ...formData, points: updatedPoints });
  };

  const handleAddPoint = () => {
    setFormData({
      ...formData,
      points: [
        ...formData.points,
        {
          id: `scp-${Date.now()}`,
          title: 'New Principle',
          description: 'Description of principle...',
          iconName: 'Heart',
        },
      ],
    });
  };

  const handleDeletePoint = (index: number) => {
    if (formData.points.length <= 1) {
      alert('At least one commitment point is required.');
      return;
    }
    const updated = formData.points.filter((_, i) => i !== index);
    setFormData({ ...formData, points: updated });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      await setDoc(doc(db, 'servicesCommitment', 'main'), formData, { merge: true });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving Services Commitment data:', err);
      alert('Failed to save Commitment section content.');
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
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-700 bg-cyan-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
              <Compass className="w-3 h-3" />
              Core Pledge
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Our Commitment Editor</h2>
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
          Our Commitment section updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Section Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
              placeholder="e.g. Our Commitment"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Commitment Narrative
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800 leading-relaxed"
              placeholder="Enter core commitment statement..."
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Background Banner Image (Cloudinary)
            </label>
            <ImageUploader
              value={formData.bgImage}
              onChange={(url) => setFormData({ ...formData, bgImage: url })}
              folder="services"
            />
          </div>
        </div>

        {/* Commitment Points List */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-bold text-slate-900 text-base">Key Highlights / Principles ({formData.points.length})</h3>
            <button
              type="button"
              onClick={handleAddPoint}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Highlight
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {formData.points.map((pt, idx) => (
              <div key={pt.id || idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Highlight #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => handleDeletePoint(idx)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100 transition-colors"
                    title="Delete Point"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    value={pt.title}
                    onChange={(e) => handlePointChange(idx, 'title', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-800"
                    placeholder="e.g. Compassionate Service"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={pt.description}
                    onChange={(e) => handlePointChange(idx, 'description', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800"
                    placeholder="Highlight explanation..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Icon Name
                  </label>
                  <select
                    value={pt.iconName}
                    onChange={(e) => handlePointChange(idx, 'iconName', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800"
                  >
                    <option value="Heart">Heart (Compassion)</option>
                    <option value="Users">Users (Inclusive)</option>
                    <option value="Sprout">Sprout (Impact)</option>
                    <option value="ShieldCheck">ShieldCheck (Integrity)</option>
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
