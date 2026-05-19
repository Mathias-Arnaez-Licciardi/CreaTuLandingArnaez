import React from 'react';
import { ShoppingCart } from 'lucide-react';
import './CartWidget.css';

function CartWidget() {
  const itemCount = 3;

  return (
    <button className="cart-widget" type="button" aria-label={`Carrito con ${itemCount} productos`}>
      <ShoppingCart size={22} strokeWidth={2.2} />
      <span className="cart-widget__count">{itemCount}</span>
    </button>
  );
}

export default CartWidget;
