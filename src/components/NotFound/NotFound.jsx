import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <section className="not-found">
      <p>Error 404</p>
      <h1>Esta pagina no existe</h1>
      <Link to="/">Volver al catalogo</Link>
    </section>
  );
}

export default NotFound;
