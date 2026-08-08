import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  description,
  centered = true,
  light = false,
  className = '',
}) => {
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''} ${className}`}>
      {badge && (
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`inline-block px-3.5 py-1 rounded-full text-[10px] sm:text-xs uppercase tracking-widest font-semibold mb-2.5 sm:mb-4 border ${
            light
              ? 'bg-white/10 text-emerald-300 border-white/20 backdrop-blur-md'
              : 'bg-primary-container/10 text-primary border-primary/20 backdrop-blur-md'
          }`}
        >
          {badge}
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`font-display text-2xl xs:text-3xl md:text-5xl font-bold leading-tight mb-2.5 sm:mb-4 ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`text-xs xs:text-sm sm:text-base md:text-lg leading-relaxed ${
            light ? 'text-emerald-50/80' : 'text-on-surface-variant'
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};
