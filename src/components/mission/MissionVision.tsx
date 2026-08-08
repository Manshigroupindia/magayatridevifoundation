import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Eye, HeartHandshake, ShieldCheck, TreePine } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';

export const MissionVision: React.FC = () => {
  return (
    <section id="mission" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-16 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="FOUNDATION PURPOSE"
          title="Guided By Purpose, Driven By Compassion"
          description="Our overarching mission and strategic vision shape every project we undertake in rural India."
          className="mb-8 sm:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
          {/* Mission Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-panel rounded-[28px] p-6 sm:p-8 md:p-10 border border-emerald-100 relative overflow-hidden group hover:border-primary/40 transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/50 rounded-full blur-2xl group-hover:bg-amber-100/50 transition-colors" />

            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white mb-6 shadow-md">
              <Target className="w-7 h-7" />
            </div>

            <span className="text-xs uppercase font-bold tracking-widest text-primary mb-2 block">
              OUR MISSION
            </span>

            <h3 className="font-display font-bold text-2xl md:text-3xl text-primary mb-4">
              Empowering Communities Through Sustainable Service
            </h3>

            <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed mb-6">
              To uplift underprivileged rural communities by providing access to quality education, primary healthcare, self-help skill training, and clean environmental ecosystems—fostering dignity, resilience, and self-reliance for generations to come.
            </p>

            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-on-surface font-medium">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                Providing universal access to healthcare & clean water
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface font-medium">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                Breaking the cycle of illiteracy through digital schools
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface font-medium">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                Restoring natural forest cover and water bodies
              </li>
            </ul>
          </motion.div>

          {/* Vision Box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-panel rounded-[28px] p-8 md:p-10 border border-emerald-100 relative overflow-hidden group hover:border-primary/40 transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/50 rounded-full blur-2xl group-hover:bg-emerald-100/50 transition-colors" />

            <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-white mb-6 shadow-md">
              <Eye className="w-7 h-7" />
            </div>

            <span className="text-xs uppercase font-bold tracking-widest text-accent mb-2 block">
              OUR VISION
            </span>

            <h3 className="font-display font-bold text-2xl md:text-3xl text-primary mb-4">
              A Harmonious World Where Nature & Humanity Flourish
            </h3>

            <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed mb-6">
              We envision a vibrant society where every individual has equal opportunity to thrive in health and dignity, living in complete harmony with a restored, lush, and sustainable natural environment.
            </p>

            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-on-surface font-medium">
                <TreePine className="w-5 h-5 text-accent shrink-0" />
                Zero-poverty villages with 100% literacy rate
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface font-medium">
                <TreePine className="w-5 h-5 text-accent shrink-0" />
                Carbon-neutral rural communities with green energy
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface font-medium">
                <TreePine className="w-5 h-5 text-accent shrink-0" />
                Empowered female leadership in village governance
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
