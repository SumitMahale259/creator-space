import { useState } from 'react';
import './PasswordScreen.css';

export default function PasswordScreen({ loginValue, onBack, onEdit, onForgotPassword, onSuccess }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      await onSuccess({ password });
    } catch (error) {
      setMessage(error?.message || 'Unable to log in. Please try again.');
    }
  };

  return (
    <div className="password-content">
      <button className="password-back" type="button" onClick={onBack}>
        <span>←</span>
      </button>

      <div className="password-email">
        <span>{loginValue}</span>
        <button type="button" onClick={onEdit}>Edit</button>
      </div>

      <form onSubmit={handleSubmit}>
        <label className="password-label" htmlFor="login-password">
          Enter your password
        </label>

        <div className="password-input-wrapper">
          <input
            id="login-password"
            className="password-input"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button
            className="password-toggle"
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 3L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M10.58 10.59A2 2 0 0013.41 13.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M9.88 5.09A10.94 10.94 0 0112 4.9c5 0 8.27 4.1 9.5 7.1a12.5 12.5 0 01-3.1 4.5M6.2 6.2A13.3 13.3 0 002.5 12c1.23 3 4.5 7.1 9.5 7.1 1.6 0 3.05-.45 4.3-1.18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M2.5 12s3.3-7 9.5-7 9.5 7 9.5 7-3.3 7-9.5 7-9.5-7-9.5-7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
              </svg>
            )}
          </button>
        </div>

        <div className="forgot-password">
          <button type="button" onClick={onForgotPassword}>Forgot Password?</button>
        </div>

        <button className="continue-button login-button" type="submit" disabled={!password.trim()}>
          Log In
        </button>

        {message && <p className="login-message" role="status">{message}</p>}
      </form>
    </div>
  );
}
