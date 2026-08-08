import React from 'react';
import {
  FileText,
  Link,
  Shield,
  Share2,
  Copyright,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export interface FooterSectionCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

export const FOOTER_SECTIONS: FooterSectionCard[] = [
  {
    id: 'branding_description',
    title: 'Branding & Description',
    subtitle: 'Foundation Story & NGO Badge',
    description: 'Edit short footer description narrative and government section 80G registration badge text.',
    icon: FileText,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400',
  },
  {
    id: 'quick_links',
    title: 'Quick Links Column',
    subtitle: 'Primary Navigation Links',
    description: 'Manage main navigation links (Title, URL, Order, Enable/Disable, Open in New Tab).',
    icon: Link,
    color: 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-400',
  },
  {
    id: 'governance_links',
    title: 'Governance Links Column',
    subtitle: 'Secondary & Policy Links',
    description: 'Manage governance and compliance links (Contact, 80G, Transparency, Terms).',
    icon: Shield,
    color: 'bg-teal-50 text-teal-700 border-teal-200 hover:border-teal-400',
  },
  {
    id: 'connect_social',
    title: 'Connect & Social Links',
    subtitle: 'Social Channels Overview',
    description: 'Edit column title & description. Social media URLs sync live from Global Contact Sync.',
    icon: Share2,
    color: 'bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-400',
  },
  {
    id: 'bottom_bar',
    title: 'Bottom Bar & Attribution',
    subtitle: 'Copyright & Developer Credit',
    description: 'Edit copyright text, developer attribution text (e.g. Made by Manshi Group of Services), & website link.',
    icon: Copyright,
    color: 'bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-400',
  },
];

interface FooterSectionSelectorProps {
  onSelectSection: (sectionId: string) => void;
}

export const FooterSectionSelector: React.FC<FooterSectionSelectorProps> = ({
  onSelectSection,
}) => {
  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Website Footer CMS
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Footer CMS Manager</h2>
          <p className="text-xs text-slate-500 mt-1">
            Select any section below to edit its text, links, social channels, or developer attribution.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FOOTER_SECTIONS.map((sec) => {
          const IconComp = sec.icon;
          return (
            <div
              key={sec.id}
              onClick={() => onSelectSection(sec.id)}
              className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between group bg-white ${sec.color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-white shadow-sm border border-slate-100">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    {sec.subtitle}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {sec.title}
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  {sec.description}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700 group-hover:text-emerald-600 transition-colors">
                <span>Edit Section</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
