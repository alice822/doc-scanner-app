import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDmFEobC_dWNuGAvPNEP1nLeE4Dwrw8F24",
  authDomain: "doc-scanner-3dc89.firebaseapp.com",
  projectId: "doc-scanner-3dc89",
  storageBucket: "doc-scanner-3dc89.firebasestorage.app",
  messagingSenderId: "1047900487419",
  appId: "1:1047900487419:web:160c5555d217116a0e7a5e",
  measurementId: "G-R8DZNRCHT0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
