import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useCertificatesData } from '../../hooks/useCMSContent';
import { CertificateItem } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { Plus, Edit2, Trash2, Award, Eye, EyeOff, X } from 'lucide-react';

export const AdminCertificatesManager: React.FC = () => {
  const { certificates, loading } = useCertificatesData(false);
  const [editingItem, setEditingItem] = useState<Partial<CertificateItem> | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleOpenAdd = () => {
    setEditingItem({
      id: `cert-${Date.now()}`,
      title: '',
      authority: 'Government of India',
      regNumber: '',
      description: '',
      image: '',
      issueDate: '2023-04-10',
      validity: 'Perpetual',
      active: true,
      displayOrder: certificates.length + 1,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.id || !editingItem.title || !editingItem.image) {
      alert('Please enter certificate title and upload document image.');
      return;
    }

    setSaving(true);
    try {
      await setDoc(doc(db, 'certificates', String(editingItem.id)), editingItem, { merge: true });
      setEditingItem(null);
    } catch (err: any) {
      alert(err.message || 'Failed to save Certificate item');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (cert: CertificateItem) => {
    try {
      await setDoc(
        doc(db, 'certificates', String(cert.id)),
        { active: cert.active === false ? true : false },
        { merge: true }
      );
    } catch (err: any) {
      alert(err.message || 'Failed to update certificate status');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteDoc(doc(db, 'certificates', deleteId));
      setDeleteId(null);
    } catch (err: any) {
      alert(err.message || 'Failed to delete certificate');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            Certificates & Registrations CMS
          </h2>
          <p className="text-xs text-slate-500 mt-1">Manage 80G, 12A, NITI Aayog and statutory foundation certifications</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Certificate
        </button>
      </div>

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Certificates...</div>
      ) : certificates.length === 0 ? (
        <div className="p-8 bg-slate-50 border border-dashed rounded-3xl text-center text-slate-500">
          No certificates found. Click "Add Certificate" above to upload one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div className="relative h-48 bg-slate-950 overflow-hidden">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald-900/90 text-emerald-200 text-xs font-bold border border-emerald-500/30">
                  {cert.regNumber || 'Official Doc'}
                </div>
                <div className="absolute top-3 right-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${cert.active !== false ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                    {cert.active !== false ? 'Active' : 'Disabled'}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-white font-bold text-base leading-tight line-clamp-1">{cert.title}</h3>
                </div>
              </div>

              <div className="p-5 space-y-2 flex-grow">
                <p className="text-xs font-semibold text-emerald-800">{cert.authority}</p>
                <p className="text-xs text-slate-600 line-clamp-2">{cert.description}</p>
                <p className="text-[11px] text-slate-400">Validity: {cert.validity || 'Perpetual'}</p>
              </div>

              <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Order: {cert.displayOrder || 1}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(cert)}
                    className={`p-2 rounded-xl text-xs font-bold transition-colors ${
                      cert.active !== false ? 'bg-amber-100 text-amber-800 hover:bg-amber-200' : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                    }`}
                  >
                    {cert.active !== false ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => setEditingItem(cert)}
                    className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setDeleteId(String(cert.id))}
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
                {editingItem.id && certificates.some((c) => String(c.id) === String(editingItem.id)) ? 'Edit Certificate' : 'Add New Certificate'}
              </h3>
              <button onClick={() => setEditingItem(null)} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Certificate Title *</label>
                <input
                  type="text"
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. 80G Tax Exemption Certificate"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Issuing Authority</label>
                  <input
                    type="text"
                    value={editingItem.authority || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, authority: e.target.value })}
                    placeholder="Income Tax Dept, Govt of India"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Registration / Cert #</label>
                  <input
                    type="text"
                    value={editingItem.regNumber || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, regNumber: e.target.value })}
                    placeholder="AAATM1234F20231"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Description</label>
                <textarea
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  rows={3}
                  placeholder="Grants 50% tax exemption deduction under section 80G..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <ImageUploader
                label="Certificate Scan Image (Cloudinary) *"
                value={editingItem.image || ''}
                onChange={(url) => setEditingItem({ ...editingItem, image: url })}
                folder="magayatri-foundation/certificates"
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
                  {saving ? 'Saving...' : 'Save Certificate'}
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
            <h3 className="text-lg font-bold text-slate-900">Delete Certificate?</h3>
            <p className="text-xs text-slate-500">Are you sure you want to delete this certificate?</p>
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
