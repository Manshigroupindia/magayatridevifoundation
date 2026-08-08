import React from 'react';
import {
  Layers,
  BarChart3,
  Info,
  HeartHandshake,
  Target,
  ShieldCheck,
  Calendar,
  Image as ImageIcon,
  Award,
  Users,
  Heart,
  MessageSquareQuote,
  Building2,
  HelpCircle,
  Mail,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export interface HomeSectionCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  badge?: string;
  color: string;
}

export const HOME_SECTIONS: HomeSectionCard[] = [
  {
    id: 'hero',
    title: 'Hero Slider',
    subtitle: 'Homepage Banners',
    description: 'Manage main carousel slides, background photos, headlines, sub-headlines, and CTA buttons.',
    icon: Layers,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400',
  },
  {
    id: 'impact',
    title: 'Impact / Statistics',
    subtitle: 'Live Counter Metrics',
    description: 'Update statistics counters for families helped, health camps organized, and trees planted.',
    icon: BarChart3,
    color: 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-400',
  },
  {
    id: 'about',
    title: 'Who We Are / About',
    subtitle: 'Foundation Story',
    description: 'Update main narrative heading, detailed description, showcase images, and years of experience.',
    icon: Info,
    color: 'bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-400',
  },
  {
    id: 'services',
    title: 'Services & Programs',
    subtitle: 'Core Initiatives',
    description: 'Add, edit, enable/disable, or reorder key programs like Rural Education, Healthcare, & Afforestation.',
    icon: HeartHandshake,
    color: 'bg-teal-50 text-teal-700 border-teal-200 hover:border-teal-400',
  },
  {
    id: 'mission',
    title: 'Mission & Vision',
    subtitle: 'Core Philosophy',
    description: 'Edit foundation mission statement, long-term vision goals, and core operational values.',
    icon: Target,
    color: 'bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-400',
  },
  {
    id: 'whychooseus',
    title: 'Why Choose Us',
    subtitle: 'Trust Pillars',
    description: 'Update trust pillars, ground transparency factors, and key organizational highlights.',
    icon: ShieldCheck,
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:border-indigo-400',
  },
  {
    id: 'events',
    title: 'Events & Campaigns',
    subtitle: 'Ground Operations',
    description: 'Manage upcoming medical camps, afforestation drives, dates, locations, and volunteer spots.',
    icon: Calendar,
    color: 'bg-rose-50 text-rose-700 border-rose-200 hover:border-rose-400',
  },
  {
    id: 'gallery',
    title: 'Photo Gallery',
    subtitle: 'Ground Action Media',
    description: 'Upload high-resolution ground photos to Cloudinary, tag categories, and manage photo order.',
    icon: ImageIcon,
    color: 'bg-cyan-50 text-cyan-700 border-cyan-200 hover:border-cyan-400',
  },
  {
    id: 'certificates',
    title: 'Certificates & 80G',
    subtitle: 'Legal Registrations',
    description: 'Manage 80G Tax Exemption, 12A Registration, and NITI Aayog Darpan credentials for donors.',
    icon: Award,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400',
  },
  {
    id: 'team',
    title: 'Our Team',
    subtitle: 'Leadership & Staff',
    description: 'Manage trustees, field directors, photos, positions, bios, and social media links.',
    icon: Users,
    color: 'bg-violet-50 text-violet-700 border-violet-200 hover:border-violet-400',
  },
  {
    id: 'donation',
    title: 'Donation & UPI Settings',
    subtitle: 'Payment Gateways',
    description: 'Update UPI ID, merchant name, bank account numbers, IFSC codes, and review donor UTR numbers.',
    icon: Heart,
    color: 'bg-red-50 text-red-700 border-red-200 hover:border-red-400',
  },
  {
    id: 'testimonials',
    title: 'Voices of Change (Testimonials)',
    subtitle: 'Community Feedback',
    description: 'Manage quotes from panchayat heads, doctors, beneficiary farmers, and volunteer reviews.',
    icon: MessageSquareQuote,
    color: 'bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-400',
  },
  {
    id: 'partners',
    title: 'CSR & Institutional Partners',
    subtitle: 'Corporate Sponsors',
    description: 'Manage partner logos, corporate CSR affiliations, and impact category tags.',
    icon: Building2,
    color: 'bg-sky-50 text-sky-700 border-sky-200 hover:border-sky-400',
  },
  {
    id: 'faq',
    title: 'FAQs & Transparency',
    subtitle: 'Common Questions',
    description: 'Add, edit, or remove frequently asked questions regarding 80G tax benefit, audit, and volunteering.',
    icon: HelpCircle,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400',
  },
  {
    id: 'contactcta',
    title: 'Contact CTA & Form',
    subtitle: 'Get In Touch Banner',
    description: 'Update homepage contact section intro, form headers, and headquarters contact card info.',
    icon: Mail,
    color: 'bg-slate-100 text-slate-800 border-slate-200 hover:border-slate-400',
  },
];

interface HomePageSectionSelectorProps {
  onSelectSection: (sectionId: string) => void;
}

export const HomePageSectionSelector: React.FC<HomePageSectionSelectorProps> = ({
  onSelectSection,
}) => {
  return (
    <div className="space-y-8 font-sans">
      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Home Page CMS
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Home Page</h2>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            Select a section to edit. Each section editor focuses specifically on its content.
          </p>
        </div>

        <div className="text-xs font-semibold px-4 py-2 bg-slate-100 rounded-2xl text-slate-600 border border-slate-200 shrink-0">
          {HOME_SECTIONS.length} Sections Configurable
        </div>
      </div>

      {/* Section Cards Grid (Desktop 3, Tablet 2, Mobile 1) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {HOME_SECTIONS.map((sec) => {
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
