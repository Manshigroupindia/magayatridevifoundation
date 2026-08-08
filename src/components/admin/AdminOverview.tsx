import React from 'react';
import {
  Image as ImageIcon,
  Award,
  Users,
  Calendar,
  Layers,
  HeartHandshake,
  QrCode,
  Database,
  Plus,
  ArrowUpRight,
  Globe,
  Settings,
  Phone,
  LayoutGrid,
  CheckCircle2,
} from 'lucide-react';
import {
  useHeroSlides,
  useGalleryData,
  useCertificatesData,
  useTeamData,
  useEventsData,
  useServicesData,
  useDonationSettings,
} from '../../hooks/useCMSContent';
import { initializeFirestoreCMS } from '../../services/seedData';
import { UpiQRCode } from '../common/UpiQRCode';

interface AdminOverviewProps {
  onNavigate: (tabId: string, sectionId?: string) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ onNavigate }) => {
  const { slides } = useHeroSlides(false);
  const { gallery } = useGalleryData(false);
  const { certificates } = useCertificatesData(false);
  const { team } = useTeamData(false);
  const { events } = useEventsData(false);
  const { services } = useServicesData(false);
  const { donationSettings } = useDonationSettings();

  const [seeding, setSeeding] = React.useState(false);
  const [seedMessage, setSeedMessage] = React.useState<string | null>(null);

  const handleSeed = async () => {
    if (window.confirm('Initialize default CMS records in Firestore? Existing records will be merged.')) {
      setSeeding(true);
      setSeedMessage(null);
      const res = await initializeFirestoreCMS();
      setSeeding(false);
      setSeedMessage(res.message);
    }
  };

  const summaryCards = [
    { title: 'Total Hero Slides', count: slides.length, section: 'hero', icon: Layers, color: 'bg-emerald-50 text-emerald-700' },
    { title: 'Total Services', count: services.length, section: 'services', icon: HeartHandshake, color: 'bg-teal-50 text-teal-700' },
    { title: 'Total Events', count: events.length, section: 'events', icon: Calendar, color: 'bg-indigo-50 text-indigo-700' },
    { title: 'Total Gallery Images', count: gallery.length, section: 'gallery', icon: ImageIcon, color: 'bg-blue-50 text-blue-700' },
    { title: 'Total Certificates', count: certificates.length, section: 'certificates', icon: Award, color: 'bg-amber-50 text-amber-700' },
    { title: 'Total Team Members', count: team.length, section: 'team', icon: Users, color: 'bg-purple-50 text-purple-700' },
  ];

  return (
    <div className="space-y-8 font-sans">
      {/* Top Welcome Control Center Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-800/80 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              Admin Dashboard
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Website Status: Live & Operational
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Overview & Control Center</h2>
          <p className="text-sm text-emerald-100/80 mt-1 max-w-xl">
            Real-time control over homepage sections, global contact details, and site settings.
          </p>
        </div>

        <button
          onClick={handleSeed}
          disabled={seeding}
          className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg transition-all flex items-center gap-2 shrink-0 disabled:opacity-50"
        >
          <Database className="w-4 h-4" />
          {seeding ? 'Initializing Firestore...' : 'Seed Default CMS Data'}
        </button>
      </div>

      {seedMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold">
          {seedMessage}
        </div>
      )}

      {/* Summary Stat Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {summaryCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <button
              key={card.title}
              onClick={() => onNavigate('homepage', card.section)}
              className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all text-left group"
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-3 ${card.color}`}>
                <IconComponent className="w-5 h-5" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{card.count}</p>
              <p className="text-xs font-bold text-slate-500 mt-1 truncate">{card.title}</p>
            </button>
          );
        })}
      </div>

      {/* Quick Actions & Live Donation QR Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions Panel */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-600" />
              Quick Actions
            </h3>
            <span className="text-xs font-semibold text-slate-400">Shortcuts to main modules</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => onNavigate('homepage')}
              className="p-5 rounded-2xl bg-emerald-50/60 hover:bg-emerald-100/80 border border-emerald-200/80 text-left transition-all flex flex-col justify-between group h-36"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-2 shadow-md">
                <LayoutGrid className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-900">Edit Home Page</p>
                <p className="text-[11px] text-slate-600 mt-0.5">Select & edit 15 homepage sections</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-emerald-700 self-end group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="p-5 rounded-2xl bg-blue-50/60 hover:bg-blue-100/80 border border-blue-200/80 text-left transition-all flex flex-col justify-between group h-36"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-2 shadow-md">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-blue-900">Manage Contact Details</p>
                <p className="text-[11px] text-slate-600 mt-0.5">Single source of truth sync</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-blue-700 self-end group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('settings')}
              className="p-5 rounded-2xl bg-purple-50/60 hover:bg-purple-100/80 border border-purple-200/80 text-left transition-all flex flex-col justify-between group h-36"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-2 shadow-md">
                <Settings className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-purple-900">Branding & Settings</p>
                <p className="text-[11px] text-slate-600 mt-0.5">Logos, colors & SEO meta</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-purple-700 self-end group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* System & Integration Status */}
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Live System Integrations</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <div>
                  <p className="text-xs font-bold text-slate-900">Firestore Realtime</p>
                  <p className="text-[10px] text-slate-500">Live Database Connected</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <div>
                  <p className="text-xs font-bold text-slate-900">Cloudinary CDN</p>
                  <p className="text-[10px] text-slate-500">Image Asset Host Active</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <div>
                  <p className="text-xs font-bold text-slate-900">Firebase Auth</p>
                  <p className="text-[10px] text-slate-500">Admin Session Secured</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Donation / UPI Status Box */}
        <div className="bg-gradient-to-br from-emerald-950 to-slate-900 rounded-3xl p-6 text-white border border-emerald-800/40 shadow-sm flex flex-col items-center text-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/60 text-emerald-300 text-xs font-semibold mb-3">
              <QrCode className="w-3.5 h-3.5" />
              Donation / UPI Status
            </div>
            <h4 className="text-lg font-bold text-white">Active Payment Config</h4>
            <p className="text-xs text-emerald-100/70 mt-1">
              UPI ID: <span className="font-mono font-bold text-emerald-300">{donationSettings.upiId || 'magayatridevi@upi'}</span>
            </p>
            <p className="text-[11px] text-slate-300 mt-0.5">Merchant: {donationSettings.merchantName}</p>
          </div>

          <div className="my-4 p-3 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-md">
            <UpiQRCode upiId={donationSettings.upiId} merchantName={donationSettings.merchantName} size={150} />
          </div>

          <button
            onClick={() => onNavigate('homepage', 'donation')}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-md"
          >
            Manage UPI & Bank Details
          </button>
        </div>
      </div>
    </div>
  );
};
