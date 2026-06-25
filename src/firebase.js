import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDRfLzX__JSAx4YNlTmkF3Is2rk99h2ez0",
  authDomain: "login-page-67bb9.firebaseapp.com",
  projectId: "login-page-67bb9",
  storageBucket: "login-page-67bb9.firebasestorage.app",
  messagingSenderId: "929221306382",
  appId: "1:929221306382:web:30217d7c33807c5701f45f",
  measurementId: "G-8YFWY4F4S9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
getAnalytics(app);