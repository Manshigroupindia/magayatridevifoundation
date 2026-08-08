import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { Calendar, MapPin, ArrowRight, Clock } from 'lucide-react';
import { useEventsData } from '../../hooks/useCMSContent';

export const EventsSection: React.FC = () => {
  const { events } = useEventsData(true);

  return (
    <section id="events" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-16 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-16">
          <SectionHeading
            badge="UPCOMING CAMPAIGNS"
            title="Join Our Ground Action Events"
            description="Participate as a volunteer, donor, or community partner in our upcoming initiatives."
            centered={false}
            className="mb-4 md:mb-0"
          />

          <motion.a
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#contact"
            className="btn-outline px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold flex items-center gap-2 self-start md:self-end"
          >
            Become A Volunteer
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {events.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-[24px] border border-emerald-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image & Date Tag */}
              <div className="relative h-44 sm:h-52 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Floating Date Badge */}
                <div className="absolute top-3 left-3 glass-panel rounded-xl px-2.5 py-1 flex items-center gap-1.5 text-primary font-bold text-[11px] sm:text-xs shadow-md">
                  <Calendar className="w-3.5 h-3.5 text-accent" />
                  {event.date}
                </div>

                {/* Category Chip */}
                <span className="absolute top-3 right-3 bg-primary text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
                  {event.category}
                </span>
              </div>

              {/* Event Content */}
              <div className="p-4.5 sm:p-6 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{event.location}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-primary mb-2 sm:mb-3 group-hover:text-accent transition-colors">
                    {event.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4 sm:mb-6">
                    {event.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  {event.spotsLeft ? (
                    <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      {event.spotsLeft} Volunteer Spots Left
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                      Open Registration
                    </span>
                  )}

                  <a
                    href="#contact"
                    className="btn-primary px-5 py-2 text-xs shadow-sm flex items-center gap-1.5"
                  >
                    Register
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
