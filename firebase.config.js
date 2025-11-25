import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDRwvcICGLkWc9QaDR1DFwUwoUYh0l0yA8",
  authDomain: "lost-items-77289.firebaseapp.com",
  projectId: "lost-items-77289",
  storageBucket: "lost-items-77289.firebasestorage.app",
  messagingSenderId: "877407388688",
  appId: "1:877407388688:web:01de8e3d80ff46b34af695",
  measurementId: "G-D167702H0F"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

try {
  getAnalytics(app);
} catch (e) {
  console.warn("Analytics не инициализирован", e);
}

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;