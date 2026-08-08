import React, { useState, useEffect } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useDonateUPISettings } from '../../../hooks/useDonateCMSContent';
import { DonateUPISettings } from '../../../types';
import { QrCode, CheckCircle2, AlertCircle, Save, ArrowLeft } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export const AdminDonateUPIManager: React.FC<Props> = ({ onBack }) => {
  const { upiSettings, loading } = useDonateUPISettings();
  const [formData, setFormData] = useState<DonateUPISettings>(upiSettings);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && upiSettings) {
      setFormData(upiSettings);
    }
  }, [loading, upiSettings]);

  // UPI ID Validator
  const validateUPI = (upi: string): boolean => {
    const trimmed = upi.trim();
    if (!trimmed) {
      setValidationError('UPI ID cannot be empty.');
      return false;
    }
    if (!trimmed.includes('@') || trimmed.includes(' ')) {
      setValidationError('Please enter a valid UPI ID (e.g. name@upi or foundation@icici).');
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUpi = formData.upiId.trim();
    if (!validateUPI(cleanUpi)) return;

    setSaving(true);
    try {
      const payload: DonateUPISettings = {
        ...formData,
        upiId: cleanUpi,
        merchantName: formData.merchantName.trim() || 'Ma Gayatri Devi Foundation',
      };

      await setDoc(doc(db, 'donateUPISettings', 'main'), payload, { merge: true });
      await setDoc(doc(db, 'donationSettings', 'main'), { upiId: cleanUpi, merchantName: payload.merchantName }, { merge: true });

      setSuccessMsg('UPI settings updated! Dynamic QR code regenerated.');
      setTimeout(() => setSuccessMsg(null), 3500);
    } catch (err: any) {
      alert(err.message || 'Failed to save UPI Settings');
    } finally {
      setSaving(false);
    }
  };

  const upiUri = `upi://pay?pa=${encodeURIComponent(formData.upiId.trim() || 'magayatridevi@upi')}&pn=${encodeURIComponent(
    formData.merchantName || 'Ma Gayatri Devi Foundation'
  )}&cu=INR`;

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(upiUri)}`;

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-emerald-600" />
            UPI Donation Settings & Dynamic QR
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage your official UPI ID. The QR code automatically regenerates on the public website.
          </p>
        </div>

        <button
          onClick={onBack}
          className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sections
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          {successMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form */}
        <form onSubmit={handleSave} className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              UPI ID (VPA) *
            </label>
            <input
              type="text"
              value={formData.upiId || ''}
              onChange={(e) => {
                setFormData({ ...formData, upiId: e.target.value });
                validateUPI(e.target.value);
              }}
              placeholder="e.g. magayatridevi@upi or 9876543210@paytm"
              className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            {validationError && (
              <p className="text-xs font-bold text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {validationError}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Merchant / Display Name
            </label>
            <input
              type="text"
              value={formData.merchantName || ''}
              onChange={(e) => setFormData({ ...formData, merchantName: e.target.value })}
              placeholder="Ma Gayatri Devi Foundation"
              className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Section Description / Instructions
            </label>
            <textarea
              rows={3}
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
              <input
                type="checkbox"
                checked={formData.enabled !== false}
                onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
              />
              <span>Enable UPI Payment Section</span>
            </label>

            <button
              type="submit"
              disabled={saving || !!validationError}
              className="btn-primary px-8 py-3 text-xs font-bold rounded-2xl shadow-md flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save UPI Settings'}</span>
            </button>
          </div>
        </form>

        {/* Right Live QR Code Preview */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
            LIVE DYNAMIC QR PREVIEW
          </span>

          <div className="w-64 h-64 bg-white p-4 rounded-3xl border-4 border-emerald-500/30 shadow-xl flex items-center justify-center relative">
            <img
              src={qrCodeUrl}
              alt="Live UPI QR Code"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>

          <div className="space-y-1 max-w-xs">
            <p className="text-sm font-black text-slate-900">{formData.merchantName || 'Ma Gayatri Devi Foundation'}</p>
            <p className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {formData.upiId || 'magayatridevi@upi'}
            </p>
            <p className="text-[11px] text-slate-400 pt-1">
              Scanning this QR will open the donor's UPI app with this UPI ID. The donor enters any amount.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
