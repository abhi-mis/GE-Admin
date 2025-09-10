import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAzrXGdMeaZPu54dwYdXI60jTnGiVUFEWE",
  authDomain: "galaxyenterprise-fbfaf.firebaseapp.com",
  projectId: "galaxyenterprise-fbfaf",
  storageBucket: "galaxyenterprise-fbfaf.firebasestorage.app",
  messagingSenderId: "943433809181",
  appId: "1:943433809181:web:1aab03d29b133aeaad75f4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);