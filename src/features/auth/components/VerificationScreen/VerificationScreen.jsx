import { useEffect, useRef, useState } from 'react';
import './VerificationScreen.css';

export default function VerificationScreen({ loginValue, onBack, onSuccess }) {
  const [verificationCode, setVerificationCode] = useState('');
  const [resendSeconds, setResendSeconds] = useState(30);
  const [message, setMessage] = useState('');
  const otpRefs = useRef([]);

  useEffect(() => {
    if (resendSeconds <= 0) return undefined;
    const timer = window.setTimeout(() => setResendSeconds((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const updated = verificationCode.split('');
    updated[index] = digit;
    const nextCode = Array.from({ length: 6 }, (_, i) => updated[i] || '').join('');
    setVerificationCode(nextCode);
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !verificationCode[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
    if (event.key === 'ArrowLeft' && index > 0) otpRefs.current[index - 1]?.focus();
    if (event.key === 'ArrowRight' && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    setVerificationCode(pasted);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleResend = () => {
    if (resendSeconds > 0) return;
    setVerificationCode('');
    setResendSeconds(30);
    otpRefs.current[0]?.focus();
    // TODO: Call your resend OTP API here.
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      await onSuccess({ code: verificationCode });
    } catch (error) {
      setMessage(error?.message || 'Verification failed. Please try again.');
    }
  };

  return (
    <div className="verification-content">
      <button className="password-back" type="button" onClick={onBack}>
        <span>←</span>
      </button>

      <div className="verification-heading">
        <h2>Enter verification code</h2>
        <p>We sent a 6-digit code to {loginValue}.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="otp-inputs">
          {Array.from({ length: 6 }, (_, index) => (
            <input
              key={index}
              ref={(element) => { otpRefs.current[index] = element; }}
              className="otp-input"
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={1}
              value={verificationCode[index] || ''}
              onChange={(event) => handleOtpChange(index, event.target.value)}
              onKeyDown={(event) => handleOtpKeyDown(index, event)}
              onPaste={handlePaste}
              aria-label={`Verification digit ${index + 1}`}
            />
          ))}
        </div>

        <div className="resend-code">
          <span>Didn't get a code?</span>
          {resendSeconds > 0 ? (
            <span className="resend-timer">Resend in 00:{String(resendSeconds).padStart(2, '0')}</span>
          ) : (
            <button type="button" onClick={handleResend}>Resend code</button>
          )}
        </div>

        <button className="continue-button verify-button" type="submit" disabled={verificationCode.length !== 6}>
          Verify
        </button>

        {message && <p className="login-message" role="status">{message}</p>}
      </form>
    </div>
  );
}
