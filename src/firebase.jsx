// Import Firebase core
import { initializeApp } from "firebase/app";

// Import Firebase Authentication
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBSWcbkyg8YkhMzwJxIyrPIfnbqg9EswPk",
  authDomain: "tourgennie-auth.firebaseapp.com",
  projectId: "tourgennie-auth",
  storageBucket: "tourgennie-auth.firebasestorage.app",
  messagingSenderId: "584485146994",
  appId: "1:584485146994:web:25588e4559af5f4e490deb",
  measurementId: "G-C7NMLBYE3V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Google provider
export const googleProvider = new GoogleAuthProvider();