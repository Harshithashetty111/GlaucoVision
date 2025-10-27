// CRITICAL: Replace the values below with your actual keys.
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // <-- Required for login/register
import { getFirestore } from "firebase/firestore"; // <-- Required for patient data

// Your web app's Firebase configuration (keys provided by you)
const firebaseConfig = {
  apiKey: "AIzaSyCDdHwsbD1KbvjUhVYcehVa5qP0dbf4xb4",
  authDomain: "glaucovision-ai-cd456.firebaseapp.com",
  projectId: "glaucovision-ai-cd456",
  storageBucket: "glaucovision-ai-cd456.firebasestorage.app",
  messagingSenderId: "403136488361",
  appId: "1:403136488361:web:376be77ec9a644896ddab8",
  measurementId: "G-Y8P0DZR6VB"
};

// 1. Initialize Firebase App instance, checking if it's already initialized
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// 2. Initialize and EXPORT the services your components use
export const auth = getAuth(app); // <-- This is what Login.tsx imports
export const db = getFirestore(app); // <-- This will be used for patient data
