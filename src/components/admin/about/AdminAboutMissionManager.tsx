import React, { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { AboutMissionData, MissionCardItem } from '../../../types';
import { Target, Save, Sparkles, Plus, Trash2 } from 'lucide-react';

const initial: AboutMissionData = {
  title: 'Our Mission',
  description: 'Our mission is to serve communities with compassion, responsibility and dedication by supporting healthcare, education, humanitarian assistance and community development.',
  cards: [
    {
      id: 'm1',
      title: 'Healthcare Support',
      description: 'Providing essential medical care, diagnostic camps, and medicine kits to under-served rural families.',
      iconName: 'Stethoscope',
    },
    {
      id: 'm2',
      title: 'Education & Awareness',
      description: 'Empowering children with digital learning tools, books, and scholarship programs for equal opportunity.',
      iconName: 'GraduationCap',
    },
    {
      id: 'm3',
      title: 'Humanitarian Assistance',
      description: 'Delivering emergency relief supplies, food rations, and disaster rehabilitation to vulnerable hamlets.',
      iconName: 'HeartHandshake',
    },
    {
      id: 'm4',
      title: 'Community Development',
      description: 'Fostering village self-reliance through sustainable tree plantation drives and local livelihood support.',
      iconName: 'Users',
    },
  ],
};

export const AdminAboutMissionManager: React.FC = () => {
  const [data, setData] = useState<AboutMissionData>(initial);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutMission', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  const handleCardChange = (idx: number, field: keyof MissionCardItem, val: string) => {
    const copy = [...data.cards];
    copy[idx] = { ...copy[idx], [field]: val };
    setData({ ...data, cards: copy });
  };

  const handleAddCard = () => {
    const newCard: MissionCardItem = {
      id: `mc-${Date.now()}`,
      title: 'New Mission Pillar',
      description: 'Enter mission pillar description...',
      iconName: 'Sparkles',
    };
    setData({ ...data, cards: [...data.cards, newCard] });
  };

  const handleDeleteCard = (idx: number) => {
    if (window.confirm('Delete this mission card?')) {
      const copy = data.cards.filter((_, i) => i !== idx);
      setData({ ...data, cards: copy });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'aboutMission', 'main'), data, { merge: true });
      setSuccess('Our Mission section & cards updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-600" />
            Our Mission Editor
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage main mission statement and mission cards (Healthcare Support, Education, Humanitarian Assistance, & Community Development).
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddCard}
          className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Mission Card
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Our Mission...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Section Heading *</label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Mission Statement Overview *</label>
              <textarea
                rows={3}
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.cards.map((card, idx) => (
              <div key={card.id || idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 relative">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                    Mission Card #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteCard(idx)}
                    className="p-1.5 rounded-xl bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Card Title *</label>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => handleCardChange(idx, 'title', e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Description *</label>
                  <textarea
                    rows={3}
                    value={card.description}
                    onChange={(e) => handleCardChange(idx, 'description', e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Icon Identifier</label>
                  <select
                    value={card.iconName}
                    onChange={(e) => handleCardChange(idx, 'iconName', e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs font-medium"
                  >
                    <option value="Stethoscope">Stethoscope (Healthcare)</option>
                    <option value="GraduationCap">GraduationCap (Education)</option>
                    <option value="HeartHandshake">HeartHandshake (Relief)</option>
                    <option value="Users">Users (Community)</option>
                    <option value="Sparkles">Sparkles (General)</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Our Mission'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
