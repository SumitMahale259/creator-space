import './EmptyBookingsState.css';

export default function EmptyBookingsState({ onSetup }) {
  return (
    <div className="bookings-page">
      <div className="bookings-heading">
        <h1>Bookings</h1>
        <p>Get booked for 1:1 calls by fans and brands.</p>
      </div>

      <section className="bookings-hero">
        <div className="bookings-hero-content">
          <span className="hero-eyebrow">BOOKINGS · 1:1 CALLS</span>
          <h2>Get paid for your time,<br />and let brands come to you</h2>
          <p>
            Fans book paid video or voice calls with you.
            Brands book calls to talk collabs. You set the
            hours and prices — and approve every request.
          </p>
          <button className="setup-bookings-button" onClick={onSetup}>
            Set up bookings <span>↗</span>
          </button>
          <small>Takes about 3 minutes. Nothing goes live until you share your link.</small>
        </div>

        <div className="bookings-hero-visual">
          <div className="booking-rings">
            <div className="ring ring-one" />
            <div className="ring ring-two" />
            <div className="ring ring-three" />
          </div>
          <div className="booking-request-card-illustration">
            <div className="request-top">
              <div className="request-avatar">P</div>
              <div className="request-details">
                <strong>Priya Sharma</strong>
                <span>Video · 30 min · Thu 4:00 PM</span>
              </div>
              <strong className="request-price">₹1,500</strong>
            </div>
            <div className="request-actions">
              <button type="button">Decline</button>
              <button type="button">Accept</button>
            </div>
          </div>
          <div className="brand-request"><span>♧</span> Nike wants a collab call</div>
        </div>
      </section>

      <section className="booking-steps">
        <div className="booking-steps-header">
          <span>GET STARTED · 2 STEPS + 2 OPTIONAL</span>
          <div className="steps-progress">
            <div className="progress-lines"><span /><span /></div>
            <small>0 of 2 done</small>
          </div>
        </div>
        <div className="booking-steps-grid">
          <div className="booking-step">
            <span className="step-number">1</span>
            <h3>Set your hours &amp; prices</h3>
            <p>Pick when people can book you and what each call costs — all on one page.</p>
            <button className="step-action-button" onClick={onSetup}><span>▦</span> Set hours &amp; prices</button>
          </div>
          <div className="booking-step">
            <span className="step-number">2</span>
            <h3>Let AI take brand calls <span className="optional-tag">Optional</span></h3>
            <p>Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
