
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js";




const firebaseConfig = {
  apiKey: "AIzaSyDwDhdw6LFS-GwZr8Doa0dcpUDBHHmrmtg",
  authDomain: "digital-ration-shop-tracker.firebaseapp.com",
  projectId: "digital-ration-shop-tracker",
  storageBucket: "digital-ration-shop-tracker.firebasestorage.app",
  messagingSenderId: "668731743257",
  appId: "1:668731743257:web:489b50d1a3040e92f01e88",
  measurementId: "G-5TJZD7ZZXQ"
};


const app = initializeApp(firebaseConfig);
export const authentication = getAuth(app);
export const db = getFirestore(app);




