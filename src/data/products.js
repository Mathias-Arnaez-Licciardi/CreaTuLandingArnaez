import palaBabolat from '../assets/pala-babolat.jpg';
import palaSiux from '../assets/pala-siux.png';
import palaWilson from '../assets/pala-wilson.png';
import paleteroAdidas from '../assets/paletero-adidas.png';
import paleteroHead from '../assets/paletero-head.jpg';
import paleteroWilsonRojo from '../assets/paletero-wilson-rojo.jpeg';
import pelotasHead from '../assets/pelotas-head.webp';
import pelotasNoxProTitanium from '../assets/pelotas-nox-pro-titanium.jpg';
import tuboPelotasAdidasSpeedRx from '../assets/tubo-pelotas-adidas-speed-rx.jpg';
import zapatillasAdidas from '../assets/zapatillas-adidas.jpeg';
import zapatillasBabolat from '../assets/zapatillas-babolat.jpeg';
import zapatillasBullpadel from '../assets/zapatillas-bullpadel.jpeg';
import { productSeed } from './productSeed.js';

export const imageById = {
  'pala-babolat': palaBabolat,
  'pala-siux': palaSiux,
  'pala-wilson': palaWilson,
  'zapatillas-bullpadel': zapatillasBullpadel,
  'zapatillas-adidas': zapatillasAdidas,
  'zapatillas-babolat': zapatillasBabolat,
  'pelotas-adidas-speed-rx': tuboPelotasAdidasSpeedRx,
  'pelotas-nox-pro-titanium': pelotasNoxProTitanium,
  'pelotas-head': pelotasHead,
  'paletero-adidas': paleteroAdidas,
  'paletero-head': paleteroHead,
  'paletero-wilson-rojo': paleteroWilsonRojo,
};

export const products = productSeed.map((product) => ({
  ...product,
  image: imageById[product.imageId],
}));
