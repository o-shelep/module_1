import { NavLink } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <span className="icon-row">
          <ShoppingCart size={20} />
          RecoShop
        </span>
      </NavLink>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
          Головна
        </NavLink>
        <NavLink to="/data" className={({ isActive }) => isActive ? 'active' : ''}>
          Дані
        </NavLink>
        <NavLink to="/recommendations" className={({ isActive }) => isActive ? 'active' : ''}>
          Рекомендації
        </NavLink>
        <NavLink to="/report" className={({ isActive }) => isActive ? 'active' : ''}>
          Звіт
        </NavLink>
      </div>
    </nav>
  );
}
