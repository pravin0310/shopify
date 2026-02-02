import { Link } from 'react-router-dom';
import './Shop.css';

const mockProducts = [
  { id: 1, name: 'Product A', price: 99.99, category: 'Electronics', image: null },
  { id: 2, name: 'Product B', price: 29.99, category: 'Clothing', image: null },
  { id: 3, name: 'Product C', price: 149.99, category: 'Home', image: null },
];

export default function Shop() {
  return (
    <div className="page">
      <h1 className="page-title">Shop</h1>
      <div className="shop-grid grid grid-3">
        {mockProducts.map((p) => (
          <Link to={`/shop/${p.id}`} key={p.id} className="product-card card">
            <div className="product-image">
              {p.image ? <img src={p.image} alt={p.name} /> : <span>No image</span>}
            </div>
            <div className="product-info">
              <h3>{p.name}</h3>
              <span className="product-category">{p.category}</span>
              <span className="product-price">${p.price.toFixed(2)}</span>
            </div>
          </Link>
        ))}
      </div>
      {mockProducts.length === 0 && (
        <div className="empty-state card">
          <p>No products available.</p>
        </div>
      )}
    </div>
  );
}
