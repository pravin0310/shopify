import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Checkout.css';

export default function Checkout() {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [form, setForm] = useState({
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else alert('Order placed (mock). Redirect to orders.');
  };

  return (
    <div className="page">
      <h1 className="page-title">Checkout / Payment</h1>
      <div className="checkout-steps">
        <span className={step >= 1 ? 'active' : ''}>1. Shipping</span>
        <span className={step >= 2 ? 'active' : ''}>2. Payment</span>
      </div>
      <form onSubmit={handleSubmit} className="checkout-form card">
        {step === 1 && (
          <div className="checkout-section">
            <h2>Shipping details</h2>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input id="address" name="address" value={form.address} onChange={handleChange} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input id="city" name="city" value={form.city} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="zip">ZIP</label>
                <input id="zip" name="zip" value={form.zip} onChange={handleChange} required />
              </div>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="checkout-section">
            <h2>Payment</h2>
            <div className="form-group">
              <label>Method</label>
              <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="card">Card</option>
                <option value="paypal">PayPal</option>
              </select>
            </div>
            {paymentMethod === 'card' && (
              <>
                <div className="form-group">
                  <label htmlFor="cardNumber">Card number</label>
                  <input id="cardNumber" name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="4242 4242 4242 4242" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="expiry">Expiry</label>
                    <input id="expiry" name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cvv">CVV</label>
                    <input id="cvv" name="cvv" type="password" value={form.cvv} onChange={handleChange} placeholder="123" />
                  </div>
                </div>
              </>
            )}
          </div>
        )}
        <div className="checkout-actions">
          {step === 2 && (
            <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
              Back
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            {step === 1 ? 'Continue to payment' : 'Place order'}
          </button>
        </div>
      </form>
      <p className="checkout-back">
        <Link to="/cart">← Back to cart</Link>
      </p>
    </div>
  );
}
