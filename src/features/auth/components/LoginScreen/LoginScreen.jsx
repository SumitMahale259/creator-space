import './LoginScreen.css';

export default function LoginScreen({
  loginMethod,
  setLoginMethod,
  loginValue,
  setLoginValue,
  onSubmit,
  message,
}) {
  const handleMethodChange = (method) => {
    setLoginMethod(method);
    setLoginValue('');
  };

  return (
    <>
      <div className="modal-logo" />

      <div className="modal-heading">
        <h2>Welcome to Creators.app</h2>
        <p>Please sign in or sign up below.</p>
      </div>

      <form className="sign-in-form" onSubmit={onSubmit}>
        <div className="login-options">
          <p className="active">
            {loginMethod === 'email' ? 'Email' : 'Mobile Number'}
          </p>

          <button
            type="button"
            onClick={() => handleMethodChange(loginMethod === 'email' ? 'mobile' : 'email')}
          >
            {loginMethod === 'email' ? 'Use Mobile Number' : 'Use Email'}
          </button>
        </div>

        {/* <input
          className="login-input"
          type={loginMethod === 'email' ? 'email' : 'tel'}
          placeholder={loginMethod === 'email' ? 'you@email.com' : '+91 00000 00000'}
          value={loginValue}
          // onChange={(event) => setLoginValue(event.target.value)}
          onChange={(event) => {
            const value = event.target.value;
            setLoginValue(
              loginMethod === 'mobile'
                ? value.replace(/\D/g, '').slice(0, 10)
                : value
            );
          }}
          required
        /> */}
        <input
          className="login-input"
          type={loginMethod === 'email' ? 'email' : 'tel'}
          inputMode={loginMethod === 'mobile' ? 'numeric' : 'email'}
          pattern={loginMethod === 'mobile' ? '[0-9]{10}' : undefined}
          maxLength={loginMethod === 'mobile' ? 10 : undefined}
          placeholder={
            loginMethod === 'email'
              ? 'you@email.com'
              : '+91 00000 00000'
          }
          value={loginValue}
          onChange={(event) => {
            const value = event.target.value;

            setLoginValue(
              loginMethod === 'mobile'
                ? value.replace(/\D/g, '').slice(0, 10)
                : value
            );
          }}
          required
        />

        <button className="continue-button" type="submit" disabled={!loginValue.trim()}>
          {loginMethod === 'email' ? 'Continue with Email' : 'Send Code'}
        </button>

        {message && <p className="login-message" role="status">{message}</p>}
      </form>

      {loginMethod === 'email' && (
        <div className="social-login">
          <button className="social-button" type="button">
            <span className="google-icon">G</span>
            <span>Sign in with Google</span>
          </button>

          <button className="social-button" type="button">
            <svg className="apple-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M17.05 12.54c.02 2.09 1.83 2.79 1.85 2.8-.02.05-.29 1-.95 1.98-.57.85-1.17 1.69-2.11 1.71-.92.02-1.22-.55-2.28-.55-1.05 0-1.38.53-2.25.57-.9.03-1.58-.91-2.16-1.75-1.18-1.7-2.08-4.8-.87-6.9.6-1.04 1.67-1.7 2.83-1.72.89-.02 1.73.6 2.28.6.54 0 1.56-.74 2.63-.63.45.02 1.72.18 2.54 1.36-.07.04-1.52.89-1.51 2.53ZM15.3 6.94c.48-.58.8-1.39.71-2.2-.69.03-1.52.46-2.02 1.04-.44.5-.83 1.32-.73 2.1.77.06 1.56-.39 2.04-.94Z"
              />
            </svg>
            <span>Sign in with Apple</span>
          </button>
        </div>
      )}
    </>
  );
}
