import { useEffect, useState } from 'react';
import { doc, collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../services/firebase';
import {
  AboutHeroData,
  AboutWhoWeAreData,
  AboutMissionData,
  AboutVisionData,
  AboutValueItem,
  AboutStatItem,
  AboutJourneyItem,
  AboutWhyWeExistData,
  AboutCTAData,
  TeamMember,
  AboutTeamSettings,
} from '../types';
import {
  initialAboutHero,
  initialAboutWhoWeAre,
  initialAboutMission,
  initialAboutVision,
  initialAboutValues,
  initialAboutStats,
  initialAboutJourney,
  initialAboutTeam,
  initialAboutTeamSettings,
  initialAboutWhyWeExist,
  initialAboutCTA,
} from '../services/seedData';

// 1. About Hero Hook
export const useAboutHero = () => {
  const [data, setData] = useState<AboutHeroData>(initialAboutHero);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutHero', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { hero: data, loading };
};

// 2. About Who We Are Hook
export const useAboutWhoWeAre = () => {
  const [data, setData] = useState<AboutWhoWeAreData>(initialAboutWhoWeAre);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutWhoWeAre', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { whoWeAre: data, loading };
};

// 3. About Mission Hook
export const useAboutMission = () => {
  const [data, setData] = useState<AboutMissionData>(initialAboutMission);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutMission', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { mission: data, loading };
};

// 4. About Vision Hook
export const useAboutVision = () => {
  const [data, setData] = useState<AboutVisionData>(initialAboutVision);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutVision', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { vision: data, loading };
};

// 5. About Values Hook
export const useAboutValues = () => {
  const [values, setValues] = useState<AboutValueItem[]>(initialAboutValues);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutValues', 'main'), (snap) => {
      if (snap.exists() && snap.data().values) {
        setValues(snap.data().values);
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { values, loading };
};

// 6. About Stats Hook
export const useAboutStats = () => {
  const [stats, setStats] = useState<AboutStatItem[]>(initialAboutStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutStats', 'main'), (snap) => {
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

// 7. About Journey Hook
export const useAboutJourney = () => {
  const [journey, setJourney] = useState<AboutJourneyItem[]>(initialAboutJourney);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutJourney', 'main'), (snap) => {
      if (snap.exists() && snap.data().journey) {
        const sorted = [...snap.data().journey].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
        setJourney(sorted);
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { journey, loading };
};

// 8. About Team Hook
export const useAboutTeam = () => {
  const [teamSettings, setTeamSettings] = useState<AboutTeamSettings>(initialAboutTeamSettings);
  const [pageTeam, setPageTeam] = useState<TeamMember[]>(initialAboutTeam);
  const [globalTeam, setGlobalTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Listen to section settings
  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutTeamSettings', 'main'), (snap) => {
      if (snap.exists()) {
        setTeamSettings((prev) => ({ ...prev, ...(snap.data() as AboutTeamSettings) }));
      }
    });
    return () => unsub();
  }, []);

  // 2. Listen to page-specific team collection
  useEffect(() => {
    const q = query(collection(db, 'aboutTeam'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as TeamMember[];
          list.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
          setPageTeam(list);
        }
        setLoading(false);
      },
      () => setLoading(false)
    );
    return () => unsub();
  }, []);

  // 3. Listen to global team database collection
  useEffect(() => {
    const q = query(collection(db, 'teamMembers'), orderBy('displayOrder', 'asc'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as TeamMember[];
          setGlobalTeam(list.filter((t) => t.active !== false));
        }
      },
      (err) => console.warn('Global team listener fallback:', err)
    );
    return () => unsub();
  }, []);

  const activePageTeam = pageTeam.filter((t) => t.active !== false);
  const team = teamSettings.teamSource === 'global' ? globalTeam : activePageTeam;

  return { team, teamSettings, pageTeam, globalTeam, loading };
};

// 9. About Why We Exist Hook
export const useAboutWhyWeExist = () => {
  const [data, setData] = useState<AboutWhyWeExistData>(initialAboutWhyWeExist);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutWhyWeExist', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { whyWeExist: data, loading };
};

// 10. About CTA Hook
export const useAboutCTA = () => {
  const [data, setData] = useState<AboutCTAData>(initialAboutCTA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutCTA', 'main'), (snap) => {
      if (snap.exists()) {
        setData((prev) => ({ ...prev, ...snap.data() }));
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, []);

  return { cta: data, loading };
};
