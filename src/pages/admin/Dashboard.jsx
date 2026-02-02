import { Link } from 'react-router-dom';
import './Dashboard.css';

const stats = [
  { label: 'Total Products', value: '—', to: '/products' },
  { label: 'Categories', value: '—', to: '/categories' },
  { label: 'Low Stock', value: '—', to: '/inventory' },
  { label: 'Orders Today', value: '—', to: '/orders' },
];

export default function Dashboard() {
  return (
    <div className="page">
      <h1 className="page-title">Dashboard</h1>
      <div className="dashboard-stats grid grid-4">
        {stats.map(({ label, value, to }) => (
          <Link key={label} to={to} className="stat-card card">
            <span className="stat-label">{label}</span>
            <span className="stat-value">{value}</span>
          </Link>
        ))}
      </div>
      <div className="dashboard-section card">
        <h2>Quick actions</h2>
        <ul className="quick-actions">
          <li><Link to="/products">Manage products</Link></li>
          <li><Link to="/inventory">Update inventory</Link></li>
          <li><Link to="/categories">Edit categories</Link></li>
          <li><Link to="/orders">View orders</Link></li>
        </ul>
      </div>
    </div>
  );
}
