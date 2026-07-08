import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config.js';

export async function createOrder(orderData) {
  if (!isFirebaseConfigured) {
    return `orden-local-${Date.now()}`;
  }

  const ordersRef = collection(db, 'orders');
  const order = {
    ...orderData,
    createdAt: serverTimestamp(),
  };
  const documentRef = await addDoc(ordersRef, order);

  return documentRef.id;
}
