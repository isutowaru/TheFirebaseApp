// Import the functions you need from the SDKs you need
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCUmAKhDr3p2X1Wrz_gm-MFNXUWsYlNRkU",
  authDomain: "tugasfirebase-5556e.firebaseapp.com",
  projectId: "tugasfirebase-5556e",
  storageBucket: "tugasfirebase-5556e.firebasestorage.app",
  messagingSenderId: "312262372399",
  appId: "1:312262372399:web:0a0909f433d27f2c9f2ada",
  measurementId: "G-4VS49C7R9D"
};
export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIREBASE_AUTH = getAuth(FIREBASE_APP);
export const FIREBASE_DB = getFirestore(FIREBASE_APP);

// Initialize Firebase
const app = initializeApp(firebaseConfig);