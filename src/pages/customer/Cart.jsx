import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

const mockCart = [
  { id: 1, name: 'Product A', price: 99.99, quantity: 2 },
  { id: 2, name: 'Product B', price: 29.99, quantity: 1 },
];

export default function Cart() {
  const [items, setItems] = useState(mockCart);

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="page">
      <h1 className="page-title">Cart</h1>
      {items.length === 0 ? (
        <div className="empty-state card">
          <p>Your cart is empty.</p>
          <Link to="/shop" className="btn btn-primary">Browse shop</Link>
        </div>
      ) : (
        <>
          <div className="cart-list card table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>
                      <div className="qty-controls">
                        <button type="button" onClick={() => updateQty(item.id, -1)}>−</button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => updateQty(item.id, 1)}>+</button>
                      </div>
                    </td>
                    <td>${(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => updateQty(item.id, -item.quantity)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="cart-summary card">
            <h2>Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary checkout-btn">
              Proceed to checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
