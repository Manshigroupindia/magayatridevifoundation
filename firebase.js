// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCM4_6no1z8b5v9UQfSTp89Oo-5ZGAtt2o",
  authDomain: "magayatridevi-foundation.firebaseapp.com",
  projectId: "magayatridevi-foundation",
  storageBucket: "magayatridevi-foundation.firebasestorage.app",
  messagingSenderId: "373510006871",
  appId: "1:373510006871:web:2169feb24523693c9d1b12",
  measurementId: "G-TEX7DTLXW2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
const db = getFirestore(app);
const auth = getAuth(app);

export { app, analytics, db, auth, firebaseConfig };
export default app;
