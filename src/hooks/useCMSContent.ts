import { useState, useEffect } from 'react';
import { collection, doc, onSnapshot, query, orderBy, where } from 'firebase/firestore';
import { db } from '../services/firebase';
import {
  HeroSlide,
  AboutData,
  ServiceProgram,
  EventItem,
  GalleryItem,
  CertificateItem,
  TeamMember,
  DonationSettings,
  DonationSubmission,
  FooterSettings,
} from '../types';
import {
  initialHeroSlides,
  initialAboutData,
  initialServices,
  initialEvents,
  initialGallery,
  initialCertificates,
  initialTeam,
  initialDonationSettings,
  initialFooterSettings,
} from '../services/seedData';

// 1. Hero Slides Hook
export const useHeroSlides = (onlyActive: boolean = true) => {
  const [slides, setSlides] = useState<HeroSlide[]>(initialHeroSlides as HeroSlide[]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(db, 'heroSlides'), orderBy('displayOrder', 'asc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as HeroSlide[];
          setSlides(onlyActive ? list.filter((s) => s.active !== false) : list);
        }
        setLoading(false);
      },
      (error) => {
        console.warn('HeroSlides listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [onlyActive]);

  return { slides, loading };
};

// 2. About Section Hook
export const useAboutData = () => {
  const [about, setAbout] = useState<AboutData>(initialAboutData);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const docRef = doc(db, 'about', 'main');
    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setAbout((prev) => ({ ...prev, ...(snapshot.data() as AboutData) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('AboutData listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { about, loading };
};

// 3. Services Hook
export const useServicesData = (onlyActive: boolean = true) => {
  const [services, setServices] = useState<ServiceProgram[]>(initialServices as ServiceProgram[]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(db, 'services'), orderBy('displayOrder', 'asc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as ServiceProgram[];
          setServices(onlyActive ? list.filter((s) => s.active !== false) : list);
        }
        setLoading(false);
      },
      (error) => {
        console.warn('Services listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [onlyActive]);

  return { services, loading };
};

// 4. Events Hook
export const useEventsData = (onlyActive: boolean = true) => {
  const [events, setEvents] = useState<EventItem[]>(initialEvents as EventItem[]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('displayOrder', 'asc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as EventItem[];
          setEvents(onlyActive ? list.filter((e) => e.active !== false) : list);
        }
        setLoading(false);
      },
      (error) => {
        console.warn('Events listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [onlyActive]);

  return { events, loading };
};

// 5. Gallery Hook
export const useGalleryData = (onlyActive: boolean = true) => {
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery as GalleryItem[]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('displayOrder', 'asc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as GalleryItem[];
          setGallery(onlyActive ? list.filter((g) => g.active !== false) : list);
        }
        setLoading(false);
      },
      (error) => {
        console.warn('Gallery listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [onlyActive]);

  return { gallery, loading };
};

// 6. Certificates Hook
export const useCertificatesData = (onlyActive: boolean = true) => {
  const [certificates, setCertificates] = useState<CertificateItem[]>(initialCertificates as CertificateItem[]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(db, 'certificates'), orderBy('displayOrder', 'asc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as CertificateItem[];
          setCertificates(onlyActive ? list.filter((c) => c.active !== false) : list);
        }
        setLoading(false);
      },
      (error) => {
        console.warn('Certificates listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [onlyActive]);

  return { certificates, loading };
};

// 7. Team Hook
export const useTeamData = (onlyActive: boolean = true) => {
  const [team, setTeam] = useState<TeamMember[]>(initialTeam as TeamMember[]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(db, 'teamMembers'), orderBy('displayOrder', 'asc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as TeamMember[];
          setTeam(onlyActive ? list.filter((t) => t.active !== false) : list);
        }
        setLoading(false);
      },
      (error) => {
        console.warn('Team listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [onlyActive]);

  return { team, loading };
};

// 8. Donation Settings Hook
export const useDonationSettings = () => {
  const [donationSettings, setDonationSettings] = useState<DonationSettings>(initialDonationSettings);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const docRef = doc(db, 'donationSettings', 'main');
    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setDonationSettings((prev) => ({ ...prev, ...(snapshot.data() as DonationSettings) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('DonationSettings listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { donationSettings, loading };
};

// 9. Donation Submissions Hook (for Admin)
export const useDonationSubmissions = () => {
  const [submissions, setSubmissions] = useState<DonationSubmission[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(db, 'donationSubmissions'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as DonationSubmission[];
        setSubmissions(list);
        setLoading(false);
      },
      (error) => {
        console.warn('Submissions listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { submissions, loading };
};

// 10. Contact Messages Hook (for Admin)
export const useContactMessages = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setMessages(list);
        setLoading(false);
      },
      (error) => {
        console.warn('ContactMessages listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const unreadCount = messages.filter((m) => m.status === 'New').length;

  return { messages, unreadCount, loading };
};

// 11. Footer Settings Hook
export const useFooterSettings = () => {
  const [footerSettings, setFooterSettings] = useState<FooterSettings>(initialFooterSettings);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const docRef = doc(db, 'footerSettings', 'main');
    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setFooterSettings((prev) => ({ ...prev, ...(snapshot.data() as FooterSettings) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('FooterSettings listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { footerSettings, loading };
};
