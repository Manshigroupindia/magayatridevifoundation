import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useServicesHero } from '../../../hooks/useServicesCMSContent';
import { ImageUploader } from '../../common/ImageUploader';
import { Save, ArrowLeft, CheckCircle, Sparkles, Layers } from 'lucide-react';

interface AdminServicesHeroManagerProps {
  onBack: () => void;
}

export const AdminServicesHeroManager: React.FC<AdminServicesHeroManagerProps> = ({ onBack }) => {
  const { hero } = useServicesHero();
  const [formData, setFormData] = useState(hero);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    setFormData(hero);
  }, [hero]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      await setDoc(doc(db, 'servicesHero', 'main'), formData, { merge: true });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving Services Hero data:', err);
      alert('Failed to save Services Hero content.');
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
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
              <Layers className="w-3 h-3" />
              Banner Config
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Services Hero Editor</h2>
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
          Services Hero content updated successfully! Real-time changes live.
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Small Badge / Label
            </label>
            <input
              type="text"
              value={formData.badge}
              onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-800"
              placeholder="e.g. OUR SERVICES"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Breadcrumb Text
            </label>
            <input
              type="text"
              value={formData.breadcrumbText}
              onChange={(e) => setFormData({ ...formData, breadcrumbText: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-800"
              placeholder="e.g. Home / Our Services"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Main Heading
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-800"
            placeholder="e.g. Creating Change Through Action"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Hero Description Narrative
          </label>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-800 leading-relaxed"
            placeholder="Enter hero paragraph..."
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Background Image (Cloudinary)
          </label>
          <ImageUploader
            value={formData.bgImage}
            onChange={(url) => setFormData({ ...formData, bgImage: url })}
            folder="services"
          />
        </div>

        {/* Live Preview Box */}
        <div className="pt-4 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
            Live Banner Preview
          </span>
          <div className="relative rounded-3xl overflow-hidden bg-emerald-950 text-white p-8 min-h-[200px] flex flex-col justify-end">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40"
              style={{ backgroundImage: `url(${formData.bgImage})` }}
            />
            <div className="relative z-10 space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-800 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                {formData.badge}
              </span>
              <h3 className="text-2xl font-bold font-display">{formData.title}</h3>
              <p className="text-xs text-emerald-100/90 max-w-xl">{formData.description}</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
