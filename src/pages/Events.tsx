import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import {
  Calendar,
  MapPin,
  User,
  Share2,
  Search,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Apple,
  Trees,
  HeartHandshake,
  Users,
  GraduationCap,
  HeartPulse,
  X,
  CheckCircle2,
  Heart,
  Globe,
} from 'lucide-react';

import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/common/SearchModal';

import {
  useEventsHero,
  useEventsIntro,
  useEventsList,
  useEventCategories,
  useEventsImpact,
  useEventsCTA,
} from '../hooks/useEventsCMSContent';
import { useRouter } from '../router/Router';
import { EventDetailItem } from '../types';

export const Events: React.FC = () => {
  const { navigate } = useRouter();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventDetailItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedShare, setCopiedShare] = useState(false);

  // CMS Hooks
  const { hero } = useEventsHero();
  const { intro } = useEventsIntro();
  const { events } = useEventsList();
  const { categories } = useEventCategories();
  const { stats } = useEventsImpact();
  const { cta } = useEventsCTA();

  // Stats Intersection Observer
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // SEO Setup
  useEffect(() => {
    document.title = 'Events | Ma Gayatri Devi Foundation';
    window.scrollTo(0, 0);
  }, []);

  // Filter published & active events
  const publishedEvents = useMemo(() => {
    return events.filter((e) => e.active !== false && e.status !== 'Draft');
  }, [events]);

  // Extract categories that actually have published events
  const availableCategories = useMemo(() => {
    const activeCats = new Set<string>();
    publishedEvents.forEach((evt) => {
      if (evt.category) activeCats.add(evt.category);
    });
    return ['All', ...Array.from(activeCats)];
  }, [publishedEvents]);

  // Filtered Events according to search query and category
  const filteredEvents = useMemo(() => {
    return publishedEvents.filter((evt) => {
      const matchesCategory =
        selectedCategory === 'All' || evt.category.toLowerCase() === selectedCategory.toLowerCase();

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        (evt.shortDescription && evt.shortDescription.toLowerCase().includes(q)) ||
        evt.description.toLowerCase().includes(q) ||
        evt.category.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [publishedEvents, selectedCategory, searchQuery]);

  const handleShare = async (evt: EventDetailItem) => {
    const shareData = {
      title: evt.title,
      text: evt.shortDescription || evt.description,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share dismissed');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const getCategoryIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Apple':
        return <Apple className="w-6 h-6" />;
      case 'Trees':
        return <Trees className="w-6 h-6" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6" />;
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6" />;
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Header Navigation */}
      <Navbar onOpenSearch={() => setSearchModalOpen(true)} />

      {/* 1. EVENTS HERO */}
      <section className="relative min-h-[220px] sm:min-h-[340px] lg:min-h-[400px] flex items-center justify-center pt-20 pb-10 sm:pt-32 sm:pb-16 overflow-hidden bg-slate-950">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 transform scale-105 transition-transform duration-1000"
          style={{ backgroundImage: `url(${hero.bgImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-emerald-950/40" />

        <div className="container relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-3 sm:space-y-4"
          >
            {/* Breadcrumb Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <span>{hero.breadcrumbText || 'Home / Events'}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto font-display">
              {hero.title}
            </h1>

            <p className="text-xs sm:text-base lg:text-xl text-emerald-100/90 max-w-2xl mx-auto font-normal leading-relaxed">
              {hero.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. EVENTS INTRODUCTION */}
      <section className="py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={intro.mainImage}
                  alt="NGO Activities"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white p-6 rounded-3xl shadow-xl hidden sm:block">
                <p className="text-2xl font-black">64+</p>
                <p className="text-xs font-semibold uppercase tracking-wider">Events Completed</p>
              </div>
            </motion.div>

            {/* Right Narrative */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {intro.badge}
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
                {intro.title}
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {intro.description}
              </p>

              {intro.secondaryDescription && (
                <p className="text-slate-600 text-base leading-relaxed">
                  {intro.secondaryDescription}
                </p>
              )}

              <div className="pt-2">
                <button
                  onClick={() => navigate(intro.buttonLink || '/about')}
                  className="btn-primary px-8 py-3.5 text-sm font-bold inline-flex items-center gap-2 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  <span>{intro.buttonText || 'About Our Foundation'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. LATEST EVENTS (MAIN EVENT GRID & FILTERS) */}
      <section className="py-20 bg-slate-100/70 relative">
        <div className="container max-w-6xl mx-auto px-4 space-y-12">
          {/* Section Heading & Subtitle */}
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              COMMUNITY INITIATIVES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Latest Events
            </h2>
            <p className="text-slate-600 text-base">
              Explore some of the initiatives and community activities carried out by Ma Gayatri Devi Foundation.
            </p>
          </div>

          {/* Search Field & Category Filter Bar */}
          <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Category Filter Tabs (Horizontal Scrollable on Mobile) */}
              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
                {availableCategories.map((catName) => {
                  const isSelected = selectedCategory.toLowerCase() === catName.toLowerCase();
                  return (
                    <button
                      key={catName}
                      onClick={() => setSelectedCategory(catName)}
                      className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                        isSelected
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {catName}
                    </button>
                  );
                })}
              </div>

              {/* Event Search Input */}
              <div className="relative w-full sm:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events..."
                  className="w-full pl-10 pr-4 py-2 rounded-2xl border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Event Cards Responsive Grid (Desktop: 3, Tablet: 2, Mobile: 1) */}
          {filteredEvents.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-500 text-sm font-medium space-y-2">
              <p className="text-base font-bold text-slate-800">No events found matching your filter.</p>
              <p className="text-xs">Try choosing another category or clearing your search query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((evt, idx) => (
                <motion.div
                  key={evt.id || idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Event Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={evt.image || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop'}
                      alt={evt.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    
                    {/* Category Badge Overlay */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-emerald-600/90 text-white text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                        {evt.category}
                      </span>
                    </div>

                    {/* Date Tag */}
                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-white/90 text-xs font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{evt.date}</span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2">
                        {evt.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {evt.shortDescription || evt.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <User className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{evt.author || 'Admin'}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleShare(evt)}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-colors"
                          title="Share Event"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setSelectedEvent(evt)}
                          className="btn-primary px-4 py-2 text-xs font-bold rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-1"
                        >
                          <span>{evt.buttonText || 'Read More'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. EVENT CATEGORIES / AREAS OF WORK */}
      <section className="py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              OUR SCOPE OF WORK
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Our Areas Of Community Action
            </h2>
            <p className="text-slate-600 text-base">
              Our organized events focus on key social causes to support families, children, senior citizens, and animal welfare.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(0, 6).map((cat, idx) => (
              <motion.div
                key={cat.id || idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-emerald-300 hover:shadow-lg transition-all space-y-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{cat.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {cat.description || `Targeted community drives and events for ${cat.name}.`}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR IMPACT / STATISTICS */}
      <section ref={statsRef} className="py-16 bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white">
        <div className="container max-w-6xl mx-auto px-4 space-y-8 text-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
              MEASURABLE REALITY
            </span>
            <h2 className="text-3xl font-extrabold font-display">Our Impact</h2>
            <p className="text-emerald-100/80 text-sm mt-1 max-w-xl mx-auto">
              Every event is a small step towards creating a stronger and more compassionate community.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((st) => (
              <div key={st.id} className="space-y-2 p-4">
                <p className="text-4xl sm:text-5xl font-black text-amber-400 font-display">
                  {statsInView ? <CountUp end={st.value} duration={2.5} /> : 0}
                  {st.suffix}
                </p>
                <p className="text-xs sm:text-sm font-bold text-emerald-100 uppercase tracking-wider">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMMUNITY PARTICIPATION CTA */}
      <section className="py-20 bg-white">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-8 sm:p-12 shadow-2xl text-center space-y-6">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay"
              style={{ backgroundImage: `url(${cta.bgImage})` }}
            />
            <div className="relative z-10 space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display">
                {cta.title}
              </h2>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                {cta.description}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => navigate(cta.primaryBtnLink || '/#donation')}
                  className="btn-accent px-8 py-3.5 text-sm font-bold rounded-2xl shadow-xl w-full sm:w-auto"
                >
                  {cta.primaryBtnText || 'Donate Now'}
                </button>
                <button
                  onClick={() => navigate(cta.secondaryBtnLink || '/#contact')}
                  className="px-8 py-3.5 text-sm font-bold rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-all w-full sm:w-auto"
                >
                  {cta.secondaryBtnText || 'Contact Us'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Search Modal */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />

      {/* EVENT DETAILS POPUP MODAL */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 my-8"
            >
              {/* Image Header */}
              <div className="relative h-64 sm:h-80">
                <img
                  src={selectedEvent.image || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop'}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider">
                      {selectedEvent.category}
                    </span>
                    <span className="text-xs text-emerald-200 flex items-center gap-1 font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      {selectedEvent.date}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-display leading-tight">
                    {selectedEvent.title}
                  </h3>
                </div>
              </div>

              {/* Event Meta & Narrative */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                <div className="flex items-center gap-6 text-xs text-slate-500 font-semibold border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-emerald-600" />
                    <span>Organizer: {selectedEvent.author || 'Admin'}</span>
                  </div>
                  {selectedEvent.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-emerald-600" />
                      <span>{selectedEvent.location}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Event Overview & Story</h4>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {selectedEvent.description}
                  </p>
                </div>

                {/* Event Photo Gallery Grid */}
                {selectedEvent.galleryImages && selectedEvent.galleryImages.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Event Photo Gallery</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {selectedEvent.galleryImages.map((imgUrl, gIdx) => (
                        <div key={gIdx} className="h-28 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                          <img src={imgUrl} alt={`Event Gallery ${gIdx}`} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Action Bar */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-4">
                <button
                  onClick={() => handleShare(selectedEvent)}
                  className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-2 transition-colors"
                >
                  <Share2 className="w-4 h-4 text-emerald-600" />
                  <span>{copiedShare ? 'Link Copied!' : 'Share Event'}</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="px-5 py-2.5 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-300"
                  >
                    Close
                  </button>

                  <button
                    onClick={() => {
                      setSelectedEvent(null);
                      navigate('/#donation');
                    }}
                    className="btn-primary px-6 py-2.5 text-xs font-bold rounded-2xl shadow-md"
                  >
                    Support Event Cause
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
