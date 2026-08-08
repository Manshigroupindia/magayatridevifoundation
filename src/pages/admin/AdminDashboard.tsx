import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from '../../router/Router';
import {
  LayoutDashboard,
  LayoutGrid,
  Info,
  Phone,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
  Briefcase,
  Calendar,
  Image as ImageIcon,
  Heart,
  Layers,
  Users,
} from 'lucide-react';

import { AdminOverview } from '../../components/admin/AdminOverview';
import { HomePageSectionSelector, HOME_SECTIONS } from '../../components/admin/HomePageSectionSelector';

// Home Section Editors
import { AdminHeroManager } from '../../components/admin/AdminHeroManager';
import { AdminImpactManager } from '../../components/admin/AdminImpactManager';
import { AdminAboutManager } from '../../components/admin/AdminAboutManager';
import { AdminServicesManager } from '../../components/admin/AdminServicesManager';
import { AdminMissionManager } from '../../components/admin/AdminMissionManager';
import { AdminWhyChooseUsManager } from '../../components/admin/AdminWhyChooseUsManager';
import { AdminEventsManager } from '../../components/admin/AdminEventsManager';
import { AdminGalleryManager } from '../../components/admin/AdminGalleryManager';
import { AdminCertificatesManager } from '../../components/admin/AdminCertificatesManager';
import { AdminTeamManager } from '../../components/admin/AdminTeamManager';
import { AdminDonationManager } from '../../components/admin/AdminDonationManager';
import { AdminDonateManager } from '../../components/admin/AdminDonateManager';
import { AdminTestimonialsManager } from '../../components/admin/AdminTestimonialsManager';
import { AdminPartnersManager } from '../../components/admin/AdminPartnersManager';
import { AdminFAQManager } from '../../components/admin/AdminFAQManager';
import { AdminContactCTAManager } from '../../components/admin/AdminContactCTAManager';

// About Page CMS Components
import { AboutPageSectionSelector, ABOUT_SECTIONS } from '../../components/admin/about/AboutPageSectionSelector';
import { AdminAboutHeroManager } from '../../components/admin/about/AdminAboutHeroManager';
import { AdminAboutWhoWeAreManager } from '../../components/admin/about/AdminAboutWhoWeAreManager';
import { AdminAboutMissionManager } from '../../components/admin/about/AdminAboutMissionManager';
import { AdminAboutVisionManager } from '../../components/admin/about/AdminAboutVisionManager';
import { AdminAboutValuesManager } from '../../components/admin/about/AdminAboutValuesManager';
import { AdminAboutImpactManager } from '../../components/admin/about/AdminAboutImpactManager';
import { AdminAboutJourneyManager } from '../../components/admin/about/AdminAboutJourneyManager';
import { AdminAboutTeamManager } from '../../components/admin/about/AdminAboutTeamManager';
import { AdminAboutWhyWeExistManager } from '../../components/admin/about/AdminAboutWhyWeExistManager';
import { AdminAboutCTAManager } from '../../components/admin/about/AdminAboutCTAManager';

// Services Page CMS Components
import { ServicesPageSectionSelector, SERVICES_SECTIONS } from '../../components/admin/services/ServicesPageSectionSelector';
import { AdminServicesHeroManager } from '../../components/admin/services/AdminServicesHeroManager';
import { AdminServicesIntroManager } from '../../components/admin/services/AdminServicesIntroManager';
import { AdminServicesListManager } from '../../components/admin/services/AdminServicesListManager';
import { AdminServicesImpactManager } from '../../components/admin/services/AdminServicesImpactManager';
import { AdminServicesProcessManager } from '../../components/admin/services/AdminServicesProcessManager';
import { AdminServicesCommitmentManager } from '../../components/admin/services/AdminServicesCommitmentManager';
import { AdminServicesCTAManager } from '../../components/admin/services/AdminServicesCTAManager';

// Events Page CMS Components
import { EventsPageSectionSelector, EVENTS_SECTIONS } from '../../components/admin/events/EventsPageSectionSelector';
import { AdminEventsHeroManager } from '../../components/admin/events/AdminEventsHeroManager';
import { AdminEventsIntroManager } from '../../components/admin/events/AdminEventsIntroManager';
import { AdminEventsListManager } from '../../components/admin/events/AdminEventsListManager';
import { AdminEventCategoriesManager } from '../../components/admin/events/AdminEventCategoriesManager';
import { AdminEventsImpactManager } from '../../components/admin/events/AdminEventsImpactManager';
import { AdminEventsCTAManager } from '../../components/admin/events/AdminEventsCTAManager';

// Global & Settings Managers
import { AdminFooterManager } from '../../components/admin/footer/AdminFooterManager';
import { AdminContactManager } from '../../components/admin/AdminContactManager';
import { AdminSettingsManager } from '../../components/admin/AdminSettingsManager';
import { useContactMessages } from '../../hooks/useCMSContent';

export const AdminDashboard: React.FC = () => {
  const { currentUser, isAdmin, logout, loading } = useAuth();
  const { navigate } = useRouter();
  const { unreadCount } = useContactMessages();

  // Active top-level sidebar tab ('overview' | 'homepage' | 'aboutus' | 'contact' | 'settings')
  const [activeTab, setActiveTab] = useState<string>('overview');

  // Currently selected section under 'homepage'
  const [selectedHomeSection, setSelectedHomeSection] = useState<string | null>(null);

  // Currently selected section under 'aboutus'
  const [selectedAboutSection, setSelectedAboutSection] = useState<string | null>(null);

  // Currently selected section under 'services'
  const [selectedServicesSection, setSelectedServicesSection] = useState<string | null>(null);

  // Currently selected section under 'events'
  const [selectedEventsSection, setSelectedEventsSection] = useState<string | null>(null);

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Protected Route Check
  if (!loading && (!currentUser || !isAdmin)) {
    navigate('/admin/login');
    return null;
  }

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/admin/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleNavigate = (tabId: string, sectionId?: string) => {
    setActiveTab(tabId);
    if (tabId === 'homepage') {
      setSelectedHomeSection(sectionId || null);
    } else if (tabId === 'aboutus') {
      setSelectedAboutSection(sectionId || null);
    } else if (tabId === 'services') {
      setSelectedServicesSection(sectionId || null);
    } else if (tabId === 'events') {
      setSelectedEventsSection(sectionId || null);
    } else {
      setSelectedHomeSection(null);
      setSelectedAboutSection(null);
      setSelectedServicesSection(null);
      setSelectedEventsSection(null);
    }
    setMobileSidebarOpen(false);
  };

  // MAIN NAVIGATION ITEMS
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'homepage', label: 'Home Page', icon: LayoutGrid },
    { id: 'aboutus', label: 'About Us', icon: Info },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'donation', label: 'Donation', icon: Heart },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'footer', label: 'Footer', icon: Layers },
    { id: 'contact', label: 'Global Contact Sync', icon: Phone },
    { id: 'settings', label: 'Branding & Settings', icon: Settings },
  ];

  const currentHomeSec = HOME_SECTIONS.find((s) => s.id === selectedHomeSection);
  const currentAboutSec = ABOUT_SECTIONS.find((s) => s.id === selectedAboutSection);
  const currentServicesSec = SERVICES_SECTIONS.find((s) => s.id === selectedServicesSection);
  const currentEventsSec = EVENTS_SECTIONS.find((s) => s.id === selectedEventsSection);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Top Header Bar */}
      <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-white leading-tight">Admin CMS</h1>
              <p className="text-[10px] text-emerald-400 font-semibold hidden sm:block">Ma Gayatri Devi Foundation</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">View Live Website</span>
          </a>

          <div className="h-6 w-px bg-slate-800 hidden sm:block" />

          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-semibold text-white truncate max-w-[160px]">
              {currentUser?.email || 'admin@foundation.org'}
            </span>
            <span className="text-[10px] text-emerald-400 font-medium">Authenticated Admin</span>
          </div>

          <button
            onClick={handleLogout}
            className="p-2 rounded-xl bg-red-950/60 hover:bg-red-900 border border-red-800/60 text-red-300 text-xs font-semibold transition-colors flex items-center gap-1.5"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Admin Layout */}
      <div className="flex-1 flex relative">
        {/* Sidebar Navigation */}
        <aside
          className={`fixed lg:sticky top-[57px] left-0 z-30 w-64 bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col justify-between h-[calc(100vh-57px)] transition-transform duration-300 ${
            mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/50'
                      : 'hover:bg-slate-800 hover:text-white text-slate-400'
                  }`}
                >
                  <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.id === 'contact' && unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sidebar Bottom */}
          <div className="p-4 border-t border-slate-800 space-y-3">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-red-950/50 hover:bg-red-900 border border-red-800/60 text-red-300 text-xs font-bold transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
            <div className="text-[10px] text-slate-500 text-center">
              Cloudinary & Firestore Synced
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full overflow-x-hidden">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <AdminOverview onNavigate={handleNavigate} />
          )}

          {/* TAB 2: HOME PAGE */}
          {activeTab === 'homepage' && (
            <div className="space-y-6">
              {!selectedHomeSection ? (
                <HomePageSectionSelector
                  onSelectSection={(sectionId) => setSelectedHomeSection(sectionId)}
                />
              ) : (
                <div className="space-y-6">
                  {/* BREADCRUMB HEADER */}
                  <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <button
                        onClick={() => setSelectedHomeSection(null)}
                        className="hover:text-emerald-700 transition-colors"
                      >
                        Home Page
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-900">{currentHomeSec?.title || 'Section Editor'}</span>
                    </div>

                    <button
                      onClick={() => setSelectedHomeSection(null)}
                      className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-bold text-xs border border-slate-200 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back to Home Page Sections
                    </button>
                  </div>

                  {selectedHomeSection === 'hero' && <AdminHeroManager />}
                  {selectedHomeSection === 'impact' && <AdminImpactManager />}
                  {selectedHomeSection === 'about' && <AdminAboutManager />}
                  {selectedHomeSection === 'services' && <AdminServicesManager />}
                  {selectedHomeSection === 'mission' && <AdminMissionManager />}
                  {selectedHomeSection === 'whychooseus' && <AdminWhyChooseUsManager />}
                  {selectedHomeSection === 'events' && <AdminEventsManager />}
                  {selectedHomeSection === 'gallery' && <AdminGalleryManager />}
                  {selectedHomeSection === 'certificates' && <AdminCertificatesManager />}
                  {selectedHomeSection === 'team' && <AdminTeamManager />}
                  {selectedHomeSection === 'donation' && <AdminDonationManager />}
                  {selectedHomeSection === 'testimonials' && <AdminTestimonialsManager />}
                  {selectedHomeSection === 'partners' && <AdminPartnersManager />}
                  {selectedHomeSection === 'faq' && <AdminFAQManager />}
                  {selectedHomeSection === 'contactcta' && <AdminContactCTAManager />}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ABOUT US */}
          {activeTab === 'aboutus' && (
            <div className="space-y-6">
              {!selectedAboutSection ? (
                <AboutPageSectionSelector
                  onSelectSection={(sectionId) => setSelectedAboutSection(sectionId)}
                />
              ) : (
                <div className="space-y-6">
                  {/* ABOUT BREADCRUMB HEADER */}
                  <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <button
                        onClick={() => setSelectedAboutSection(null)}
                        className="hover:text-emerald-700 transition-colors"
                      >
                        About Us
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-900">{currentAboutSec?.title || 'Section Editor'}</span>
                    </div>

                    <button
                      onClick={() => setSelectedAboutSection(null)}
                      className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-bold text-xs border border-slate-200 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back to About Us Sections
                    </button>
                  </div>

                  {selectedAboutSection === 'hero' && <AdminAboutHeroManager />}
                  {selectedAboutSection === 'whoweare' && <AdminAboutWhoWeAreManager />}
                  {selectedAboutSection === 'mission' && <AdminAboutMissionManager />}
                  {selectedAboutSection === 'vision' && <AdminAboutVisionManager />}
                  {selectedAboutSection === 'values' && <AdminAboutValuesManager />}
                  {selectedAboutSection === 'impact' && <AdminAboutImpactManager />}
                  {selectedAboutSection === 'journey' && <AdminAboutJourneyManager />}
                  {selectedAboutSection === 'team' && <AdminAboutTeamManager />}
                  {selectedAboutSection === 'whyweexist' && <AdminAboutWhyWeExistManager />}
                  {selectedAboutSection === 'cta' && <AdminAboutCTAManager />}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SERVICES */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              {!selectedServicesSection ? (
                <ServicesPageSectionSelector
                  onSelectSection={(sectionId) => setSelectedServicesSection(sectionId)}
                />
              ) : (
                <div className="space-y-6">
                  {/* SERVICES BREADCRUMB HEADER */}
                  <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <button
                        onClick={() => setSelectedServicesSection(null)}
                        className="hover:text-emerald-700 transition-colors"
                      >
                        Services
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-900">{currentServicesSec?.title || 'Section Editor'}</span>
                    </div>

                    <button
                      onClick={() => setSelectedServicesSection(null)}
                      className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-bold text-xs border border-slate-200 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back to Services Sections
                    </button>
                  </div>

                  {selectedServicesSection === 'hero' && (
                    <AdminServicesHeroManager onBack={() => setSelectedServicesSection(null)} />
                  )}
                  {selectedServicesSection === 'intro' && (
                    <AdminServicesIntroManager onBack={() => setSelectedServicesSection(null)} />
                  )}
                  {selectedServicesSection === 'services' && (
                    <AdminServicesListManager onBack={() => setSelectedServicesSection(null)} />
                  )}
                  {selectedServicesSection === 'impact' && (
                    <AdminServicesImpactManager onBack={() => setSelectedServicesSection(null)} />
                  )}
                  {selectedServicesSection === 'process' && (
                    <AdminServicesProcessManager onBack={() => setSelectedServicesSection(null)} />
                  )}
                  {selectedServicesSection === 'commitment' && (
                    <AdminServicesCommitmentManager onBack={() => setSelectedServicesSection(null)} />
                  )}
                  {selectedServicesSection === 'cta' && (
                    <AdminServicesCTAManager onBack={() => setSelectedServicesSection(null)} />
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: EVENTS */}
          {activeTab === 'events' && (
            <div className="space-y-6">
              {!selectedEventsSection ? (
                <EventsPageSectionSelector
                  onSelectSection={(sectionId) => setSelectedEventsSection(sectionId)}
                />
              ) : (
                <div className="space-y-6">
                  {/* EVENTS BREADCRUMB HEADER */}
                  <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <button
                        onClick={() => setSelectedEventsSection(null)}
                        className="hover:text-emerald-700 transition-colors"
                      >
                        Events
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-900">{currentEventsSec?.title || 'Section Editor'}</span>
                    </div>

                    <button
                      onClick={() => setSelectedEventsSection(null)}
                      className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-bold text-xs border border-slate-200 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back to Events Sections
                    </button>
                  </div>

                  {selectedEventsSection === 'hero' && (
                    <AdminEventsHeroManager onBack={() => setSelectedEventsSection(null)} />
                  )}
                  {selectedEventsSection === 'intro' && (
                    <AdminEventsIntroManager onBack={() => setSelectedEventsSection(null)} />
                  )}
                  {selectedEventsSection === 'events' && (
                    <AdminEventsListManager onBack={() => setSelectedEventsSection(null)} />
                  )}
                  {selectedEventsSection === 'categories' && (
                    <AdminEventCategoriesManager onBack={() => setSelectedEventsSection(null)} />
                  )}
                  {selectedEventsSection === 'impact' && (
                    <AdminEventsImpactManager onBack={() => setSelectedEventsSection(null)} />
                  )}
                  {selectedEventsSection === 'cta' && (
                    <AdminEventsCTAManager onBack={() => setSelectedEventsSection(null)} />
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: GALLERY */}
          {activeTab === 'gallery' && <AdminGalleryManager />}

          {/* TAB 7: DONATION */}
          {activeTab === 'donation' && <AdminDonateManager />}

          {/* TAB 8: GLOBAL TEAM */}
          {activeTab === 'team' && <AdminTeamManager />}

          {/* TAB 9: FOOTER */}
          {activeTab === 'footer' && <AdminFooterManager />}

          {/* TAB 9: GLOBAL CONTACT SYNC */}
          {activeTab === 'contact' && <AdminContactManager />}

          {/* TAB 10: BRANDING & SETTINGS */}
          {activeTab === 'settings' && <AdminSettingsManager />}
        </main>
      </div>
    </div>
  );
};
