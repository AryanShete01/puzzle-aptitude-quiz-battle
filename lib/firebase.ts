
// This file demonstrates a production-ready Firebase configuration.
// It is set up to read from environment variables, which is a best practice.
// NOTE: For this live environment, the app uses mocked auth/db functions to simulate the experience without live keys.

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// In a real Next.js app, you would use environment variables like this:
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "YOUR_AUTH_DOMAIN",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "YOUR_STORAGE_BUCKET",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "YOUR_MESSAGING_SENDER_ID",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "YOUR_APP_ID",
};

// --- !! IMPORTANT !! ---
// The code below is for a REAL Firebase setup.
// To switch from the mocked version to a live one, you would uncomment this code
// and ensure your environment variables are set correctly.

/*
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const firestore = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, firestore, googleProvider };
*/


// --- Mocked exports for the sandbox environment ---
const app = {};
const auth = {};
const firestore = {};
const googleProvider = {};

export { app, auth, firestore, googleProvider };
