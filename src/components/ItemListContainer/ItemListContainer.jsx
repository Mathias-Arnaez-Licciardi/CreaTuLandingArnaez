import React from 'react';
import './ItemListContainer.css';

function ItemListContainer({ greeting }) {
  const featuredCategories = ['Palas', 'Zapatillas', 'Pelotas', 'Bolsos'];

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
        <article className="product-preview product-preview--large">
          <span>Novedad</span>
          <strong>Pala Pro Carbon 24K</strong>
        </article>
        <article className="product-preview">
          <span>Top ventas</span>
          <strong>Zapatillas Court Grip</strong>
        </article>
        <article className="product-preview">
          <span>Oferta</span>
          <strong>Tubo de Pelotas x3</strong>
        </article>
      </div>
    </section>
  );
}

export default ItemListContainer;
