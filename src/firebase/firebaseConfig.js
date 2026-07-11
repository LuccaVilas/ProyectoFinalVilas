import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "lv-store-1444a.firebaseapp.com",
  projectId: "lv-store-1444a",
  storageBucket: "lv-store-1444a.firebasestorage.app",
  messagingSenderId: "528464323039",
  appId: "1:528464323039:web:1ab04eb187e74d19efe46a"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)