import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useServicesList } from '../../../hooks/useServicesCMSContent';
import { ServicesItem } from '../../../types';
import { ImageUploader } from '../../common/ImageUploader';
import {
  Save,
  ArrowLeft,
  CheckCircle,
  Plus,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  MoveUp,
  MoveDown,
  Grid,
  Apple,
  GraduationCap,
  Lightbulb,
  HeartPulse,
  HeartHandshake,
  Home,
  X,
  Sparkles,
} from 'lucide-react';

interface AdminServicesListManagerProps {
  onBack: () => void;
}

export const AdminServicesListManager: React.FC<AdminServicesListManagerProps> = ({ onBack }) => {
  const { services } = useServicesList();
  const [editingItem, setEditingItem] = useState<Partial<ServicesItem> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Apple':
        return <Apple className="w-5 h-5" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5" />;
      case 'Lightbulb':
        return <Lightbulb className="w-5 h-5" />;
      case 'HeartPulse':
        return <HeartPulse className="w-5 h-5" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5" />;
      case 'Home':
        return <Home className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const handleOpenAdd = () => {
    setEditingItem({
      id: `svc-${Date.now()}`,
      title: '',
      shortDescription: '',
      description: '',
      iconName: 'Apple',
      image: '',
      whyItMatters: '',
      howWeHelp: '',
      buttonText: 'Support Initiative',
      buttonLink: '/#donation',
      displayOrder: services.length + 1,
      active: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: ServicesItem) => {
    setEditingItem({ ...item });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      await deleteDoc(doc(db, 'servicesList', id));
    } catch (err) {
      console.error('Error deleting service:', err);
      alert('Failed to delete service.');
    }
  };

  const handleToggleStatus = async (item: ServicesItem) => {
    try {
      await setDoc(doc(db, 'servicesList', item.id), { ...item, active: !item.active }, { merge: true });
    } catch (err) {
      console.error('Error toggling service status:', err);
    }
  };

  const handleMoveOrder = async (item: ServicesItem, direction: 'up' | 'down') => {
    const sorted = [...services].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const index = sorted.findIndex((s) => s.id === item.id);
    if (index === -1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const otherItem = sorted[targetIndex];
    const itemOrder = item.displayOrder || index + 1;
    const otherOrder = otherItem.displayOrder || targetIndex + 1;

    try {
      await setDoc(doc(db, 'servicesList', item.id), { displayOrder: otherOrder }, { merge: true });
      await setDoc(doc(db, 'servicesList', otherItem.id), { displayOrder: itemOrder }, { merge: true });
    } catch (err) {
      console.error('Error updating display order:', err);
    }
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title) return;

    setSaving(true);
    try {
      const id = editingItem.id || `svc-${Date.now()}`;
      await setDoc(doc(db, 'servicesList', id), { ...editingItem, id }, { merge: true });
      setIsModalOpen(false);
      setEditingItem(null);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving service item:', err);
      alert('Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-2xl bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-colors"
            title="Back to Section Selector"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 bg-teal-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
              <Grid className="w-3 h-3" />
              Services Management
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Services Grid Editor</h2>
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-primary px-5 py-2.5 text-sm font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          Add New Service
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          Service saved successfully! Public website updated in real time.
        </div>
      )}

      {/* Services List Table / Grid */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Active Services ({services.length})</h3>
          <span className="text-xs text-slate-500 font-medium">Drag or use arrow buttons to reorder</span>
        </div>

        <div className="divide-y divide-slate-100">
          {services.map((item, index) => (
            <div key={item.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-slate-50/80 transition-colors">
              <div className="flex items-start gap-4">
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=200&auto=format&fit=crop'}
                  alt={item.title}
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      {getIcon(item.iconName)}
                    </div>
                    <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${item.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                      {item.active ? 'Active' : 'Disabled'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2 max-w-xl">{item.shortDescription || item.description}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                <button
                  onClick={() => handleMoveOrder(item, 'up')}
                  disabled={index === 0}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-30"
                  title="Move Up"
                >
                  <MoveUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleMoveOrder(item, 'down')}
                  disabled={index === services.length - 1}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-30"
                  title="Move Down"
                >
                  <MoveDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleToggleStatus(item)}
                  className={`p-2 rounded-xl ${item.active ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-amber-50 text-amber-700 hover:bg-amber-100'}`}
                  title={item.active ? 'Disable Service' : 'Enable Service'}
                >
                  {item.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100"
                  title="Edit Service Details"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100"
                  title="Delete Service"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit / Add Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {editingItem.id && services.some((s) => s.id === editingItem.id) ? 'Edit Service' : 'Add New Service'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Service Title
                  </label>
                  <input
                    type="text"
                    value={editingItem.title || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                    placeholder="e.g. Healthy Food"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Icon Name
                  </label>
                  <select
                    value={editingItem.iconName || 'Apple'}
                    onChange={(e) => setEditingItem({ ...editingItem, iconName: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                  >
                    <option value="Apple">Apple (Food)</option>
                    <option value="GraduationCap">GraduationCap (Education)</option>
                    <option value="Lightbulb">Lightbulb (Skill)</option>
                    <option value="HeartPulse">HeartPulse (Medical)</option>
                    <option value="HeartHandshake">HeartHandshake (Homeless)</option>
                    <option value="Home">Home (Shelter / Housing)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Short Description (Card Summary)
                </label>
                <textarea
                  rows={2}
                  value={editingItem.shortDescription || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, shortDescription: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                  placeholder="Summary for grid card..."
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Full Description (Detail Modal View)
                </label>
                <textarea
                  rows={4}
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800 leading-relaxed"
                  placeholder="Detailed narrative for modal..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Why This Service Matters
                  </label>
                  <textarea
                    rows={3}
                    value={editingItem.whyItMatters || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, whyItMatters: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                    placeholder="Impact & importance..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    How We Help (Implementation)
                  </label>
                  <textarea
                    rows={3}
                    value={editingItem.howWeHelp || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, howWeHelp: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                    placeholder="Action steps..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Button Label
                  </label>
                  <input
                    type="text"
                    value={editingItem.buttonText || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, buttonText: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                    placeholder="e.g. Support Food Drive"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Button Link
                  </label>
                  <input
                    type="text"
                    value={editingItem.buttonLink || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, buttonLink: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                    placeholder="e.g. /#donation"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Service Image (Cloudinary)
                </label>
                <ImageUploader
                  value={editingItem.image || ''}
                  onChange={(url) => setEditingItem({ ...editingItem, image: url })}
                  folder="services"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary px-6 py-2.5 text-sm font-bold shadow-md"
                >
                  {saving ? 'Saving...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
