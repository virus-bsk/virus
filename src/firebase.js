// Firebase app initialization
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
} from "firebase/app-check";
import {
  getAuth,
  onAuthStateChanged,
  connectAuthEmulator,
  GoogleAuthProvider,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";
import { config } from "./config";

// Firebase Configuration (provided by local .env or GitHub Actions secrets)
const firebaseConfig = {
  apiKey: config.firebase.apiKey,
  authDomain: config.firebase.authDomain,
  databaseURL: config.firebase.databaseURL,
  projectId: config.firebase.projectId,
  storageBucket: config.firebase.storageBucket,
  messagingSenderId: config.firebase.messagingSenderId,
  appId: config.firebase.appId,
  measurementId: config.firebase.measurementId,
};

const missingFirebaseConfig = [
  ["VITE_FIREBASE_API_KEY", firebaseConfig.apiKey],
  ["VITE_FIREBASE_AUTH_DOMAIN", firebaseConfig.authDomain],
  ["VITE_FIREBASE_PROJECT_ID", firebaseConfig.projectId],
  ["VITE_FIREBASE_APP_ID", firebaseConfig.appId],
].filter(([, value]) => !value);

if (missingFirebaseConfig.length > 0 && typeof window !== "undefined") {
  console.error(
    `Firebase configuration is incomplete. Missing: ${missingFirebaseConfig
      .map(([name]) => name)
      .join(", ")}`,
  );
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// App Check must be initialized before Firestore so requests include attestation.
const recaptchaEnterpriseSiteKey = config.firebase.recaptchaEnterpriseSiteKey;
if (typeof window !== "undefined") {
  if (recaptchaEnterpriseSiteKey) {
    initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(recaptchaEnterpriseSiteKey),
      isTokenAutoRefreshEnabled: true,
    });
  } else {
    console.error(
      "Firebase App Check is enforced for Firestore, but VITE_RECAPTCHA_ENTERPRISE_SITE_KEY is not configured.",
    );
  }
}

// Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

// Local emulator support for Authentication
if (config.firebase.useAuthEmulator && typeof window !== "undefined") {
  if (!config.firebase.authEmulatorHost) {
    throw new Error(
      "VITE_AUTH_EMULATOR_HOST must be set when VITE_USE_AUTH_EMULATOR is true.",
    );
  }
  connectAuthEmulator(auth, `http://${config.firebase.authEmulatorHost}`);
  console.log(
    "Firebase Auth connected to emulator:",
    config.firebase.authEmulatorHost,
  );
}

// Analytics (Browser only)
try {
  if (typeof window !== "undefined") {
    getAnalytics(app);
  }
} catch (error) {
  console.warn("Analytics initialization failed:", error);
}

// Export App
export default app;

export const googleProvider = new GoogleAuthProvider();

// Store logged-in user in localStorage
if (typeof window !== "undefined") {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const currentUser = {
        id: user.uid,
        name: user.displayName || user.email?.split("@")[0] || "",
        email: user.email,
      };

      localStorage.setItem("bsk_current_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("bsk_current_user");
    }
  });
}
