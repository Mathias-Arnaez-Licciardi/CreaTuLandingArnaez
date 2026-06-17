import React from 'react';
import { Link } from 'react-router-dom';
import ItemCount from '../ItemCount/ItemCount.jsx';
import './ItemDetail.css';

function ItemDetail({ product }) {
  return (
    <section className="item-detail">
      <div className="item-detail__image-box">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="item-detail__info">
        <Link className="item-detail__back" to={`/category/${product.category}`}>
          Volver a {product.category}
        </Link>
        <span>{product.category}</span>
        <h1>{product.name}</h1>
        <p className="item-detail__description">{product.description}</p>
        <p className="item-detail__price">${product.price.toLocaleString('es-AR')}</p>
        <p className="item-detail__stock">Stock disponible: {product.stock}</p>
        <ItemCount stock={product.stock} initial={1} />
      </div>
    </section>
  );
}

export default ItemDetail;
