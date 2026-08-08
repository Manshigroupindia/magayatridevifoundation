import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Image as ImageIcon,
  Sparkles,
} from 'lucide-react';

import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/common/SearchModal';
import { useGalleryData } from '../hooks/useCMSContent';
import { useRouter } from '../router/Router';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const { navigate } = useRouter();
  const { gallery, loading } = useGalleryData(true);

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Touch Swipe State for Mobile Lightbox
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  // SEO setup
  useEffect(() => {
    document.title = 'Gallery | Ma Gayatri Devi Foundation';
    window.scrollTo(0, 0);
  }, []);

  // Filter published / active images sorted by displayOrder
  const publishedImages = useMemo(() => {
    return gallery.filter((g) => g.enabled !== false && g.active !== false);
  }, [gallery]);

  const activeLightboxItem = lightboxIndex !== null ? publishedImages[lightboxIndex] : null;

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || publishedImages.length === 0) return;
    setLightboxIndex((prev) => (prev === 0 ? publishedImages.length - 1 : (prev as number) - 1));
  }, [lightboxIndex, publishedImages.length]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || publishedImages.length === 0) return;
    setLightboxIndex((prev) => (prev === publishedImages.length - 1 ? 0 : (prev as number) + 1));
  }, [lightboxIndex, publishedImages.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handlePrev, handleNext]);

  // Touch handlers for Mobile Swipe in Lightbox
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Header Navbar */}
      <Navbar onOpenSearch={() => setSearchModalOpen(true)} />

      {/* ==================================================
          1. GALLERY HERO
         ================================================== */}
      <section className="relative min-h-[200px] sm:min-h-[320px] lg:min-h-[380px] flex items-center justify-center pt-20 pb-10 sm:pt-30 sm:pb-12 overflow-hidden bg-slate-950">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 transform scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop')`,
          }}
        />
        {/* Dark Green Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-emerald-950/80 to-slate-950/90" />

        <div className="container relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-2.5 sm:space-y-4"
          >
            {/* Breadcrumb Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <span>Home / Gallery</span>
            </div>

            <p className="text-[10px] sm:text-xs md:text-sm font-extrabold uppercase tracking-widest text-emerald-400">
              OUR GALLERY
            </p>

            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight font-display">
              Moments That Matter
            </h1>

            <p className="text-xs sm:text-base lg:text-lg text-emerald-100/90 max-w-2xl mx-auto font-normal leading-relaxed">
              Explore moments from our initiatives, community activities and efforts to create positive change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          2. PHOTO GALLERY (MAIN SECTION)
         ================================================== */}
      <section className="py-10 sm:py-16 md:py-24 bg-white">
        <div className="container max-w-7xl mx-auto px-4 space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <ImageIcon className="w-3.5 h-3.5" />
              PHOTO ARCHIVE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Our Gallery
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Moments of compassion, community and positive change.
            </p>
          </div>

          {/* Photo Grid */}
          {loading ? (
            <div className="p-12 text-center text-slate-400 text-sm font-medium">
              Loading foundation photo gallery...
            </div>
          ) : publishedImages.length === 0 ? (
            <div className="p-16 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200 text-slate-500 text-sm space-y-2">
              <p className="font-bold text-slate-800 text-base">No gallery photos published yet.</p>
              <p className="text-xs">Check back soon for photos of our community drives.</p>
            </div>
          ) : (
            /* Responsive Grid: Desktop 4-5 cols, Tablet 3 cols, Mobile 2 cols */
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-4 sm:gap-6">
              {publishedImages.map((item, idx) => {
                const imgSrc = item.imageUrl || item.image;
                return (
                  <motion.div
                    key={item.id || idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (idx % 8) * 0.05 }}
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative aspect-4/3 sm:aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer"
                  >
                    <img
                      src={imgSrc}
                      alt={item.title || 'Gallery image'}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    />

                    {/* Subtle Overlay & Zoom Icon on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
                      <div className="self-end p-2 rounded-xl bg-white/20 backdrop-blur-md text-white">
                        <Maximize2 className="w-4 h-4" />
                      </div>

                      <div className="space-y-0.5">
                        <h3 className="text-xs sm:text-sm font-bold truncate">
                          {item.title || 'View Photo'}
                        </h3>
                        {(item.caption || item.description) && (
                          <p className="text-[11px] text-emerald-200 line-clamp-1 opacity-90">
                            {item.caption || item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ==================================================
          3. FINAL CTA
         ================================================== */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-white p-8 sm:p-14 shadow-2xl text-center space-y-6">
            {/* Dark Green Overlay background image */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1600&auto=format&fit=crop')`,
              }}
            />
            <div className="relative z-10 space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display">
                Be A Part Of The Change
              </h2>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                Your support can help us continue our work and create more moments that matter.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => navigate('/#donation')}
                  className="btn-accent px-8 py-3.5 text-sm font-bold rounded-2xl shadow-xl w-full sm:w-auto"
                >
                  Donate Now
                </button>
                <button
                  onClick={() => navigate('/#contact')}
                  className="px-8 py-3.5 text-sm font-bold rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-all w-full sm:w-auto"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Search Modal */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />

      {/* ==================================================
          IMAGE LIGHTBOX MODAL
         ================================================== */}
      <AnimatePresence>
        {activeLightboxItem && (
          <div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Top Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 focus:outline-none"
              title="Close Lightbox (ESC)"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors z-50 focus:outline-none"
              title="Previous Photo (Left Arrow)"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors z-50 focus:outline-none"
              title="Next Photo (Right Arrow)"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            {/* Lightbox Content View */}
            <motion.div
              key={activeLightboxItem.id || lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center relative space-y-4"
            >
              <div className="relative max-h-[70vh] w-full flex items-center justify-center overflow-hidden rounded-2xl">
                <img
                  src={activeLightboxItem.imageUrl || activeLightboxItem.image}
                  alt={activeLightboxItem.title || 'Full resolution image'}
                  className="max-h-[70vh] max-w-full object-contain shadow-2xl rounded-2xl"
                />
              </div>

              {/* Title & Caption Info */}
              {(activeLightboxItem.title || activeLightboxItem.caption || activeLightboxItem.description) && (
                <div className="text-center text-white space-y-1 max-w-2xl px-4">
                  {activeLightboxItem.title && (
                    <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                      {activeLightboxItem.title}
                    </h3>
                  )}
                  {(activeLightboxItem.caption || activeLightboxItem.description) && (
                    <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                      {activeLightboxItem.caption || activeLightboxItem.description}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-400 pt-1">
                    Image {lightboxIndex! + 1} of {publishedImages.length}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
