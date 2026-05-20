import React from 'react';
import palaBabolat from '../../assets/pala-babolat.jpg';
import tuboPelotasPadel from '../../assets/tubo-pelotas-padel.jpg';
import zapatillasBullpadel from '../../assets/zapatillas-bullpadel.jpeg';
import './ItemListContainer.css';

function ItemListContainer({ greeting }) {
  const featuredCategories = ['Palas', 'Zapatillas', 'Pelotas', 'Bolsos'];
  const productPreviews = [
    {
      badge: 'Novedad',
      name: 'Pala Pro Carbon 24K',
      image: palaBabolat,
      featured: true,
    },
    {
      badge: 'Top ventas',
      name: 'Zapatillas Court Grip',
      image: zapatillasBullpadel,
    },
    {
      badge: 'Oferta',
      name: 'Tubo de Pelotas x3',
      image: tuboPelotasPadel,
    },
  ];

  return (
    <section className="item-list-container" id="inicio">
      <div className="item-list-container__content">
        <p className="item-list-container__eyebrow">E-commerce React JS</p>
        <h1>{greeting}</h1>
        <p className="item-list-container__description">
          Este contenedor sera la base del catalogo de productos. En futuras entregas se podran renderizar cards de
          palas, indumentaria y accesorios, filtrar categorias y sumar productos al carrito.
        </p>

        <div className="item-list-container__actions" aria-label="Categorias destacadas">
          {featuredCategories.map((category) => (
            <span key={category} className="item-list-container__tag">
              {category}
            </span>
          ))}
        </div>
      </div>

      <div className="item-list-container__panel" aria-label="Vista previa del catalogo">
        {productPreviews.map((product) => (
          <article
            key={product.name}
            className={`product-preview${product.featured ? ' product-preview--large' : ''}`}
          >
            <img className="product-preview__image" src={product.image} alt={product.name} />
            <div className="product-preview__info">
              <span>{product.badge}</span>
              <strong>{product.name}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ItemListContainer;
