import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase web config is public by design, it only identifies the project.
// What actually protects the data is firestore.rules (users can only touch their own docs).
const firebaseConfig = {
  apiKey: "AIzaSyCgb2zBEIzfrqTPMlPDYNXuG7bzIb0j_7w",
  authDomain: "careertracker-aaddf.firebaseapp.com",
  projectId: "careertracker-aaddf",
  storageBucket: "careertracker-aaddf.appspot.com",
  messagingSenderId: "334711286034",
  appId: "1:334711286034:web:bfe8622609f308d786abcb",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
