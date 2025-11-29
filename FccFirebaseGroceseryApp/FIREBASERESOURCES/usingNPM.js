//npm install firebase
// //////////////////////////
// If you're already using NPM and a module bundler such as webpack or Rollup, you can run the following command to install the latest SDK (learn more):


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCLpDuIu5nME370vyxnpKWTryFqIWH5BsQ",
  authDomain: "playgroundrp-ab732.firebaseapp.com",
  databaseURL: "https://playgroundrp-ab732-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "playgroundrp-ab732",
  storageBucket: "playgroundrp-ab732.firebasestorage.app",
  messagingSenderId: "401929966652",
  appId: "1:401929966652:web:bdde1cd02852bf77821f39"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);