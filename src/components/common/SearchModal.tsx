import React, { useState, useEffect, useDeferredValue, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Layers, Calendar, Award, Users, FileText } from 'lucide-react';
import { SearchResult } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const searchableItems: SearchResult[] = [
  // Pages
  { id: 'p1', title: 'Home', category: 'Page', description: 'Foundation overview, hero slider, and direct UPI donation.', link: '#' },
  { id: 'p2', title: 'About Us', category: 'Page', description: 'Our history, core values, and community impact story.', link: '#about' },
  { id: 'p3', title: 'Services & Initiatives', category: 'Page', description: 'Comprehensive list of education, health, and green projects.', link: '#services' },
  { id: 'p4', title: 'Events & Campaigns', category: 'Page', description: 'Upcoming ground actions, health camps, and tree plantation drives.', link: '#events' },
  { id: 'p5', title: 'Certificates & Governance', category: 'Page', description: 'Legal registrations, 80G tax certificates, and compliance.', link: '#certificates' },
  { id: 'p6', title: 'Our Team', category: 'Page', description: 'Meet the trustees, directors, and operational leaders.', link: '#team' },
  { id: 'p7', title: 'Donate Now', category: 'Page', description: 'Direct UPI QR code, UTR confirmation form, and 80G receipt.', link: '#donation' },
  { id: 'p8', title: 'Contact Us', category: 'Page', description: 'Headquarters location, helpline numbers, and email form.', link: '#contact' },

  // Services
  { id: 's1', title: 'Rural Education & Digital Literacy', category: 'Service', description: 'Modern classrooms, free books, and digital computer labs.', link: '#services' },
  { id: 's2', title: 'Mobile Medical Camps & Healthcare', category: 'Service', description: 'Mobile health vans, free medicines, and specialist doctor checkups.', link: '#services' },
  { id: 's3', title: 'Forest Restoration & Afforestation', category: 'Service', description: 'Native sapling planting and green belt restoration.', link: '#services' },
  { id: 's4', title: 'Women Livelihood & Self-Help Groups', category: 'Service', description: 'Tailoring and organic farming skill training for rural women.', link: '#services' },

  // Events
  { id: 'e1', title: 'Monsoon Mega Afforestation Drive 2026', category: 'Event', description: 'Planting 10,000 saplings in Ranchi Forest Corridor.', link: '#events' },
  { id: 'e2', title: 'Free Multispecialty Health & Eye Camp', category: 'Event', description: 'Free eye checkups and cataract surgeries in Sonbhadra.', link: '#events' },

  // Certificates
  { id: 'c1', title: '80G Tax Exemption Certificate', category: 'Certificate', description: '50% tax deduction benefit for Indian donors under 80G.', link: '#certificates' },
  { id: 'c2', title: '12A Income Tax Registration', category: 'Certificate', description: 'Non-profit tax exemption status certification.', link: '#certificates' },
  { id: 'c3', title: 'NITI Aayog NGO Darpan', category: 'Certificate', description: 'Official government portal recognition.', link: '#certificates' },

  // Team
  { id: 't1', title: 'Dr. Ananya Sharma', category: 'Team', description: 'Founder & Managing Trustee leading ecology projects.', link: '#team' },
  { id: 't2', title: 'Rajeshkumar Patel', category: 'Team', description: 'Director of Operations managing 50+ district chapters.', link: '#team' },
];

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown, { passive: true });
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Optimized query computation using deferred value and memoization
  const results = useMemo(() => {
    const trimmed = deferredQuery.trim().toLowerCase();
    if (!trimmed) return [];
    return searchableItems.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed)
    );
  }, [deferredQuery]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Page':
        return <FileText className="w-4 h-4 text-emerald-600" />;
      case 'Service':
        return <Layers className="w-4 h-4 text-primary" />;
      case 'Event':
        return <Calendar className="w-4 h-4 text-amber-600" />;
      case 'Certificate':
        return <Award className="w-4 h-4 text-emerald-700" />;
      case 'Team':
        return <Users className="w-4 h-4 text-secondary" />;
      default:
        return <Search className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-emerald-950/90 backdrop-blur-xl p-6 md:p-12 flex flex-col justify-start items-center transform-gpu will-change-[opacity,transform]"
        >
          {/* Close Button */}
          <div className="w-full max-w-4xl flex justify-between items-center mb-8">
            <span className="text-xs uppercase font-bold tracking-widest text-emerald-300">
              SEARCH WEBSITE
            </span>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Close search"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Search Input Card */}
          <div className="w-full max-w-3xl mb-8 relative">
            <div className="relative flex items-center">
              <Search className="absolute left-6 w-7 h-7 text-emerald-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, events, 80G certificate, team..."
                className="w-full pl-16 pr-6 py-5 rounded-2xl bg-white/15 border-2 border-emerald-400/40 text-white placeholder-emerald-200/60 text-lg md:text-xl font-sans focus:outline-none focus:border-amber-400 transition-colors shadow-2xl"
              />
            </div>
            <span className="text-xs text-emerald-300/80 mt-2 block text-right">Press ESC to close</span>
          </div>

          {/* Search Results List */}
          <div className="w-full max-w-3xl overflow-y-auto max-h-[60vh] space-y-3 pr-2 contain-intrinsic-size">
            {query.trim() !== '' && results.length === 0 ? (
              <div className="text-center py-12 text-emerald-200/80">
                <p className="text-base font-semibold">No results found for "{query}"</p>
                <p className="text-xs mt-1">Try searching for "80G", "Healthcare", "Events", or "Team".</p>
              </div>
            ) : (
              results.map((result) => (
                <a
                  key={result.id}
                  href={result.link}
                  onClick={onClose}
                  className="glass-panel p-5 rounded-2xl border border-white/20 flex items-center justify-between group hover:bg-white/25 transition-all text-white"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      {getCategoryIcon(result.category)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-emerald-900/60 text-emerald-200">
                          {result.category}
                        </span>
                        <h4 className="font-display font-bold text-base md:text-lg text-white group-hover:text-amber-300 transition-colors">
                          {result.title}
                        </h4>
                      </div>
                      <p className="text-xs text-emerald-100/80 leading-relaxed">
                        {result.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-transform shrink-0 ml-4" />
                </a>
              ))
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

