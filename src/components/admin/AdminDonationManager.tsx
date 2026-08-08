import React, { useState, useEffect } from 'react';
import { doc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useDonationSettings, useDonationSubmissions } from '../../hooks/useCMSContent';
import { DonationSettings, DonationSubmission } from '../../types';
import { UpiQRCode } from '../common/UpiQRCode';
import { Heart, Save, QrCode, Search, CheckCircle, Clock, FileText, Sparkles } from 'lucide-react';

export const AdminDonationManager: React.FC = () => {
  const { donationSettings, loading } = useDonationSettings();
  const { submissions, loading: loadingSubmissions } = useDonationSubmissions();

  const [settingsForm, setSettingsForm] = useState<DonationSettings>(donationSettings);
  const [savingSettings, setSavingSettings] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'verified'>('all');
  const [selectedSubmission, setSelectedSubmission] = useState<DonationSubmission | null>(null);

  useEffect(() => {
    if (donationSettings) {
      setSettingsForm(donationSettings);
    }
  }, [donationSettings]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSaveSuccess(null);
    try {
      await setDoc(doc(db, 'donationSettings', 'main'), settingsForm, { merge: true });
      setSaveSuccess('Donation & UPI configurations saved successfully! QR code updated.');
    } catch (err: any) {
      alert(err.message || 'Failed to update donation settings');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleUpdateStatus = async (subId: string, status: 'pending' | 'verified') => {
    try {
      await updateDoc(doc(db, 'donationSubmissions', subId), { status });
      if (selectedSubmission && selectedSubmission.id === subId) {
        setSelectedSubmission({ ...selectedSubmission, status });
      }
    } catch (err: any) {
      alert(err.message || 'Failed to update submission status');
    }
  };

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesSearch =
      sub.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.utrNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.mobileNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Heart className="w-5 h-5 text-emerald-600" />
          Donations & Payment CMS
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage UPI ID, Merchant Name, Auto QR code, Bank details and review donor UTR submissions
        </p>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {saveSuccess}
        </div>
      )}

      {/* Grid: Settings & Live QR Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Form */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <QrCode className="w-4 h-4 text-emerald-600" />
            UPI & Bank Configuration
          </h3>

          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">UPI ID *</label>
                <input
                  type="text"
                  value={settingsForm.upiId || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, upiId: e.target.value })}
                  placeholder="magayatridevi@upi"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono font-bold text-emerald-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Merchant / Account Name *</label>
                <input
                  type="text"
                  value={settingsForm.merchantName || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, merchantName: e.target.value })}
                  placeholder="Ma Gayatri Devi Foundation"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Donation Description</label>
              <textarea
                value={settingsForm.description || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, description: e.target.value })}
                rows={2}
                placeholder="Donate directly via UPI or Bank Transfer to receive your 80G tax receipt..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Bank Transfer Details */}
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">Bank Wire Details (Optional)</h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={settingsForm.bankName || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, bankName: e.target.value })}
                    placeholder="State Bank of India"
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Account Holder Name</label>
                  <input
                    type="text"
                    value={settingsForm.accountHolder || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, accountHolder: e.target.value })}
                    placeholder="Ma Gayatri Devi Foundation"
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Account Number</label>
                  <input
                    type="text"
                    value={settingsForm.accountNumber || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, accountNumber: e.target.value })}
                    placeholder="394857102948"
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">IFSC Code</label>
                  <input
                    type="text"
                    value={settingsForm.ifscCode || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, ifscCode: e.target.value })}
                    placeholder="SBIN0001234"
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm font-mono uppercase"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={savingSettings}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {savingSettings ? 'Saving...' : 'Save Payment Settings'}
              </button>
            </div>
          </form>
        </div>

        {/* Dynamic Vector QR Code Preview Box */}
        <div className="bg-slate-900 rounded-3xl p-6 text-white border border-slate-800 shadow-sm flex flex-col items-center justify-between text-center">
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-900/80 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              Realtime QR Code
            </span>
            <h4 className="text-lg font-bold mt-2">Dynamic UPI QR Code</h4>
            <p className="text-xs text-slate-400 mt-1">Automatically generated from saved UPI ID</p>
          </div>

          <div className="my-6">
            <UpiQRCode upiId={settingsForm.upiId || 'magayatridevi@upi'} merchantName={settingsForm.merchantName} size={180} />
          </div>

          <div className="w-full bg-slate-950 p-3 rounded-2xl border border-slate-800 text-xs font-mono text-emerald-400 truncate">
            {settingsForm.upiId || 'magayatridevi@upi'}
          </div>
        </div>
      </div>

      {/* Donor Confirmation Submissions Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              Donor Confirmation Submissions
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Audit transaction UTR numbers submitted by website donors</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search donor name or UTR..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
              {(['all', 'pending', 'verified'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                    statusFilter === st ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loadingSubmissions ? (
          <div className="p-8 text-center text-slate-500 font-medium">Loading donor submissions...</div>
        ) : filteredSubmissions.length === 0 ? (
          <div className="p-8 bg-slate-50 border border-dashed rounded-3xl text-center text-slate-500">
            No donation confirmation records found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Donor Name</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">UTR / Transaction #</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {filteredSubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-900">{sub.fullName}</p>
                      <p className="text-[10px] text-slate-400">{sub.city}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p>{sub.mobileNumber}</p>
                      <p className="text-[10px] text-slate-500">{sub.email}</p>
                    </td>
                    <td className="py-3 px-4 font-bold text-emerald-800">₹{sub.amount}</td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-700">{sub.utrNumber}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          sub.status === 'verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {sub.status === 'verified' ? <CheckCircle className="w-3 h-3 text-emerald-600" /> : <Clock className="w-3 h-3 text-amber-600" />}
                        <span className="capitalize">{sub.status}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {sub.status === 'pending' ? (
                          <button
                            onClick={() => handleUpdateStatus(sub.id, 'verified')}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]"
                          >
                            Verify 80G
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUpdateStatus(sub.id, 'pending')}
                            className="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-[11px]"
                          >
                            Mark Pending
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
