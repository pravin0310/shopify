import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

// Dummy credentials (hardcoded for demo only)
const DUMMY_EMAIL = 'admin@shopify.local';
const DUMMY_PASSWORD = 'admin123';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Please enter email and password.');
      return;
    }
    if (email.trim() !== DUMMY_EMAIL || password !== DUMMY_PASSWORD) {
      setError('Invalid email or password.');
      return;
    }
    navigate('/dashboard');
  };

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} className="login-form">
        {error && <div className="form-error">{error}</div>}
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="admin@shopify.local"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>
        <button type="submit" className="btn btn-primary login-btn">
          Sign in
        </button>
        <p className="auth-links">
          <span>Later: </span>
          <a href="#signup">Sign up</a>
          <span> · </span>
          <a href="#forgot">Forgot password</a>
        </p>
      </form>
    </>
  );
}
