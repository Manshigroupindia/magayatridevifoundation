import { initializeApp, getApps } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCM4_6no1z8b5v9UQfSTp89Oo-5ZGAtt2o",
  authDomain: "magayatridevi-foundation.firebaseapp.com",
  projectId: "magayatridevi-foundation",
  storageBucket: "magayatridevi-foundation.firebasestorage.app",
  messagingSenderId: "373510006871",
  appId: "1:373510006871:web:2169feb24523693c9d1b12",
  measurementId: "G-TEX7DTLXW2"
};

// Initialize Firebase app once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

const db = getFirestore(app);
const auth = getAuth(app);

let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then(supported => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {
    // Ignore analytics if unsupported or blocked by ad-blocker
  });
}

export { app, analytics, db, auth, firebaseConfig };
