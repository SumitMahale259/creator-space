import {
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';

import DashboardLayout from '../components/layout/DashboardLayout/DashboardLayout';
import HomePage from '../pages/Home/HomePage';
import DashboardHome from '../pages/Dashboard/DashboardHome';
import WebsitePreviewScreen from '../pages/WebsitePreview/WebsitePreviewScreen';
import Bookings from '../pages/Bookings/Bookings';
import Availability from '../pages/Availability/Availability';

export default function AppRoutes({
  isSignInOpen,
  setIsSignInOpen,
  profile,
  setProfile,
  setWebsiteSettings,
}) {
  const navigate = useNavigate();

  const handleProfileComplete = (profileData) => {
    setProfile(profileData);
    setIsSignInOpen(false);
    navigate('/website-preview');
  };

  const handleWebsiteComplete = (settings) => {
    setWebsiteSettings(settings);
    navigate('/dashboard');
  };

  const handleSkipDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <Routes>

      {/* Home */}
      <Route
        path="/"
        element={
          <HomePage
            onSignInClick={() => setIsSignInOpen(true)}
            isSignInOpen={isSignInOpen}
            onClose={() => setIsSignInOpen(false)}
            onProfileComplete={handleProfileComplete}
          />
        }
      />

      {/* Website Preview */}
      <Route
        path="/website-preview"
        element={
          profile ? (
            <WebsitePreviewScreen
              profile={profile}
              onComplete={handleWebsiteComplete}
              onSkip={handleSkipDashboard}
            />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      {/* Dashboard Layout */}
      <Route
        path="/dashboard"
        element={
          profile ? (
            <DashboardLayout profile={profile}/>
          ) : (
            <Navigate to="/" replace />
          )
        }
      >

        {/* Dashboard Home */}
        <Route
          index
          element={<DashboardHome profile={profile} />}
        />

        {/* Bookings */}
        <Route
          path="bookings"
          element={<Bookings />}
        />

        {/* Booking Availability */}
        <Route
          path="bookings/availability"
          element={<Availability />}
        />

        {/* Future Dashboard Pages */}
        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />

      </Route>

      {/* Invalid Routes */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}
