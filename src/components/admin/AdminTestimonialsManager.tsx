import React, { useState, useEffect } from 'react';
import { collection, doc, setDoc, deleteDoc, onSnapshot, query } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { TestimonialItem } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { MessageSquareQuote, Plus, Trash2, Edit3, Save, X, Star } from 'lucide-react';

const defaultTestimonials: TestimonialItem[] = [
  {
    id: '1',
    name: 'Sunita Devi',
    role: 'Village Panchayat Head',
    location: 'Purulia District, WB',
    quote: 'The digital classroom setup by Ma Gayatri Devi Foundation has given our village children wings. Attendance has risen from 40% to over 95%.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
    rating: 5,
  },
  {
    id: '2',
    name: 'Dr. Rajesh Verma',
    role: 'Volunteer Medical Director',
    location: 'Varanasi Center, UP',
    quote: 'Organizing rural health camps with this foundation is seamless. They reach hamlets where doctors have never stepped foot before.',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop',
    rating: 5,
  },
  {
    id: '3',
    name: 'Rameshwar Mahato',
    role: 'Beneficiary Farmer',
    location: 'Ranchi Forest Belt, JH',
    quote: 'Through the tree plantation and watershed program, our agricultural soil moisture has improved drastically. We harvested a second crop after 5 years!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    rating: 5,
  },
];

export const AdminTestimonialsManager: React.FC = () => {
  const [items, setItems] = useState<TestimonialItem[]>(defaultTestimonials);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<Partial<TestimonialItem> | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'testimonials'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as TestimonialItem[];
        setItems(list);
      }
      setLoading(false);
    }, (err) => {
      console.warn('Testimonials listener error:', err);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.name || !editingItem?.quote) return;
    setSaving(true);
    try {
      const id = editingItem.id || `tst-${Date.now()}`;
      const payload: TestimonialItem = {
        id,
        name: editingItem.name,
        role: editingItem.role || 'Community Leader',
        location: editingItem.location || 'India',
        quote: editingItem.quote,
        avatar: editingItem.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
        rating: editingItem.rating || 5,
      };
      await setDoc(doc(db, 'testimonials', id), payload, { merge: true });
      setEditingItem(null);
    } catch (err: any) {
      alert(err.message || 'Failed to save testimonial');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      try {
        await deleteDoc(doc(db, 'testimonials', id));
      } catch (err: any) {
        alert(err.message || 'Failed to delete testimonial');
      }
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <MessageSquareQuote className="w-5 h-5 text-emerald-600" />
            Voices of Change (Testimonials Manager)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage beneficiary reviews, ground stories, photos, and ratings displayed on the website.
          </p>
        </div>

        <button
          onClick={() => setEditingItem({ name: '', role: '', location: '', quote: '', rating: 5, avatar: '' })}
          className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Testimonial
        </button>
      </div>

      {/* Editor Modal / Inline Form */}
      {editingItem && (
        <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-300 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              {editingItem.id ? 'Edit Testimonial' : 'Create New Testimonial'}
            </h3>
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Author Name *</label>
              <input
                type="text"
                value={editingItem.name || ''}
                onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                placeholder="Sunita Devi"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Position / Role</label>
              <input
                type="text"
                value={editingItem.role || ''}
                onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                placeholder="Panchayat Head"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Location</label>
              <input
                type="text"
                value={editingItem.location || ''}
                onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                placeholder="Purulia District, WB"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Star Rating (1-5)</label>
              <select
                value={editingItem.rating || 5}
                onChange={(e) => setEditingItem({ ...editingItem, rating: Number(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              >
                <option value={5}>5 Stars ★★★★★</option>
                <option value={4}>4 Stars ★★★★☆</option>
                <option value={3}>3 Stars ★★★☆☆</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Quote / Story *</label>
            <textarea
              rows={3}
              value={editingItem.quote || ''}
              onChange={(e) => setEditingItem({ ...editingItem, quote: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              placeholder="Enter quote..."
            />
          </div>

          <ImageUploader
            label="Author Photo (Cloudinary)"
            value={editingItem.avatar || ''}
            onChange={(url) => setEditingItem({ ...editingItem, avatar: url })}
            folder="magayatri-foundation/testimonials"
          />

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
              {saving ? 'Saving...' : 'Save Testimonial'}
            </button>
          </div>
        </form>
      )}

      {/* Grid of Testimonials */}
      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Testimonials...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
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

                <p className="text-xs text-slate-600 italic leading-relaxed mb-4">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <img
                  src={item.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop'}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-emerald-300"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{item.name}</h4>
                  <p className="text-[11px] text-slate-500">{item.role} • {item.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
