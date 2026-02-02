import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import './AppLayout.css';

const navSections = [
  {
    label: 'Admin',
    routes: [
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/inventory', label: 'Inventory' },
      { to: '/categories', label: 'Categories' },
      { to: '/products', label: 'Products' },
    ],
  },
  {
    label: 'Customer',
    routes: [
      { to: '/shop', label: 'Shop' },
      { to: '/cart', label: 'Cart' },
      { to: '/checkout', label: 'Checkout' },
      { to: '/orders', label: 'Orders' },
    ],
  },
  {
    label: 'System',
    routes: [
      { to: '/notifications', label: 'Notifications' },
    ],
  },
];

export default function AppLayout() {
  const navigate = useNavigate();

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <NavLink to="/dashboard" className="logo">Shopify</NavLink>
        </div>
        <nav className="sidebar-nav">
          {navSections.map((section) => (
            <div key={section.label} className="nav-section">
              <span className="nav-section-label">{section.label}</span>
              <ul>
                {section.routes.map(({ to, label }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/login')}>
            Logout
          </button>
        </div>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
