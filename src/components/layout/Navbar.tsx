import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Heart, Languages } from 'lucide-react';
import { useScrollHeader } from '../../hooks/useScrollHeader';
import { useRouter } from '../../router/Router';
import { useBranding } from '../../context/BrandingContext';

interface NavbarProps {
  onDonateClick?: () => void;
  onSearchClick?: () => void;
  onOpenSearch?: () => void;
}

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

export const Navbar: React.FC<NavbarProps> = ({ onDonateClick, onSearchClick, onOpenSearch }) => {
  const handleSearchClick = onSearchClick || onOpenSearch;
  const isScrolled = useScrollHeader(20);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname, navigate } = useRouter();
  const { branding, settings } = useBranding();

  // Single Source of Truth logo
  const logo = branding.logoUrl || branding.mobileLogoUrl;

  const navLinks = [
    { name: 'Home', href: '/', isRoute: true },
    { name: 'About Us', href: '/about', isRoute: true },
    { name: 'Services', href: '/services', isRoute: true },
    { name: 'Events', href: '/events', isRoute: true },
    { name: 'Gallery', href: '/gallery', isRoute: true },
    { name: 'Donate', href: '/donate', isRoute: true },
    { name: 'Contact Us', href: '/contact', isRoute: true },
  ];

  const handleNavClick = (link: { name: string; href: string; isRoute?: boolean }) => {
    setMobileMenuOpen(false);
    if (link.isRoute) {
      navigate(link.href);
    } else {
      if (pathname !== '/') {
        navigate(link.href);
      } else {
        const hash = link.href.replace('/', '');
        const elem = document.querySelector(hash);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Initialize Free Google Translate Widget once
  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,hi,bn,te,mr,ta,ur,gu,kn,ml,pa',
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
    };

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-3.5 sm:px-6 md:px-12 py-2 sm:py-3.5 ${
          isScrolled
            ? 'bg-slate-900/95 backdrop-blur-md shadow-xl border-b border-emerald-900/40 py-2 sm:py-2.5'
            : 'bg-gradient-to-b from-slate-950/95 via-slate-900/70 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-12 sm:h-14">
          {/* Left: Website Logo & Name */}
          <div
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/');
            }}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group shrink min-w-0 max-w-[72%] sm:max-w-none"
          >
            {logo ? (
              <div className="h-8 sm:h-10 max-h-8 sm:max-h-10 rounded-lg overflow-hidden bg-white/95 p-0.5 shadow-sm flex items-center justify-center shrink-0 border border-white/20">
                <img
                  src={logo}
                  alt={settings.siteName || 'Ma Gayatri Devi Foundation'}
                  className="h-full w-auto max-h-8 sm:max-h-10 object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ) : (
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-lg group-hover:scale-105 transition-transform duration-300 shrink-0">
                <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center font-display font-black text-emerald-400 text-base sm:text-xl">
                  M
                </div>
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <span className="font-display font-extrabold text-white text-xs xs:text-sm sm:text-base md:text-lg leading-tight tracking-wide group-hover:text-emerald-300 transition-colors truncate">
                {settings.siteName || 'Ma Gayatri Devi'}
              </span>
              <span className="text-[8.5px] sm:text-[10px] font-bold uppercase tracking-widest text-emerald-400/90 truncate">
                Foundation
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = link.isRoute
                ? pathname === link.href
                : pathname === '/' && window.location.hash === link.href.replace('/', '');

              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link)}
                  className={`px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 shadow-sm'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Controls: Search, Translate, Donate CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Google Translate Selector */}
            <div className="relative group">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-medium cursor-pointer hover:border-emerald-500 transition-colors">
                <Languages className="w-4 h-4 text-emerald-400" />
                <span>Translate</span>
              </div>
              <div
                id="google_translate_element"
                className="absolute right-0 top-full mt-2 hidden group-hover:block bg-slate-900 border border-slate-700 rounded-2xl p-2 shadow-2xl z-50 min-w-[160px]"
              />
            </div>

            {/* Search Trigger Button */}
            {handleSearchClick && (
              <button
                onClick={handleSearchClick}
                className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:border-emerald-500 transition-all"
                title="Search website"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            {/* Donate CTA Button */}
            <button
              onClick={() => {
                if (onDonateClick) onDonateClick();
                else navigate('/donate');
              }}
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-5 py-2.5 text-xs sm:text-sm rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 border border-amber-400/30 shrink-0"
            >
              <Heart className="w-4 h-4 fill-white text-white shrink-0" />
              <span className="text-white font-bold tracking-wide">Donate Now</span>
            </button>
          </div>

          {/* Mobile Right Controls: Search + Hamburger Menu */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            {handleSearchClick && (
              <button
                onClick={handleSearchClick}
                className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl bg-slate-800/90 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors flex items-center justify-center"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl bg-slate-800/90 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors flex items-center justify-center"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Backdrop & Slide-Down Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Overlay to close on tap outside */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs z-30 lg:hidden"
            />

            {/* Slide Down Menu Content */}
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-x-3 top-[64px] sm:top-[72px] z-40 bg-slate-900/98 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 lg:hidden shadow-2xl space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive = link.isRoute
                    ? pathname === link.href
                    : pathname === '/' && window.location.hash === link.href.replace('/', '');

                  return (
                    <button
                      key={link.name}
                      onClick={() => handleNavClick(link)}
                      className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition-all flex items-center justify-between min-h-[44px] ${
                        isActive
                          ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 font-bold'
                          : 'text-slate-200 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onDonateClick) onDonateClick();
                    else navigate('/donate');
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-white w-full py-3.5 text-sm font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 active:scale-95 transition-all duration-300 min-h-[44px] border border-amber-400/30"
                >
                  <Heart className="w-4 h-4 fill-white text-white shrink-0" />
                  <span className="text-white font-bold tracking-wide">Donate Now</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

