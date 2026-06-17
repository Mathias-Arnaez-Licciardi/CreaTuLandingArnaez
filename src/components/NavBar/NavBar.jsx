import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import CartWidget from '../CartWidget/CartWidget.jsx';
import './NavBar.css';

function NavBar() {
  const links = [
    { label: 'Inicio', path: '/' },
    { label: 'Palas', path: '/category/palas' },
    { label: 'Zapatillas', path: '/category/zapatillas' },
    { label: 'Pelotas', path: '/category/pelotas' },
    { label: 'Bolsos', path: '/category/bolsos' },
  ];

  return (
    <header className="navbar">
      <Link className="navbar__brand" to="/" aria-label="Arnaez Padel Shop inicio">
        <span className="navbar__logo">AP</span>
        <span className="navbar__name">Arnaez Padel Shop</span>
      </Link>

      <nav className="navbar__links" aria-label="Navegacion principal">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <CartWidget />
    </header>
  );
}

export default NavBar;
