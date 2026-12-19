import { formatBookingDate, formatBookingTime, getCallState, getCountdown } from '../utils/bookingUtils';
import './UpcomingBookings.css';

export default function UpcomingBookings({ bookings, now, onDetails }) {
  const activeBookings = bookings.filter((booking) => getCallState(booking, now) !== 'ended');

  return (
    <section className="booking-section upcoming-booking-section">
      <div className="booking-section-heading upcoming-heading">
        <div className="booking-section-title">
          <span>UPCOMING</span>
          <span className="section-count">{activeBookings.length}</span>
        </div>
      </div>

      {activeBookings.length ? (
        <div className="upcoming-bookings-list">
          {activeBookings.map((booking) => {
            const state = getCallState(booking, now);
            return (
              <article className="upcoming-booking-row" key={booking.id}>
                <div className={`upcoming-date-tile ${state === 'live' ? 'date-tile-live' : ''}`}>
                  <small>{new Date(booking.startAt).toLocaleDateString('en-IN', { weekday: 'short' }).toUpperCase()}</small>
                  <strong>{new Date(booking.startAt).getDate()}</strong>
                </div>
                <div className="upcoming-person-avatar">{booking.initials}</div>
                <div className="upcoming-booking-info">
                  <strong>{booking.name}</strong>
                  <span>{booking.callType === 'Video' ? '▣' : '♧'} {formatBookingTime(booking.startAt, booking.endAt)} · {booking.callType} · {booking.duration} min · ₹{booking.price.toLocaleString('en-IN')}</span>
                </div>
                <div className="upcoming-row-status">
                  {state === 'live' ? (
                    <span className="live-status"><i /> Live</span>
                  ) : state === 'join-window' ? (
                    <span className="join-window-status">◷ Starts now</span>
                  ) : (
                    <span className="starts-status">◷ Starts in {getCountdown(booking.startAt, now)}</span>
                  )}
                </div>
                {state === 'join-window' || state === 'live' ? (
                  <button
                    className={`upcoming-join-button ${
                      state === 'live' ? 'live-join-button' : ''
                    }`}
                    onClick={() => window.alert(`Demo: joining ${booking.name}'s ${booking.callType.toLowerCase()} call.`)}
                  >
                    {state === 'live' ? 'Join now' : 'Join'}
                  </button>
                ) : (
                  <button className="upcoming-details-button" onClick={() => onDetails(booking)}>Details</button>
                )}
                <button className="upcoming-more-button" aria-label={`More options for ${booking.name}`} onClick={() => onDetails(booking)}>···</button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="booking-empty-inline">No upcoming calls yet. Accept a request to add one here.</div>
      )}
    </section>
  );
}
