import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useServicesData } from '../../hooks/useCMSContent';
import { ServiceProgram } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { Plus, Edit2, Trash2, Eye, EyeOff, HeartHandshake, X } from 'lucide-react';

export const AdminServicesManager: React.FC = () => {
  const { services, loading } = useServicesData(false);
  const [editingItem, setEditingItem] = useState<Partial<ServiceProgram> | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleOpenAdd = () => {
    setEditingItem({
      id: `srv-${Date.now()}`,
      title: '',
      description: '',
      fullDescription: '',
      iconName: 'BookOpen',
      image: '',
      category: 'Education',
      beneficiaries: '1,000+ Beneficiaries',
      active: true,
      displayOrder: services.length + 1,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.id || !editingItem.title || !editingItem.image) {
      alert('Please enter a service name and upload an image.');
      return;
    }

    setSaving(true);
    try {
      await setDoc(doc(db, 'services', String(editingItem.id)), editingItem, { merge: true });
      setEditingItem(null);
    } catch (err: any) {
      alert(err.message || 'Failed to save Service item');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (srv: ServiceProgram) => {
    try {
      await setDoc(
        doc(db, 'services', String(srv.id)),
        { active: srv.active === false ? true : false },
        { merge: true }
      );
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteDoc(doc(db, 'services', deleteId));
      setDeleteId(null);
    } catch (err: any) {
      alert(err.message || 'Failed to delete service');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-emerald-600" />
            Services & Initiatives CMS
          </h2>
          <p className="text-xs text-slate-500 mt-1">Manage core foundation programs, icon titles and descriptions</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add New Program
        </button>
      </div>

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Services data...</div>
      ) : services.length === 0 ? (
        <div className="p-8 bg-slate-50 border border-dashed rounded-3xl text-center text-slate-500">
          No services found. Click "Add New Program" above to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((srv) => (
            <div key={srv.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div className="relative h-44 bg-slate-950 overflow-hidden">
                <img src={srv.image} alt={srv.title} className="w-full h-full object-cover opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-emerald-300 text-xs font-bold">
                  {srv.category}
                </div>
                <div className="absolute top-3 right-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${srv.active !== false ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                    {srv.active !== false ? 'Active' : 'Disabled'}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-white font-bold text-lg leading-tight line-clamp-1">{srv.title}</h3>
                </div>
              </div>

              <div className="p-5 space-y-3 flex-grow">
                <p className="text-xs text-slate-600 line-clamp-3">{srv.description}</p>
                <p className="text-xs font-semibold text-emerald-700">{srv.beneficiaries}</p>
              </div>

              <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Order: {srv.displayOrder || 1}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(srv)}
                    className={`p-2 rounded-xl text-xs font-bold transition-colors ${
                      srv.active !== false ? 'bg-amber-100 text-amber-800 hover:bg-amber-200' : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                    }`}
                  >
                    {srv.active !== false ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => setEditingItem(srv)}
                    className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setDeleteId(String(srv.id))}
                    className="p-2 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingItem.id && services.some((s) => String(s.id) === String(editingItem.id)) ? 'Edit Service Program' : 'Add New Service Program'}
              </h3>
              <button onClick={() => setEditingItem(null)} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Service Program Name *</label>
                <input
                  type="text"
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. Rural Education & Digital Literacy"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Category</label>
                  <select
                    value={editingItem.category || 'Education'}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  >
                    <option value="Education">Education</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Environment">Environment</option>
                    <option value="Community">Community</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Icon Identifier</label>
                  <select
                    value={editingItem.iconName || 'BookOpen'}
                    onChange={(e) => setEditingItem({ ...editingItem, iconName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  >
                    <option value="BookOpen">BookOpen (Education)</option>
                    <option value="HeartPulse">HeartPulse (Healthcare)</option>
                    <option value="Trees">Trees (Environment)</option>
                    <option value="Users">Users (Community)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Short Description *</label>
                <textarea
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  rows={2}
                  required
                  placeholder="Brief summary displayed on homepage cards..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Beneficiaries Impact Label</label>
                <input
                  type="text"
                  value={editingItem.beneficiaries || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, beneficiaries: e.target.value })}
                  placeholder="e.g. 5,000+ Students Empowered"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <ImageUploader
                label="Feature Program Image (Cloudinary) *"
                value={editingItem.image || ''}
                onChange={(url) => setEditingItem({ ...editingItem, image: url })}
                folder="magayatri-foundation/services"
              />

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={editingItem.displayOrder || 1}
                    onChange={(e) => setEditingItem({ ...editingItem, displayOrder: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Status</label>
                  <select
                    value={editingItem.active !== false ? 'active' : 'inactive'}
                    onChange={(e) => setEditingItem({ ...editingItem, active: e.target.value === 'active' })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  >
                    <option value="active">Active (Visible)</option>
                    <option value="inactive">Inactive (Hidden)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 text-sm hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Program'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Delete Program?</h3>
            <p className="text-xs text-slate-500">Are you sure you want to delete this service program?</p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button onClick={() => setDeleteId(null)} className="px-5 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 text-sm">
                Cancel
              </button>
              <button onClick={handleDelete} className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
