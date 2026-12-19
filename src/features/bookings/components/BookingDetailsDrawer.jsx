import { useEffect } from 'react';
import { formatBookingDate, formatBookingTime } from '../utils/bookingUtils';
import './BookingDetailsDrawer.css';

export default function BookingDetailsDrawer({ open, booking, onClose, onAccept, onDeclineRequest }) {

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open || !booking) return null;

  const isRequest = booking.bookingType === 'request';

  return (
    <div className="booking-drawer-overlay" onMouseDown={onClose}>
      <aside className="booking-details-drawer" onMouseDown={(event) => event.stopPropagation()}>
        <header className="booking-drawer-header">
          <div className="drawer-avatar">{booking.initials}</div>
          <div className="drawer-person">
            <strong>{booking.name}</strong>
            <span>{booking.handle} · Fan since {booking.fanSince || 'Aug 2026'}</span>
            <div className="drawer-tags">
              {booking.firstBooking && <span>First-time booking</span>}
              <span className="drawer-response-tag">◷ Respond in {booking.requestAge || '22h'}</span>
            </div>
          </div>
          <button className="drawer-close-button" onClick={onClose} aria-label="Close details">×</button>
        </header>

        <div className="booking-drawer-body">
          <div className="drawer-detail-row">
            <span className="drawer-detail-icon">▣</span>
            <div><small>Call</small><strong>{booking.callType} call · {booking.duration} min</strong></div>
          </div>
          <div className="drawer-detail-row">
            <span className="drawer-detail-icon">▦</span>
            <div>
              <small>When</small>
              <strong>{formatBookingDate(booking.startAt)} · {formatBookingTime(booking.startAt, booking.endAt)} IST</strong>
              {booking.competingRequests > 0 && <p>{booking.competingRequests} other request for this time — the first one you accept gets the slot</p>}
            </div>
          </div>
          <div className="drawer-detail-row">
            <span className="drawer-detail-icon">▤</span>
            <div>
              <small>Payment</small>
              <strong>₹{booking.price.toLocaleString('en-IN')} paid</strong>
              <p>Held safely until you accept. Refunded to {booking.name.split(' ')[0]} automatically if you decline.</p>
            </div>
          </div>

          {booking.message && (
            <div className="drawer-message">
              <strong>Message from {booking.name.split(' ')[0]}</strong>
              <p>“{booking.message}”</p>
            </div>
          )}
        </div>

        <footer className="booking-drawer-footer">
          {isRequest ? (
            <>
              <button className="drawer-decline-button" onClick={() => onDeclineRequest(booking)}>Decline</button>
              <button className="drawer-accept-button" onClick={() => onAccept(booking)}>Accept</button>
            </>
          ) : (
            <button className="drawer-accept-button" onClick={onClose}>Done</button>
          )}
        </footer>
      </aside>
    </div>
  );
}
