import React from 'react';
import {
  Sparkles,
  Heart,
  QrCode,
  ListOrdered,
  CheckSquare,
  ShieldCheck,
  Megaphone,
} from 'lucide-react';

export interface DonateSectionInfo {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

export const DONATE_SECTIONS: DonateSectionInfo[] = [
  {
    id: 'hero',
    title: 'Donation Hero',
    subtitle: 'Edit hero badge, headline, emotional imagery and call-to-action buttons',
    icon: Sparkles,
  },
  {
    id: 'whysupport',
    title: 'Why Support Us',
    subtitle: 'Edit mission narrative, impact focus image and 4 benefit callout cards',
    icon: Heart,
  },
  {
    id: 'upi',
    title: 'UPI Donation Settings',
    subtitle: 'Manage UPI ID, merchant display name, and preview dynamic QR generation',
    icon: QrCode,
  },
  {
    id: 'instructions',
    title: 'How To Donate Instructions',
    subtitle: 'Edit 4-step payment instruction cards and step descriptions',
    icon: ListOrdered,
  },
  {
    id: 'confirmation',
    title: 'Confirmation Form Config',
    subtitle: 'Manage donation confirmation form settings, success messages and screenshot options',
    icon: CheckSquare,
  },
  {
    id: 'trust',
    title: 'Trust & Transparency',
    subtitle: 'Edit trust points, responsibility commitments and transparency notes',
    icon: ShieldCheck,
  },
  {
    id: 'cta',
    title: 'Donation CTA',
    subtitle: 'Edit bottom banner headline, background photo and call-to-action links',
    icon: Megaphone,
  },
];

interface Props {
  onSelectSection: (sectionId: string) => void;
}

export const DonatePageSectionSelector: React.FC<Props> = ({ onSelectSection }) => {
  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display">
          Donate Page CMS
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Select a section below to update live content on the public Donate Us page.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DONATE_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              onClick={() => onSelectSection(sec.id)}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 text-left flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {sec.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{sec.subtitle}</p>
              </div>

              <div className="pt-2 text-xs font-bold text-emerald-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Edit Section</span>
                <span>&rarr;</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
