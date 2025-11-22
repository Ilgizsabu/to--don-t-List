// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBvNurfjp_LJydxad2FbFUM15fcntmUNVA",
  authDomain: "todos-beaf5.firebaseapp.com",
  projectId: "todos-beaf5",
  storageBucket: "todos-beaf5.firebasestorage.app",
  messagingSenderId: "1094898482540",
  appId: "1:1094898482540:web:5bf977f48c0ce7b8b78749",
  databaseURL: "https://todos-beaf5-default-rtdb.europe-west1.firebasedatabase.app/"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export { firebaseApp };