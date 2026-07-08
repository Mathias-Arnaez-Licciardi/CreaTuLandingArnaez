import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import ItemCount from '../ItemCount/ItemCount.jsx';
import './ItemDetail.css';

function ItemDetail({ product }) {
  const { addItem, getItemQuantity } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);
  const quantityInCart = getItemQuantity(product.id);
  const availableStock = product.stock - quantityInCart;

  const handleAdd = (quantity) => {
    addItem(product, quantity);
    setAddedToCart(true);
  };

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
        <p className="item-detail__stock">Stock disponible: {availableStock}</p>

        {availableStock === 0 ? (
          <p className="item-detail__notice">Producto sin stock disponible para agregar.</p>
        ) : addedToCart ? (
          <div className="item-detail__actions">
            <p className="item-detail__notice">Producto agregado al carrito.</p>
            <Link to="/cart">Terminar compra</Link>
            <Link to="/">Seguir comprando</Link>
          </div>
        ) : (
          <ItemCount stock={availableStock} initial={1} onAdd={handleAdd} />
        )}
      </div>
    </section>
  );
}

export default ItemDetail;
