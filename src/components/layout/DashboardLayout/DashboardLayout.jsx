
import { useEffect, useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import './DashboardLayout.css';
import { getBookings, saveBookings } from '../../../services/bookingStorage';
import { UpcomingCallReminder } from '../../../features/dashboard';
// import { getBookings } from '../../services/bookingStorage';

const navigation = [
  {
    title: 'OVERVIEW',
    items: [
      { name: 'Home', icon: '⌂', path: '/dashboard' },
      { name: 'Bookings', icon: '▦', path: '/dashboard/bookings' },
      { name: 'Messages', icon: '☏', path: '/dashboard/messages' },
      { name: 'Analytics', icon: '▥', path: '/dashboard/analytics' },
    ],
  },
  {
    title: 'MAIN',
    items: [
      { name: 'Brands & Work', icon: '♧', path: '/dashboard/brands' },
      { name: 'DM Automation', icon: 'ϟ', path: '/dashboard/automation' },
      { name: 'Scheduling Posts', icon: '▧', path: '/dashboard/scheduling' },
    ],
  },
  {
    title: 'MORE',
    items: [
      { name: 'Wallet & Earnings', icon: '▱', path: '/dashboard/wallet' },
      { name: 'Learn & Earn', icon: '◫', path: '/dashboard/learn' },
    ],
  },
];

export default function DashboardLayout({ profile }) {

  const location = useLocation();
  const showUpcomingReminder = location.pathname !== '/dashboard/bookings' && !location.pathname.startsWith('/dashboard/bookings/');

  const firstName = profile?.firstName || '';
  const lastName = profile?.lastName || '';
  const username = profile?.username || '';

  const fullName = `${firstName} ${lastName}`.trim() || 'Creator';

  // Generate initials from first and last name.
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  // Handle uploaded profile picture.
  const [profileImage, setProfileImage] = useState('');



    // Load booking data from localStorage
    const [bookingData, setBookingData] = useState(getBookings);

    // Get requests and upcoming bookings
    const { requests, upcoming, past } = bookingData;

    // Save booking data whenever it changes
    useEffect(() => {
      saveBookings(bookingData);
    }, [bookingData]);

    // Update current time every second
    const [now, setNow] = useState(Date.now());

    useEffect(() => {
      const timer = window.setInterval(() => {
        setNow(Date.now());
      }, 1000);

      return () => window.clearInterval(timer);
    }, []);

    // Sort upcoming bookings
    const sortedUpcoming = useMemo(
      () =>
        [...upcoming].sort(
          (a, b) => new Date(a.startAt) - new Date(b.startAt)
        ),
      [upcoming]
    );

    // Find next upcoming call
    const nextCall = sortedUpcoming.find(
      (booking) => new Date(booking.endAt).getTime() > now
    ) || null;

  useEffect(() => {
    if (!profile?.profilePicture) {
      setProfileImage('');
      return;
    }

    const imageUrl = URL.createObjectURL(profile.profilePicture);

    setProfileImage(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [profile?.profilePicture]);

  return (
    <div className="dashboard-layout">

      <aside className="dashboard-sidebar">

        {/* Brand */}
        <div className="sidebar-brand">
          <span className="brand-icon">
          </span>
          <span>Creators.app</span>
        </div>

        {/* Website Link */}
        <div className="sidebar-section website-section">
          <p className="sidebar-label">YOUR WEBSITE</p>

          <NavLink
            to="/website-preview"
            className="website-link"
          >
            <span className="website-avatar">
              {/* {profileImage ? (
                <img src={profileImage} alt={fullName} />
              ) : (
                initials
              )} */}
              {initials}
            </span>

            <span>creators.app/{username || 'yourname'}</span>

            <span className="website-arrow">›</span>
          </NavLink>
        </div>

        {/* Navigation */}
        <nav className="sidebar-navigation">
          {navigation.map((section) => (
            <div className="sidebar-section" key={section.title}>
              <p className="sidebar-label">{section.title}</p>

              {section.items.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  className={({ isActive }) =>
                    `sidebar-nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  <span className="sidebar-nav-icon">
                    {item.icon}
                  </span>

                  <span>{item.name}</span>

                  {/* {item.name === 'Brands & Work' && (
                    <span className="notification-count">3</span>
                  )} */}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* User Profile */}
        <div className="sidebar-profile">

          <div className="profile-avatar">
            {/* {profileImage ? (
              <img src={profileImage} alt={fullName} />
            ) : (
              initials
            )} */}
            {initials}
          </div>

          <div className="profile-details">
            <strong>{fullName}</strong>
            <span>@{username}</span>
          </div>

          {/* <span className="profile-arrow">⌃</span> */}

        </div>

      </aside>

      <main className="dashboard-content">
        <div className="dashboard-global-topbar">
          {showUpcomingReminder && (
            <UpcomingCallReminder
              booking={nextCall}
              now={now}
            />
          )}
        </div>
        <Outlet
          context={{
            bookingData,
            setBookingData,
            requests,
            upcoming,
            past,
            now,
            nextCall,
          }}
        />
      </main>

    </div>
  );
}
