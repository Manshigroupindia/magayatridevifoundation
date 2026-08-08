import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination, Keyboard } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, ShieldCheck, Users, Sparkles } from 'lucide-react';
import { useHeroSlides } from '../../hooks/useCMSContent';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface HeroSliderProps {
  onDonateClick?: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onDonateClick }) => {
  const { slides } = useHeroSlides(true);

  return (
    <section className="relative w-full min-h-[500px] h-[550px] sm:min-h-[620px] sm:h-[75vh] lg:min-h-screen lg:h-auto bg-emerald-950 overflow-hidden flex flex-col justify-between">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination, Keyboard]}
        effect="fade"
        loop={slides.length > 1}
        speed={1000}
        autoplay={{
          delay: 5500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        keyboard={{
          enabled: true,
        }}
        className="w-full flex-grow hero-swiper"
      >
        {slides.map((slide, index) => {
          const isFirst = index === 0;
          return (
            <SwiperSlide key={slide.id} className="relative w-full h-full min-h-[490px] h-[540px] sm:min-h-[620px] sm:h-full lg:min-h-screen flex items-center justify-center overflow-hidden">
              {/* Optimized LCP Image Element */}
              <img
                src={slide.bgImage}
                alt={slide.title}
                fetchPriority={isFirst ? "high" : "low"}
                loading={isFirst ? "eager" : "lazy"}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[10000ms] ease-out scale-100 transform hover:scale-105 pointer-events-none"
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-black/50 to-black/40" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 via-black/30 to-transparent" />

              {/* Hero Content Container */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-16 pt-20 pb-6 sm:py-28 lg:py-32 flex flex-col justify-center items-center text-center">
                <div className="max-w-4xl mx-auto flex flex-col items-center">
                  {/* Badge Tagline */}
                  <motion.span
                    initial={isFirst ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={isFirst ? { duration: 0 } : { duration: 0.6 }}
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-5 sm:py-2 rounded-full bg-emerald-900/80 text-emerald-200 font-sans text-[10px] sm:text-xs md:text-sm font-semibold mb-2 sm:mb-6 backdrop-blur-md border border-emerald-500/30 shadow-lg"
                  >
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
                    {slide.tagline || 'Empowering Nature & Humanity'}
                  </motion.span>

                  {/* Immediate Paint LCP Main Heading */}
                  <h1 className="font-display text-[26px] xs:text-[32px] sm:text-4xl lg:text-7xl font-bold text-white mb-2 sm:mb-6 leading-tight drop-shadow-md">
                    {slide.title}
                  </h1>

                  {/* Subtitle */}
                  <motion.p
                    initial={isFirst ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={isFirst ? { duration: 0 } : { duration: 0.8, delay: 0.2 }}
                    className="font-sans text-xs xs:text-sm sm:text-base lg:text-xl text-emerald-50/90 mb-4 sm:mb-8 max-w-2xl text-center leading-relaxed drop-shadow-sm line-clamp-2 sm:line-clamp-none"
                  >
                    {slide.subtitle}
                  </motion.p>

                  {/* CTA Action Buttons */}
                  <motion.div
                    initial={isFirst ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={isFirst ? { duration: 0 } : { duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto justify-center mb-3 sm:mb-6"
                  >
                    <button
                      onClick={onDonateClick}
                      className="btn-primary w-[88%] max-w-[340px] sm:w-auto px-6 h-[48px] sm:h-[52px] text-sm sm:text-base shadow-xl hover:shadow-glow gap-2 group justify-center rounded-full"
                    >
                      <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white group-hover:scale-110 transition-transform" />
                      {slide.primaryCtaText || 'Donate Now'}
                    </button>

                    <a
                      href={slide.secondaryCtaLink || "#about"}
                      className="w-[88%] max-w-[340px] sm:w-auto px-6 h-[44px] sm:h-[48px] rounded-full border-2 border-white/80 text-white font-semibold text-xs sm:text-base backdrop-blur-sm hover:bg-white/15 transition-all flex items-center justify-center gap-2"
                    >
                      {slide.secondaryCtaText || 'Discover More'}
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                  </motion.div>
                </div>

                {/* Integrated Trust Badges Strip */}
                <div className="w-full max-w-4xl mt-2 sm:mt-4 pt-2.5 sm:pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 text-emerald-100 text-[11px] sm:text-xs font-semibold">
                  <div className="flex items-center justify-center gap-2 bg-black/30 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl border border-white/10 h-[38px] sm:h-[44px]">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                    <span>100% Tax Exempt (80G)</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 bg-black/30 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl border border-white/10 h-[38px] sm:h-[44px]">
                    <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                    <span>15,000+ Direct Beneficiaries</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 bg-black/30 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl border border-white/10 h-[38px] sm:h-[44px]">
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
                    <span>Audited NGO Governance</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};
