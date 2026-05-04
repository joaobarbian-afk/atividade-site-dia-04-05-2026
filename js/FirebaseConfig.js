import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyB0IgxD_00dMxtUvqjMRNk_7L4V78MZA4s",
    authDomain: "kaleb-cxs-senai-8d5ed.firebaseapp.com",
    databaseURL: "https://kaleb-cxs-senai-8d5ed-default-rtdb.firebaseio.com",
    projectId: "kaleb-cxs-senai-8d5ed",
    storageBucket: "kaleb-cxs-senai-8d5ed.firebasestorage.app",
    messagingSenderId: "503164080087",
    appId: "1:503164080087:web:70929a90285e95faf9c592"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
