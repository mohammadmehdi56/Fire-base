import { initializeApp } from "firebase/app";


const firebaseConfig = {
    apiKey: "AIzaSyBP6VDRUXt13smRYv3P1L5rfEd8fh5gtKM",
    authDomain: "app-e775f.firebaseapp.com",
    databaseURL: "https://app-e775f-default-rtdb.firebaseio.com",
    projectId: "app-e775f",
    storageBucket: "app-e775f.firebasestorage.app",
    messagingSenderId: "759700254934",
    appId: "1:759700254934:web:10b023cf1ebe5a03135977",
    measurementId: "G-N26SMNBB3J", 
};

export const app = initializeApp(firebaseConfig)