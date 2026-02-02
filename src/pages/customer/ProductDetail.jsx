import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import './ProductDetail.css';

const mockProduct = {
  id: 1,
  name: 'Product A',
  sku: 'SKU-001',
  category: 'Electronics',
  price: 99.99,
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  stock: 45,
};

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const product = mockProduct;

  const addToCart = () => {
    // TODO: add to cart API / context
    alert(`Added ${quantity} x ${product.name} to cart`);
  };

  if (!product) {
    return (
      <div className="page">
        <p>Product not found.</p>
        <Link to="/shop">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <Link to="/shop" className="back-link">← Back to shop</Link>
      <div className="product-detail card">
        <div className="product-detail-image">
          <span>No image</span>
        </div>
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <span className="product-detail-sku">SKU: {product.sku}</span>
          <span className="product-detail-category">{product.category}</span>
          <p className="product-detail-desc">{product.description}</p>
          <div className="product-detail-price">${product.price.toFixed(2)}</div>
          <div className="form-group quantity-group">
            <label htmlFor="qty">Quantity</label>
            <input
              id="qty"
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value) || 1)}
            />
          </div>
          <div className="product-detail-actions">
            <button type="button" className="btn btn-primary" onClick={addToCart}>
              Add to cart
            </button>
            <Link to="/cart" className="btn btn-ghost">
              View cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
