import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { CertificateItem } from '../../types';
import { Eye, X, FileText, CheckCircle2, Award } from 'lucide-react';
import { useCertificatesData } from '../../hooks/useCMSContent';

export const CertificatesSection: React.FC = () => {
  const { certificates } = useCertificatesData(true);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section id="certificates" className="py-24 px-6 md:px-16 bg-surface-container-low/40 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="LEGAL RECOGNITION"
          title="Certificates & Legal Recognition"
          description="Committed to transparency, trust and compliance."
          className="mb-16"
        />

        {/* 3 cards per row Desktop, 2 Tablet, 1 Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-panel rounded-[24px] overflow-hidden border border-emerald-100/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image Preview with Zoom */}
              <div className="relative h-48 overflow-hidden bg-emerald-950">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-black/30 to-transparent" />

                {/* Validity Badge */}
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-primary font-semibold text-xs px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {cert.validity || 'Verified'}
                </span>

                {/* Floating Icon */}
                <div className="absolute bottom-4 left-4 w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-md">
                  <Award className="w-5 h-5" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <span className="text-[11px] uppercase font-bold text-secondary tracking-wider block mb-1">
                    {cert.authority}
                  </span>
                  <h3 className="font-display font-bold text-xl text-primary mb-2 group-hover:text-accent transition-colors">
                    {cert.title}
                  </h3>
                  <p className="font-sans text-xs text-on-surface-variant leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-semibold text-on-surface bg-emerald-50 px-2.5 py-1 rounded-lg">
                    Reg: {cert.regNumber || 'Official'}
                  </span>

                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="btn-outline px-4 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:bg-primary hover:text-white transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Certificate
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl w-full bg-white text-on-surface rounded-[28px] overflow-hidden shadow-2xl border border-emerald-100"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-64 overflow-hidden relative">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 text-white">
                  <span className="text-xs uppercase font-bold text-amber-400 tracking-widest">{selectedCert.authority}</span>
                  <h3 className="font-display text-2xl font-bold">{selectedCert.title}</h3>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold bg-emerald-50 p-3 rounded-xl">
                  <span className="text-primary font-mono">Registration No: {selectedCert.regNumber}</span>
                  <span className="text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    {selectedCert.validity}
                  </span>
                </div>

                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {selectedCert.description}
                </p>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="px-6 py-2.5 rounded-full border border-gray-300 text-xs font-semibold hover:bg-gray-50"
                  >
                    Close
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelectedCert(null)}
                    className="btn-primary px-6 py-2.5 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <FileText className="w-4 h-4" />
                    Request Copy
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
