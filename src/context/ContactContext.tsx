import React, { createContext, useContext, useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import { ContactDetails } from '../types';
import { initialContactDetails } from '../services/seedData';

interface ContactContextType {
  contact: ContactDetails;
  loading: boolean;
}

const ContactContext = createContext<ContactContextType>({
  contact: initialContactDetails,
  loading: false,
});

export const ContactProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [contact, setContact] = useState<ContactDetails>(initialContactDetails);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const docRef = doc(db, 'contact', 'main');
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          setContact((prev) => ({ ...prev, ...(docSnap.data() as ContactDetails) }));
        }
        setLoading(false);
      },
      (error) => {
        console.warn('Using fallback contact data:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <ContactContext.Provider value={{ contact, loading }}>
      {children}
    </ContactContext.Provider>
  );
};

export const useContact = () => useContext(ContactContext);
