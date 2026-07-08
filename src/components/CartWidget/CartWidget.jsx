import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import './CartWidget.css';

function CartWidget() {
  const { totalQuantity } = useCart();

  return (
    <Link className="cart-widget" to="/cart" aria-label={`Carrito con ${totalQuantity} productos`}>
      <ShoppingCart size={22} strokeWidth={2.2} />
      {totalQuantity > 0 && <span className="cart-widget__count">{totalQuantity}</span>}
    </Link>
  );
}

export default CartWidget;
