import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyATuEyciJNsVEakd51NerIgLaoyA6SClmY",
  authDomain: "greystoneteknologies.firebaseapp.com",
  projectId: "greystoneteknologies",
  storageBucket: "greystoneteknologies.firebasestorage.app",
  messagingSenderId: "279680180254",
  appId: "1:279680180254:web:f9658ff78ead5bcd0a8e0f",
  measurementId: "G-B1W6E2L2GR",
};

const app = initializeApp(firebaseConfig);

let analytics: ReturnType<typeof getAnalytics> | undefined;
if (typeof window !== "undefined") {
  try {
    analytics = getAnalytics(app);
  } catch {
    analytics = undefined;
  }
}

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export { app, analytics };
