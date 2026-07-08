import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config.js';
import { imageById, products as mockProducts } from '../data/products.js';

const productsCollection = 'products';

function withLocalImage(product) {
  return {
    ...product,
    image: imageById[product.imageId] || imageById[product.image] || product.image,
  };
}

function fromFirestore(documentSnapshot) {
  return withLocalImage({
    id: documentSnapshot.id,
    ...documentSnapshot.data(),
  });
}

export async function getProducts(categoryId) {
  if (!isFirebaseConfigured) {
    return categoryId
      ? mockProducts.filter((product) => product.category === categoryId)
      : mockProducts;
  }

  const productsRef = collection(db, productsCollection);
  const productsQuery = categoryId
    ? query(productsRef, where('category', '==', categoryId))
    : productsRef;
  const querySnapshot = await getDocs(productsQuery);

  return querySnapshot.docs.map(fromFirestore);
}

export async function getProductById(itemId) {
  if (!isFirebaseConfigured) {
    return mockProducts.find((product) => product.id === itemId);
  }

  const productRef = doc(db, productsCollection, itemId);
  const productSnapshot = await getDoc(productRef);

  if (!productSnapshot.exists()) {
    return null;
  }

  return fromFirestore(productSnapshot);
}
