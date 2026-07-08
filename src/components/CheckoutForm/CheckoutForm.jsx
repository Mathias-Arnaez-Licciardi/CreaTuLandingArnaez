import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { createOrder } from '../../services/orderService.js';
import './CheckoutForm.css';

const initialForm = {
  name: '',
  phone: '',
  email: '',
};

function CheckoutForm() {
  const { cart, clearCart, totalPrice } = useCart();
  const [buyer, setBuyer] = useState(initialForm);
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (cart.length === 0 && !orderId) {
    return <Navigate to="/cart" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setBuyer((currentBuyer) => ({ ...currentBuyer, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!buyer.name.trim() || !buyer.phone.trim() || !buyer.email.trim()) {
      setError('Completa todos los campos para confirmar la compra.');
      return;
    }

    setLoading(true);

    const order = {
      buyer,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total: totalPrice,
    };

    try {
      const newOrderId = await createOrder(order);
      setOrderId(newOrderId);
      clearCart();
      setBuyer(initialForm);
    } catch {
      setError('No pudimos generar la orden. Intenta nuevamente en unos minutos.');
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <section className="checkout checkout--success">
        <p>Compra confirmada</p>
        <h1>Gracias por tu pedido</h1>
        <span>Numero de orden</span>
        <strong>{orderId}</strong>
        <Link to="/">Volver al catalogo</Link>
      </section>
    );
  }

  return (
    <section className="checkout">
      <div className="checkout__intro">
        <p>Finalizar compra</p>
        <h1>Datos del comprador</h1>
        <span>Total: ${totalPrice.toLocaleString('es-AR')}</span>
      </div>

      <form className="checkout__form" onSubmit={handleSubmit}>
        <label>
          Nombre y apellido
          <input type="text" name="name" value={buyer.name} onChange={handleChange} />
        </label>

        <label>
          Telefono
          <input type="tel" name="phone" value={buyer.phone} onChange={handleChange} />
        </label>

        <label>
          Email
          <input type="email" name="email" value={buyer.email} onChange={handleChange} />
        </label>

        {error && <p className="checkout__error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Generando orden...' : 'Confirmar compra'}
        </button>
      </form>
    </section>
  );
}

export default CheckoutForm;
