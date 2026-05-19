import React from 'react';
import CartWidget from '../CartWidget/CartWidget.jsx';
import './NavBar.css';

function NavBar() {
  const links = ['Inicio', 'Productos', 'Ofertas', 'Contacto'];

  return (
    <header className="navbar">
      <a className="navbar__brand" href="#inicio" aria-label="Arnaez Store inicio">
        <span className="navbar__logo">AS</span>
        <span className="navbar__name">Arnaez Store</span>
      </a>

      <nav className="navbar__links" aria-label="Navegacion principal">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="navbar__link">
            {link}
          </a>
        ))}
      </nav>

      <CartWidget />
    </header>
  );
}

export default NavBar;
