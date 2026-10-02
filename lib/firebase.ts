// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const env = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const missingKeys = Object.entries(env)
  .filter(([, value]) => !value)
  .map(([key]) => key);

export const isFirebaseConfigured = missingKeys.length === 0;

if (!isFirebaseConfigured) {
  // Don't throw: this module is evaluated while Next prerenders the client
  // bundle, where the NEXT_PUBLIC_* vars may be absent. Throwing here fails
  // the whole build instead of just the Firebase-backed features.
  console.error(
    `[firebase] Missing environment variables: ${missingKeys
      .map((key) => `NEXT_PUBLIC_FIREBASE_${key.replace(/[A-Z]/g, (c) => '_' + c).toUpperCase()}`)
      .join(', ')}. ` +
      'Firebase features will not work until these are set — see .env.example.',
  );
}

// Placeholders keep initializeApp/getAuth/getStorage from throwing at module
// evaluation when the config is absent. Any real call still fails loudly.
const PLACEHOLDER = 'missing-firebase-config';

const firebaseConfig = {
  apiKey: env.apiKey || PLACEHOLDER,
  authDomain: env.authDomain || `${PLACEHOLDER}.firebaseapp.com`,
  projectId: env.projectId || PLACEHOLDER,
  storageBucket: env.storageBucket || `${PLACEHOLDER}.appspot.com`,
  messagingSenderId: env.messagingSenderId || '000000000000',
  appId: env.appId || `1:000000000000:web:${PLACEHOLDER}`,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Reuse the existing app across hot reloads and across server/client bundles
// instead of calling initializeApp twice.
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, auth, storage };
