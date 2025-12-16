// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase config iz tvoje Firebase konzole
const firebaseConfig = {
  apiKey: "AIzaSyCn1pfGPkRUVDnxq0EtYZxKwjkrsjEmwO8",
  authDomain: "nekretnine-sajt.firebaseapp.com",
  projectId: "nekretnine-sajt",
  storageBucket: "nekretnine-sajt.appspot.com",
  messagingSenderId: "72797675798",
  appId: "1:72797675798:web:c1d77f555a5e282006f037",
  measurementId: "G-P4T03JH218"
};

// Inicijalizacija Firebase app
const app = initializeApp(firebaseConfig);

// Exportujemo auth i Firestore da mogu da se koriste u Login/Signup i drugim delovima
export const auth = getAuth(app);
export const db = getFirestore(app);
