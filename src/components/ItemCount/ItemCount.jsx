import React, { useState } from 'react';
import './ItemCount.css';

function ItemCount({ stock, initial }) {
  const [count, setCount] = useState(initial);

  const add = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  const remove = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const handleAddToCart = () => {
    alert(`Agregaste ${count} producto(s) al carrito`);
  };

  return (
    <div className="item-count">
      <div className="item-count__controls">
        <button type="button" onClick={remove}>
          -
        </button>
        <span>{count}</span>
        <button type="button" onClick={add}>
          +
        </button>
      </div>
      <button className="item-count__add" type="button" onClick={handleAddToCart}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemCount;
