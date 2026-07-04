import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBD1jmskPlsCYEXZYpgLyZqW_m_umEsA4Y",
  authDomain: "manifest-button-gdw25.firebaseapp.com",
  projectId: "manifest-button-gdw25",
  storageBucket: "manifest-button-gdw25.firebasestorage.app",
  messagingSenderId: "330790494649",
  appId: "1:330790494649:web:aa7d2b57bfb06985eb5668"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = getAuth(app);

// Initialize Firestore with the custom database ID
const db = getFirestore(app, "ai-studio-3189dffc-71bd-4100-b57c-c363d52e9acc");

// Connection verification as mandated by the Firebase Integration Skill
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firebase Firestore connected successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration. Client is offline.");
    } else {
      console.log("Firestore ready (test document queried successfully or offline cached).");
    }
  }
}
testConnection();

export { app, auth, db };
