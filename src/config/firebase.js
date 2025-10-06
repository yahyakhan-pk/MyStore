import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB0eGhOJbVaOCQSkcR7gco_7a_rPkgqX6g",
  authDomain: "auth-9d552.firebaseapp.com",
  projectId: "auth-9d552",
  storageBucket: "auth-9d552.firebasestorage.app",
  messagingSenderId: "160017728681",
  appId: "1:160017728681:web:92adb0f1415187cfc255b8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export {
    auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
}