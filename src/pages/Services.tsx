import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import {
  Apple,
  GraduationCap,
  Lightbulb,
  HeartPulse,
  HeartHandshake,
  Home,
  Calendar,
  Award,
  Users,
  Trophy,
  Search,
  Gift,
  TrendingUp,
  Heart,
  Sprout,
  ArrowRight,
  ChevronRight,
  Sparkles,
  X,
  CheckCircle2,
} from 'lucide-react';

import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/common/SearchModal';

import {
  useServicesHero,
  useServicesIntro,
  useServicesList,
  useServicesImpact,
  useServicesProcess,
  useServicesCommitment,
  useServicesCTA,
} from '../hooks/useServicesCMSContent';
import { useRouter } from '../router/Router';
import { ServicesItem } from '../types';

export const Services: React.FC = () => {
  const { navigate } = useRouter();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServicesItem | null>(null);

  // CMS Hooks
  const { hero } = useServicesHero();
  const { intro } = useServicesIntro();
  const { services } = useServicesList();
  const { stats } = useServicesImpact();
  const { steps } = useServicesProcess();
  const { commitment } = useServicesCommitment();
  const { cta } = useServicesCTA();

  // Intersection observer for stats count up animation
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // SEO Title
  useEffect(() => {
    document.title = 'Our Services | Ma Gayatri Devi Foundation';
    window.scrollTo(0, 0);
  }, []);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Apple':
        return <Apple className="w-6 h-6" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6" />;
      case 'Lightbulb':
        return <Lightbulb className="w-6 h-6" />;
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6" />;
      case 'Home':
        return <Home className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  const getProcessIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search':
        return <Search className="w-6 h-6" />;
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'Gift':
        return <Gift className="w-6 h-6" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  const getCommitmentIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-6 h-6" />;
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'Sprout':
        return <Sprout className="w-6 h-6" />;
      default:
        return <CheckCircle2 className="w-6 h-6" />;
    }
  };

  const activeServices = services.filter((s) => s.active !== false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Header Navigation */}
      <Navbar onOpenSearch={() => setSearchModalOpen(true)} />

      {/* 1. HERO SECTION */}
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
            {/* Breadcrumb */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <span>{hero.breadcrumbText || 'Home / Our Services'}</span>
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

      {/* 2. INTRODUCTION / OUR WORK */}
      <section className="py-10 sm:py-16 md:py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image Box */}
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
                  alt="Serving Communities"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white p-6 rounded-3xl shadow-xl hidden sm:block">
                <p className="text-2xl font-black">100%</p>
                <p className="text-xs font-semibold uppercase tracking-wider">Dedicated NGO</p>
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
                  <span>{intro.buttonText || 'Learn More About Us'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES GRID */}
      <section className="py-20 bg-slate-100/70 relative">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              OUR CORE INITIATIVES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Comprehensive Services For Social Good
            </h2>
            <p className="text-slate-600 text-base">
              We empower underprivileged families through nutritious food, quality education, healthcare, skills development, homeless support, and safe shelter.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeServices.map((svc, idx) => (
              <motion.div
                key={svc.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Card Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={svc.image || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop'}
                    alt={svc.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md text-emerald-700 flex items-center justify-center shadow-lg border border-white">
                    {getServiceIcon(svc.iconName)}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2 line-clamp-3">
                      {svc.shortDescription || svc.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setSelectedService(svc)}
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 transition-colors"
                    >
                      <span>Read Full Details</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => navigate(svc.buttonLink || '/#donation')}
                      className="btn-primary px-4 py-2 text-xs font-bold rounded-xl shadow-sm hover:shadow-md transition-all"
                    >
                      {svc.buttonText || 'Support Initiative'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR IMPACT / STATISTICS */}
      <section ref={statsRef} className="py-16 bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 text-white">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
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

      {/* 5. HOW WE HELP (PROCESS TIMELINE) */}
      <section className="py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              OUR PROCESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              How We Deliver Support
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              A structured and transparent process to turn your generosity into real, on-the-ground change.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={step.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/80 relative flex flex-col justify-between group hover:border-emerald-300 hover:shadow-lg transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-emerald-600/30 group-hover:text-emerald-600 transition-colors font-display">
                      {step.stepNumber}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      {getProcessIcon(step.iconName)}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR COMMITMENT */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${commitment.bgImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-emerald-950/80" />

        <div className="container relative z-10 max-w-6xl mx-auto px-4 space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              OUR PROMISE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display">
              {commitment.title}
            </h2>
            <p className="text-emerald-100/90 text-base leading-relaxed">
              {commitment.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {commitment.points.map((pt) => (
              <div key={pt.id} className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg">
                  {getCommitmentIcon(pt.iconName)}
                </div>
                <h3 className="text-lg font-bold text-white">{pt.title}</h3>
                <p className="text-xs text-emerald-100/80 leading-relaxed">{pt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION BANNER */}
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

      {/* Footer Component */}
      <Footer />

      {/* Search Modal */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />

      {/* SERVICE DETAILS MODAL */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 my-8"
            >
              {/* Modal Image Header */}
              <div className="relative h-64 sm:h-72">
                <img
                  src={selectedService.image || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop'}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider">
                    {selectedService.title}
                  </div>
                  <h3 className="text-2xl font-bold font-display">{selectedService.title}</h3>
                </div>
              </div>

              {/* Modal Content Body */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Overview</h4>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {selectedService.description || selectedService.shortDescription}
                  </p>
                </div>

                {selectedService.whyItMatters && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 space-y-1">
                    <h5 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Why It Matters</h5>
                    <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                      {selectedService.whyItMatters}
                    </p>
                  </div>
                )}

                {selectedService.howWeHelp && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">How We Implement</h5>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {selectedService.howWeHelp}
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer CTA */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-300"
                >
                  Close
                </button>

                <button
                  onClick={() => {
                    const link = selectedService.buttonLink || '/#donation';
                    setSelectedService(null);
                    navigate(link);
                  }}
                  className="btn-primary px-6 py-2.5 text-xs font-bold rounded-2xl shadow-md"
                >
                  {selectedService.buttonText || 'Support This Cause'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
