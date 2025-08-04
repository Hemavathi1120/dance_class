import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBlM4b8IBZan2ICbfRA5lAfp3hr2Ykmqq0",
  authDomain: "dance-class-1dafa.firebaseapp.com",
  projectId: "dance-class-1dafa",
  storageBucket: "dance-class-1dafa.firebasestorage.app",
  messagingSenderId: "926674241078",
  appId: "1:926674241078:web:8e1e9c0cd39d047dbf7a97",
  measurementId: "G-93ET4GYK58"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;