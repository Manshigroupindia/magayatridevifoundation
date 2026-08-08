import React, { useState, useEffect } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { uploadToCloudinary } from '../../../services/cloudinary';
import { ImageUploader } from '../../common/ImageUploader';
import {
  useDonateHero,
  useDonateWhySupport,
  useDonateInstructions,
  useDonateConfirmationConfig,
  useDonateTrust,
  useDonateCTA,
} from '../../../hooks/useDonateCMSContent';
import {
  DonateHeroData,
  DonateWhySupportData,
  DonateInstructionsData,
  DonateConfirmationConfig,
  DonateTrustData,
  DonateCTAData,
} from '../../../types';
import { ArrowLeft, Save, CheckCircle2, Upload, Plus, Trash2 } from 'lucide-react';

interface Props {
  onBack: () => void;
}

// 1. HERO EDITOR
export const AdminDonateHeroManager: React.FC<Props> = ({ onBack }) => {
  const { hero, loading } = useDonateHero();
  const [formData, setFormData] = useState<DonateHeroData>(hero);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && hero) setFormData(hero);
  }, [loading, hero]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadToCloudinary(file);
      setFormData((prev) => ({ ...prev, bgImage: res.secure_url || res.url || '' }));
    } catch (err: any) {
      alert(err.message || 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'donateHero', 'main'), formData, { merge: true });
      setSuccessMsg('Donation Hero updated successfully!');
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: any) {
      alert(err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Donation Hero Editor</h2>
        <button onClick={onBack} className="px-4 py-2 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Sections
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" /> {successMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Small Badge Label</label>
            <input
              type="text"
              value={formData.badge || ''}
              onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Main Heading</label>
            <input
              type="text"
              value={formData.title || ''}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Hero Description</label>
          <textarea
            rows={3}
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-medium"
          />
        </div>

        <div>
          <ImageUploader
            value={formData.bgImage || ''}
            onChange={(url) => setFormData({ ...formData, bgImage: url })}
            label="Background Image"
            category="hero"
            folder="magayatri-foundation/donate"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Primary Button Text</label>
            <input
              type="text"
              value={formData.primaryBtnText || ''}
              onChange={(e) => setFormData({ ...formData, primaryBtnText: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Secondary Button Text</label>
            <input
              type="text"
              value={formData.secondaryBtnText || ''}
              onChange={(e) => setFormData({ ...formData, secondaryBtnText: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button type="submit" disabled={saving} className="btn-primary px-8 py-3 text-xs font-bold rounded-2xl flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Hero Section'}
          </button>
        </div>
      </form>
    </div>
  );
};

// 2. WHY SUPPORT US EDITOR
export const AdminDonateWhySupportManager: React.FC<Props> = ({ onBack }) => {
  const { whySupport, loading } = useDonateWhySupport();
  const [formData, setFormData] = useState<DonateWhySupportData>(whySupport);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && whySupport) setFormData(whySupport);
  }, [loading, whySupport]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadToCloudinary(file);
      setFormData((prev) => ({ ...prev, mainImage: res.secure_url || res.url || '' }));
    } catch (err: any) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handlePointChange = (idx: number, key: string, val: any) => {
    const updated = [...(formData.points || [])];
    updated[idx] = { ...updated[idx], [key]: val };
    setFormData({ ...formData, points: updated });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'donateWhySupport', 'main'), formData, { merge: true });
      setSuccessMsg('Why Support section updated!');
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: any) {
      alert(err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Why Your Support Matters Editor</h2>
        <button onClick={onBack} className="px-4 py-2 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Sections
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" /> {successMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Headline</label>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Narrative Description</label>
          <textarea
            rows={3}
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-medium"
          />
        </div>

        <div>
          <ImageUploader
            value={formData.mainImage || ''}
            onChange={(url) => setFormData({ ...formData, mainImage: url })}
            label="Section Side Photo"
            category="general"
            folder="magayatri-foundation/donate"
          />
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">4 Benefit Points</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formData.points?.map((pt, idx) => (
              <div key={pt.id || idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                <input
                  type="text"
                  value={pt.title || ''}
                  onChange={(e) => handlePointChange(idx, 'title', e.target.value)}
                  placeholder="Benefit Title"
                  className="w-full px-3 py-1.5 rounded-xl border text-xs font-bold"
                />
                <textarea
                  rows={2}
                  value={pt.description || ''}
                  onChange={(e) => handlePointChange(idx, 'description', e.target.value)}
                  placeholder="Description"
                  className="w-full px-3 py-1.5 rounded-xl border text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button type="submit" disabled={saving} className="btn-primary px-8 py-3 text-xs font-bold rounded-2xl flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Section'}
          </button>
        </div>
      </form>
    </div>
  );
};

// 3. HOW TO DONATE INSTRUCTIONS EDITOR
export const AdminDonateInstructionsManager: React.FC<Props> = ({ onBack }) => {
  const { instructions, loading } = useDonateInstructions();
  const [formData, setFormData] = useState<DonateInstructionsData>(instructions);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && instructions) setFormData(instructions);
  }, [loading, instructions]);

  const handleStepChange = (idx: number, key: string, val: any) => {
    const updated = [...(formData.steps || [])];
    updated[idx] = { ...updated[idx], [key]: val };
    setFormData({ ...formData, steps: updated });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'donateInstructions', 'main'), formData, { merge: true });
      alert('Instructions saved!');
    } catch (err: any) {
      alert(err.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Donation Instructions Editor</h2>
        <button onClick={onBack} className="px-4 py-2 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Sections
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Section Title</label>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold"
          />
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">4 Instruction Steps</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formData.steps?.map((step, idx) => (
              <div key={step.id || idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-700">Step {step.stepNumber || idx + 1}</span>
                </div>
                <input
                  type="text"
                  value={step.title || ''}
                  onChange={(e) => handleStepChange(idx, 'title', e.target.value)}
                  placeholder="Step Title"
                  className="w-full px-3 py-1.5 rounded-xl border text-xs font-bold"
                />
                <textarea
                  rows={2}
                  value={step.description || ''}
                  onChange={(e) => handleStepChange(idx, 'description', e.target.value)}
                  placeholder="Step Description"
                  className="w-full px-3 py-1.5 rounded-xl border text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button type="submit" disabled={saving} className="btn-primary px-8 py-3 text-xs font-bold rounded-2xl flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Instructions'}
          </button>
        </div>
      </form>
    </div>
  );
};

// 4. CONFIRMATION CONFIG EDITOR
export const AdminDonateConfirmationConfigManager: React.FC<Props> = ({ onBack }) => {
  const { confirmationConfig, loading } = useDonateConfirmationConfig();
  const [formData, setFormData] = useState<DonateConfirmationConfig>(confirmationConfig);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && confirmationConfig) setFormData(confirmationConfig);
  }, [loading, confirmationConfig]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'donateConfirmationConfig', 'main'), formData, { merge: true });
      alert('Confirmation form config saved!');
    } catch (err: any) {
      alert(err.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Donation Confirmation Form Config</h2>
        <button onClick={onBack} className="px-4 py-2 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Sections
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Form Heading</label>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Form Description</label>
          <textarea
            rows={2}
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-medium"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Success Submission Message</label>
          <textarea
            rows={2}
            value={formData.successMessage || ''}
            onChange={(e) => setFormData({ ...formData, successMessage: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-medium"
          />
        </div>

        <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <input
              type="checkbox"
              checked={formData.enabled !== false}
              onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
              className="w-4 h-4 text-emerald-600 rounded"
            />
            <span>Enable Confirmation Form</span>
          </label>
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <input
              type="checkbox"
              checked={formData.allowScreenshot !== false}
              onChange={(e) => setFormData({ ...formData, allowScreenshot: e.target.checked })}
              className="w-4 h-4 text-emerald-600 rounded"
            />
            <span>Allow Donors to Upload Payment Screenshot</span>
          </label>
        </div>

        <div className="pt-4 flex justify-end">
          <button type="submit" disabled={saving} className="btn-primary px-8 py-3 text-xs font-bold rounded-2xl flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Config'}
          </button>
        </div>
      </form>
    </div>
  );
};

// 5. TRUST SECTION EDITOR
export const AdminDonateTrustManager: React.FC<Props> = ({ onBack }) => {
  const { trust, loading } = useDonateTrust();
  const [formData, setFormData] = useState<DonateTrustData>(trust);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && trust) setFormData(trust);
  }, [loading, trust]);

  const handlePointChange = (idx: number, key: string, val: any) => {
    const updated = [...(formData.points || [])];
    updated[idx] = { ...updated[idx], [key]: val };
    setFormData({ ...formData, points: updated });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'donateTrust', 'main'), formData, { merge: true });
      alert('Trust section saved!');
    } catch (err: any) {
      alert(err.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Trust & Transparency Editor</h2>
        <button onClick={onBack} className="px-4 py-2 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Sections
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Headline</label>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
          <textarea
            rows={2}
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-medium"
          />
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">3 Trust Points</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {formData.points?.map((pt, idx) => (
              <div key={pt.id || idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                <input
                  type="text"
                  value={pt.title || ''}
                  onChange={(e) => handlePointChange(idx, 'title', e.target.value)}
                  placeholder="Trust Point Title"
                  className="w-full px-3 py-1.5 rounded-xl border text-xs font-bold"
                />
                <textarea
                  rows={2}
                  value={pt.description || ''}
                  onChange={(e) => handlePointChange(idx, 'description', e.target.value)}
                  placeholder="Description"
                  className="w-full px-3 py-1.5 rounded-xl border text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button type="submit" disabled={saving} className="btn-primary px-8 py-3 text-xs font-bold rounded-2xl flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Section'}
          </button>
        </div>
      </form>
    </div>
  );
};

// 6. FINAL CTA EDITOR
export const AdminDonateCTAManager: React.FC<Props> = ({ onBack }) => {
  const { cta, loading } = useDonateCTA();
  const [formData, setFormData] = useState<DonateCTAData>(cta);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!loading && cta) setFormData(cta);
  }, [loading, cta]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadToCloudinary(file);
      setFormData((prev) => ({ ...prev, bgImage: res.secure_url || res.url || '' }));
    } catch (err: any) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'donateCTA', 'main'), formData, { merge: true });
      alert('CTA section saved!');
    } catch (err: any) {
      alert(err.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Donation CTA Editor</h2>
        <button onClick={onBack} className="px-4 py-2 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Sections
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Headline</label>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
          <textarea
            rows={2}
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm font-medium"
          />
        </div>

        <div>
          <ImageUploader
            value={formData.bgImage || ''}
            onChange={(url) => setFormData({ ...formData, bgImage: url })}
            label="Background Image"
            category="general"
            folder="magayatri-foundation/donate"
          />
        </div>

        <div className="pt-4 flex justify-end">
          <button type="submit" disabled={saving} className="btn-primary px-8 py-3 text-xs font-bold rounded-2xl flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save CTA Section'}
          </button>
        </div>
      </form>
    </div>
  );
};
