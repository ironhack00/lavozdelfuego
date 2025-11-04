import 'dotenv/config';
import { initializeApp, cert, getApps, applicationDefault } from 'firebase-admin/app';
import { getStorage } from 'firebase-admin/storage';

const {
  FIREBASE_PROJECT_ID,
  FIREBASE_CLIENT_EMAIL,
  FIREBASE_PRIVATE_KEY,
  FIREBASE_STORAGE_BUCKET
} = process.env;

if (!getApps().length) {
  if (FIREBASE_PROJECT_ID && FIREBASE_CLIENT_EMAIL && FIREBASE_PRIVATE_KEY) {
    initializeApp({
      credential: cert({
        projectId: FIREBASE_PROJECT_ID,
        clientEmail: FIREBASE_CLIENT_EMAIL,
        privateKey: FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
      }),
      storageBucket: FIREBASE_STORAGE_BUCKET
    });
  } else {
    // Fallback to ADC if service account is not provided (e.g., local env with gcloud auth)
    initializeApp({
      credential: applicationDefault(),
      storageBucket: FIREBASE_STORAGE_BUCKET
    });
  }
}

export function getBucket() {
  return getStorage().bucket();
}
