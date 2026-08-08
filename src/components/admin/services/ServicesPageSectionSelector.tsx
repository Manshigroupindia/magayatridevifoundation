import React from 'react';
import {
  Layers,
  Info,
  Grid,
  BarChart3,
  ListOrdered,
  Compass,
  Megaphone,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export interface ServicesSectionCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

export const SERVICES_SECTIONS: ServicesSectionCard[] = [
  {
    id: 'hero',
    title: 'Services Hero',
    subtitle: 'Inner Banner',
    description: 'Edit small label, headline, description, background image, and breadcrumbs.',
    icon: Layers,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400',
  },
  {
    id: 'intro',
    title: 'Introduction / Our Work',
    subtitle: 'Split Story Section',
    description: 'Update "WHAT WE DO" headline, narrative paragraphs, photo, & CTA link.',
    icon: Info,
    color: 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-400',
  },
  {
    id: 'services',
    title: 'Services Grid',
    subtitle: '6 Default Services',
    description: 'Add, edit, delete, reorder, or toggle status for food, education, skill, medical, homeless, & housing services.',
    icon: Grid,
    color: 'bg-teal-50 text-teal-700 border-teal-200 hover:border-teal-400',
  },
  {
    id: 'impact',
    title: 'Our Impact / Statistics',
    subtitle: 'Verified Stats',
    description: 'Edit 4+ Years, 64+ Events, 1754+ People Reached, & 17 Awards counters.',
    icon: BarChart3,
    color: 'bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-400',
  },
  {
    id: 'process',
    title: 'How We Help',
    subtitle: '4-Step Process',
    description: 'Manage 01 Identify Needs, 02 Mobilize Resources, 03 Deliver Support, & 04 Create Impact steps.',
    icon: ListOrdered,
    color: 'bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-400',
  },
  {
    id: 'commitment',
    title: 'Our Commitment',
    subtitle: 'Visual Highlights',
    description: 'Edit commitment heading, description, background image, and 3 key principles.',
    icon: Compass,
    color: 'bg-cyan-50 text-cyan-700 border-cyan-200 hover:border-cyan-400',
  },
  {
    id: 'cta',
    title: 'Call To Action',
    subtitle: 'Bottom Banner',
    description: 'Manage CTA title, description, background image, and Donate/Contact button links.',
    icon: Megaphone,
    color: 'bg-slate-100 text-slate-800 border-slate-200 hover:border-slate-400',
  },
];

interface ServicesPageSectionSelectorProps {
  onSelectSection: (sectionId: string) => void;
}

export const ServicesPageSectionSelector: React.FC<ServicesPageSectionSelectorProps> = ({
  onSelectSection,
}) => {
  return (
    <div className="space-y-8 font-sans">
      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Services CMS
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Services Sections</h2>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            Select a section to edit. Granular, real-time control over all Services page components.
          </p>
        </div>

        <div className="text-xs font-semibold px-4 py-2 bg-slate-100 rounded-2xl text-slate-600 border border-slate-200 shrink-0">
          {SERVICES_SECTIONS.length} Sections Configurable
        </div>
      </div>

      {/* Grid of Section Cards (Desktop 3, Tablet 2, Mobile 1) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES_SECTIONS.map((sec) => {
          const IconComp = sec.icon;
          return (
            <div
              key={sec.id}
              onClick={() => onSelectSection(sec.id)}
              className="group bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${sec.color} transition-transform group-hover:scale-110 duration-300`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    {sec.subtitle}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {sec.title}
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed font-normal">
                  {sec.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:text-emerald-800">
                <span>Edit Section</span>
                <div className="w-8 h-8 rounded-xl bg-emerald-50 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-all">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
