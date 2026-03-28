import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCr_2DsbyEYvr0x8OeZYb_vM_l6Ad-UlzA",
  authDomain: "greenpin-b6b8c.firebaseapp.com",
  projectId: "greenpin-b6b8c",
  storageBucket: "greenpin-b6b8c.firebasestorage.app",
  messagingSenderId: "950781951056",
  appId: "1:950781951056:web:e8b7481a74fb2c5f48e555",
  measurementId: "G-6YTY7GPFLH"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);