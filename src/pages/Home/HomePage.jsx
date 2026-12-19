import Navbar from '../../components/layout/Navbar/Navbar';
import SignInModal from '../../features/auth';
import HeroSection from './components/HeroSection/HeroSection';

export default function HomePage({
  onSignInClick,
  isSignInOpen,
  onClose,
  onProfileComplete,
}) {
  return (
    <>
      <Navbar onSignInClick={onSignInClick} />

      <main>
        <HeroSection />
      </main>

      <SignInModal
        isOpen={isSignInOpen}
        onClose={onClose}
        onProfileComplete={onProfileComplete}
      />
    </>
  );
}
