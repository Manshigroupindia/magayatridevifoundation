import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { Linkedin, Twitter, Mail, HeartHandshake } from 'lucide-react';
import { useTeamData } from '../../hooks/useCMSContent';

export const TeamSection: React.FC = () => {
  const { team } = useTeamData(true);

  return (
    <section id="team" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-16 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="OUR LEADERSHIP"
          title="Meet Our Team"
          description="Dedicated people working together to create positive social impact."
          className="mb-8 sm:mb-16"
        />

        {/* 4 cards per row Desktop, 2 Tablet/Mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              className="glass-panel rounded-[20px] sm:rounded-[28px] p-3.5 sm:p-6 text-center border border-emerald-100/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between items-center group"
            >
              <div className="flex flex-col items-center">
                {/* Circular Photo with Hover Border Effect */}
                <div className="relative mb-3 sm:mb-5">
                  <div className="w-20 h-20 xs:w-24 xs:h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 sm:border-4 border-white shadow-md sm:shadow-lg group-hover:scale-105 transition-transform duration-500">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 right-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-accent text-white flex items-center justify-center shadow-md">
                    <HeartHandshake className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                </div>

                {/* Name & Position */}
                <h3 className="font-display font-bold text-base sm:text-xl text-primary mb-0.5 sm:mb-1 group-hover:text-accent transition-colors">
                  {member.name}
                </h3>
                <span className="text-[10px] sm:text-xs uppercase font-semibold tracking-wider text-secondary mb-2 sm:mb-3 block">
                  {member.position}
                </span>

                {/* Short Description */}
                <p className="font-sans text-[11px] sm:text-xs text-on-surface-variant leading-relaxed mb-3 sm:mb-6 line-clamp-2 sm:line-clamp-none">
                  {member.description}
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-2 sm:gap-3 pt-2.5 sm:pt-4 border-t border-gray-100 w-full justify-center">
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-50 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                )}
                {member.twitter && (
                  <a
                    href={member.twitter}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Twitter profile"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-50 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    <Twitter className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                )}
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    aria-label="Send email"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-50 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
