import React from 'react';
import { Trash2 } from 'lucide-react';
import './CartItem.css';

function CartItem({ item, onRemove }) {
  const subtotal = item.price * item.quantity;

  return (
    <article className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item__info">
        <span>{item.category}</span>
        <h2>{item.name}</h2>
        <p>Cantidad: {item.quantity}</p>
      </div>
      <div className="cart-item__price">
        <p>${subtotal.toLocaleString('es-AR')}</p>
        <button type="button" onClick={() => onRemove(item.id)} aria-label={`Eliminar ${item.name}`}>
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  );
}

export default CartItem;
