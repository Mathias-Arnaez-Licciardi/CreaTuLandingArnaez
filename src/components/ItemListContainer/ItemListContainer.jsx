import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProducts } from '../../services/productService.js';
import ItemList from '../ItemList/ItemList.jsx';
import './ItemListContainer.css';

function ItemListContainer({ greeting }) {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getProducts(categoryId)
      .then((data) => setProducts(data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [categoryId]);

  const title = categoryId ? `${greeting}: ${categoryId}` : greeting;

  return (
    <section className="item-list-container">
      <div className="catalog-hero">
        <p className="catalog-hero__eyebrow">E-commerce React JS</p>
        <h1>{title}</h1>
        <p className="catalog-hero__description">
          Catalogo de productos para padel. Podes ver el detalle, elegir cantidades, armar tu carrito y finalizar la
          compra desde el checkout.
        </p>
        <div className="catalog-hero__links">
          <Link to="/category/palas">Palas</Link>
          <Link to="/category/zapatillas">Zapatillas</Link>
          <Link to="/category/pelotas">Pelotas</Link>
          <Link to="/category/bolsos">Bolsos</Link>
        </div>
      </div>

      {loading ? (
        <p className="catalog-message">Cargando productos...</p>
      ) : (
        <ItemList products={products} />
      )}
    </section>
  );
}

export default ItemListContainer;
