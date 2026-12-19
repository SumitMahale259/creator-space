import { useState } from 'react';
import './ForgotPasswordScreen.css';

export default function ForgotPasswordScreen({ loginValue, onBack, onEdit }) {
  const [screen, setScreen] = useState('inbox');

  const sendResetLink = () => {
    // TODO: Call your password-reset API here.
    setScreen('inbox');
  };

  return (
    <div className="forgot-password-content">
      {screen === 'inbox' && (
        <>
          <button className="password-back" type="button" onClick={onBack}>
            <span>←</span>
          </button>
          <div className="password-email">
            <span>{loginValue}</span>
            <button type="button" onClick={onEdit}>Edit</button>
          </div>
          <h2>Check your inbox</h2>
          <p>We've sent a password reset link to {loginValue}.</p>
          <button className="continue-button" type="button" onClick={onBack}>
            Back to login
          </button>
          <div className="resend-password">
            <span>Didn't get it?</span>
            <button type="button" onClick={() => setScreen('reset')}>Resend it</button>
          </div>
        </>
      )}

      {screen === 'reset' && (
        <>
          <button className="password-back" type="button" onClick={() => setScreen('inbox')}>
            <span>←</span>
          </button>
          <div className="password-email">
            <span>{loginValue}</span>
            <button type="button" onClick={onEdit}>Edit</button>
          </div>
          <h2>Reset Password</h2>
          <p>We'll send a reset link to the email above.</p>
          <button className="continue-button" type="button" onClick={sendResetLink}>
            Send Reset link
          </button>
          {/* <div className="resend-password">
            <button type="button" onClick={() => setScreen('inbox')}>Back</button>
          </div> */}
        </>
      )}
    </div>
  );
}
