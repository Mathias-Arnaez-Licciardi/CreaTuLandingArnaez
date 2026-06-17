import React from 'react';
import Item from '../Item/Item.jsx';
import './ItemList.css';

function ItemList({ products }) {
  if (products.length === 0) {
    return <p className="catalog-message">No hay productos para esta categoria.</p>;
  }

  return (
    <div className="item-list">
      {products.map((product) => (
        <Item key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ItemList;
