import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useEventsList, useEventCategories } from '../../../hooks/useEventsCMSContent';
import { EventDetailItem } from '../../../types';
import { ImageUploader } from '../../common/ImageUploader';
import {
  Plus,
  Edit2,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Save,
  ArrowLeft,
  Calendar,
  Image as ImageIcon,
  CheckCircle,
  X,
  MapPin,
  Tag,
  User,
  Link as LinkIcon,
} from 'lucide-react';

interface AdminEventsListManagerProps {
  onBack: () => void;
}

export const AdminEventsListManager: React.FC<AdminEventsListManagerProps> = ({ onBack }) => {
  const { events } = useEventsList();
  const { categories } = useEventCategories();

  const [editingItem, setEditingItem] = useState<Partial<EventDetailItem> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const emptyEvent: EventDetailItem = {
    id: `evt-${Date.now()}`,
    title: '',
    slug: '',
    shortDescription: '',
    description: '',
    category: categories[0]?.name || 'Food Distribution',
    author: 'Admin',
    date: new Date().toISOString().split('T')[0],
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop',
    galleryImages: [],
    location: 'Ranchi, Jharkhand',
    buttonText: 'Read More',
    displayOrder: events.length + 1,
    active: true,
    status: 'Published',
  };

  const handleStartAdd = () => {
    setIsNew(true);
    setEditingItem(emptyEvent);
  };

  const handleStartEdit = (item: EventDetailItem) => {
    setIsNew(false);
    setEditingItem({ ...item });
  };

  const handleDuplicate = async (item: EventDetailItem) => {
    const dupId = `evt-${Date.now()}`;
    const dupItem: EventDetailItem = {
      ...item,
      id: dupId,
      title: `${item.title} (Copy)`,
      displayOrder: events.length + 1,
      createdAt: new Date().toISOString(),
    };

    try {
      await setDoc(doc(db, 'eventsPageList', dupId), dupItem);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error duplicating event:', err);
      alert('Failed to duplicate event.');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this event permanently?')) {
      try {
        await deleteDoc(doc(db, 'eventsPageList', id));
      } catch (err) {
        console.error('Error deleting event:', err);
        alert('Failed to delete event document.');
      }
    }
  };

  const handleToggleActive = async (item: EventDetailItem) => {
    try {
      await setDoc(
        doc(db, 'eventsPageList', item.id),
        { active: item.active === false ? true : false },
        { merge: true }
      );
    } catch (err) {
      console.error('Error toggling active state:', err);
    }
  };

  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= events.length) return;

    const itemA = events[index];
    const itemB = events[targetIndex];

    try {
      await setDoc(doc(db, 'eventsPageList', itemA.id), { displayOrder: itemB.displayOrder || targetIndex + 1 }, { merge: true });
      await setDoc(doc(db, 'eventsPageList', itemB.id), { displayOrder: itemA.displayOrder || index + 1 }, { merge: true });
    } catch (err) {
      console.error('Error reordering events:', err);
    }
  };

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title || !editingItem.description) {
      alert('Please fill out all required fields (Title, Description).');
      return;
    }

    setSaving(true);
    setSuccess(false);

    const docId = editingItem.id || `evt-${Date.now()}`;
    const slug = editingItem.slug || editingItem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const payload: EventDetailItem = {
      id: docId,
      title: editingItem.title,
      slug,
      shortDescription: editingItem.shortDescription || editingItem.description.slice(0, 120),
      description: editingItem.description,
      category: editingItem.category || 'Community Support',
      author: editingItem.author || 'Admin',
      date: editingItem.date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      image: editingItem.image || '',
      galleryImages: editingItem.galleryImages || [],
      location: editingItem.location || '',
      externalLink: editingItem.externalLink || '',
      buttonText: editingItem.buttonText || 'Read More',
      displayOrder: editingItem.displayOrder || events.length + 1,
      active: editingItem.active !== false,
      status: editingItem.status || 'Published',
      updatedAt: new Date().toISOString(),
    };

    try {
      await setDoc(doc(db, 'eventsPageList', docId), payload, { merge: true });
      setSuccess(true);
      setEditingItem(null);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving event:', err);
      alert('Failed to save event document.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddGalleryImage = (url: string) => {
    if (!editingItem) return;
    const current = editingItem.galleryImages || [];
    setEditingItem({ ...editingItem, galleryImages: [...current, url] });
  };

  const handleRemoveGalleryImage = (idx: number) => {
    if (!editingItem) return;
    const current = editingItem.galleryImages || [];
    setEditingItem({ ...editingItem, galleryImages: current.filter((_, i) => i !== idx) });
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Bar */}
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
              <Calendar className="w-3 h-3 text-emerald-600" />
              Event Grid & CMS
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Events Manager</h2>
          </div>
        </div>

        <button
          onClick={handleStartAdd}
          className="btn-primary px-5 py-2.5 text-xs font-bold flex items-center gap-2 rounded-2xl shadow-md hover:shadow-lg transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Event</span>
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          Event list updated successfully!
        </div>
      )}

      {/* Events Table / Card List */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            All Events ({events.length})
          </h3>
          <span className="text-xs text-slate-500 font-medium">Reorder or edit published events</span>
        </div>

        {events.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm font-medium">
            No events found. Click "Add New Event" to create one.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {events.map((evt, idx) => (
              <div
                key={evt.id}
                className={`p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors ${
                  evt.active === false ? 'opacity-50 bg-slate-50/50' : ''
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative w-20 h-16 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                    <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
                    <span className="absolute top-1 left-1 px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-black/60 text-white backdrop-blur-xs">
                      #{idx + 1}
                    </span>
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800">
                        {evt.category}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          evt.status === 'Draft'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-teal-100 text-teal-800'
                        }`}
                      >
                        {evt.status || 'Published'}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">
                        {evt.date}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 truncate max-w-md">
                      {evt.title}
                    </h4>

                    <p className="text-xs text-slate-500 line-clamp-1 max-w-lg">
                      {evt.shortDescription || evt.description}
                    </p>
                  </div>
                </div>

                {/* Actions & Reordering Controls */}
                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    onClick={() => handleMoveOrder(idx, 'up')}
                    disabled={idx === 0}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-30 transition-colors"
                    title="Move Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleMoveOrder(idx, 'down')}
                    disabled={idx === events.length - 1}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-30 transition-colors"
                    title="Move Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleToggleActive(evt)}
                    className={`p-2 rounded-xl transition-colors ${
                      evt.active !== false
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                        : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                    }`}
                    title={evt.active !== false ? 'Active (Click to Hide)' : 'Hidden (Click to Show)'}
                  >
                    {evt.active !== false ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => handleDuplicate(evt)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-600 hover:text-teal-700 transition-colors"
                    title="Duplicate Event"
                  >
                    <Copy className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleStartEdit(evt)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-colors"
                    title="Edit Event"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(evt.id)}
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                    title="Delete Event"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* EDIT / ADD MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-extrabold text-slate-900">
                {isNew ? 'Add New Event' : 'Edit Event Details'}
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-6 font-sans">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Event Title
                </label>
                <input
                  type="text"
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-bold text-slate-900"
                  placeholder="e.g. Food Distribution Drive On Hanuman Janmotsav"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Category
                  </label>
                  <select
                    value={editingItem.category || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-semibold text-slate-800"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                    <option value="Community Support">Community Support</option>
                    <option value="Education">Education</option>
                    <option value="Healthcare">Healthcare</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Event Date
                  </label>
                  <input
                    type="text"
                    value={editingItem.date || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                    placeholder="e.g. April 16, 2022"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Publish Status
                  </label>
                  <select
                    value={editingItem.status || 'Published'}
                    onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as any })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-bold text-slate-800"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Author / Organizer
                  </label>
                  <input
                    type="text"
                    value={editingItem.author || 'Admin'}
                    onChange={(e) => setEditingItem({ ...editingItem, author: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                    placeholder="e.g. Admin"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Location / Venue
                  </label>
                  <input
                    type="text"
                    value={editingItem.location || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800"
                    placeholder="e.g. Community Center, Ranchi"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Short Summary Description
                </label>
                <textarea
                  rows={2}
                  value={editingItem.shortDescription || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, shortDescription: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800 leading-relaxed"
                  placeholder="Short 2-sentence summary displayed on card..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Full Detailed Narrative / Story
                </label>
                <textarea
                  rows={5}
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium text-slate-800 leading-relaxed"
                  placeholder="Complete event details displayed in popup modal..."
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Main Event Image (Cloudinary)
                </label>
                <ImageUploader
                  value={editingItem.image || ''}
                  onChange={(url) => setEditingItem({ ...editingItem, image: url })}
                  folder="events"
                />
              </div>

              {/* Gallery Images List */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Event Gallery Images (Optional)
                </label>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(editingItem.galleryImages || []).map((img, gIdx) => (
                    <div key={gIdx} className="relative h-24 rounded-2xl overflow-hidden border border-slate-200 group">
                      <img src={img} alt={`Gallery ${gIdx}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryImage(gIdx)}
                        className="absolute top-1 right-1 p-1 rounded-full bg-red-600 text-white opacity-90 hover:opacity-100"
                        title="Remove Image"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <ImageUploader
                    value=""
                    onChange={(url) => handleAddGalleryImage(url)}
                    folder="events_gallery"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">Upload an image to add it to this event's photo gallery.</p>
                </div>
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
                  {saving ? 'Saving...' : 'Save Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
