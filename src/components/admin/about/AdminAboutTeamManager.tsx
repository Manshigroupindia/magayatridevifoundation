import React, { useState, useEffect } from 'react';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
} from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { TeamMember, AboutTeamSettings } from '../../../types';
import { initialAboutTeam, initialAboutTeamSettings } from '../../../services/seedData';
import { useAboutTeam } from '../../../hooks/useAboutCMSContent';
import { ImageUploader } from '../../common/ImageUploader';
import { Users, Save, Plus, Trash2, Edit2, CheckCircle, XCircle, Sparkles, Globe, Layers, ArrowRight } from 'lucide-react';

export const AdminAboutTeamManager: React.FC = () => {
  const { teamSettings: loadedSettings, globalTeam } = useAboutTeam();
  const [teamSettings, setTeamSettings] = useState<AboutTeamSettings>(initialAboutTeamSettings);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<TeamMember>>({});
  const [success, setSuccess] = useState<string | null>(null);

  // Sync loaded settings
  useEffect(() => {
    if (loadedSettings) {
      setTeamSettings(loadedSettings);
    }
  }, [loadedSettings]);

  // Sync page-specific team collection
  useEffect(() => {
    const q = query(collection(db, 'aboutTeam'));
    const unsub = onSnapshot(q, (snap) => {
      if (!snap.empty) {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as TeamMember[];
        list.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
        setMembers(list);
      } else {
        setMembers(initialAboutTeam);
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  const handleSaveSettings = async (newSource?: 'page' | 'global') => {
    setSaving(true);
    setSuccess(null);
    try {
      const updated = {
        ...teamSettings,
        teamSource: newSource || teamSettings.teamSource,
      };
      await setDoc(doc(db, 'aboutTeamSettings', 'main'), updated, { merge: true });
      setTeamSettings(updated);
      setSuccess('Team Section settings updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to update team settings');
    } finally {
      setSaving(false);
    }
  };

  const openCreate = () => {
    setEditingId('NEW');
    setFormData({
      id: `tm-${Date.now()}`,
      name: '',
      position: '',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
      description: '',
      email: '',
      phone: '',
      facebook: '',
      instagram: '',
      linkedin: '',
      displayOrder: members.length + 1,
      active: true,
    });
  };

  const openEdit = (member: TeamMember) => {
    setEditingId(member.id);
    setFormData({ ...member });
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.position) {
      alert('Name and Position are required!');
      return;
    }

    setSaving(true);
    setSuccess(null);
    try {
      const docId = formData.id || `tm-${Date.now()}`;
      await setDoc(doc(db, 'aboutTeam', docId), formData, { merge: true });
      setSuccess(`Team member "${formData.name}" saved successfully!`);
      setEditingId(null);
      setFormData({});
    } catch (err: any) {
      alert(err.message || 'Failed to save member');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Delete team member "${name}"?`)) {
      try {
        await deleteDoc(doc(db, 'aboutTeam', id));
      } catch (err: any) {
        alert(err.message || 'Failed to delete');
      }
    }
  };

  const toggleActive = async (member: TeamMember) => {
    try {
      await setDoc(doc(db, 'aboutTeam', member.id), { active: !member.active }, { merge: true });
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* HEADER BAR & TEAM SOURCE SELECTOR */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-600" />
              About Us Team Section CMS
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Choose team data source (Global Team or Page-Specific Team) and manage displayed members.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => handleSaveSettings('page')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                teamSettings.teamSource === 'page'
                  ? 'bg-white text-emerald-800 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Page-Specific Team
            </button>
            <button
              type="button"
              onClick={() => handleSaveSettings('global')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                teamSettings.teamSource === 'global'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              Global Team
            </button>
          </div>
        </div>

        {/* SECTION TEXT SETTINGS FORM */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Badge Label
            </label>
            <input
              type="text"
              value={teamSettings.badge || ''}
              onChange={(e) => setTeamSettings({ ...teamSettings, badge: e.target.value })}
              placeholder="LEADERSHIP & TRUSTEES"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Section Title
            </label>
            <input
              type="text"
              value={teamSettings.title || ''}
              onChange={(e) => setTeamSettings({ ...teamSettings, title: e.target.value })}
              placeholder="Our Team"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-emerald-800"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Description
            </label>
            <input
              type="text"
              value={teamSettings.description || ''}
              onChange={(e) => setTeamSettings({ ...teamSettings, description: e.target.value })}
              placeholder="Meet the dedicated people working together..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => handleSaveSettings()}
            disabled={saving}
            className="btn-emerald px-5 py-2 text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Section Header</span>
          </button>
        </div>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {/* VIEW FOR GLOBAL TEAM SOURCE */}
      {teamSettings.teamSource === 'global' ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-emerald-950 space-y-2">
            <div className="font-bold flex items-center gap-2 text-sm text-emerald-900">
              <Globe className="w-4 h-4 text-emerald-600" />
              <span>Global Team Source Active</span>
            </div>
            <p className="text-xs leading-relaxed text-emerald-800">
              This page is configured to use the <strong>Centralized Global Team Database</strong>. Team members are managed globally from <strong>Admin Panel → Team</strong>. Any addition, edit, or status change made there will automatically propagate to this page in real time.
            </p>
          </div>

          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Active Global Team Members ({globalTeam.length})
            </h3>
            <span className="text-xs text-slate-500 font-medium">Sorted by Display Order</span>
          </div>

          {globalTeam.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-500">
              No active global team members found. Add team members under Admin Panel → Team.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {globalTeam.map((m) => (
                <div key={m.id} className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex items-center gap-3">
                  <img
                    src={m.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'}
                    alt={m.name}
                    className="w-14 h-14 rounded-xl object-cover border border-slate-200"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 truncate">{m.name}</h4>
                    <p className="text-[11px] font-semibold text-emerald-700 truncate">{m.position}</p>
                    <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold mt-1">
                      Order: {m.displayOrder || 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* VIEW FOR PAGE-SPECIFIC TEAM SOURCE */
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600" />
                Page-Specific Team Members ({members.length})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                These team members are specific to the About Us page.
              </p>
            </div>

            <button
              onClick={openCreate}
              className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Team Member
            </button>
          </div>

          {/* EDIT / CREATE FORM MODAL OR PANEL */}
          {editingId && (
            <form onSubmit={handleSaveMember} className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-500 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  {editingId === 'NEW' ? 'Add New Team Member' : `Edit: ${formData.name}`}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="text-xs text-slate-400 hover:text-slate-600 font-bold"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Position / Role *</label>
                  <input
                    type="text"
                    value={formData.position || ''}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="e.g. Vice President, Advisor, Member"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Short Bio / Description</label>
                <textarea
                  rows={2}
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed"
                />
              </div>

              <ImageUploader
                label="Profile Photo (Cloudinary Upload)"
                value={formData.photo || ''}
                onChange={(url) => setFormData({ ...formData, photo: url })}
                folder="magayatri-foundation/team"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={formData.displayOrder || 1}
                    onChange={(e) => setFormData({ ...formData, displayOrder: Number(e.target.value) })}
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Save Member'}
                </button>
              </div>
            </form>
          )}

          {/* TEAM MEMBERS GRID */}
          {loading ? (
            <div className="p-8 text-center text-slate-500 font-medium">Loading Team Members...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {members.map((m) => (
                <div key={m.id} className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex items-center gap-4 relative group">
                  <img
                    src={m.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'}
                    alt={m.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-slate-900 truncate">{m.name}</h4>
                      <button
                        onClick={() => toggleActive(m)}
                        title={m.active ? 'Active on website' : 'Disabled'}
                        className="shrink-0"
                      >
                        {m.active !== false ? (
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-300" />
                        )}
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-emerald-700 truncate">{m.position}</p>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{m.description || 'Foundation Trustee/Member'}</p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => openEdit(m)}
                        className="text-xs font-bold text-slate-600 hover:text-emerald-700 flex items-center gap-1"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(m.id, m.name)}
                        className="text-xs font-bold text-red-500 hover:text-red-700 flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
