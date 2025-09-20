// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBF_JVwdonTYfdcrywbn3HW9uLER8ikr5w",
  authDomain: "varzea-shopping.firebaseapp.com",
  projectId: "varzea-shopping",
  storageBucket: "varzea-shopping.firebasestorage.app",
  messagingSenderId: "139962769627",
  appId: "1:139962769627:web:777b445a09f7ac782a6cfe",
  measurementId: "G-S88KQY6E5D",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
