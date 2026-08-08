import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { ShieldCheck, Eye, Layers, HeartHandshake, Award, Users } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: 'Audited Transparency',
      description: 'Public balance sheets, zero hidden admin costs, and direct tracking of every rupee donated.',
    },
    {
      icon: <Eye className="w-8 h-8 text-primary" />,
      title: 'Real-Time Impact Proof',
      description: 'Geotagged photos, beneficiary video updates, and regular progress reports sent to donors.',
    },
    {
      icon: <Layers className="w-8 h-8 text-primary" />,
      title: 'Holistic 360° Model',
      description: 'Interlinking education, healthcare, and ecology for permanent, sustainable change.',
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-primary" />,
      title: 'Rooted In Local Trust',
      description: 'Over 12 years of deep relationships with rural communities and local panchayats.',
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: '80G Tax Exemption',
      description: 'Government certified organization offering maximum tax exemption benefits for all contributions.',
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: 'Passionate Volunteer Base',
      description: 'Over 1,500 dedicated grassroots volunteers driving change across multiple states.',
    },
  ];

  return (
    <section className="py-24 px-6 md:px-16 bg-surface-container-low/40 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="WHY TRUST US"
          title="Why Donors & Partners Choose Ma Gayatri Devi Foundation"
          description="We uphold the highest ethical standards of financial transparency and grassroots accountability."
          className="mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white p-8 rounded-[24px] border border-emerald-100/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-start group"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {React.cloneElement(pillar.icon, {
                  className: 'w-7 h-7 text-primary group-hover:text-white transition-colors',
                })}
              </div>

              <h3 className="font-display font-bold text-xl text-primary mb-3">
                {pillar.title}
              </h3>

              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
