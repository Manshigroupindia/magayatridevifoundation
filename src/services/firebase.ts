import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCM4_6no1z8b5v9UQfSTp89Oo-5ZGAtt2o",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "magayatridevi-foundation.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "magayatridevi-foundation",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "magayatridevi-foundation.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "373510006871",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:373510006871:web:2169feb24523693c9d1b12",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-TEX7DTLXW2"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
