import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { FAQItem } from '../../types';
import { ChevronDown, HelpCircle, FileText, ShieldCheck, HeartHandshake } from 'lucide-react';

const faqs: FAQItem[] = [
  {
    id: '1',
    question: 'Is my donation tax-deductible under Section 80G?',
    answer: 'Yes! Ma Gayatri Devi Foundation is registered under Section 80G of the Indian Income Tax Act. All Indian taxpayers donating to our foundation can claim a 50% tax deduction on their total donated amount. An official tax receipt with registration details is emailed instantly.',
    category: 'Donations',
  },
  {
    id: '2',
    question: 'How does the foundation ensure 100% financial transparency?',
    answer: 'We publish audited annual financial balance sheets on our website. Furthermore, every project utilizes geotagged photos and beneficiary verification. Over 88% of all received funds directly reach ground beneficiaries, with minimal administrative overhead.',
    category: 'Transparency',
  },
  {
    id: '3',
    question: 'Can I volunteer for ground campaigns or remote digital roles?',
    answer: 'Absolutely! We welcome passionate individuals for on-ground health camps, afforestation drives, educational teaching, as well as remote content creation, software development, and design. Click "Become A Volunteer" to register.',
    category: 'Volunteering',
  },
  {
    id: '4',
    question: 'Can corporate entities partner with the foundation for CSR initiatives?',
    answer: 'Yes, we collaborate with corporate entities for CSR projects compliant with Schedule VII of the Companies Act 2013. We provide detailed CSR project proposals, quarterly impact reporting, and third-party audit reports.',
    category: 'General',
  },
  {
    id: '5',
    question: 'How do I track the impact of my recurring monthly donation?',
    answer: 'Monthly Impact Champions receive a dedicated quarterly newsletter detailing the specific schools supported, trees planted, and medical checkups funded by their recurring contributions.',
    category: 'Donations',
  },
];

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('1');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 px-6 md:px-16 bg-surface relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          badge="TRANSPARENCY & FAQS"
          title="Frequently Asked Questions"
          description="Everything you need to know about our operations, tax benefits, and ground execution."
          className="mb-14"
        />

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel rounded-2xl border border-emerald-100/80 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-display font-bold text-base md:text-lg text-primary hover:text-accent transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-secondary shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-accent' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 pt-0 text-sm text-on-surface-variant leading-relaxed border-t border-gray-100/80 font-sans"
                    >
                      <div className="pt-4">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
