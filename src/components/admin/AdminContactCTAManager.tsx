import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { Mail, Save, Sparkles, ExternalLink } from 'lucide-react';

export interface ContactCTAData {
  badge: string;
  title: string;
  description: string;
  formTitle: string;
  formSubtitle: string;
}

const initialCTA: ContactCTAData = {
  badge: 'GET IN TOUCH',
  title: 'Connect With Our Team & Volunteer Community',
  description: 'Have questions about our initiatives, corporate partnerships, or volunteering? Reach out to us anytime.',
  formTitle: 'Send Us A Message',
  formSubtitle: 'Fill out the form below and our team will get back to you within 24 hours.',
};

export const AdminContactCTAManager: React.FC = () => {
  const [data, setData] = useState<ContactCTAData>(initialCTA);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const docRef = doc(db, 'contactcta', 'main');
    const unsubscribe = onSnapshot(docRef, (snapshot) => {
      if (snapshot.exists()) {
        setData((prev) => ({ ...prev, ...snapshot.data() }));
      }
      setLoading(false);
    }, (err) => {
      console.warn('ContactCTA listener error:', err);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'contactcta', 'main'), data, { merge: true });
      setSuccess('Contact section CTA banner text updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to update CTA data');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Mail className="w-5 h-5 text-emerald-600" />
          Contact CTA Section Editor
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage headings, subtext, and form intro text displayed on the homepage contact section.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Contact CTA...</div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Badge Tag</label>
              <input
                type="text"
                value={data.badge}
                onChange={(e) => setData({ ...data, badge: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Section Title</label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Section Overview Subtext</label>
            <textarea
              rows={2}
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Form Heading</label>
              <input
                type="text"
                value={data.formTitle}
                onChange={(e) => setData({ ...data, formTitle: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Form Subtitle</label>
              <input
                type="text"
                value={data.formSubtitle}
                onChange={(e) => setData({ ...data, formSubtitle: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-2">
            <span>Contact phone, email, and address info is synchronized via <strong>Global Contact Sync</strong>.</span>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Contact CTA Content'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
