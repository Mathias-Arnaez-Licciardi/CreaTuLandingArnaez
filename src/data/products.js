import palaBabolat from '../assets/pala-babolat.jpg';
import tuboPelotasPadel from '../assets/tubo-pelotas-padel.jpg';
import zapatillasBullpadel from '../assets/zapatillas-bullpadel.jpeg';

export const products = [
  {
    id: 'pala-babolat-technical',
    name: 'Pala Babolat Technical Viper',
    category: 'palas',
    price: 265000,
    stock: 6,
    image: palaBabolat,
    description: 'Pala de potencia para jugadores que buscan buena salida de bola y control en la red.',
  },
  {
    id: 'pala-babolat-air',
    name: 'Pala Babolat Air Veron',
    category: 'palas',
    price: 218000,
    stock: 4,
    image: palaBabolat,
    description: 'Modelo liviano y manejable, pensado para jugadores que suben rapido a volear.',
  },
  {
    id: 'zapatillas-bullpadel',
    name: 'Zapatillas Bullpadel Naranja',
    category: 'zapatillas',
    price: 98500,
    stock: 8,
    image: zapatillasBullpadel,
    description: 'Zapatillas con buena traccion para canchas de cesped sintetico y desplazamientos laterales.',
  },
  {
    id: 'zapatillas-court-grip',
    name: 'Zapatillas Court Grip',
    category: 'zapatillas',
    price: 87000,
    stock: 5,
    image: zapatillasBullpadel,
    description: 'Calzado comodo para entrenamientos y partidos, con suela pensada para padel.',
  },
  {
    id: 'tubo-pelotas-adidas',
    name: 'Tubo de Pelotas Adidas Speed RX',
    category: 'pelotas',
    price: 14500,
    stock: 18,
    image: tuboPelotasPadel,
    description: 'Tubo de tres pelotas presurizadas para partidos y entrenamientos.',
  },
  {
    id: 'paletero-team',
    name: 'Bolso Paletero Team',
    category: 'bolsos',
    price: 69000,
    stock: 7,
    image: palaBabolat,
    description: 'Bolso amplio para llevar pala, ropa y accesorios a la cancha.',
  },
];

export function getProducts(categoryId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (categoryId) {
        resolve(products.filter((product) => product.category === categoryId));
      } else {
        resolve(products);
      }
    }, 700);
  });
}

export function getProductById(itemId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((product) => product.id === itemId));
    }, 700);
  });
}
