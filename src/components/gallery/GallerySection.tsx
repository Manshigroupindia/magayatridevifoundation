import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { GalleryItem } from '../../types';
import { Maximize2, X, MapPin, Sparkles } from 'lucide-react';
import { useGalleryData } from '../../hooks/useCMSContent';

const categories = ['All', 'Education', 'Healthcare', 'Environment', 'Community'] as const;

export const GallerySection: React.FC = () => {
  const { gallery } = useGalleryData(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = activeCategory === 'All'
    ? gallery
    : gallery.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 px-6 md:px-16 bg-surface-container-low/30 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="GROUND ACTION GALLERY"
          title="Moments Of Hope, Impact & Transformation"
          description="Visual evidence of lives touched, forests restored, and communities empowered across India."
          className="mb-12"
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-md scale-105'
                  : 'bg-white text-on-surface-variant hover:bg-emerald-50 border border-emerald-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group rounded-[24px] overflow-hidden bg-white shadow-sm border border-emerald-100/60 cursor-pointer h-72"
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Glass Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white font-semibold text-xs border border-white/30">
                      {item.category}
                    </span>
                    <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors">
                      <Maximize2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 text-emerald-200 text-xs font-medium mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location || 'India'}</span>
                    </div>
                    <h4 className="font-display font-bold text-lg text-white leading-snug">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full bg-emerald-950 rounded-[28px] overflow-hidden shadow-2xl border border-emerald-800/50"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full max-h-[70vh] object-cover"
              />

              <div className="p-6 bg-emerald-950 text-white flex justify-between items-center flex-wrap gap-4">
                <div>
                  <span className="text-xs text-emerald-400 font-semibold tracking-wider uppercase block mb-1">
                    {selectedImage.category} • {selectedImage.location || 'India'}
                  </span>
                  <h3 className="font-display text-xl font-bold">{selectedImage.title}</h3>
                </div>

                <a
                  href="#donation"
                  onClick={() => setSelectedImage(null)}
                  className="btn-primary px-6 py-2.5 text-xs flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 fill-white" />
                  Support This Cause
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
