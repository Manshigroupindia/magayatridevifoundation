import React, { useState, useEffect } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useBranding } from '../../context/BrandingContext';
import { BrandingSettings, WebsiteSettings } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { Settings, Save, Sparkles, Sliders, Image as ImageIcon, Search, ShieldCheck } from 'lucide-react';

export const AdminSettingsManager: React.FC = () => {
  const { branding, settings, loading } = useBranding();

  const [activeTab, setActiveTab] = useState<'branding' | 'settings' | 'seo'>('branding');
  const [brandingForm, setBrandingForm] = useState<BrandingSettings>(branding);
  const [settingsForm, setSettingsForm] = useState<WebsiteSettings & { ogImageUrl?: string }>(settings);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (branding) setBrandingForm(branding);
    if (settings) setSettingsForm(settings);
  }, [branding, settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);
    try {
      await setDoc(doc(db, 'branding', 'main'), brandingForm, { merge: true });
      await setDoc(doc(db, 'settings', 'main'), settingsForm, { merge: true });
      setSuccess('Branding, Website Settings & SEO updated successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Settings className="w-5 h-5 text-emerald-600" />
            Branding & Website Settings
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage logos, favicons, site titles, color themes, section toggles, and search engine SEO.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('branding')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'branding'
                ? 'bg-white text-emerald-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Branding
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'settings'
                ? 'bg-white text-emerald-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            Website Settings
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('seo')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'seo'
                ? 'bg-white text-emerald-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            SEO
          </button>
        </div>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500 font-medium">Loading Settings...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* TAB 1: BRANDING */}
          {activeTab === 'branding' && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Brand Assets & Logos</h3>
                  <p className="text-xs text-slate-500">
                    Upload high-resolution logos to Cloudinary. Primary Website Logo is the single source of truth that automatically syncs across Navbar, Footer, Favicon, and Mobile Drawer.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                  <ImageUploader
                    label="Primary Website Logo * (Single Source of Truth - Used across Navbar, Footer, Favicon & Mobile)"
                    value={brandingForm.logoUrl || ''}
                    onChange={(url) => setBrandingForm({ ...brandingForm, logoUrl: url })}
                    folder="magayatri-foundation/branding"
                  />
                  <p className="text-[11px] text-emerald-800 font-medium mt-2">
                    💡 Changing this logo updates the entire website in real-time.
                  </p>
                </div>

                <ImageUploader
                  label="Favicon Icon (Optional override - PNG/SVG/ICO)"
                  value={brandingForm.faviconUrl || ''}
                  onChange={(url) => setBrandingForm({ ...brandingForm, faviconUrl: url })}
                  folder="magayatri-foundation/branding"
                />

                <ImageUploader
                  label="Footer Logo (Optional override)"
                  value={brandingForm.footerLogoUrl || ''}
                  onChange={(url) => setBrandingForm({ ...brandingForm, footerLogoUrl: url })}
                  folder="magayatri-foundation/branding"
                />

                <ImageUploader
                  label="Mobile Drawer Logo (Optional override)"
                  value={brandingForm.mobileLogoUrl || ''}
                  onChange={(url) => setBrandingForm({ ...brandingForm, mobileLogoUrl: url })}
                  folder="magayatri-foundation/branding"
                />

                <ImageUploader
                  label="Admin Login Logo (Optional override)"
                  value={brandingForm.loginLogoUrl || ''}
                  onChange={(url) => setBrandingForm({ ...brandingForm, loginLogoUrl: url })}
                  folder="magayatri-foundation/branding"
                />
              </div>
            </div>
          )}

          {/* TAB 2: WEBSITE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">Global Website Configuration</h3>
                <p className="text-xs text-slate-500">Note: Contact details belong strictly to <strong>Global Contact Sync</strong>.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Organization Name</label>
                  <input
                    type="text"
                    value={settingsForm.siteName || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, siteName: e.target.value })}
                    placeholder="Ma Gayatri Devi Foundation"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Copyright Footer Text</label>
                  <input
                    type="text"
                    value={settingsForm.copyrightText || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, copyrightText: e.target.value })}
                    placeholder="© 2026 Ma Gayatri Devi Foundation. All Rights Reserved."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Primary Color (Hex)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={settingsForm.primaryColor || '#005131'}
                      onChange={(e) => setSettingsForm({ ...settingsForm, primaryColor: e.target.value })}
                      className="w-10 h-10 rounded-xl border border-slate-300 cursor-pointer p-1"
                    />
                    <input
                      type="text"
                      value={settingsForm.primaryColor || '#005131'}
                      onChange={(e) => setSettingsForm({ ...settingsForm, primaryColor: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Secondary Accent Color (Hex)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={settingsForm.secondaryColor || '#FF8A00'}
                      onChange={(e) => setSettingsForm({ ...settingsForm, secondaryColor: e.target.value })}
                      className="w-10 h-10 rounded-xl border border-slate-300 cursor-pointer p-1"
                    />
                    <input
                      type="text"
                      value={settingsForm.secondaryColor || '#FF8A00'}
                      onChange={(e) => setSettingsForm({ ...settingsForm, secondaryColor: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Feature Visibility Toggles */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Section Visibility Toggles</h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-emerald-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={settingsForm.enableTopBar !== false}
                      onChange={(e) => setSettingsForm({ ...settingsForm, enableTopBar: e.target.checked })}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">Top Contact Bar</span>
                      <span className="text-[10px] text-slate-500">Show phone/email top bar above main navbar</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-emerald-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={settingsForm.enableDonationCTA !== false}
                      onChange={(e) => setSettingsForm({ ...settingsForm, enableDonationCTA: e.target.checked })}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-800">Donation CTA Banner</span>
                      <span className="text-[10px] text-slate-500 block">Show bottom donation callout section</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-emerald-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={settingsForm.enableTestimonials !== false}
                      onChange={(e) => setSettingsForm({ ...settingsForm, enableTestimonials: e.target.checked })}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">Voices of Change Section</span>
                      <span className="text-[10px] text-slate-500">Enable community feedback & reviews</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-emerald-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={settingsForm.enablePartners !== false}
                      onChange={(e) => setSettingsForm({ ...settingsForm, enablePartners: e.target.checked })}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">CSR Partners Banner</span>
                      <span className="text-[10px] text-slate-500">Show corporate partner logos ribbon</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SEO */}
          {activeTab === 'seo' && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Search className="w-4 h-4 text-emerald-600" />
                  Search Engine Optimization (SEO)
                </h3>
                <p className="text-xs text-slate-500">Optimize meta titles, descriptions, and OpenGraph social sharing graphics.</p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Website Browser Title (Meta Title) *</label>
                <input
                  type="text"
                  value={settingsForm.siteTitle || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, siteTitle: e.target.value })}
                  placeholder="Ma Gayatri Devi Foundation | Empowering Nature & Humanity"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Meta Description (Search Engines) *</label>
                <textarea
                  rows={3}
                  value={settingsForm.metaDescription || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, metaDescription: e.target.value })}
                  placeholder="Fostering education, healthcare, and sustainable communities to uplift lives..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed"
                />
              </div>

              <ImageUploader
                label="OG Share Banner Image (Cloudinary / Social Media Preview)"
                value={settingsForm.ogImageUrl || ''}
                onChange={(url) => setSettingsForm({ ...settingsForm, ogImageUrl: url })}
                folder="magayatri-foundation/seo"
              />

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  Search Engine Indexing Active
                </div>
                <p className="text-emerald-800">
                  Sitemap and robots meta headers are configured for Google, Bing, and social sharing bots.
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-4 border-t border-slate-200">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving Settings...' : 'Save All Settings'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
