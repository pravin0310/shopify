import { useState } from 'react';
import './Inventory.css';

const initialItems = [
  { id: 1, sku: 'SKU-001', name: 'Product A', category: 'Electronics', stock: 45, threshold: 10, status: 'ok' },
  { id: 2, sku: 'SKU-002', name: 'Product B', category: 'Clothing', stock: 3, threshold: 5, status: 'low' },
  { id: 3, sku: 'SKU-003', name: 'Product C', category: 'Home', stock: 0, threshold: 2, status: 'out' },
];

function getStatus(stock, threshold) {
  if (stock <= 0) return 'out';
  if (stock <= threshold) return 'low';
  return 'ok';
}

export default function Inventory() {
  const [items, setItems] = useState(initialItems);
  const [adjustItem, setAdjustItem] = useState(null);
  const [adjustStock, setAdjustStock] = useState('');
  const [adjustThreshold, setAdjustThreshold] = useState('');
  const [adjustError, setAdjustError] = useState('');

  const getStatusBadge = (status) => {
    if (status === 'ok') return <span className="badge badge-success">In stock</span>;
    if (status === 'low') return <span className="badge badge-warning">Low stock</span>;
    return <span className="badge badge-error">Out of stock</span>;
  };

  const openAdjust = (item) => {
    setAdjustItem(item);
    setAdjustStock(String(item.stock));
    setAdjustThreshold(String(item.threshold));
    setAdjustError('');
  };

  const closeAdjust = () => {
    setAdjustItem(null);
    setAdjustStock('');
    setAdjustThreshold('');
    setAdjustError('');
  };

  const handleAdjustSubmit = (e) => {
    e.preventDefault();
    setAdjustError('');
    const stock = parseInt(adjustStock, 10);
    const threshold = parseInt(adjustThreshold, 10);
    if (Number.isNaN(stock) || stock < 0) {
      setAdjustError('Enter a valid stock quantity.');
      return;
    }
    if (Number.isNaN(threshold) || threshold < 0) {
      setAdjustError('Enter a valid threshold.');
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.id === adjustItem.id
          ? {
              ...i,
              stock,
              threshold,
              status: getStatus(stock, threshold),
            }
          : i
      )
    );
    closeAdjust();
  };

  return (
    <div className="page">
      <h1 className="page-title">Inventory (Stock)</h1>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Product</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Threshold</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.sku}</td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.stock}</td>
                <td>{item.threshold}</td>
                <td>{getStatusBadge(item.status)}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => openAdjust(item)}
                  >
                    Adjust
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {items.length === 0 && (
        <div className="empty-state card">
          <p>No inventory records yet.</p>
        </div>
      )}

      {adjustItem && (
        <div className="modal-overlay" onClick={closeAdjust}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <h2>Adjust stock — {adjustItem.name}</h2>
            <form onSubmit={handleAdjustSubmit}>
              {adjustError && <div className="form-error">{adjustError}</div>}
              <div className="form-group">
                <label htmlFor="inv-stock">Stock</label>
                <input
                  id="inv-stock"
                  type="number"
                  min="0"
                  value={adjustStock}
                  onChange={(e) => setAdjustStock(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="inv-threshold">Low-stock threshold</label>
                <input
                  id="inv-threshold"
                  type="number"
                  min="0"
                  value={adjustThreshold}
                  onChange={(e) => setAdjustThreshold(e.target.value)}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={closeAdjust}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
