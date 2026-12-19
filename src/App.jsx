import { useState } from 'react';

import AppRoutes from './routes/AppRoutes';
import './App.css';

export default function App() {
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const [profile, setProfile] = useState(null);

  const [websiteSettings, setWebsiteSettings] = useState({
    color: '#5830f5',
    font: 'Geist',
  });

  return (
    <AppRoutes
      isSignInOpen={isSignInOpen}
      setIsSignInOpen={setIsSignInOpen}
      profile={profile}
      setProfile={setProfile}
      websiteSettings={websiteSettings}
      setWebsiteSettings={setWebsiteSettings}
    />
  );
}
