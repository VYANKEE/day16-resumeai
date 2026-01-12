// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";        // <-- Ye missing tha
import { getFirestore } from "firebase/firestore"; // <-- Ye bhi
import { getStorage } from "firebase/storage";     // <-- Ye bhi

const firebaseConfig = {
  apiKey: "AIzaSyDc90Dbc5k-J_HUm3P9_S2z0SY8e8ULHpg",
  authDomain: "resumeai-day16.firebaseapp.com",
  projectId: "resumeai-day16",
  storageBucket: "resumeai-day16.firebasestorage.app",
  messagingSenderId: "333983788070",
  appId: "1:333983788070:web:4b8e91a3fd13bbc330cae7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);