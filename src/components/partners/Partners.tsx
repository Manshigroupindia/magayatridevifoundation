import React from 'react';
import { motion } from 'framer-motion';
import { PartnerItem } from '../../types';
import { Building2, ShieldCheck, HeartHandshake } from 'lucide-react';

const partnerList: PartnerItem[] = [
  { id: '1', name: 'Tata Trusts CSR', category: 'Rural Health', logo: 'TATA TRUSTS' },
  { id: '2', name: 'NABARD India', category: 'Watershed', logo: 'NABARD' },
  { id: '3', name: 'Infosys Foundation', category: 'Digital Classrooms', logo: 'INFOSYS' },
  { id: '4', name: 'HDFC Parivartan', category: 'Women Self Help', logo: 'HDFC BANK' },
  { id: '5', name: 'JSW Foundation', category: 'Afforestation', logo: 'JSW GROUP' },
  { id: '6', name: 'GiveIndia', category: 'Verified NGO', logo: 'GIVE INDIA' },
];

export const Partners: React.FC = () => {
  return (
    <section className="py-16 px-6 md:px-16 bg-surface-container-low/60 border-y border-emerald-100/60">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-primary block mb-2">
            INSTITUTIONAL & CSR PARTNERS
          </span>
          <h3 className="font-display font-bold text-2xl text-on-surface">
            Supported By Trusted Leaders In Social Impact
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {partnerList.map((partner, idx) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl py-6 px-4 border border-emerald-100/80 shadow-xs hover:shadow-md transition-all text-center flex flex-col items-center justify-center group"
            >
              <Building2 className="w-6 h-6 text-primary/40 group-hover:text-primary transition-colors mb-2" />
              <span className="font-display font-extrabold text-sm text-primary tracking-wider uppercase mb-1">
                {partner.logo}
              </span>
              <span className="text-[10px] font-semibold text-on-surface-variant">
                {partner.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
