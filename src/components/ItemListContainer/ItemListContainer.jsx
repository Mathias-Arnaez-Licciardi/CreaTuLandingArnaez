import React from 'react';
import './ItemListContainer.css';

function ItemListContainer({ greeting }) {
  const featuredCategories = ['Remeras', 'Buzos', 'Pantalones', 'Accesorios'];

  return (
    <section className="item-list-container" id="inicio">
      <div className="item-list-container__content">
        <p className="item-list-container__eyebrow">E-commerce React JS</p>
        <h1>{greeting}</h1>
        <p className="item-list-container__description">
          Este contenedor sera la base del catalogo de productos. En futuras entregas se podran renderizar cards,
          filtrar categorias y sumar productos al carrito.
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
          <strong>Campera Urban</strong>
        </article>
        <article className="product-preview">
          <span>Top ventas</span>
          <strong>Remera Basic</strong>
        </article>
        <article className="product-preview">
          <span>Oferta</span>
          <strong>Gorra Classic</strong>
        </article>
      </div>
    </section>
  );
}

export default ItemListContainer;
