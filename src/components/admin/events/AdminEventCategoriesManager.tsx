import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useEventCategories } from '../../../hooks/useEventsCMSContent';
import { EventCategoryItem } from '../../../types';
import {
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  ArrowLeft,
  Tag,
  CheckCircle,
  X,
  Eye,
  EyeOff,
} from 'lucide-react';

interface AdminEventCategoriesManagerProps {
  onBack: () => void;
}

export const AdminEventCategoriesManager: React.FC<AdminEventCategoriesManagerProps> = ({ onBack }) => {
  const { categories } = useEventCategories();
  const [editingItem, setEditingItem] = useState<Partial<EventCategoryItem> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleStartAdd = () => {
    setIsNew(true);
    setEditingItem({
      id: `cat-${Date.now()}`,
      name: '',
      description: '',
      iconName: 'Apple',
      displayOrder: categories.length + 1,
      active: true,
    });
  };

  const handleStartEdit = (cat: EventCategoryItem) => {
    setIsNew(false);
    setEditingItem({ ...cat });
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this event category? Events in this category will remain, but the category listing will be removed.')) {
      try {
        await deleteDoc(doc(db, 'eventCategories', id));
      } catch (err) {
        console.error('Error deleting category:', err);
      }
    }
  };

  const handleToggleActive = async (cat: EventCategoryItem) => {
    try {
      await setDoc(doc(db, 'eventCategories', cat.id), { active: cat.active === false ? true : false }, { merge: true });
    } catch (err) {
      console.error('Error toggling category active status:', err);
    }
  };

  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= categories.length) return;

    const catA = categories[index];
    const catB = categories[targetIndex];

    try {
      await setDoc(doc(db, 'eventCategories', catA.id), { displayOrder: catB.displayOrder || targetIndex + 1 }, { merge: true });
      await setDoc(doc(db, 'eventCategories', catB.id), { displayOrder: catA.displayOrder || index + 1 }, { merge: true });
    } catch (err) {
      console.error('Error reordering categories:', err);
    }
  };

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.name) {
      alert('Category Name is required.');
      return;
    }

    setSaving(true);
    setSuccess(false);

    const docId = editingItem.id || `cat-${Date.now()}`;
    const payload: EventCategoryItem = {
      id: docId,
      name: editingItem.name,
      description: editingItem.description || '',
      iconName: editingItem.iconName || 'Apple',
      displayOrder: editingItem.displayOrder || categories.length + 1,
      active: editingItem.active !== false,
    };

    try {
      await setDoc(doc(db, 'eventCategories', docId), payload, { merge: true });
      setSuccess(true);
      setEditingItem(null);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving category:', err);
      alert('Failed to save category document.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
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
              <Tag className="w-3 h-3 text-purple-600" />
              Category Management
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Event Categories / Work Areas</h2>
          </div>
        </div>

        <button
          onClick={handleStartAdd}
          className="btn-primary px-5 py-2.5 text-xs font-bold flex items-center gap-2 rounded-2xl shadow-md hover:shadow-lg transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Category</span>
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          Event categories updated successfully!
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            All Categories ({categories.length})
          </h3>
          <span className="text-xs text-slate-500 font-medium">Used for filter tabs & "Areas of Action" grid</span>
        </div>

        <div className="divide-y divide-slate-100">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              className={`p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors ${
                cat.active === false ? 'opacity-50 bg-slate-50/50' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-xl bg-purple-100 text-purple-800 font-bold text-xs flex items-center justify-center">
                  #{idx + 1}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{cat.name}</h4>
                  {cat.description && (
                    <p className="text-xs text-slate-500 mt-0.5 max-w-md">{cat.description}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  onClick={() => handleMoveOrder(idx, 'up')}
                  disabled={idx === 0}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-30"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleMoveOrder(idx, 'down')}
                  disabled={idx === categories.length - 1}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-30"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleToggleActive(cat)}
                  className={`p-2 rounded-xl ${
                    cat.active !== false ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {cat.active !== false ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => handleStartEdit(cat)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(cat.id)}
                  className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {isNew ? 'Add Event Category' : 'Edit Category'}
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-4 font-sans">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  value={editingItem.name || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-bold text-slate-900"
                  placeholder="e.g. Food Distribution"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Short Description
                </label>
                <textarea
                  rows={3}
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                  placeholder="Enter short description..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Icon Choice
                </label>
                <select
                  value={editingItem.iconName || 'Apple'}
                  onChange={(e) => setEditingItem({ ...editingItem, iconName: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-bold text-slate-800"
                >
                  <option value="Apple">Food / Apple</option>
                  <option value="Trees">Environment / Trees</option>
                  <option value="HeartHandshake">Animal Welfare / Heart</option>
                  <option value="Users">Elderly Care / Users</option>
                  <option value="GraduationCap">Education / Cap</option>
                  <option value="HeartPulse">Healthcare / Pulse</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-5 py-2.5 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary px-6 py-2.5 text-xs font-bold flex items-center gap-2 rounded-2xl shadow-md"
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
