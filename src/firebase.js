import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBDV3zntKbCZzedFf7FR9MjSk9P-wChNrs",
  authDomain: "show-booking-app.firebaseapp.com",
  projectId: "show-booking-app",
  storageBucket: "show-booking-app.firebasestorage.app",
  messagingSenderId: "624794849026",
  appId: "1:624794849026:web:3e4a06cc51e68c681f7c1b",
  measurementId: "G-SN25H8HCVY"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);