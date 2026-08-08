import React, { useState, useEffect } from 'react';
import { collection, doc, setDoc, deleteDoc, onSnapshot, query } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { FAQItem } from '../../types';
import { HelpCircle, Plus, Trash2, Edit3, Save, X } from 'lucide-react';

const defaultFAQs: FAQItem[] = [
  {
    id: '1',
    question: 'Is my donation tax-deductible under Section 80G?',
    answer: 'Yes! Ma Gayatri Devi Foundation is registered under Section 80G of the Indian Income Tax Act. All Indian taxpayers donating to our foundation can claim a 50% tax deduction on their total donated amount.',
    category: 'Donations',
  },
  {
    id: '2',
    question: 'How does the foundation ensure 100% financial transparency?',
    answer: 'We publish audited annual financial balance sheets on our website. Furthermore, every project utilizes geotagged photos and beneficiary verification. Over 88% of all received funds directly reach ground beneficiaries.',
    category: 'Transparency',
  },
  {
    id: '3',
    question: 'Can I volunteer for ground campaigns or remote digital roles?',
    answer: 'Absolutely! We welcome passionate individuals for on-ground health camps, afforestation drives, educational teaching, as well as remote content creation, software development, and design.',
    category: 'Volunteering',
  },
  {
    id: '4',
    question: 'Can corporate entities partner with the foundation for CSR initiatives?',
    answer: 'Yes, we collaborate with corporate entities for CSR projects compliant with Schedule VII of the Companies Act 2013. We provide detailed CSR project proposals and quarterly impact reporting.',
    category: 'General',
  },
];

export const AdminFAQManager: React.FC = () => {
  const [items, setItems] = useState<FAQItem[]>(defaultFAQs);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<Partial<FAQItem> | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'faqs'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as FAQItem[];
        setItems(list);
      }
      setLoading(false);
    }, (err) => {
      console.warn('FAQs listener error:', err);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.question || !editingItem?.answer) return;
    setSaving(true);
    try {
      const id = editingItem.id || `faq-${Date.now()}`;
      const payload: FAQItem = {
        id,
        question: editingItem.question,
        answer: editingItem.answer,
        category: (editingItem.category as any) || 'General',
      };
      await setDoc(doc(db, 'faqs', id), payload, { merge: true });
      setEditingItem(null);
    } catch (err: any) {
      alert(err.message || 'Failed to save FAQ');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this FAQ question?')) {
      try {
        await deleteDoc(doc(db, 'faqs', id));
      } catch (err: any) {
        alert(err.message || 'Failed to delete FAQ');
      }
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            Frequently Asked Questions (FAQ Manager)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage tax exemption info, volunteering, and 100% transparency FAQs displayed on the website.
          </p>
        </div>

        <button
          onClick={() => setEditingItem({ question: '', answer: '', category: 'General' })}
          className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add FAQ Question
        </button>
      </div>

      {editingItem && (
        <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-300 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              {editingItem.id ? 'Edit FAQ' : 'Add New FAQ Question'}
            </h3>
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Question *</label>
            <input
              type="text"
              value={editingItem.question || ''}
              onChange={(e) => setEditingItem({ ...editingItem, question: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              placeholder="Is my donation tax-deductible under Section 80G?"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Category</label>
            <select
              value={editingItem.category || 'General'}
              onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value as any })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium"
            >
              <option value="General">General</option>
              <option value="Donations">Donations</option>
              <option value="Volunteering">Volunteering</option>
              <option value="Transparency">Transparency</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Answer *</label>
            <textarea
              rows={4}
              value={editingItem.answer || ''}
              onChange={(e) => setEditingItem({ ...editingItem, answer: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              placeholder="Enter comprehensive answer..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save FAQ'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading FAQs...</div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex justify-between items-start gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">{item.question}</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-2 border-l-2 border-slate-200">
                  {item.answer}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => setEditingItem(item)}
                  className="p-1.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-1.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
