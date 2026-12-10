
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBVZ5bb5ukxz0RlL5T7HE9PCMxYfMQYsRo",
  authDomain: "hbplus-755d4.firebaseapp.com",
  projectId: "hbplus-755d4",
  storageBucket: "hbplus-755d4.firebasestorage.app",
  messagingSenderId: "458809241484",
  appId: "1:458809241484:web:8147cad22d18dc411670a9",
  measurementId: "G-6L239N01BW",
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
