import { initializeApp } from "firebase/app";
import {getAuth , GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "automateai-2e1c4.firebaseapp.com",
  projectId: "automateai-2e1c4",
  storageBucket: "automateai-2e1c4.firebasestorage.app",
  messagingSenderId: "843152272541",
  appId: "1:843152272541:web:888a18374460351489f874",
  measurementId: "G-GBP1WQMRVN"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider= new GoogleAuthProvider();