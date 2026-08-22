import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, ChevronDown, Check, Search, X } from 'lucide-react';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'zh-CN', name: 'Chinese (Simplified)', nativeName: '中文 (简体)' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', nativeName: '中文 (繁體)' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά' },
  { code: 'iw', name: 'Hebrew', nativeName: 'עברית' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română' },
];

interface LanguageTranslatorProps {
  isMobile?: boolean;
  onSelectLanguage?: () => void;
}

export const LanguageTranslator: React.FC<LanguageTranslatorProps> = ({
  isMobile = false,
  onSelectLanguage,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLang, setCurrentLang] = useState('en');
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Read current language from Google Translate cookie on mount
  useEffect(() => {
    const getActiveLanguage = () => {
      const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
      if (match && match[1]) {
        const parts = decodeURIComponent(match[1]).split('/');
        const code = parts[parts.length - 1];
        if (code && code !== 'en') {
          return code;
        }
      }
      return 'en';
    };

    setCurrentLang(getActiveLanguage());
  }, []);

  // Initialize Google Translate Script safely once
  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            autoDisplay: false,
          },
          'google_translate_element'
        );
        setIsLoaded(true);
      }
    };

    // If window.google.translate is already loaded
    if (window.google && window.google.translate && window.google.translate.TranslateElement) {
      try {
        if (!document.querySelector('.goog-te-combo')) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: 'en',
              autoDisplay: false,
            },
            'google_translate_element'
          );
        }
        setIsLoaded(true);
      } catch (e) {
        // Ignored if already initialized
      }
    }

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }

    // Poller to verify when .goog-te-combo is mounted
    const interval = setInterval(() => {
      if (document.querySelector('.goog-te-combo')) {
        setIsLoaded(true);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (code: string) => {
    setCurrentLang(code);
    setIsOpen(false);
    setSearchQuery('');

    const selectElem = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
    if (selectElem) {
      selectElem.value = code;
      selectElem.dispatchEvent(new Event('change'));
    } else {
      // Fallback: Set cookie directly if combo element isn't attached yet
      document.cookie = `googtrans=/en/${code}; path=/; domain=${window.location.hostname}`;
      document.cookie = `googtrans=/en/${code}; path=/`;
    }

    if (onSelectLanguage) {
      onSelectLanguage();
    }
  };

  const filteredLanguages = LANGUAGES.filter((lang) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      lang.name.toLowerCase().includes(q) ||
      lang.nativeName.toLowerCase().includes(q) ||
      lang.code.toLowerCase().includes(q)
    );
  });

  const activeLangObj = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <div ref={containerRef} className="relative inline-block notranslate skiptranslate">
      {/* Hidden Container required by Google Translate */}
      <div id="google_translate_element" />

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between gap-2 transition-all duration-200 focus:outline-none ${
          isMobile
            ? 'w-full px-4 py-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-slate-200 text-sm font-semibold hover:border-emerald-500/80 active:bg-slate-700/80'
            : 'px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-emerald-500/80 text-slate-200 text-xs xl:text-sm font-semibold'
        }`}
        aria-expanded={isOpen}
        aria-label="Select Language"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Languages className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">
            {activeLangObj ? activeLangObj.name : 'Language'}
          </span>
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180 text-emerald-400' : ''
          }`}
        />
      </button>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 4 : 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isMobile ? 4 : 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`absolute bg-slate-900 border-2 border-slate-700/90 rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] z-[9999] overflow-hidden notranslate skiptranslate ${
              isMobile
                ? 'left-0 right-0 top-full mt-2 w-full max-h-80'
                : 'right-0 top-full mt-2 w-80 max-w-[calc(100vw-2rem)]'
            }`}
            style={{ backgroundColor: '#0f172a' }}
          >
            {/* Search Bar Header */}
            <div className="p-3 border-b border-slate-800 bg-slate-950 sticky top-0 z-20">
              <div className="relative">
                <Search className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search language..."
                  className="w-full bg-slate-900 text-white text-xs sm:text-sm rounded-xl pl-9 pr-9 py-2.5 border border-slate-700 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors placeholder:text-slate-400"
                  autoFocus={!isMobile}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Language List Options */}
            <div className="max-h-64 overflow-y-auto p-2 space-y-1 custom-scrollbar bg-slate-900">
              {filteredLanguages.length > 0 ? (
                filteredLanguages.map((lang) => {
                  const isSelected = currentLang === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleSelect(lang.code)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm flex items-center justify-between transition-all min-h-[40px] ${
                        isSelected
                          ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow-md'
                          : 'text-white hover:bg-slate-800/90 hover:text-emerald-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <span className={`font-semibold ${isSelected ? 'text-white' : 'text-slate-100'}`}>
                          {lang.name}
                        </span>
                        <span className={`text-xs ${isSelected ? 'text-emerald-100' : 'text-emerald-400'}`}>
                          ({lang.nativeName})
                        </span>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-white shrink-0" />}
                    </button>
                  );
                })
              ) : (
                <div className="px-4 py-6 text-center text-slate-300 text-xs font-semibold">
                  No languages matching "{searchQuery}"
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
