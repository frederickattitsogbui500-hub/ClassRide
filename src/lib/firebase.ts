import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

/**
 * Firebase configuration — FILL IN YOUR OWN KEYS.
 *
 * 1. Go to https://console.firebase.google.com and create a project
 *    (one project per app — keep ClassRide separate from ShiftSwap/FormCheck).
 * 2. In Project settings, add a Web app and copy the config values here.
 * 3. Enable Authentication (Email/Password) and Firestore Database.
 *
 * NEVER commit real keys to a public repo. For this starter, the placeholder
 * values below mean Firebase stays off — the app works fully offline with
 * local storage until you fill these in.
 */
export const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

/** True only once real keys have been pasted in above. */
export const isFirebaseConfigured =
  firebaseConfig.apiKey !== 'YOUR_API_KEY' && firebaseConfig.projectId !== 'YOUR_PROJECT_ID';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };
