import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBggJDK6dU3SIOexBo9IuRLRXkz0RdAD1Q",
  authDomain: "topperview-3b51c.firebaseapp.com",
  projectId: "topperview-3b51c",
  storageBucket: "topperview-3b51c.firebasestorage.app",
  messagingSenderId: "877912438574",
  appId: "1:877912438574:web:9dd95fd679164886f5acbf",
  measurementId: "G-KYRK7EL8GE"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;