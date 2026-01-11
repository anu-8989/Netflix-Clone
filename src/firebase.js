import { initializeApp } from "firebase/app";

// Auth
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

// Firestore
import {
  getFirestore,
  addDoc,
  collection
} from "firebase/firestore";

import { toast } from "react-toastify";

// ✅ Firebase config (ONLY ONCE)
const firebaseConfig = {
  apiKey: "AIzaSyDADByITob7qFuSvsD3h74roJpFa4wPwnE",
  authDomain: "netflix-clone-f0ce0.firebaseapp.com",
  projectId: "netflix-clone-f0ce0",
  storageBucket: "netflix-clone-f0ce0.firebasestorage.app",
  messagingSenderId: "189415376394",
  appId: "1:189415376394:web:e9af4b081799ee84e641f3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);

// ================= AUTH FUNCTIONS =================

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });

  } catch (error) {
    console.log(error);
    toast.error(error.code.split("/")[1].replaceAll("-", " "));
  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    toast.error(error.code.split("/")[1].replaceAll("-", " "));
  }
};

const logout = async () => {
  await signOut(auth);
};

// Export
export { auth, db, signup, login, logout };
