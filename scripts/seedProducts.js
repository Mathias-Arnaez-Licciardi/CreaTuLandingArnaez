import { initializeApp } from 'firebase/app';
import { doc, getFirestore, setLogLevel, writeBatch } from 'firebase/firestore/lite';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { productSeed } from '../src/data/productSeed.js';

const envPath = resolve(process.cwd(), '.env.local');

if (existsSync(envPath)) {
  const envFile = readFileSync(envPath, 'utf8');

  envFile
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .forEach((line) => {
      const [key, ...valueParts] = line.split('=');
      process.env[key] = valueParts.join('=');
    });
}

const firebaseEnv = {
  VITE_FIREBASE_API_KEY: process.env.VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_AUTH_DOMAIN: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_PROJECT_ID: process.env.VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_STORAGE_BUCKET: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  VITE_FIREBASE_MESSAGING_SENDER_ID: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  VITE_FIREBASE_APP_ID: process.env.VITE_FIREBASE_APP_ID,
};

const missingVariables = Object.entries(firebaseEnv)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missingVariables.length > 0) {
  console.error('Faltan variables de Firebase en .env.local:');
  missingVariables.forEach((key) => console.error(`- ${key}`));
  process.exit(1);
}

const firebaseConfig = {
  apiKey: firebaseEnv.VITE_FIREBASE_API_KEY,
  authDomain: firebaseEnv.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: firebaseEnv.VITE_FIREBASE_PROJECT_ID,
  storageBucket: firebaseEnv.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: firebaseEnv.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: firebaseEnv.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const batch = writeBatch(db);

setLogLevel('silent');

productSeed.forEach(({ id, ...product }) => {
  const productRef = doc(db, 'products', id);
  batch.set(productRef, product);
});

try {
  await batch.commit();
  console.log(`Se cargaron ${productSeed.length} productos en Firestore.`);
} catch (error) {
  console.error('No se pudieron cargar los productos en Firestore.');

  if (error.message?.includes('Cloud Firestore API has not been used')) {
    console.error('Activa Firestore Database en Firebase Console y vuelve a ejecutar npm run seed:products.');
  } else {
    console.error(error.message);
  }

  process.exitCode = 1;
}
