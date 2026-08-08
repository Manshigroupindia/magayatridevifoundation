import React, { useState } from 'react';
import { DonatePageSectionSelector } from './donation/DonatePageSectionSelector';
import { AdminDonateUPIManager } from './donation/AdminDonateUPIManager';
import { AdminDonateSubmissionsManager } from './donation/AdminDonateSubmissionsManager';
import {
  AdminDonateHeroManager,
  AdminDonateWhySupportManager,
  AdminDonateInstructionsManager,
  AdminDonateConfirmationConfigManager,
  AdminDonateTrustManager,
  AdminDonateCTAManager,
} from './donation/AdminDonateSectionEditors';
import { LayoutGrid, FileText, QrCode } from 'lucide-react';

export const AdminDonateManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cms' | 'submissions'>('cms');
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  return (
    <div className="space-y-6 font-sans">
      {/* Tab Switcher */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setActiveTab('cms');
              setSelectedSection(null);
            }}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'cms'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            Donation Page CMS Sections
          </button>

          <button
            onClick={() => setActiveTab('submissions')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'submissions'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            Donation Confirmation Records
          </button>
        </div>

        {activeTab === 'cms' && !selectedSection && (
          <button
            onClick={() => setSelectedSection('upi')}
            className="px-4 py-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs flex items-center gap-2"
          >
            <QrCode className="w-4 h-4 text-emerald-600" />
            Quick Access: UPI Settings
          </button>
        )}
      </div>

      {/* Main Tab View */}
      {activeTab === 'submissions' ? (
        <AdminDonateSubmissionsManager />
      ) : (
        <div>
          {!selectedSection ? (
            <DonatePageSectionSelector onSelectSection={(secId) => setSelectedSection(secId)} />
          ) : (
            <div>
              {selectedSection === 'hero' && (
                <AdminDonateHeroManager onBack={() => setSelectedSection(null)} />
              )}
              {selectedSection === 'whysupport' && (
                <AdminDonateWhySupportManager onBack={() => setSelectedSection(null)} />
              )}
              {selectedSection === 'upi' && (
                <AdminDonateUPIManager onBack={() => setSelectedSection(null)} />
              )}
              {selectedSection === 'instructions' && (
                <AdminDonateInstructionsManager onBack={() => setSelectedSection(null)} />
              )}
              {selectedSection === 'confirmation' && (
                <AdminDonateConfirmationConfigManager onBack={() => setSelectedSection(null)} />
              )}
              {selectedSection === 'trust' && (
                <AdminDonateTrustManager onBack={() => setSelectedSection(null)} />
              )}
              {selectedSection === 'cta' && (
                <AdminDonateCTAManager onBack={() => setSelectedSection(null)} />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
