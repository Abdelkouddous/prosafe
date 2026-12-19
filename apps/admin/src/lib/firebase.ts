import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider, type Auth } from "firebase/auth";

// Firebase web config comes from build-time environment variables (VITE_FIREBASE_*),
// so no key is committed to the repository. Set them in apps/admin/.env locally
// and in the hosting provider's environment settings for production builds.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim(),
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim(),
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim(),
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim(),
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim(),
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim(),
};

// Firebase only powers Google sign-in. If its config is missing or rejected,
// leave Google sign-in off instead of crashing the whole app at load time,
// so email and demo login keep working.
function initFirebaseAuth(): Auth | null {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    console.warn(
      "[firebase] VITE_FIREBASE_API_KEY or VITE_FIREBASE_PROJECT_ID is not set; Google sign-in is disabled."
    );
    return null;
  }
  try {
    const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    return getAuth(app);
  } catch (error) {
    console.error("[firebase] Initialization failed; Google sign-in is disabled.", error);
    return null;
  }
}

export const firebaseAuth: Auth | null = initFirebaseAuth();
export const isGoogleSignInAvailable = firebaseAuth !== null;

export const googleAuthProvider = new GoogleAuthProvider();
googleAuthProvider.setCustomParameters({ prompt: "select_account" });
