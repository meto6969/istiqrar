import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage"; // 👈 تأكد من وجود هذا السطر

const firebaseConfig = {
  apiKey: "AIzaSyD_mMOlDrrcaer5iUNVzw29e4hwixQqAnQ",
  authDomain: "astaqrar-db.firebaseapp.com",
  projectId: "astaqrar-db",
  storageBucket: "astaqrar-db.firebasestorage.app",
  messagingSenderId: "873961042062",
  appId: "1:873961042062:web:95e5b04bdce3cd2e0e19df",
  measurementId: "G-Y7KCJW3JGG"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app); // 👈 وتأكد من تصدير هذا