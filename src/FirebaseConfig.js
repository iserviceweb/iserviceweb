// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCo0CCZO1dWl_VtzDKIM9YgeSRHuIV_ZI0",
  authDomain: "iserviceweb-101ba.firebaseapp.com",
  projectId: "iserviceweb-101ba",
  storageBucket: "iserviceweb-101ba.appspot.com",
  messagingSenderId: "430589400135",
  appId: "1:430589400135:web:ff7487b4fc2fbcb1180d62",
  measurementId: "G-NBQE7PCG7X",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
