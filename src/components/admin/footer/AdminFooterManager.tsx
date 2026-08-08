import React, { useState, useEffect } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useFooterSettings } from '../../../hooks/useCMSContent';
import { FooterSettings, FooterLinkItem } from '../../../types';
import { FooterSectionSelector } from './FooterSectionSelector';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Sparkles,
  CheckCircle,
  Link as LinkIcon,
  Globe,
  ExternalLink,
  Shield,
  Copyright,
  Share2,
  FileText,
} from 'lucide-react';

export const AdminFooterManager: React.FC = () => {
  const { footerSettings, loading } = useFooterSettings();
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [form, setForm] = useState<FooterSettings>(footerSettings);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  // New Link temporary form state for Quick Links or Governance Links
  const [newLinkTitle, setNewLinkTitle] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkOpenNewTab, setNewLinkOpenNewTab] = useState(false);
  const [addingLinkTarget, setAddingLinkTarget] = useState<'quick' | 'governance' | null>(null);

  useEffect(() => {
    if (footerSettings) {
      setForm(footerSettings);
    }
  }, [footerSettings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'footerSettings', 'main'), form, { merge: true });
      setSuccess('Footer settings saved and published successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to save footer settings');
    } finally {
      setSaving(false);
    }
  };

  // Add Link Handler
  const handleAddLink = (target: 'quick' | 'governance') => {
    if (!newLinkTitle.trim() || !newLinkUrl.trim()) {
      alert('Please enter both Link Title and Target URL.');
      return;
    }

    const currentLinks = target === 'quick' ? form.quickLinks || [] : form.governanceLinks || [];
    const newLink: FooterLinkItem = {
      id: `link-${Date.now()}`,
      title: newLinkTitle.trim(),
      url: newLinkUrl.trim(),
      openInNewTab: newLinkOpenNewTab,
      enabled: true,
      displayOrder: currentLinks.length + 1,
    };

    if (target === 'quick') {
      setForm({ ...form, quickLinks: [...currentLinks, newLink] });
    } else {
      setForm({ ...form, governanceLinks: [...currentLinks, newLink] });
    }

    setNewLinkTitle('');
    setNewLinkUrl('');
    setNewLinkOpenNewTab(false);
    setAddingLinkTarget(null);
  };

  // Remove Link
  const handleRemoveLink = (target: 'quick' | 'governance', id: string) => {
    if (target === 'quick') {
      setForm({ ...form, quickLinks: form.quickLinks.filter((l) => l.id !== id) });
    } else {
      setForm({ ...form, governanceLinks: form.governanceLinks.filter((l) => l.id !== id) });
    }
  };

  // Toggle Link Enabled
  const handleToggleLink = (target: 'quick' | 'governance', id: string) => {
    const list = target === 'quick' ? [...form.quickLinks] : [...form.governanceLinks];
    const index = list.findIndex((l) => l.id === id);
    if (index !== -1) {
      list[index].enabled = !list[index].enabled;
      if (target === 'quick') setForm({ ...form, quickLinks: list });
      else setForm({ ...form, governanceLinks: list });
    }
  };

  // Move Link Order
  const handleMoveLink = (target: 'quick' | 'governance', index: number, direction: 'up' | 'down') => {
    const list = target === 'quick' ? [...form.quickLinks] : [...form.governanceLinks];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= list.length) return;

    const temp = list[index];
    list[index] = list[targetIndex];
    list[targetIndex] = temp;

    // Re-index display orders
    const updated = list.map((item, idx) => ({ ...item, displayOrder: idx + 1 }));

    if (target === 'quick') setForm({ ...form, quickLinks: updated });
    else setForm({ ...form, governanceLinks: updated });
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500 font-medium">Loading Footer Settings...</div>;
  }

  // Render Section Selector View
  if (!selectedSection) {
    return <FooterSectionSelector onSelectSection={(id) => setSelectedSection(id)} />;
  }

  return (
    <div className="space-y-6 font-sans">
      {/* Header Bar with Back Button */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedSection(null)}
            className="p-2.5 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            title="Back to Footer Sections"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {selectedSection === 'branding_description' && 'Footer Branding & Description'}
              {selectedSection === 'quick_links' && 'Footer Quick Links'}
              {selectedSection === 'governance_links' && 'Footer Governance Links'}
              {selectedSection === 'connect_social' && 'Footer Connect & Social Links'}
              {selectedSection === 'bottom_bar' && 'Footer Bottom Bar & Attribution'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit CMS content for this section. Changes will publish live to the footer.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="btn-emerald px-6 py-2.5 text-xs font-bold rounded-2xl shadow-lg flex items-center gap-2 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save & Publish Changes'}</span>
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          {success}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. BRANDING & DESCRIPTION */}
        {selectedSection === 'branding_description' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3 flex items-center gap-2 text-slate-900 font-bold">
              <FileText className="w-5 h-5 text-emerald-600" />
              <h3>Footer Description & NGO Registration Badge</h3>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Footer Short Description
              </label>
              <textarea
                rows={3}
                value={form.description || ''}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Empowering Nature and Humanity through sustainable action, rural healthcare, quality education..."
                className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Short narrative describing the foundation's mission in the first column of the footer.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                NGO Registration Badge Text
              </label>
              <input
                type="text"
                value={form.ngoBadge || ''}
                onChange={(e) => setForm({ ...form, ngoBadge: e.target.value })}
                placeholder="Registered Govt. NGO under Sec 80G & 12A"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Appears with a green pulse badge beneath the footer description text.
              </p>
            </div>
          </div>
        )}

        {/* 2. QUICK LINKS */}
        {selectedSection === 'quick_links' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <LinkIcon className="w-5 h-5 text-blue-600" />
                <h3>Footer Quick Links Column</h3>
              </div>
              <button
                type="button"
                onClick={() => setAddingLinkTarget('quick')}
                className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold hover:bg-blue-100 transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Add New Quick Link
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Column Header Title
              </label>
              <input
                type="text"
                value={form.quickLinksTitle || ''}
                onChange={(e) => setForm({ ...form, quickLinksTitle: e.target.value })}
                placeholder="Quick Links"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Quick Links List */}
            <div className="space-y-3 pt-2">
              {(form.quickLinks || []).map((link, idx) => (
                <div
                  key={link.id}
                  className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    link.enabled ? 'bg-slate-50 border-slate-200' : 'bg-slate-100/60 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Link Title</label>
                      <input
                        type="text"
                        value={link.title}
                        onChange={(e) => {
                          const updated = [...form.quickLinks];
                          updated[idx].title = e.target.value;
                          setForm({ ...form, quickLinks: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Target URL</label>
                      <input
                        type="text"
                        value={link.url}
                        onChange={(e) => {
                          const updated = [...form.quickLinks];
                          updated[idx].url = e.target.value;
                          setForm({ ...form, quickLinks: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <label className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold cursor-pointer mr-2">
                      <input
                        type="checkbox"
                        checked={link.openInNewTab}
                        onChange={(e) => {
                          const updated = [...form.quickLinks];
                          updated[idx].openInNewTab = e.target.checked;
                          setForm({ ...form, quickLinks: updated });
                        }}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span>New Tab</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => handleToggleLink('quick', link.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                        link.enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {link.enabled ? 'Enabled' : 'Disabled'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleMoveLink('quick', idx, 'up')}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                    >
                      <MoveUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveLink('quick', idx, 'down')}
                      disabled={idx === form.quickLinks.length - 1}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                    >
                      <MoveDown className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRemoveLink('quick', link.id)}
                      className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Link Form Modal / Dropdown */}
            {addingLinkTarget === 'quick' && (
              <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-4 mt-4">
                <h4 className="text-xs font-bold uppercase text-blue-900 tracking-wider">Add New Quick Link</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Link Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Our Projects"
                      value={newLinkTitle}
                      onChange={(e) => setNewLinkTitle(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Target URL</label>
                    <input
                      type="text"
                      placeholder="e.g. /services"
                      value={newLinkUrl}
                      onChange={(e) => setNewLinkUrl(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={newLinkOpenNewTab}
                      onChange={(e) => setNewLinkOpenNewTab(e.target.checked)}
                      className="rounded text-blue-600"
                    />
                    <span>Open link in new browser tab</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAddingLinkTarget(null)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddLink('quick')}
                      className="px-4 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700"
                    >
                      Add Link
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. GOVERNANCE LINKS */}
        {selectedSection === 'governance_links' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <Shield className="w-5 h-5 text-teal-600" />
                <h3>Footer Governance Links Column</h3>
              </div>
              <button
                type="button"
                onClick={() => setAddingLinkTarget('governance')}
                className="px-4 py-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-200 text-xs font-bold hover:bg-teal-100 transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Add New Governance Link
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Column Header Title
              </label>
              <input
                type="text"
                value={form.governanceLinksTitle || ''}
                onChange={(e) => setForm({ ...form, governanceLinksTitle: e.target.value })}
                placeholder="Governance"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            {/* Governance Links List */}
            <div className="space-y-3 pt-2">
              {(form.governanceLinks || []).map((link, idx) => (
                <div
                  key={link.id}
                  className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    link.enabled ? 'bg-slate-50 border-slate-200' : 'bg-slate-100/60 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Link Title</label>
                      <input
                        type="text"
                        value={link.title}
                        onChange={(e) => {
                          const updated = [...form.governanceLinks];
                          updated[idx].title = e.target.value;
                          setForm({ ...form, governanceLinks: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Target URL</label>
                      <input
                        type="text"
                        value={link.url}
                        onChange={(e) => {
                          const updated = [...form.governanceLinks];
                          updated[idx].url = e.target.value;
                          setForm({ ...form, governanceLinks: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <label className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold cursor-pointer mr-2">
                      <input
                        type="checkbox"
                        checked={link.openInNewTab}
                        onChange={(e) => {
                          const updated = [...form.governanceLinks];
                          updated[idx].openInNewTab = e.target.checked;
                          setForm({ ...form, governanceLinks: updated });
                        }}
                        className="rounded text-teal-600 focus:ring-teal-500"
                      />
                      <span>New Tab</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => handleToggleLink('governance', link.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                        link.enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {link.enabled ? 'Enabled' : 'Disabled'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleMoveLink('governance', idx, 'up')}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                    >
                      <MoveUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveLink('governance', idx, 'down')}
                      disabled={idx === form.governanceLinks.length - 1}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                    >
                      <MoveDown className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRemoveLink('governance', link.id)}
                      className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Link Form Modal / Dropdown */}
            {addingLinkTarget === 'governance' && (
              <div className="p-5 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-4 mt-4">
                <h4 className="text-xs font-bold uppercase text-teal-900 tracking-wider">Add New Governance Link</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Link Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Privacy Policy"
                      value={newLinkTitle}
                      onChange={(e) => setNewLinkTitle(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Target URL</label>
                    <input
                      type="text"
                      placeholder="e.g. /about"
                      value={newLinkUrl}
                      onChange={(e) => setNewLinkUrl(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={newLinkOpenNewTab}
                      onChange={(e) => setNewLinkOpenNewTab(e.target.checked)}
                      className="rounded text-teal-600"
                    />
                    <span>Open link in new browser tab</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAddingLinkTarget(null)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddLink('governance')}
                      className="px-4 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700"
                    >
                      Add Link
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. CONNECT & SOCIAL */}
        {selectedSection === 'connect_social' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3 flex items-center gap-2 text-slate-900 font-bold">
              <Share2 className="w-5 h-5 text-amber-600" />
              <h3>Footer Connect & Social Links Header</h3>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Connect Column Header Title
              </label>
              <input
                type="text"
                value={form.connectTitle || ''}
                onChange={(e) => setForm({ ...form, connectTitle: e.target.value })}
                placeholder="Connect With Us"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Connect Column Sub-Description
              </label>
              <input
                type="text"
                value={form.connectDescription || ''}
                onChange={(e) => setForm({ ...form, connectDescription: e.target.value })}
                placeholder="Follow our live ground stories across social media channels."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
              />
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs leading-relaxed space-y-1.5">
              <div className="font-bold flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-600" />
                <span>Single Source of Truth Notice for Social Links:</span>
              </div>
              <p>
                Social media URLs (Facebook, Instagram, YouTube, LinkedIn, Twitter/X, WhatsApp) are centrally managed from <strong>Global Contact Sync</strong>. Any social icon with a valid URL will automatically render in the footer, while empty platforms remain hidden.
              </p>
            </div>
          </div>
        )}

        {/* 5. BOTTOM BAR & ATTRIBUTION */}
        {selectedSection === 'bottom_bar' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3 flex items-center gap-2 text-slate-900 font-bold">
              <Copyright className="w-5 h-5 text-purple-600" />
              <h3>Footer Bottom Bar, Copyright & Developer Attribution</h3>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Copyright Text
              </label>
              <input
                type="text"
                value={form.copyrightText || ''}
                onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
                placeholder="© 2026 Ma Gayatri Devi Foundation. All Rights Reserved."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Legal copyright statement shown at the left corner of the footer bottom bar.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Developer / Agency Attribution Credit</h4>
                  <p className="text-xs text-slate-500">Configure clickable credit text shown in the bottom bar.</p>
                </div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.enableAttribution !== false}
                    onChange={(e) => setForm({ ...form, enableAttribution: e.target.checked })}
                    className="rounded text-purple-600 focus:ring-purple-500"
                  />
                  <span>Show Attribution</span>
                </label>
              </div>

              {form.enableAttribution !== false && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-purple-50/50 border border-purple-200/80">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Attribution Prefix Text
                    </label>
                    <input
                      type="text"
                      value={form.attributionPrefix || ''}
                      onChange={(e) => setForm({ ...form, attributionPrefix: e.target.value })}
                      placeholder="Made by"
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Clickable Attribution Name
                    </label>
                    <input
                      type="text"
                      value={form.attributionName || ''}
                      onChange={(e) => setForm({ ...form, attributionName: e.target.value })}
                      placeholder="Manshi Group of Services"
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Attribution Target URL
                    </label>
                    <input
                      type="url"
                      value={form.attributionUrl || ''}
                      onChange={(e) => setForm({ ...form, attributionUrl: e.target.value })}
                      placeholder="https://manshigroup.in"
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs font-medium"
                    />
                  </div>

                  <div className="sm:col-span-2 flex items-center justify-between pt-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.openAttributionInNewTab !== false}
                        onChange={(e) => setForm({ ...form, openAttributionInNewTab: e.target.checked })}
                        className="rounded text-purple-600 focus:ring-purple-500"
                      />
                      <span>Open link in new browser tab (target="_blank" rel="noopener noreferrer")</span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
