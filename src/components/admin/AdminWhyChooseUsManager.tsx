import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { ShieldCheck, Save, Sparkles } from 'lucide-react';

export interface WhyChooseUsPillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface WhyChooseUsData {
  badge: string;
  title: string;
  subtitle: string;
  pillars: WhyChooseUsPillar[];
}

const initialWhyChooseUs: WhyChooseUsData = {
  badge: 'WHY TRUST MA GAYATRI DEVI FOUNDATION',
  title: 'Built On Uncompromising Transparency & Direct Impact',
  subtitle: 'We bridge the gap between compassionate donors and real, verifiable ground transformation.',
  pillars: [
    {
      id: '1',
      title: '88%+ Direct Field Allocation',
      description: 'Over 88% of every donated rupee directly funds medicine, saplings, digital kits, and school supplies.',
      iconName: 'Percent',
    },
    {
      id: '2',
      title: '100% Geotagged Auditing',
      description: 'Every medical camp and tree plantation site is geotagged with photos and verified by third-party auditors.',
      iconName: 'MapPin',
    },
    {
      id: '3',
      title: 'Perpetual 80G Tax Exemption',
      description: 'Instant automated tax receipts emailed for every transaction with government registration numbers.',
      iconName: 'Award',
    },
    {
      id: '4',
      title: 'Grassroots Community Ownership',
      description: 'Projects are co-managed by local village panchayats ensuring long-term sustainability and care.',
      iconName: 'Users',
    },
  ],
};

export const AdminWhyChooseUsManager: React.FC = () => {
  const [data, setData] = useState<WhyChooseUsData>(initialWhyChooseUs);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const docRef = doc(db, 'whychooseus', 'main');
    const unsubscribe = onSnapshot(docRef, (snapshot) => {
      if (snapshot.exists()) {
        setData((prev) => ({ ...prev, ...snapshot.data() }));
      }
      setLoading(false);
    }, (err) => {
      console.warn('WhyChooseUs listener error:', err);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handlePillarChange = (index: number, field: keyof WhyChooseUsPillar, val: string) => {
    const copy = [...data.pillars];
    copy[index] = { ...copy[index], [field]: val };
    setData({ ...data, pillars: copy });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'whychooseus', 'main'), data, { merge: true });
      setSuccess('Why Choose Us pillars updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to update data');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          Why Choose Us / Trust Pillars Editor
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage trust pillars, key highlights, and organizational transparency factors.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Trust Pillars...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Badge Title</label>
                <input
                  type="text"
                  value={data.badge}
                  onChange={(e) => setData({ ...data, badge: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Main Heading</label>
                <input
                  type="text"
                  value={data.title}
                  onChange={(e) => setData({ ...data, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Subtitle / Overview</label>
              <input
                type="text"
                value={data.subtitle}
                onChange={(e) => setData({ ...data, subtitle: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.pillars.map((pillar, idx) => (
              <div key={pillar.id || idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full inline-block">
                  Trust Pillar #{idx + 1}
                </span>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Pillar Title *</label>
                  <input
                    type="text"
                    value={pillar.title}
                    onChange={(e) => handlePillarChange(idx, 'title', e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={pillar.description}
                    onChange={(e) => handlePillarChange(idx, 'description', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Why Choose Us Content'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
