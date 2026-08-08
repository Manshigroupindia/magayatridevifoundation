import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { TestimonialItem } from '../../types';
import { Star, Quote, MapPin } from 'lucide-react';

const testimonials: TestimonialItem[] = [
  {
    id: '1',
    name: 'Sunita Devi',
    role: 'Village Panchayat Head',
    location: 'Purulia District, WB',
    quote: 'The digital classroom setup by Ma Gayatri Devi Foundation has given our village children wings. Attendance has risen from 40% to over 95%.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
    rating: 5,
  },
  {
    id: '2',
    name: 'Dr. Rajesh Verma',
    role: 'Volunteer Medical Director',
    location: 'Varanasi Center, UP',
    quote: 'Organizing rural health camps with this foundation is seamless. They reach hamlets where doctors have never stepped foot before.',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop',
    rating: 5,
  },
  {
    id: '3',
    name: 'Rameshwar Mahato',
    role: 'Beneficiary Farmer',
    location: 'Ranchi Forest Belt, JH',
    quote: 'Through the tree plantation and watershed program, our agricultural soil moisture has improved drastically. We harvested a second crop after 5 years!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    rating: 5,
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-16 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="VOICES OF CHANGE"
          title="Stories Of Hope From The Ground"
          description="Hear directly from community leaders, beneficiaries, and volunteers whose lives have been transformed."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass-panel rounded-[28px] p-8 border border-emerald-100/80 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-emerald-200/80 absolute top-6 right-6 pointer-events-none group-hover:text-amber-200 transition-colors" />

              <div>
                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed mb-8 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Details */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                />

                <div>
                  <h4 className="font-display font-bold text-base text-primary">
                    {item.name}
                  </h4>
                  <p className="text-xs font-semibold text-on-surface">{item.role}</p>
                  <div className="flex items-center gap-1 text-[11px] text-on-surface-variant">
                    <MapPin className="w-3 h-3 text-secondary" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
