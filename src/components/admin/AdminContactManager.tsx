import React, { useState, useEffect } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useContact } from '../../context/ContactContext';
import { useContactMessages } from '../../hooks/useCMSContent';
import { ContactDetails } from '../../types';
import { AdminContactMessagesManager } from './AdminContactMessagesManager';
import { Phone, Save, Sparkles, MapPin, Mail, Globe, MessageSquare, Sliders } from 'lucide-react';

export const AdminContactManager: React.FC = () => {
  const { contact, loading } = useContact();
  const { unreadCount } = useContactMessages();
  const [activeSubTab, setActiveSubTab] = useState<'sync' | 'messages'>('sync');

  const [form, setForm] = useState<ContactDetails>(contact);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (contact) {
      setForm(contact);
    }
  }, [contact]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'contact', 'main'), form, { merge: true });
      setSuccess('Global contact details synced across all public website sections!');
      setTimeout(() => setSuccess(null), 3500);
    } catch (err: any) {
      alert(err.message || 'Failed to update contact details');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Header & Sub Tab Switcher */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('sync')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeSubTab === 'sync'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Sliders className="w-4 h-4" />
            Global Contact Settings Sync
          </button>

          <button
            onClick={() => setActiveSubTab('messages')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeSubTab === 'messages'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Visitor Enquiries
            {unreadCount > 0 && (
              <span className="ml-1 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {activeSubTab === 'messages' ? (
        <AdminContactMessagesManager />
      ) : (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Phone className="w-5 h-5 text-emerald-600" />
              Global Contact Sync CMS
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Single source of truth. Updates here automatically sync across Navbar, Footer, Mobile Menu and Contact page.
            </p>
          </div>

          {success && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              {success}
            </div>
          )}

          {loading ? (
            <div className="p-8 text-center text-slate-500 font-medium">Loading Contact data...</div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Organization Name *</label>
                <input
                  type="text"
                  value={form.organizationName || ''}
                  onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                  placeholder="Ma Gayatri Devi Foundation"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Primary Phone Number *</label>
                  <input
                    type="text"
                    value={form.phone || ''}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Alternate Phone / Landline</label>
                  <input
                    type="text"
                    value={form.altPhone || ''}
                    onChange={(e) => setForm({ ...form, altPhone: e.target.value })}
                    placeholder="+91 11 2345 6789"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Primary Email *</label>
                  <input
                    type="email"
                    value={form.email || ''}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="info@magayatridevifoundation.org"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Donation Email</label>
                  <input
                    type="email"
                    value={form.altEmail || ''}
                    onChange={(e) => setForm({ ...form, altEmail: e.target.value })}
                    placeholder="donations@magayatridevifoundation.org"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Street Address *</label>
                <input
                  type="text"
                  value={form.address || ''}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Sector 4, Civic Center"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    value={form.city || ''}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="New Delhi"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">State</label>
                  <input
                    type="text"
                    value={form.state || ''}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder="Delhi"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">PIN Code</label>
                  <input
                    type="text"
                    value={form.pinCode || ''}
                    onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
                    placeholder="110001"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">WhatsApp Number</label>
                  <input
                    type="text"
                    value={form.whatsapp || ''}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Working Hours</label>
                  <input
                    type="text"
                    value={form.workingHours || ''}
                    onChange={(e) => setForm({ ...form, workingHours: e.target.value })}
                    placeholder="Mon - Sat: 9:00 AM - 7:00 PM IST"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Google Maps Embed / Navigation URL</label>
                <input
                  type="text"
                  value={form.googleMapsUrl || ''}
                  onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })}
                  placeholder="https://maps.google.com/?q=your+location"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">Social Media Profile Links</h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Facebook URL</label>
                    <input
                      type="text"
                      value={form.facebook || ''}
                      onChange={(e) => setForm({ ...form, facebook: e.target.value })}
                      placeholder="https://facebook.com/yourpage"
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Instagram URL</label>
                    <input
                      type="text"
                      value={form.instagram || ''}
                      onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                      placeholder="https://instagram.com/yourhandle"
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      value={form.linkedin || ''}
                      onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                      placeholder="https://linkedin.com/company/yourpage"
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">YouTube URL</label>
                    <input
                      type="text"
                      value={form.youtube || ''}
                      onChange={(e) => setForm({ ...form, youtube: e.target.value })}
                      placeholder="https://youtube.com/@channel"
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Twitter / X URL</label>
                    <input
                      type="text"
                      value={form.twitter || ''}
                      onChange={(e) => setForm({ ...form, twitter: e.target.value })}
                      placeholder="https://x.com/yourhandle"
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Syncing...' : 'Sync Global Contact Info'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
