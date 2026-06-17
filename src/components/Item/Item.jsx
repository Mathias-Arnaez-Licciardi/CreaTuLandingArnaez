import React from 'react';
import { Link } from 'react-router-dom';
import './Item.css';

function Item({ product }) {
  return (
    <article className="item-card">
      <img className="item-card__image" src={product.image} alt={product.name} />
      <div className="item-card__body">
        <span className="item-card__category">{product.category}</span>
        <h2>{product.name}</h2>
        <p>${product.price.toLocaleString('es-AR')}</p>
        <Link className="item-card__button" to={`/item/${product.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  );
}

export default Item;
