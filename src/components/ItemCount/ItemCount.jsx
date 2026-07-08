import React, { useState } from 'react';
import './ItemCount.css';

function ItemCount({ stock, initial, onAdd }) {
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

  const handleAddToCart = () => onAdd(count);

  return (
    <div className="item-count">
      <div className="item-count__controls">
        <button type="button" onClick={remove} disabled={count <= 1}>
          -
        </button>
        <span>{count}</span>
        <button type="button" onClick={add} disabled={count >= stock}>
          +
        </button>
      </div>
      <button className="item-count__add" type="button" onClick={handleAddToCart} disabled={stock === 0}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemCount;
