import { useState, useEffect } from 'react';
import { collection, doc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../services/firebase';
import {
  DonateHeroData,
  DonateWhySupportData,
  DonateUPISettings,
  DonateInstructionsData,
  DonateConfirmationConfig,
  DonateTrustData,
  DonateCTAData,
  DonationSubmissionItem,
} from '../types';
import {
  initialDonateHero,
  initialDonateWhySupport,
  initialDonateUPISettings,
  initialDonateInstructions,
  initialDonateConfirmationConfig,
  initialDonateTrust,
  initialDonateCTA,
} from '../services/seedData';

// 1. Donate Hero Hook
export const useDonateHero = () => {
  const [hero, setHero] = useState<DonateHeroData>(initialDonateHero);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'donateHero', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setHero((prev) => ({ ...prev, ...(snapshot.data() as DonateHeroData) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('DonateHero listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { hero, loading };
};

// 2. Donate Why Support Hook
export const useDonateWhySupport = () => {
  const [whySupport, setWhySupport] = useState<DonateWhySupportData>(initialDonateWhySupport);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'donateWhySupport', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setWhySupport((prev) => ({ ...prev, ...(snapshot.data() as DonateWhySupportData) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('DonateWhySupport listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { whySupport, loading };
};

// 3. Donate UPI Settings Hook
export const useDonateUPISettings = () => {
  const [upiSettings, setUpiSettings] = useState<DonateUPISettings>(initialDonateUPISettings);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'donateUPISettings', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setUpiSettings((prev) => ({ ...prev, ...(snapshot.data() as DonateUPISettings) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('DonateUPISettings listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { upiSettings, loading };
};

// 4. Donate Instructions Hook
export const useDonateInstructions = () => {
  const [instructions, setInstructions] = useState<DonateInstructionsData>(initialDonateInstructions);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'donateInstructions', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setInstructions((prev) => ({ ...prev, ...(snapshot.data() as DonateInstructionsData) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('DonateInstructions listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { instructions, loading };
};

// 5. Donate Confirmation Config Hook
export const useDonateConfirmationConfig = () => {
  const [confirmationConfig, setConfirmationConfig] = useState<DonateConfirmationConfig>(
    initialDonateConfirmationConfig
  );
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'donateConfirmationConfig', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setConfirmationConfig((prev) => ({ ...prev, ...(snapshot.data() as DonateConfirmationConfig) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('DonateConfirmationConfig listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { confirmationConfig, loading };
};

// 6. Donate Trust Section Hook
export const useDonateTrust = () => {
  const [trust, setTrust] = useState<DonateTrustData>(initialDonateTrust);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'donateTrust', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setTrust((prev) => ({ ...prev, ...(snapshot.data() as DonateTrustData) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('DonateTrust listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { trust, loading };
};

// 7. Donate CTA Hook
export const useDonateCTA = () => {
  const [cta, setCta] = useState<DonateCTAData>(initialDonateCTA);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'donateCTA', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          setCta((prev) => ({ ...prev, ...(snapshot.data() as DonateCTAData) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('DonateCTA listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { cta, loading };
};

// 8. Donation Submissions List Hook (Admin Only)
export const useDonationSubmissions = () => {
  const [submissions, setSubmissions] = useState<DonationSubmissionItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const q = query(collection(db, 'donationSubmissions'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as DonationSubmissionItem[];
        setSubmissions(list);
        setLoading(false);
      },
      (error) => {
        console.warn('DonationSubmissions listener fallback:', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { submissions, loading };
};
