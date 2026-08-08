import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { CheckCircle2, Award, Sparkles, ArrowUpRight } from 'lucide-react';
import { useAboutData } from '../../hooks/useCMSContent';

export const AboutSection: React.FC = () => {
  const { about } = useAboutData();

  const highlights = [
    {
      title: '100% Transparent Operations',
      description: 'Every donation is tracked with real-time updates and annually audited public financial reports.',
    },
    {
      title: 'Community-Led Empowerment',
      description: 'We partner directly with local village leaders to build self-sustaining community initiatives.',
    },
    {
      title: 'Holistic Eco-Social Synergy',
      description: 'Simultaneously protecting natural habitats while improving rural healthcare and education standards.',
    },
    {
      title: '80G Tax Exemption Eligible',
      description: 'Donations made to Ma Gayatri Devi Foundation receive full tax deduction benefits under section 80G.',
    },
  ];

  return (
    <section id="about" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-16 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Column: Image Stack with Glassmorphic Badges */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl border-4 border-white"
            >
              <img
                src={about.mainImage}
                alt={about.title}
                loading="lazy"
                decoding="async"
                className="w-full h-[280px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent" />
            </motion.div>

            {/* Overlapping Secondary Image */}
            {about.secondaryImage && (
              <motion.div
                initial={{ opacity: 0, x: -30, y: 30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-8 -right-4 sm:-right-8 z-20 w-3/5 rounded-[24px] overflow-hidden shadow-2xl border-4 border-white hidden sm:block"
              >
                <img
                  src={about.secondaryImage}
                  alt={about.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-56 object-cover"
                />
              </motion.div>
            )}

            {/* Floating Glass Experience Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -top-6 -left-4 sm:left-4 z-30 glass-panel rounded-2xl p-4 shadow-xl border border-white/80 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-white font-bold text-xl shadow-glow">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="font-display font-bold text-2xl text-primary block leading-none">{about.experienceYears || '12+ Years'}</span>
                <span className="text-xs text-on-surface-variant font-medium">{about.experienceText || 'Of Groundwork & Trust'}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <SectionHeading
              badge={about.sectionTag || 'WHO WE ARE'}
              title={about.title}
              description={about.description}
              centered={false}
              className="mb-8"
            />

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full mb-10">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * idx }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low/60 border border-emerald-100/80 hover:bg-emerald-50/50 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-on-surface mb-1">{item.title}</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={about.buttonLink || '#mission'}
                className="btn-primary px-7 py-3.5 text-sm flex items-center gap-2 shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-white" />
                {about.buttonText || 'Read Our Story'}
              </a>

              <a
                href="#services"
                className="btn-outline px-7 py-3.5 text-sm flex items-center gap-2"
              >
                Our Key Programs
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
