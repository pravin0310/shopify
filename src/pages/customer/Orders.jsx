import { Link } from 'react-router-dom';
import './Orders.css';

const mockOrders = [
  { id: 'ORD-001', date: '2025-02-01', total: 229.97, status: 'Delivered', items: 3 },
  { id: 'ORD-002', date: '2025-01-28', total: 99.99, status: 'Shipped', items: 1 },
  { id: 'ORD-003', date: '2025-01-25', total: 149.99, status: 'Processing', items: 1 },
];

export default function Orders() {
  const getStatusClass = (status) => {
    if (status === 'Delivered') return 'badge-success';
    if (status === 'Shipped') return 'badge-success';
    if (status === 'Processing') return 'badge-warning';
    return 'badge-muted';
  };

  return (
    <div className="page">
      <h1 className="page-title">Orders</h1>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockOrders.map((order) => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>{order.date}</td>
                <td>{order.items}</td>
                <td>${order.total.toFixed(2)}</td>
                <td>
                  <span className={`badge ${getStatusClass(order.status)}`}>{order.status}</span>
                </td>
                <td>
                  <button type="button" className="btn btn-ghost btn-sm">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {mockOrders.length === 0 && (
        <div className="empty-state card">
          <p>No orders yet.</p>
          <Link to="/shop" className="btn btn-primary">Start shopping</Link>
        </div>
      )}
    </div>
  );
}
