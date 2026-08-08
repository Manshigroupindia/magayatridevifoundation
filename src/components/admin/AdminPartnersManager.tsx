import React, { useState, useEffect } from 'react';
import { collection, doc, setDoc, deleteDoc, onSnapshot, query } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { PartnerItem } from '../../types';
import { Building2, Plus, Trash2, Edit3, Save, X } from 'lucide-react';

const defaultPartners: PartnerItem[] = [
  { id: '1', name: 'Tata Trusts CSR', category: 'Rural Health', logo: 'TATA TRUSTS' },
  { id: '2', name: 'NABARD India', category: 'Watershed', logo: 'NABARD' },
  { id: '3', name: 'Infosys Foundation', category: 'Digital Classrooms', logo: 'INFOSYS' },
  { id: '4', name: 'HDFC Parivartan', category: 'Women Self Help', logo: 'HDFC BANK' },
  { id: '5', name: 'JSW Foundation', category: 'Afforestation', logo: 'JSW GROUP' },
  { id: '6', name: 'GiveIndia', category: 'Verified NGO', logo: 'GIVE INDIA' },
];

export const AdminPartnersManager: React.FC = () => {
  const [items, setItems] = useState<PartnerItem[]>(defaultPartners);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<Partial<PartnerItem> | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'partners'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as PartnerItem[];
        setItems(list);
      }
      setLoading(false);
    }, (err) => {
      console.warn('Partners listener error:', err);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.name) return;
    setSaving(true);
    try {
      const id = editingItem.id || `ptn-${Date.now()}`;
      const payload: PartnerItem = {
        id,
        name: editingItem.name,
        category: editingItem.category || 'CSR Partner',
        logo: editingItem.logo || editingItem.name.toUpperCase(),
      };
      await setDoc(doc(db, 'partners', id), payload, { merge: true });
      setEditingItem(null);
    } catch (err: any) {
      alert(err.message || 'Failed to save partner');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this partner logo?')) {
      try {
        await deleteDoc(doc(db, 'partners', id));
      } catch (err: any) {
        alert(err.message || 'Failed to delete partner');
      }
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600" />
            CSR & Institutional Partners Manager
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage corporate partners, logos, and impact categories displayed on the website.
          </p>
        </div>

        <button
          onClick={() => setEditingItem({ name: '', category: '', logo: '' })}
          className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Partner
        </button>
      </div>

      {editingItem && (
        <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-300 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              {editingItem.id ? 'Edit Partner' : 'Add New Partner'}
            </h3>
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Partner Name *</label>
              <input
                type="text"
                value={editingItem.name || ''}
                onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value, logo: e.target.value.toUpperCase() })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                placeholder="Tata Trusts CSR"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Logo Text / Brand</label>
              <input
                type="text"
                value={editingItem.logo || ''}
                onChange={(e) => setEditingItem({ ...editingItem, logo: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono uppercase"
                placeholder="TATA TRUSTS"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Category / Tag</label>
              <input
                type="text"
                value={editingItem.category || ''}
                onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                placeholder="Rural Health"
              />
            </div>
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
              {saving ? 'Saving...' : 'Save Partner'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Partners...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col justify-between items-center text-center group">
              <div className="w-full flex justify-end gap-1 mb-2">
                <button
                  onClick={() => setEditingItem(item)}
                  className="p-1 text-slate-400 hover:text-emerald-600"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-1 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <Building2 className="w-6 h-6 text-emerald-600 mb-2" />
              <p className="font-mono font-bold text-xs text-slate-900 uppercase">{item.logo || item.name}</p>
              <p className="text-[10px] text-slate-500 mt-1 font-semibold">{item.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
