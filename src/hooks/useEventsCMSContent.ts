import { useState, useEffect } from 'react';
import { doc, onSnapshot, collection, query, orderBy } from 'firebase/firestore';
import { db } from '../services/firebase';
import {
  EventsHeroData,
  EventsIntroData,
  EventDetailItem,
  EventCategoryItem,
  ImpactMetric,
  EventsCTAData,
} from '../types';
import {
  initialEventsHero,
  initialEventsIntro,
  initialEventsPageList,
  initialEventCategories,
  initialAboutStats,
  initialEventsCTA,
} from '../services/seedData';

// 1. Events Hero Hook
export const useEventsHero = () => {
  const [hero, setHero] = useState<EventsHeroData>(initialEventsHero);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'eventsHero', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setHero(snapshot.data() as EventsHeroData);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('EventsHero snapshot error:', err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  return { hero, loading };
};

// 2. Events Intro Hook
export const useEventsIntro = () => {
  const [intro, setIntro] = useState<EventsIntroData>(initialEventsIntro);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'eventsIntro', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setIntro(snapshot.data() as EventsIntroData);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('EventsIntro snapshot error:', err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  return { intro, loading };
};

// 3. Events List Hook (Main Events CRUD)
export const useEventsList = () => {
  const [events, setEvents] = useState<EventDetailItem[]>(initialEventsPageList);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'eventsPageList'), orderBy('displayOrder', 'asc'));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list: EventDetailItem[] = [];
          snapshot.forEach((docSnap) => {
            list.push({ id: docSnap.id, ...docSnap.data() } as EventDetailItem);
          });
          setEvents(list);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('EventsPageList snapshot error:', err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  return { events, loading };
};

// 4. Event Categories Hook
export const useEventCategories = () => {
  const [categories, setCategories] = useState<EventCategoryItem[]>(initialEventCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'eventCategories'), orderBy('displayOrder', 'asc'));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list: EventCategoryItem[] = [];
          snapshot.forEach((docSnap) => {
            list.push({ id: docSnap.id, ...docSnap.data() } as EventCategoryItem);
          });
          setCategories(list);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('EventCategories snapshot error:', err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  return { categories, loading };
};

// 5. Centralized Events Impact / Stats Hook (Source of Truth)
export const useEventsImpact = () => {
  const [stats, setStats] = useState<ImpactMetric[]>(initialAboutStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'aboutStats', 'main'),
      (snapshot) => {
        if (snapshot.exists() && snapshot.data().stats) {
          setStats(snapshot.data().stats as ImpactMetric[]);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('EventsImpact snapshot error:', err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  return { stats, loading };
};

// 6. Events CTA Hook
export const useEventsCTA = () => {
  const [cta, setCTA] = useState<EventsCTAData>(initialEventsCTA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'eventsCTA', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setCTA(snapshot.data() as EventsCTAData);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('EventsCTA snapshot error:', err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  return { cta, loading };
};
