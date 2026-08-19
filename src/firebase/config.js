import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDbg8_nB3vorIcT_iP5UE4dECSvzIeL8ww",
  authDomain: "santohub-41006.firebaseapp.com",
  databaseURL: "https://santohub-41006-default-rtdb.firebaseio.com",
  projectId: "santohub-41006",
  storageBucket: "santohub-41006.firebasestorage.app",
  messagingSenderId: "651156419488",
  appId: "1:651156419488:web:7ec5cc0cb535472ba2eac5",
  measurementId: "G-7RYF0QDJ38"
};

// Initialize Firebase App
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

export default app;
