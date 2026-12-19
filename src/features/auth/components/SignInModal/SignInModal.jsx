import { useEffect, useState } from 'react';
import LoginScreen from '../LoginScreen/LoginScreen';
import PasswordScreen from '../PasswordScreen/PasswordScreen';
import VerificationScreen from '../VerificationScreen/VerificationScreen';
import ForgotPasswordScreen from '../ForgotPasswordScreen/ForgotPasswordScreen';
import ProfileCompletionScreen from '../ProfileCompletionScreen/ProfileCompletionScreen';
import './SignInModal.css';

export default function SignInModal({ isOpen, onClose, onProfileComplete }) {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [loginMethod, setLoginMethod] = useState('email');
  const [loginValue, setLoginValue] = useState('');
  const [message, setMessage] = useState('');

  const resetModal = () => {
    setCurrentScreen('login');
    setLoginMethod('email');
    setLoginValue('');
    setMessage('');
  };

  useEffect(() => {
    if (!isOpen) {
      resetModal();
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLoginContinue = (event) => {
    event.preventDefault();
    setMessage('');
    setCurrentScreen(loginMethod === 'email' ? 'password' : 'verification');
  };

  // Replace these placeholder handlers with real API calls.
  const handlePasswordSuccess = async ({ password }) => {
    setMessage('');
    setCurrentScreen('profile');
  };

  const handleVerificationSuccess = async ({ code }) => {
    setMessage('');
    setCurrentScreen('profile');
  };

  const handleProfileSubmit = async (profileData) => {
    const formData = new FormData();

    formData.append('firstName', profileData.firstName);
    formData.append('lastName', profileData.lastName);
    formData.append('username', profileData.username);

    if (profileData.profilePicture) {
      formData.append('profilePicture', profileData.profilePicture);
    }

    // Send formData to your backend API
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return (
          <LoginScreen
            loginMethod={loginMethod}
            setLoginMethod={setLoginMethod}
            loginValue={loginValue}
            setLoginValue={setLoginValue}
            onSubmit={handleLoginContinue}
            message={message}
          />
        );

      case 'password':
        return (
          <PasswordScreen
            loginValue={loginValue}
            onBack={() => setCurrentScreen('login')}
            onEdit={() => {
              setLoginValue('');
              setCurrentScreen('login');
            }}
            onForgotPassword={() => setCurrentScreen('forgot-password')}
            onSuccess={handlePasswordSuccess}
          />
        );

      case 'verification':
        return (
          <VerificationScreen
            loginValue={loginValue}
            onBack={() => setCurrentScreen('login')}
            onSuccess={handleVerificationSuccess}
          />
        );

      case 'forgot-password':
        return (
          <ForgotPasswordScreen
            loginValue={loginValue}
            onBack={() => setCurrentScreen('password')}
            onEdit={() => {
              setLoginValue('');
              setCurrentScreen('login');
            }}
          />
        );

      case 'profile':
        return <ProfileCompletionScreen onSubmit={onProfileComplete} />;

      default:
        return null;
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) handleClose();
    }}>
      <section
        className={`sign-in-modal ${currentScreen === 'password' ? 'password-screen' : ''} ${currentScreen === 'profile' ? 'profile-screen-modal' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Sign in"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {renderScreen()}

        <button
          className="modal-close"
          type="button"
          onClick={handleClose}
          aria-label="Close sign in modal"
        >
          ×
        </button>
      </section>
    </div>
  );
}
