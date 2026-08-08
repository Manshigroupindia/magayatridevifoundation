import React, { createContext, useContext, useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import { BrandingSettings, WebsiteSettings } from '../types';
import { initialBranding, initialWebsiteSettings } from '../services/seedData';

interface BrandingContextType {
  branding: BrandingSettings;
  settings: WebsiteSettings;
  loading: boolean;
}

const BrandingContext = createContext<BrandingContextType>({
  branding: initialBranding,
  settings: initialWebsiteSettings,
  loading: false,
});

export const BrandingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [branding, setBranding] = useState<BrandingSettings>(initialBranding);
  const [settings, setSettings] = useState<WebsiteSettings>(initialWebsiteSettings);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // 1. Branding listener
    const brandingRef = doc(db, 'branding', 'main');
    const unsubBranding = onSnapshot(
      brandingRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data() as BrandingSettings;
          setBranding((prev) => ({ ...prev, ...data }));
          
          // Update favicon dynamically across browser tabs
          const favicon = data.faviconUrl || data.logoUrl;
          if (favicon) {
            let link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");
            if (!link) {
              link = document.createElement('link');
              link.rel = 'shortcut icon';
              document.getElementsByTagName('head')[0].appendChild(link);
            }
            link.href = favicon;
          }
        }
      },
      (err) => console.warn('Using default branding settings', err)
    );

    // 2. Website Settings listener
    const settingsRef = doc(db, 'settings', 'main');
    const unsubSettings = onSnapshot(
      settingsRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data() as WebsiteSettings;
          setSettings((prev) => ({ ...prev, ...data }));
          
          if (data.siteTitle) {
            document.title = data.siteTitle;
          }
        }
        setLoading(false);
      },
      (err) => {
        console.warn('Using default website settings', err);
        setLoading(false);
      }
    );

    return () => {
      unsubBranding();
      unsubSettings();
    };
  }, []);

  return (
    <BrandingContext.Provider value={{ branding, settings, loading }}>
      {children}
    </BrandingContext.Provider>
  );
};

export const useBranding = () => useContext(BrandingContext);
