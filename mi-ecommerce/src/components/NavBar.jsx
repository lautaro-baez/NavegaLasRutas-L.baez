import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import CartWidget from './CartWidget';

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        {/* Usamos Link en el logo para volver a inicio */}
        <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }}>
          Panadería <span>Azul</span>
        </Link>

        {/* Enlaces usando NavLink */}
        <div className="navbar-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-active' : ''}>
            Inicio
          </NavLink>
          <NavLink to="/category/panes" className={({ isActive }) => isActive ? 'nav-active' : ''}>
            Panes
          </NavLink>
          <NavLink to="/category/facturas" className={({ isActive }) => isActive ? 'nav-active' : ''}>
            Facturas
          </NavLink>
        </div>

        <div className="navbar-actions">
          <CartWidget />
        </div>

      </div>
    </nav>
  );
};

export default NavBar;
