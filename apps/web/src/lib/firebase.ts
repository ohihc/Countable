import { initializeApp } from "firebase/app";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  // Optional - only needed if using Firebase Auth
  ...(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN && {
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  }),
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Functions (us-central1 region)
export const functions = getFunctions(app, "us-central1");

// Initialize Analytics (with browser support check)
export const analytics = isSupported().then((yes) =>
  yes ? getAnalytics(app) : null,
);

// Connect to Functions emulator in development
if (import.meta.env.DEV) {
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
  console.log("🔧 Connected to Firebase Functions emulator");
}
