import { formatBookingDate, formatBookingTime } from '../utils/bookingUtils';
import './BookingRequestCard.css';

export default function BookingRequestCard({ booking, onView, onAccept, onDecline }) {
  return (
    <article className="booking-request-card">
      <div className="booking-request-main">
        <div className="booking-request-content">
          <div className="booking-request-title-row">
            <div className="booking-person-info">
        <div className="booking-person-avatar">{booking.initials}</div>
            <div className="booking-person-heading">
              <strong>{booking.name}</strong>
              <span className="booking-call-type">
                {booking.callType === 'Video' ? '▣' : '♧'} {booking.callType} · {booking.duration} min
              </span>
            </div>
        </div>
            {/* <strong className="booking-price">₹{booking.price.toLocaleString('en-IN')}</strong> */}
            <div className="booking-price-section">
              <strong className="booking-price">
                ₹{booking.price.toLocaleString('en-IN')}
              </strong>

              <span className="booking-response-time">
                ◷ Respond in {booking.requestAge}
              </span>
            </div>
          </div>
          <p className="booking-handle">
            {booking.handle} · {booking.firstBooking ? 'First-time booking' : 'Booked 2 calls before'}
          </p>
          <div className="booking-date-line">
            <span>▦</span> {formatBookingDate(booking.startAt)} · {formatBookingTime(booking.startAt, booking.endAt)}
          </div>
          {booking.competingRequests > 0 && (
            <div className="booking-conflict-note">
              ◷ {booking.competingRequests} other request for this time · the first one you accept gets the slot
            </div>
          )}
          {booking.message && <p className="booking-request-message">“{booking.message}”</p>}
          <div className="booking-request-footer">
            <button className="booking-view-link" onClick={onView}>View details <span>›</span></button>
            <div className="booking-request-actions">
              {/* <span className="booking-response-time">◷ Respond in {booking.requestAge}</span> */}
              <button className="booking-secondary-button" onClick={onDecline}>Decline</button>
              <button className="booking-primary-button" onClick={onAccept}>Accept</button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
