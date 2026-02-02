import { useState } from 'react';
import './Categories.css';

const initialCategories = [
  { id: 1, name: 'Electronics', slug: 'electronics', productCount: 12, active: true },
  { id: 2, name: 'Clothing', slug: 'clothing', productCount: 8, active: true },
  { id: 3, name: 'Home', slug: 'home', productCount: 5, active: false },
];

function slugify(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

export default function Categories() {
  const [categories, setCategories] = useState(initialCategories);
  const [editing, setEditing] = useState(null);
  const [formName, setFormName] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [addName, setAddName] = useState('');
  const [addError, setAddError] = useState('');

  const handleEdit = (cat) => {
    setEditing(cat.id);
    setFormName(cat.name);
  };

  const handleSave = () => {
    if (!formName.trim()) return;
    setCategories((prev) =>
      prev.map((c) =>
        c.id === editing
          ? { ...c, name: formName.trim(), slug: slugify(formName) }
          : c
      )
    );
    setEditing(null);
    setFormName('');
  };

  const handleCancel = () => {
    setEditing(null);
    setFormName('');
  };

  const openAdd = () => {
    setAddName('');
    setAddError('');
    setShowAddModal(true);
  };

  const closeAddModal = () => {
    setShowAddModal(false);
    setAddName('');
    setAddError('');
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    setAddError('');
    const name = addName.trim();
    if (!name) {
      setAddError('Name is required.');
      return;
    }
    const slug = slugify(name);
    if (categories.some((c) => c.slug === slug)) {
      setAddError('A category with this name already exists.');
      return;
    }
    const nextId = Math.max(0, ...categories.map((c) => c.id)) + 1;
    setCategories((prev) => [
      ...prev,
      { id: nextId, name, slug, productCount: 0, active: true },
    ]);
    closeAddModal();
  };

  return (
    <div className="page">
      <h1 className="page-title">Category Management</h1>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Slug</th>
              <th>Products</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td>
                  {editing === cat.id ? (
                    <input
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="inline-edit"
                      autoFocus
                    />
                  ) : (
                    cat.name
                  )}
                </td>
                <td>{cat.slug}</td>
                <td>{cat.productCount}</td>
                <td>
                  <span className={cat.active ? 'badge badge-success' : 'badge badge-muted'}>
                    {cat.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  {editing === cat.id ? (
                    <>
                      <button type="button" className="btn btn-primary btn-sm" onClick={handleSave}>
                        Save
                      </button>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={handleCancel}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleEdit(cat)}>
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="page-actions">
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          Add category
        </button>
      </div>

      {showAddModal && (
        <div className="modal-overlay" onClick={closeAddModal}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <h2>Add category</h2>
            <form onSubmit={handleAddCategory}>
              {addError && <div className="form-error">{addError}</div>}
              <div className="form-group">
                <label htmlFor="category-name">Name</label>
                <input
                  id="category-name"
                  type="text"
                  value={addName}
                  onChange={(e) => setAddName(e.target.value)}
                  placeholder="e.g. Electronics"
                  autoFocus
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={closeAddModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
