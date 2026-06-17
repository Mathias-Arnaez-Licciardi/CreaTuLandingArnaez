import palaBabolat from '../assets/pala-babolat.jpg';
import palaSiux from '../assets/pala-siux.png';
import palaWilson from '../assets/pala-wilson.png';
import paleteroAdidas from '../assets/paletero-adidas.png';
import paleteroHead from '../assets/paletero-head.jpg';
import paleteroWilsonRojo from '../assets/paletero-wilson-rojo.jpeg';
import pelotasHead from '../assets/pelotas-head.webp';
import pelotasNox from '../assets/pelotas-nox.webp';
import tuboPelotasPadel from '../assets/tubo-pelotas-padel.jpg';
import zapatillasAdidas from '../assets/zapatillas-adidas.jpeg';
import zapatillasBabolat from '../assets/zapatillas-babolat.jpeg';
import zapatillasBullpadel from '../assets/zapatillas-bullpadel.jpeg';

export const products = [
  {
    id: 'pala-babolat-technical',
    name: 'Pala Babolat Technical Viper',
    category: 'palas',
    price: 265000,
    stock: 6,
    image: palaBabolat,
    description: 'Pala de potencia para jugadores ofensivos que buscan buena salida de bola y control en la red.',
  },
  {
    id: 'pala-siux-fenix',
    name: 'Pala Siux Fenix Pro',
    category: 'palas',
    price: 232000,
    stock: 5,
    image: palaSiux,
    description: 'Modelo equilibrado para jugadores que necesitan defensa firme y golpes comodos desde el fondo.',
  },
  {
    id: 'pala-wilson-blade',
    name: 'Pala Wilson Blade Elite',
    category: 'palas',
    price: 198000,
    stock: 7,
    image: palaWilson,
    description: 'Pala manejable con buen punto dulce, ideal para mejorar precision sin perder potencia.',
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
    id: 'zapatillas-adidas-court',
    name: 'Zapatillas Adidas Court Jam',
    category: 'zapatillas',
    price: 112000,
    stock: 6,
    image: zapatillasAdidas,
    description: 'Calzado resistente para entrenar seguido, con refuerzo lateral para cambios de direccion.',
  },
  {
    id: 'zapatillas-babolat-jet',
    name: 'Zapatillas Babolat Jet Premura',
    category: 'zapatillas',
    price: 126500,
    stock: 4,
    image: zapatillasBabolat,
    description: 'Zapatillas livianas para moverse rapido, frenar seguro y llegar mejor a las bolas cortas.',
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
    id: 'pelotas-nox-pro',
    name: 'Tubo de Pelotas Nox Pro',
    category: 'pelotas',
    price: 13200,
    stock: 22,
    image: pelotasNox,
    description: 'Pelotas Nox para entrenamientos intensos, con buen rebote y durabilidad en cancha rapida.',
  },
  {
    id: 'pelotas-head-padel-pro',
    name: 'Tubo de Pelotas Head Padel Pro',
    category: 'pelotas',
    price: 15800,
    stock: 14,
    image: pelotasHead,
    description: 'Pelotas Head para partidos competitivos, con sensacion firme y salida pareja en cada golpe.',
  },
  {
    id: 'paletero-adidas-tour',
    name: 'Paletero Adidas Tour',
    category: 'bolsos',
    price: 74500,
    stock: 7,
    image: paleteroAdidas,
    description: 'Bolso amplio con espacio para palas, ropa y accesorios para ir comodo a la cancha.',
  },
  {
    id: 'paletero-head-core',
    name: 'Paletero Head Core',
    category: 'bolsos',
    price: 63500,
    stock: 9,
    image: paleteroHead,
    description: 'Paletero practico para uso diario, con bolsillos separados y buen espacio interior.',
  },
  {
    id: 'paletero-wilson-rojo',
    name: 'Paletero Wilson Rojo',
    category: 'bolsos',
    price: 70200,
    stock: 5,
    image: paleteroWilsonRojo,
    description: 'Bolso resistente con diseno deportivo, ideal para llevar dos palas y zapatillas.',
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
