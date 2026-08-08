import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useEventsData } from '../../hooks/useCMSContent';
import { EventItem } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { Plus, Edit2, Trash2, Eye, EyeOff, Calendar, MapPin, X } from 'lucide-react';

export const AdminEventsManager: React.FC = () => {
  const { events, loading } = useEventsData(false);
  const [editingItem, setEditingItem] = useState<Partial<EventItem> | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleOpenAdd = () => {
    setEditingItem({
      id: `evt-${Date.now()}`,
      title: '',
      date: 'August 24, 2026',
      location: 'Ranchi Forest Corridor, Jharkhand',
      category: 'Environment',
      image: '',
      description: '',
      spotsLeft: 50,
      active: true,
      displayOrder: events.length + 1,
      status: 'Upcoming',
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.id || !editingItem.title || !editingItem.image) {
      alert('Please fill in the event title and upload an image.');
      return;
    }

    setSaving(true);
    try {
      await setDoc(doc(db, 'events', String(editingItem.id)), editingItem, { merge: true });
      setEditingItem(null);
    } catch (err: any) {
      alert(err.message || 'Failed to save Event item');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (evt: EventItem) => {
    try {
      await setDoc(
        doc(db, 'events', String(evt.id)),
        { active: evt.active === false ? true : false },
        { merge: true }
      );
    } catch (err: any) {
      alert(err.message || 'Failed to update event status');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteDoc(doc(db, 'events', deleteId));
      setDeleteId(null);
    } catch (err: any) {
      alert(err.message || 'Failed to delete event');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-600" />
            Events Management CMS
          </h2>
          <p className="text-xs text-slate-500 mt-1">Manage upcoming health camps, tree plantation drives and community events</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add New Event
        </button>
      </div>

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Events data...</div>
      ) : events.length === 0 ? (
        <div className="p-8 bg-slate-50 border border-dashed rounded-3xl text-center text-slate-500">
          No events found. Click "Add New Event" above to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((evt) => (
            <div key={evt.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div className="relative h-44 bg-slate-950 overflow-hidden">
                <img src={evt.image} alt={evt.title} className="w-full h-full object-cover opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald-900/90 text-emerald-200 text-xs font-bold border border-emerald-500/30">
                  {evt.category}
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${evt.active !== false ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                    {evt.active !== false ? 'Active' : 'Disabled'}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-white font-bold text-lg leading-tight line-clamp-1">{evt.title}</h3>
                </div>
              </div>

              <div className="p-5 space-y-2 flex-grow">
                <div className="flex items-center gap-4 text-xs font-semibold text-emerald-800">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {evt.date}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{evt.location}</span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 mt-2">{evt.description}</p>
              </div>

              <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Order: {evt.displayOrder || 1}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(evt)}
                    className={`p-2 rounded-xl text-xs font-bold transition-colors ${
                      evt.active !== false ? 'bg-amber-100 text-amber-800 hover:bg-amber-200' : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                    }`}
                  >
                    {evt.active !== false ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => setEditingItem(evt)}
                    className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setDeleteId(String(evt.id))}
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
                {editingItem.id && events.some((e) => String(e.id) === String(editingItem.id)) ? 'Edit Event' : 'Add New Event'}
              </h3>
              <button onClick={() => setEditingItem(null)} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Event Title *</label>
                <input
                  type="text"
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. Monsoon Mega Afforestation Drive 2026"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Event Date *</label>
                  <input
                    type="text"
                    value={editingItem.date || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    placeholder="e.g. August 24, 2026"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Category</label>
                  <select
                    value={editingItem.category || 'Environment'}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  >
                    <option value="Environment">Environment</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="Community">Community</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Location *</label>
                <input
                  type="text"
                  value={editingItem.location || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                  placeholder="e.g. Ranchi Forest Corridor, Jharkhand"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Description *</label>
                <textarea
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  rows={3}
                  required
                  placeholder="Join over 500 ground volunteers as we plant saplings..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <ImageUploader
                label="Event Feature Image (Cloudinary) *"
                value={editingItem.image || ''}
                onChange={(url) => setEditingItem({ ...editingItem, image: url })}
                folder="magayatri-foundation/events"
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
                  {saving ? 'Saving...' : 'Save Event'}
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
            <h3 className="text-lg font-bold text-slate-900">Delete Event?</h3>
            <p className="text-xs text-slate-500">Are you sure you want to delete this event?</p>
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
