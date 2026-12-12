
/*
  BIENESTAR PATRAIX
  Conexión de Firebase para SvelteKit.
  Este archivo proporciona autenticación y base de datos.
*/

import { browser } from '$app/environment';

import {
  PUBLIC_FIREBASE_API_KEY,
  PUBLIC_FIREBASE_AUTH_DOMAIN,
  PUBLIC_FIREBASE_PROJECT_ID,
  PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  PUBLIC_FIREBASE_APP_ID
} from '$env/static/public';

import {
  getApp,
  getApps,
  initializeApp,
  type FirebaseApp
} from 'firebase/app';

import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

// Configuración leída desde el archivo .env.
const firebaseConfig = {
  apiKey: PUBLIC_FIREBASE_API_KEY,
  authDomain: PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: PUBLIC_FIREBASE_PROJECT_ID,
  messagingSenderId: PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: PUBLIC_FIREBASE_APP_ID
};

// Tipos para las instancias de Firebase.
type FirebaseClient = {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
};

let firebaseClient: FirebaseClient | undefined;

// Devuelve la conexión cuando se necesita desde el navegador.
export function getFirebaseClient(): FirebaseClient {
  if (!browser) {
    throw new Error(
      'Firebase debe utilizarse desde el navegador.'
    );
  }

  if (!firebaseClient) {
    const app = getApps().length > 0
      ? getApp()
      : initializeApp(firebaseConfig);

    firebaseClient = {
      app,
      auth: getAuth(app),
      db: getFirestore(app)
    };
  }

  return firebaseClient;
}