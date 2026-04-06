// 🔥 Firebase Setup

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDS2zL352DiU0QjV9-iruubQeo69MXSjXw",
  authDomain: "queenschoice2k26.firebaseapp.com",
  projectId: "queenschoice2k26",
  storageBucket: "queenschoice2k26.firebasestorage.app",
  messagingSenderId: "790776398251",
  appId: "1:790776398251:web:b868f573faf58778fad2ee"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
