import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { GraduationCap, Stethoscope, Trees, Users2, Droplets, Utensils, ArrowRight, HeartPulse, BookOpen, Users } from 'lucide-react';
import { useServicesData } from '../../hooks/useCMSContent';

export const ServicesSection: React.FC = () => {
  const { services } = useServicesData(true);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-white" />;
      case 'Stethoscope':
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6 text-white" />;
      case 'Trees':
        return <Trees className="w-6 h-6 text-white" />;
      case 'Users2':
      case 'Users':
        return <Users className="w-6 h-6 text-white" />;
      case 'Droplets':
        return <Droplets className="w-6 h-6 text-white" />;
      case 'Utensils':
        return <Utensils className="w-6 h-6 text-white" />;
      default:
        return <BookOpen className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section id="services" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-16 bg-surface-container-low/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="OUR CORE INITIATIVES"
          title="Transformative Programs For Lasting Social Impact"
          description="We focus on integrated interventions that create sustainable community empowerment across four vital pillars."
          className="mb-8 sm:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-[24px] overflow-hidden border border-emerald-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image with overlay badge */}
              <div className="relative h-44 sm:h-56 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Category Badge */}
                <span className="absolute top-3 left-3 px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-white/90 backdrop-blur-md text-primary font-semibold text-[11px] sm:text-xs shadow-sm">
                  {program.category}
                </span>

                {/* Floating Icon */}
                <div className="absolute bottom-3 right-3 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg group-hover:bg-accent transition-colors">
                  {getIcon(program.iconName)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4.5 sm:p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-primary mb-2 sm:mb-3 group-hover:text-accent transition-colors">
                    {program.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4 sm:mb-6">
                    {program.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-secondary bg-emerald-50 px-3 py-1 rounded-full">
                    {program.beneficiaries}
                  </span>
                  <a
                    href="#donation"
                    className="text-xs font-bold text-primary flex items-center gap-1 hover:text-accent transition-colors group-hover:translate-x-1 duration-200"
                  >
                    Support Initiative
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
