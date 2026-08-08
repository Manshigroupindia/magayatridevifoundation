import React, { useState } from 'react';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useTeamData } from '../../hooks/useCMSContent';
import { TeamMember } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import {
  Plus,
  Edit2,
  Trash2,
  Users,
  Eye,
  EyeOff,
  X,
  Search,
  MoveUp,
  MoveDown,
  Sparkles,
  Globe,
  Facebook,
  Instagram,
  Linkedin,
} from 'lucide-react';

export const AdminTeamManager: React.FC = () => {
  const { team, loading } = useTeamData(false);
  const [editingItem, setEditingItem] = useState<Partial<TeamMember>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const handleOpenAdd = () => {
    setEditingItem({
      id: `team-${Date.now()}`,
      name: '',
      position: '',
      description: '',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
      email: '',
      phone: '',
      facebook: '',
      instagram: '',
      linkedin: '',
      active: true,
      displayOrder: team.length + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (member: TeamMember) => {
    setEditingItem({ ...member });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.name || !editingItem.position || !editingItem.photo) {
      alert('Please fill in member full name, position, and upload a profile photo.');
      return;
    }

    setSaving(true);
    try {
      const docId = String(editingItem.id || `team-${Date.now()}`);
      const payload = {
        ...editingItem,
        id: docId,
        displayOrder: Number(editingItem.displayOrder || 1),
        active: editingItem.active !== false,
      };
      await setDoc(doc(db, 'teamMembers', docId), payload, { merge: true });
      setIsModalOpen(false);
      setEditingItem({});
    } catch (err: any) {
      alert(err.message || 'Failed to save Team member');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (member: TeamMember) => {
    try {
      await setDoc(
        doc(db, 'teamMembers', String(member.id)),
        { active: member.active === false ? true : false },
        { merge: true }
      );
    } catch (err: any) {
      alert(err.message || 'Failed to update team member status');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteDoc(doc(db, 'teamMembers', deleteId));
      setDeleteId(null);
    } catch (err: any) {
      alert(err.message || 'Failed to delete team member');
    }
  };

  // Re-order Move Up / Move Down
  const handleMoveOrder = async (member: TeamMember, direction: 'up' | 'down') => {
    const sorted = [...team].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const currentIndex = sorted.findIndex((t) => String(t.id) === String(member.id));
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const targetMember = sorted[targetIndex];
    const currentOrder = member.displayOrder || currentIndex + 1;
    const targetOrder = targetMember.displayOrder || targetIndex + 1;

    try {
      await setDoc(doc(db, 'teamMembers', String(member.id)), { displayOrder: targetOrder }, { merge: true });
      await setDoc(doc(db, 'teamMembers', String(targetMember.id)), { displayOrder: currentOrder }, { merge: true });
    } catch (err: any) {
      alert('Failed to reorder member: ' + err.message);
    }
  };

  // Filter & Search logic
  const filteredTeam = team.filter((m) => {
    const matchesSearch =
      (m.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.position || '').toLowerCase().includes(searchQuery.toLowerCase());

    if (statusFilter === 'active') return matchesSearch && m.active !== false;
    if (statusFilter === 'inactive') return matchesSearch && m.active === false;
    return matchesSearch;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-bold mb-2">
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            Centralized Database
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            Global Team Management
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage global team members displayed across all website pages configured for Global Team.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-emerald px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold shadow-lg transition-all flex items-center justify-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Team Member</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or position..."
            className="w-full pl-10 pr-4 py-2 rounded-2xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 self-start sm:self-center">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              statusFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            All ({team.length})
          </button>
          <button
            onClick={() => setStatusFilter('active')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              statusFilter === 'active' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Active ({team.filter((t) => t.active !== false).length})
          </button>
          <button
            onClick={() => setStatusFilter('inactive')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              statusFilter === 'inactive' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Inactive ({team.filter((t) => t.active === false).length})
          </button>
        </div>
      </div>

      {/* Team Cards Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-500 font-medium bg-white rounded-3xl border">
          Loading Global Team Database...
        </div>
      ) : filteredTeam.length === 0 ? (
        <div className="p-12 bg-slate-50 border border-dashed border-slate-300 rounded-3xl text-center space-y-3">
          <Users className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-600">No team members match your criteria.</p>
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
          >
            Create First Member
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeam.map((member, idx) => (
            <div
              key={member.id}
              className={`bg-white rounded-3xl overflow-hidden border shadow-sm hover:shadow-md transition-all flex flex-col justify-between group ${
                member.active !== false ? 'border-slate-200/80' : 'border-amber-200 bg-amber-50/20'
              }`}
            >
              <div className="p-6 text-center space-y-3">
                {/* Profile Photo */}
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-4 border-emerald-100 shadow-md bg-slate-100 relative">
                  <img
                    src={
                      member.photo ||
                      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'
                    }
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {member.active === false && (
                    <div className="absolute inset-0 bg-amber-950/40 flex items-center justify-center text-white text-[10px] font-extrabold uppercase">
                      Hidden
                    </div>
                  )}
                </div>

                {/* Name & Position */}
                <div>
                  <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                  <p className="text-xs font-bold text-emerald-700 mt-0.5 uppercase tracking-wider">
                    {member.position}
                  </p>
                </div>

                {member.description && (
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{member.description}</p>
                )}

                {/* Social Icons Preview */}
                <div className="flex items-center justify-center gap-2 pt-1">
                  {member.facebook && (
                    <a
                      href={member.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-full bg-slate-100 hover:bg-blue-600 hover:text-white flex items-center justify-center text-slate-600 transition-colors"
                    >
                      <Facebook className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-full bg-slate-100 hover:bg-pink-600 hover:text-white flex items-center justify-center text-slate-600 transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-full bg-slate-100 hover:bg-blue-700 hover:text-white flex items-center justify-center text-slate-600 transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-slate-500">Order: {member.displayOrder || idx + 1}</span>
                  <button
                    onClick={() => handleMoveOrder(member, 'up')}
                    title="Move Order Up"
                    className="p-1 rounded-md hover:bg-slate-200 text-slate-600"
                  >
                    <MoveUp className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleMoveOrder(member, 'down')}
                    title="Move Order Down"
                    className="p-1 rounded-md hover:bg-slate-200 text-slate-600"
                  >
                    <MoveDown className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(member)}
                    title={member.active !== false ? 'Active (Click to Hide)' : 'Inactive (Click to Show)'}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 ${
                      member.active !== false
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                    }`}
                  >
                    {member.active !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{member.active !== false ? 'Active' : 'Inactive'}</span>
                  </button>

                  <button
                    onClick={() => handleOpenEdit(member)}
                    className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                    title="Edit Member"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setDeleteId(String(member.id))}
                    className="p-2 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                    title="Delete Member"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Member Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingItem.id && team.some((t) => String(t.id) === String(editingItem.id))
                  ? 'Edit Global Team Member'
                  : 'Add Global Team Member'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <ImageUploader
                label="Profile Photo (Cloudinary Upload) *"
                value={editingItem.photo || ''}
                onChange={(url) => setEditingItem({ ...editingItem, photo: url })}
                folder="magayatri-foundation/team"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={editingItem.name || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    placeholder="Brajesh Kumar Singh"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Position / Designation *
                  </label>
                  <input
                    type="text"
                    value={editingItem.position || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, position: e.target.value })}
                    placeholder="Founder & Managing Trustee"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-emerald-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Short Biography / Description
                </label>
                <textarea
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  rows={3}
                  placeholder="Dedicated leader with 15+ years of grassroots social service..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={editingItem.email || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, email: e.target.value })}
                    placeholder="info@magayatridevifoundation.org"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={editingItem.phone || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, phone: e.target.value })}
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Facebook URL
                  </label>
                  <input
                    type="url"
                    value={editingItem.facebook || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, facebook: e.target.value })}
                    placeholder="https://facebook.com/..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={editingItem.instagram || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, instagram: e.target.value })}
                    placeholder="https://instagram.com/..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={editingItem.linkedin || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, linkedin: e.target.value })}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingItem.displayOrder || 1}
                    onChange={(e) => setEditingItem({ ...editingItem, displayOrder: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Status</label>
                  <select
                    value={editingItem.active !== false ? 'active' : 'inactive'}
                    onChange={(e) => setEditingItem({ ...editingItem, active: e.target.value === 'active' })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                  >
                    <option value="active">Active (Visible)</option>
                    <option value="inactive">Inactive (Hidden)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 text-sm hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-emerald px-6 py-2.5 rounded-xl text-white font-bold text-sm shadow-md disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Global Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Delete Global Team Member?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to remove this member from the Global Team database?
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteId(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
