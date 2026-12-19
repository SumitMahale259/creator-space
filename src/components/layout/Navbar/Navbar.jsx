import './Navbar.css';

const dates = ['Nov 1', 'Nov 2', 'Nov 3', 'Nov 4'];

export default function Navbar({ onSignInClick }) {
  return (
    <header className="site-header">
      <div className="header-logo-placeholder" aria-label="Logo placeholder" />

      <nav className="date-navigation" aria-label="Main navigation">
        {dates.map((date) => (
          <a className="date-link" href={`#${date.replace(' ', '-').toLowerCase()}`} key={date}>
            {date}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button className="sign-in-link" type="button" onClick={onSignInClick}>
          Sign In
        </button>
        <button className="creator-button" type="button">
          Join as a Creator
        </button>
      </div>
    </header>
  );
}
