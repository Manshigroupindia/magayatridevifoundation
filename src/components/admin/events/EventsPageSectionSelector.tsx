import React from 'react';
import {
  Layers,
  Sparkles,
  Calendar,
  Tag,
  BarChart3,
  Megaphone,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export interface EventsSectionConfig {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  badge: string;
  color: string;
}

export const EVENTS_SECTIONS: EventsSectionConfig[] = [
  {
    id: 'hero',
    title: 'Events Hero',
    subtitle: 'Edit inner page header, title, badge, breadcrumbs & main hero image.',
    icon: Layers,
    badge: 'Header & Banner',
    color: 'from-emerald-600 to-teal-700',
  },
  {
    id: 'intro',
    title: 'Events Introduction',
    subtitle: 'Edit narrative text, intro photo, badge, and foundation info link.',
    icon: Sparkles,
    badge: 'Narrative Story',
    color: 'from-teal-600 to-cyan-700',
  },
  {
    id: 'events',
    title: 'Latest Events Management',
    subtitle: 'Add, edit, delete, reorder events, dates, images, galleries & draft status.',
    icon: Calendar,
    badge: 'Core Events Grid',
    color: 'from-indigo-600 to-blue-700',
  },
  {
    id: 'categories',
    title: 'Event Categories / Work Areas',
    subtitle: 'Manage categories (Food Distribution, Environment, Animal Welfare, etc.).',
    icon: Tag,
    badge: 'Categories & Areas',
    color: 'from-purple-600 to-pink-700',
  },
  {
    id: 'impact',
    title: 'Impact & Statistics',
    subtitle: 'View & update centralized foundation impact metrics (4+ Years, 64+ Events, 1754+ Reached).',
    icon: BarChart3,
    badge: 'Single Source of Truth',
    color: 'from-amber-600 to-orange-700',
  },
  {
    id: 'cta',
    title: 'Community CTA Banner',
    subtitle: 'Edit bottom banner, background image, and call-to-action button links.',
    icon: Megaphone,
    badge: 'Footer CTA',
    color: 'from-emerald-700 to-green-900',
  },
];

interface EventsPageSectionSelectorProps {
  onSelectSection: (sectionId: string) => void;
}

export const EventsPageSectionSelector: React.FC<EventsPageSectionSelectorProps> = ({ onSelectSection }) => {
  return (
    <div className="space-y-6 font-sans">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-800/80 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              CMS Management
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              Events Page Controls
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Events Page CMS</h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 mt-1 max-w-xl">
            Select a section below to update live event listings, categories, hero text, photo galleries, and CTA banners.
          </p>
        </div>
      </div>

      {/* Grid of 6 Section Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EVENTS_SECTIONS.map((sec) => {
          const IconComp = sec.icon;
          return (
            <button
              key={sec.id}
              onClick={() => onSelectSection(sec.id)}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all text-left flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${sec.color} text-white flex items-center justify-center shadow-md`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors">
                    {sec.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {sec.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {sec.subtitle}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:text-emerald-800">
                <span>Edit Section</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
