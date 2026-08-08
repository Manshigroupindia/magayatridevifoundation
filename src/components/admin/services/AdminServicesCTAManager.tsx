import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useServicesCTA } from '../../../hooks/useServicesCMSContent';
import { ImageUploader } from '../../common/ImageUploader';
import { Save, ArrowLeft, CheckCircle, Megaphone } from 'lucide-react';

interface AdminServicesCTAManagerProps {
  onBack: () => void;
}

export const AdminServicesCTAManager: React.FC<AdminServicesCTAManagerProps> = ({ onBack }) => {
  const { cta } = useServicesCTA();
  const [formData, setFormData] = useState(cta);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    setFormData(cta);
  }, [cta]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      await setDoc(doc(db, 'servicesCTA', 'main'), formData, { merge: true });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving Services CTA data:', err);
      alert('Failed to save CTA banner content.');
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
              <Megaphone className="w-3 h-3" />
              Bottom Call to Action
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Services CTA Editor</h2>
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
          Services Call to Action updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            CTA Banner Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
            placeholder="e.g. Together, We Can Make A Difference"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            CTA Description
          </label>
          <textarea
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800 leading-relaxed"
            placeholder="Enter CTA message..."
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Primary Button Label
            </label>
            <input
              type="text"
              value={formData.primaryBtnText}
              onChange={(e) => setFormData({ ...formData, primaryBtnText: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
              placeholder="e.g. Donate Now"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Primary Button Link
            </label>
            <input
              type="text"
              value={formData.primaryBtnLink}
              onChange={(e) => setFormData({ ...formData, primaryBtnLink: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
              placeholder="e.g. /#donation"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Secondary Button Label
            </label>
            <input
              type="text"
              value={formData.secondaryBtnText}
              onChange={(e) => setFormData({ ...formData, secondaryBtnText: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
              placeholder="e.g. Contact Us"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Secondary Button Link
            </label>
            <input
              type="text"
              value={formData.secondaryBtnLink}
              onChange={(e) => setFormData({ ...formData, secondaryBtnLink: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
              placeholder="e.g. /#contact"
              required
            />
          </div>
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
      </form>
    </div>
  );
};
