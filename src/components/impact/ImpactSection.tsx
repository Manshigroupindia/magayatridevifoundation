import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { Users, Stethoscope, GraduationCap, HeartHandshake } from 'lucide-react';
import { ImpactMetric } from '../../types';

import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../services/firebase';

const defaultMetrics: ImpactMetric[] = [
  {
    id: '1',
    value: 5000,
    suffix: '+',
    label: 'Families Supported',
    iconName: 'Users',
    description: 'Provided food, shelter assistance, and sustainable livelihood guidance.',
  },
  {
    id: '2',
    value: 200,
    suffix: '+',
    label: 'Health Camps',
    iconName: 'Stethoscope',
    description: 'Free medical diagnosis, dental checkups, and prescription distribution.',
  },
  {
    id: '3',
    value: 10000,
    suffix: '+',
    label: 'Students Educated',
    iconName: 'GraduationCap',
    description: 'School supplies, digital learning labs, and merit scholarship grants.',
  },
  {
    id: '4',
    value: 1500,
    suffix: '+',
    label: 'Active Volunteers',
    iconName: 'HeartHandshake',
    description: 'Dedicated individuals driving ground actions across 50+ rural districts.',
  },
];

export const ImpactSection: React.FC = () => {
  const [metrics, setMetrics] = React.useState<ImpactMetric[]>(defaultMetrics);

  React.useEffect(() => {
    const unsub = onSnapshot(doc(db, 'impact', 'main'), (snap) => {
      if (snap.exists() && snap.data().metrics) {
        setMetrics(snap.data().metrics);
      }
    }, (err) => console.warn('Impact section listener notice:', err));
    return () => unsub();
  }, []);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const getIcon = (name: string) => {
    switch (name) {
      case 'Users':
        return <Users className="w-6 h-6 sm:w-8 sm:h-8 text-on-secondary-container" />;
      case 'Stethoscope':
        return <Stethoscope className="w-6 h-6 sm:w-8 sm:h-8 text-on-secondary-container" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-on-secondary-container" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 sm:w-8 sm:h-8 text-on-secondary-container" />;
      default:
        return <Users className="w-6 h-6 sm:w-8 sm:h-8 text-on-secondary-container" />;
    }
  };

  return (
    <section id="impact" className="py-8 sm:py-16 md:py-20 px-4 sm:px-6 md:px-16 bg-surface-container-low relative z-20">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-panel rounded-[20px] sm:rounded-[24px] p-4.5 sm:p-8 text-center border border-white/80 shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-secondary-container flex items-center justify-center mx-auto mb-3 sm:mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                {getIcon(metric.iconName)}
              </div>

              {/* Number CountUp */}
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2 flex items-center justify-center">
                {inView ? (
                  <CountUp end={metric.value} duration={2.5} separator="," />
                ) : (
                  '0'
                )}
                <span>{metric.suffix}</span>
              </h3>

              {/* Metric Label */}
              <h4 className="font-sans font-bold text-base sm:text-lg text-on-surface mb-1 sm:mb-2">
                {metric.label}
              </h4>

              {/* Description */}
              <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
