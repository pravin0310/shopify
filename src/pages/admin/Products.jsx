import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Products.css';

const initialProducts = [
  { id: 1, name: 'Product A', sku: 'SKU-001', category: 'Electronics', price: 99.99, stock: 45 },
  { id: 2, name: 'Product B', sku: 'SKU-002', category: 'Clothing', price: 29.99, stock: 3 },
  { id: 3, name: 'Product C', sku: 'SKU-003', category: 'Home', price: 149.99, stock: 0 },
];

const emptyForm = { name: '', sku: '', category: 'Electronics', price: '', stock: '' };

export default function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');

  const nextId = Math.max(0, ...products.map((p) => p.id)) + 1;

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
    setShowModal(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      sku: p.sku,
      category: p.category,
      price: String(p.price),
      stock: String(p.stock),
    });
    setFormError('');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    const name = form.name.trim();
    const sku = form.sku.trim();
    const price = parseFloat(form.price);
    const stock = parseInt(form.stock, 10) || 0;
    if (!name) {
      setFormError('Name is required.');
      return;
    }
    if (!sku) {
      setFormError('SKU is required.');
      return;
    }
    if (Number.isNaN(price) || price < 0) {
      setFormError('Enter a valid price.');
      return;
    }
    if (editingId) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? { ...p, name, sku, category: form.category, price, stock }
            : p
        )
      );
    } else {
      if (products.some((p) => p.sku === sku)) {
        setFormError('SKU already exists.');
        return;
      }
      setProducts((prev) => [
        ...prev,
        { id: nextId, name, sku, category: form.category, price, stock },
      ]);
    }
    closeModal();
  };

  return (
    <div className="page">
      <h1 className="page-title">Product Management</h1>
      <div className="page-header">
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          Add product
        </button>
      </div>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.sku}</td>
                <td>{p.category}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>{p.stock}</td>
                <td>
                  <Link to={`/shop/${p.id}`} className="btn btn-ghost btn-sm">
                    View
                  </Link>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {products.length === 0 && (
        <div className="empty-state card">
          <p>No products yet. Add your first product.</p>
          <button type="button" className="btn btn-primary" onClick={openAdd}>
            Add product
          </button>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <h2>{editingId ? 'Edit product' : 'Add product'}</h2>
            <form onSubmit={handleSubmit}>
              {formError && <div className="form-error">{formError}</div>}
              <div className="form-group">
                <label htmlFor="product-name">Name</label>
                <input
                  id="product-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Product name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="product-sku">SKU</label>
                <input
                  id="product-sku"
                  name="sku"
                  value={form.sku}
                  onChange={handleChange}
                  placeholder="SKU-004"
                  disabled={!!editingId}
                />
              </div>
              <div className="form-group">
                <label htmlFor="product-category">Category</label>
                <select
                  id="product-category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Home">Home</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="product-price">Price</label>
                <input
                  id="product-price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="0.00"
                />
              </div>
              <div className="form-group">
                <label htmlFor="product-stock">Stock</label>
                <input
                  id="product-stock"
                  name="stock"
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Save' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
