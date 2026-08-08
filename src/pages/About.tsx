import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import {
  Heart,
  ShieldCheck,
  Eye,
  Users,
  CheckCircle,
  Stethoscope,
  GraduationCap,
  HeartHandshake,
  Calendar,
  Award,
  Trophy,
  HandHeart,
  Sprout,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Phone,
  Mail,
} from 'lucide-react';

import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/common/SearchModal';

import {
  useAboutHero,
  useAboutWhoWeAre,
  useAboutMission,
  useAboutVision,
  useAboutValues,
  useAboutStats,
  useAboutJourney,
  useAboutTeam,
  useAboutWhyWeExist,
  useAboutCTA,
} from '../hooks/useAboutCMSContent';
import { useRouter } from '../router/Router';

export const About: React.FC = () => {
  const { navigate } = useRouter();
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // SEO Metadata
  useEffect(() => {
    document.title = 'About Us | Ma Gayatri Devi Foundation';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Learn about Ma Gayatri Devi Foundation, our mission, vision, team and commitment to serving communities and creating positive social impact.'
      );
    }
  }, []);

  // Fetch real-time Firestore content
  const { hero } = useAboutHero();
  const { whoWeAre } = useAboutWhoWeAre();
  const { mission } = useAboutMission();
  const { vision } = useAboutVision();
  const { values } = useAboutValues();
  const { stats } = useAboutStats();
  const { journey } = useAboutJourney();
  const { team, teamSettings } = useAboutTeam();
  const { whyWeExist } = useAboutWhyWeExist();
  const { cta } = useAboutCTA();

  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const { ref: journeyRef, inView: journeyInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  // Icon Resolvers
  const getIcon = (name: string, className = 'w-6 h-6') => {
    switch (name) {
      case 'Heart':
        return <Heart className={className} />;
      case 'ShieldCheck':
        return <ShieldCheck className={className} />;
      case 'Eye':
        return <Eye className={className} />;
      case 'Users':
        return <Users className={className} />;
      case 'CheckCircle':
        return <CheckCircle className={className} />;
      case 'Stethoscope':
        return <Stethoscope className={className} />;
      case 'GraduationCap':
        return <GraduationCap className={className} />;
      case 'HeartHandshake':
        return <HeartHandshake className={className} />;
      case 'Calendar':
        return <Calendar className={className} />;
      case 'Award':
        return <Award className={className} />;
      case 'Trophy':
        return <Trophy className={className} />;
      case 'HandHeart':
        return <HandHeart className={className} />;
      case 'Sprout':
        return <Sprout className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface flex flex-col selection:bg-emerald-500 selection:text-white">
      <Navbar
        onDonateClick={() => navigate('/#donation')}
        onSearchClick={() => setSearchModalOpen(true)}
      />

      <main className="flex-1">
        {/* ========================================================= */}
        {/* 1. ABOUT HERO BANNER */}
        {/* ========================================================= */}
        <section className="relative pt-20 pb-10 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28 overflow-hidden bg-emerald-950 text-white min-h-[220px] sm:min-h-[340px] md:min-h-[400px] flex items-center">
          {/* Background Image & Dark Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 scale-105"
            style={{ backgroundImage: `url(${hero.bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/85 to-slate-950/80 backdrop-blur-[2px]" />

          {/* Animated Background Particles */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-500 rounded-full filter blur-3xl animate-pulse" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500 rounded-full filter blur-3xl opacity-30" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10 w-full">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-emerald-300/80 mb-2 sm:mb-4 tracking-wider uppercase">
              <a href="/" className="hover:text-white transition-colors">Home</a>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-white font-bold">{hero.breadcrumbText.replace('Home / ', '')}</span>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-800/80 text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 sm:mb-3 border border-emerald-700/50">
                {hero.badge}
              </span>
              <h1 className="font-display text-2xl sm:text-4xl lg:text-6xl font-bold tracking-tight leading-tight text-white mb-2 sm:mb-4">
                {hero.title}
              </h1>
              <p className="font-sans text-xs sm:text-base md:text-lg text-emerald-100/90 leading-relaxed max-w-2xl">
                {hero.description}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. WHO WE ARE (SPLIT LAYOUT) */}
        {/* ========================================================= */}
        <section id="whoweare" className="py-10 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 bg-white relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Large NGO Photo */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-6 relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
                  <img
                    src={whoWeAre.mainImage}
                    alt={whoWeAre.title}
                    className="w-full h-[260px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                {whoWeAre.secondaryImage && (
                  <div className="hidden sm:block absolute -bottom-8 -right-6 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                    <img
                      src={whoWeAre.secondaryImage}
                      alt="Supporting Initiative"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </motion.div>

              {/* Right Story Narrative */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-6 space-y-5"
              >
                <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-widest uppercase">
                  {whoWeAre.badge}
                </span>

                <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface tracking-tight">
                  {whoWeAre.title}
                </h2>

                <div className="prose prose-emerald text-sm sm:text-base text-on-surface-variant leading-relaxed space-y-4">
                  {whoWeAre.description.split('\n\n').map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href={whoWeAre.buttonLink || '#mission'}
                    className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-bold shadow-md hover:shadow-lg transition-all"
                  >
                    <span>{whoWeAre.buttonText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. OUR MISSION */}
        {/* ========================================================= */}
        <section id="mission" className="py-16 md:py-24 px-6 md:px-12 bg-surface-container-low relative">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
                PURPOSE DRIVEN
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface">{mission.title}</h2>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {mission.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mission.cards.map((card, idx) => (
                <motion.div
                  key={card.id || idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl border border-slate-200/80 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      {getIcon(card.iconName, 'w-7 h-7')}
                    </div>
                    <h3 className="font-display text-lg font-bold text-on-surface mb-2">{card.title}</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{card.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-bold text-emerald-700">
                    <span>Learn More</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. OUR VISION */}
        {/* ========================================================= */}
        <section className="relative py-20 md:py-28 px-6 md:px-12 bg-emerald-950 text-white overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
            style={{ backgroundImage: `url(${vision.bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-900/90 to-emerald-950" />

          <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
            <span className="inline-block px-4 py-1 rounded-full bg-emerald-800/80 text-emerald-300 text-xs font-bold uppercase tracking-widest border border-emerald-700/60">
              GUIDING LIGHT
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {vision.title}
            </h2>
            <p className="font-sans text-lg sm:text-2xl text-emerald-100/90 leading-relaxed font-medium italic max-w-3xl mx-auto">
              "{vision.description}"
            </p>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. OUR VALUES */}
        {/* ========================================================= */}
        <section id="values" className="py-16 md:py-24 px-6 md:px-12 bg-white">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
                CORE PRINCIPLES
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface">Our Values</h2>
              <p className="text-sm text-on-surface-variant">The pillars that define our culture, decisions and actions.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((val, idx) => (
                <motion.div
                  key={val.id || idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="glass-panel p-7 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-lg transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100/70 text-emerald-800 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    {getIcon(val.iconName, 'w-6 h-6')}
                  </div>
                  <h3 className="font-display text-lg font-bold text-on-surface mb-2">{val.title}</h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">{val.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. OUR IMPACT / STATISTICS */}
        {/* ========================================================= */}
        <section id="impact" className="py-16 md:py-24 px-6 md:px-12 bg-surface-container-low border-y border-slate-200/60">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
                TRANSPARENT RESULTS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface">Our Impact</h2>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Every number represents people, efforts and moments that have helped us move closer to our mission.
              </p>
            </div>

            <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {stats.map((st, idx) => (
                <motion.div
                  key={st.id || idx}
                  initial={{ opacity: 0, y: 25 }}
                  animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white rounded-3xl p-6 sm:p-8 text-center border border-slate-200/80 shadow-md hover:shadow-xl transition-all group"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    {getIcon(st.iconName, 'w-7 h-7')}
                  </div>

                  <h3 className="font-display text-3xl sm:text-5xl font-extrabold text-emerald-800 mb-2 flex items-center justify-center">
                    {statsInView ? <CountUp end={st.value} duration={2.5} separator="," /> : '0'}
                    <span>{st.suffix}</span>
                  </h3>

                  <p className="font-sans text-xs sm:text-sm font-bold text-on-surface">{st.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. OUR JOURNEY (VERTICAL TIMELINE) */}
        {/* ========================================================= */}
        <section id="journey" className="py-16 md:py-24 px-6 md:px-12 bg-white relative">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
                MILESTONES
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface">Our Journey</h2>
              <p className="text-sm text-on-surface-variant">Trace our history from humble beginnings to widespread social impact.</p>
            </div>

            <div ref={journeyRef} className="relative border-l-2 border-emerald-200 ml-4 sm:ml-32 space-y-10">
              {journey.map((item, idx) => (
                <motion.div
                  key={item.id || idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={journeyInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-6 sm:pl-10 group"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white border-4 border-emerald-600 group-hover:bg-emerald-600 transition-colors shadow-md flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 group-hover:bg-white" />
                  </div>

                  {/* Optional Date Label for Tablet/Desktop */}
                  {item.date && (
                    <div className="hidden sm:block absolute -left-36 top-2 w-28 text-right text-xs font-extrabold text-emerald-700 uppercase tracking-wider">
                      {item.date}
                    </div>
                  )}

                  <div className="bg-slate-50 hover:bg-emerald-50/60 p-6 rounded-3xl border border-slate-200/80 transition-all shadow-xs space-y-2">
                    {item.date && (
                      <span className="inline-block sm:hidden text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full mb-1">
                        {item.date}
                      </span>
                    )}
                    <h3 className="font-display text-lg font-bold text-on-surface">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">{item.description}</p>

                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="mt-3 rounded-2xl h-40 w-full object-cover border border-slate-200"
                      />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 8. OUR TEAM */}
        {/* ========================================================= */}
        <section id="team" className="py-16 md:py-24 px-6 md:px-12 bg-surface-container-low">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
                {teamSettings?.badge || 'LEADERSHIP & TRUSTEES'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface">
                {teamSettings?.title || 'Our Team'}
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant">
                {teamSettings?.description || 'Meet the dedicated people working together to serve communities and create positive change.'}
              </p>
            </div>

            {/* Grid: Desktop 4, Tablet 2, Mobile 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, idx) => (
                <motion.div
                  key={member.id || idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="h-60 overflow-hidden relative bg-slate-100">
                      <img
                        src={
                          member.photo ||
                          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'
                        }
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <div className="p-6 space-y-2">
                      <h3 className="font-display text-lg font-bold text-on-surface leading-snug">{member.name}</h3>
                      <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{member.position}</p>
                      {member.description && (
                        <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3 mt-2">
                          {member.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {(member.email || member.phone) && (
                    <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 text-[11px] font-semibold text-slate-500 flex items-center justify-between">
                      {member.email && <span className="truncate flex items-center gap-1"><Mail className="w-3 h-3 text-emerald-600 shrink-0" /> {member.email}</span>}
                      {member.phone && <span className="flex items-center gap-1 shrink-0"><Phone className="w-3 h-3 text-emerald-600 shrink-0" /> {member.phone}</span>}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 9. WHY WE EXIST / OUR COMMITMENT */}
        {/* ========================================================= */}
        <section className="py-16 md:py-24 px-6 md:px-12 bg-white relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-6 space-y-6"
              >
                <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3.5 py-1 rounded-full">
                  OUR COMMITMENT
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface">
                  {whyWeExist.title}
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {whyWeExist.description}
                </p>

                <div className="space-y-4 pt-2">
                  {whyWeExist.points.map((pt, idx) => (
                    <div key={pt.id || idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                        {getIcon(pt.iconName, 'w-5 h-5')}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-on-surface">{pt.title}</h4>
                        <p className="text-xs text-on-surface-variant mt-0.5">{pt.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-6"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src={whyWeExist.mainImage}
                    alt={whyWeExist.title}
                    className="w-full h-[380px] sm:h-[480px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 10. CALL TO ACTION (BOTTOM BANNER) */}
        {/* ========================================================= */}
        <section className="relative py-20 md:py-28 px-6 md:px-12 bg-emerald-950 text-white overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
            style={{ backgroundImage: `url(${cta.bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-900/90 to-slate-950" />

          <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
            <span className="inline-block px-4 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-500/30">
              JOIN OUR CAUSE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
              {cta.title}
            </h2>
            <p className="font-sans text-base sm:text-xl text-emerald-100/90 leading-relaxed max-w-2xl mx-auto">
              {cta.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => navigate('/#donation')}
                className="w-full sm:w-auto btn-primary px-8 py-3.5 text-base font-bold shadow-xl hover:shadow-glow flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5 fill-white" />
                {cta.primaryBtnText}
              </button>

              <a
                href={cta.secondaryBtnLink || '#contact'}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold text-base border border-white/30 transition-all flex items-center justify-center gap-2"
              >
                {cta.secondaryBtnText}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modals */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </div>
  );
};
