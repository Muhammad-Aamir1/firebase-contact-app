// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA3H_UTPuNMVda-Do3hePjTIJgzJeKsQ54",
  authDomain: "fire-base-contactapp.firebaseapp.com",
  projectId: "fire-base-contactapp",
  storageBucket: "fire-base-contactapp.appspot.com",
  messagingSenderId: "515396240656",
  appId: "1:515396240656:web:d0dcfd823d25845674d195"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app) ;