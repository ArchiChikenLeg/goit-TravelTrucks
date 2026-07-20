import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-brand">TravelTrucks</div>
      <nav className="site-nav">
        <NavLink end to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Home
        </NavLink>
        <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Catalog
        </NavLink>
      </nav>
    </header>
  );
}
