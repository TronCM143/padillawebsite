import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB9AEC1zcAn4ZxXWLYD51AQFm2XwB09LhM",
  authDomain: "padillapaintingwebsite.firebaseapp.com",
  projectId: "padillapaintingwebsite",
  storageBucket: "padillapaintingwebsite.firebasestorage.app",
  messagingSenderId: "345958399264",
  appId: "1:345958399264:web:06990d42e2f8cf9d27ab45"
};

// Initialize Firebase (prevent multiple initializations in dev mode)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
