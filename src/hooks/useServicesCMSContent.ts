import { useEffect, useState } from 'react';
import { doc, collection, onSnapshot, query } from 'firebase/firestore';
import { db } from '../services/firebase';
import {
  ServicesHeroData,
  ServicesIntroData,
  ServicesItem,
  ServicesImpactItem,
  ServicesProcessStep,
  ServicesCommitmentData,
  ServicesCTAData,
} from '../types';
import {
  initialServicesHero,
  initialServicesIntro,
  initialServicesList,
  initialServicesImpact,
  initialServicesProcess,
  initialServicesCommitment,
  initialServicesCTA,
} from '../services/seedData';

// 1. Services Hero Hook
export const useServicesHero = () => {
  const [data, setData] = useState<ServicesHeroData>(initialServicesHero);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'servicesHero', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { hero: data, loading };
};

// 2. Services Intro Hook
export const useServicesIntro = () => {
  const [data, setData] = useState<ServicesIntroData>(initialServicesIntro);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'servicesIntro', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { intro: data, loading };
};

// 3. Services List Hook
export const useServicesList = () => {
  const [services, setServices] = useState<ServicesItem[]>(initialServicesList);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'servicesList'));
    const unsub = onSnapshot(q, (snap) => {
      if (!snap.empty) {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as ServicesItem[];
        list.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
        setServices(list);
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { services, loading };
};

// 4. Services Impact Hook
export const useServicesImpact = () => {
  const [stats, setStats] = useState<ServicesImpactItem[]>(initialServicesImpact);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'servicesImpact', 'main'), (snap) => {
      if (snap.exists() && snap.data().stats) {
        const sorted = [...snap.data().stats].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
        setStats(sorted);
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { stats, loading };
};

// 5. Services Process Hook
export const useServicesProcess = () => {
  const [steps, setSteps] = useState<ServicesProcessStep[]>(initialServicesProcess);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'servicesProcess', 'main'), (snap) => {
      if (snap.exists() && snap.data().steps) {
        const sorted = [...snap.data().steps].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
        setSteps(sorted);
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { steps, loading };
};

// 6. Services Commitment Hook
export const useServicesCommitment = () => {
  const [data, setData] = useState<ServicesCommitmentData>(initialServicesCommitment);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'servicesCommitment', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { commitment: data, loading };
};

// 7. Services CTA Hook
export const useServicesCTA = () => {
  const [data, setData] = useState<ServicesCTAData>(initialServicesCTA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'servicesCTA', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { cta: data, loading };
};
