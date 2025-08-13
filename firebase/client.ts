// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAqHfVfXsqBfOZHmItcsuUZ4jMS6l3rxwY",
    authDomain: "prepfroge.firebaseapp.com",
    projectId: "prepfroge",
    storageBucket: "prepfroge.firebasestorage.app",
    messagingSenderId: "679323905843",
    appId: "1:679323905843:web:dfe83dbaeefeb3517a9846",
    measurementId: "G-KL4STVN53Y"
};

// Initialize Firebase
const app = !getApps.length ?  initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);















