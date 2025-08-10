import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
   apiKey: "AIzaSyATI4Em4xpYosrH_Hls_A3lVS6g6dfzei0",
  authDomain: "login-signup-f736f.firebaseapp.com",
  projectId: "login-signup-f736f",
  storageBucket: "login-signup-f736f.firebasestorage.app",
  messagingSenderId: "473204612715",
  appId: "1:473204612715:web:9bdb432fd54081fce41b2e",
  measurementId: "G-1BMN8D1H0F"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };
