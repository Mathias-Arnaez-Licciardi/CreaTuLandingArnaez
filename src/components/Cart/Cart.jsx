import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import CartItem from '../CartItem/CartItem.jsx';
import './Cart.css';

function Cart() {
  const { cart, clearCart, removeItem, totalPrice, totalQuantity } = useCart();

  if (cart.length === 0) {
    return (
      <section className="cart-page cart-page--empty">
        <p>Carrito vacio</p>
        <h1>Todavia no agregaste productos</h1>
        <Link to="/">Ver catalogo</Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-page__header">
        <div>
          <p>Resumen de compra</p>
          <h1>Tu carrito</h1>
        </div>
        <button type="button" onClick={clearCart}>
          Vaciar carrito
        </button>
      </div>

      <div className="cart-page__content">
        <div className="cart-page__items">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} onRemove={removeItem} />
          ))}
        </div>

        <aside className="cart-page__summary">
          <span>Total de unidades</span>
          <strong>{totalQuantity}</strong>
          <span>Total a pagar</span>
          <strong>${totalPrice.toLocaleString('es-AR')}</strong>
          <Link to="/checkout">Finalizar compra</Link>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
