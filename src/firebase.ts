import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// paste YOUR config from the Firebase website here
const firebaseConfig = {
    apiKey: "AIzaSyALO9kmGbOyx1QiXm1LqPSWxGcvV-FhNlw",
    authDomain: "rentsmartapp.firebaseapp.com",
    projectId: "rentsmartapp",
    storageBucket: "rentsmartapp.firebasestorage.app",
    messagingSenderId: "388954712514",
    appId: "1:388954712514:web:54e7635a203bd5630c8e5b",
};

// start firebase
const app = initializeApp(firebaseConfig);

// auth is the login system
export const auth = getAuth(app);

// db is the database
export const db = getFirestore(app);