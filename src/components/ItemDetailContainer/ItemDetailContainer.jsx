import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../../services/productService.js';
import ItemDetail from '../ItemDetail/ItemDetail.jsx';
import './ItemDetailContainer.css';

function ItemDetailContainer() {
  const { itemId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getProductById(itemId)
      .then((data) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading) {
    return <p className="detail-message">Cargando detalle...</p>;
  }

  if (!product) {
    return <p className="detail-message">No se encontro el producto.</p>;
  }

  return <ItemDetail product={product} />;
}

export default ItemDetailContainer;
