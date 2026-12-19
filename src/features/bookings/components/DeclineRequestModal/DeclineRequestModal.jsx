
import { useState } from 'react';
import {
  formatBookingDate,
  formatBookingTime,
} from '../../utils/bookingUtils';

import './DeclineRequestModal.css';

const declineReasons = [
  "I'm not available then",
  'Not something I offer',
  'Fully booked this week',
  'Other',
];

export default function DeclineRequestModal({
  booking,
  onCancel,
  onConfirm,
}) {
  const [selectedReason, setSelectedReason] = useState(
    declineReasons[0]
  );

  const [message, setMessage] = useState('');
  const [sendBookingLink, setSendBookingLink] = useState(true);

  const handleDecline = () => {
    const response = {
      bookingId: booking.id,
      bookingName: booking.name,
      reason: selectedReason,
      message: message.trim(),
      sendBookingLink,
      refundedAmount: booking.price,
      respondedAt: new Date().toISOString(),
    };

    // Demo: log the creator's decline response.
    console.log('Booking decline response:', response);

    onConfirm(response);
  };

  return (
    <div
      className="decline-modal-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        className="decline-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="decline-modal-title"
      >
        {/* Header */}
        <div className="decline-modal-header">
          <div>
            <h2 id="decline-modal-title">
              Decline {booking.name.split(' ')[0]}'s request?
            </h2>

            <p>
              {formatBookingDate(booking.startAt)} ·{' '}
              {formatBookingTime(booking.startAt, booking.endAt)}
              {' · '}
              {booking.callType} · {booking.duration} min · ₹
              {booking.price.toLocaleString('en-IN')}
            </p>
          </div>

          <button
            className="decline-modal-close"
            onClick={onCancel}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Reasons */}
        <div className="decline-modal-section">
          <label className="decline-section-label">
            Reason
          </label>

          <div className="decline-reasons">
            {declineReasons.map((reason) => (
              <button
                key={reason}
                type="button"
                className={`decline-reason-option ${
                  selectedReason === reason ? 'selected' : ''
                }`}
                onClick={() => setSelectedReason(reason)}
              >
                {reason}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Message */}
        <div className="decline-modal-section">
          <label
            className="decline-section-label"
            htmlFor="decline-message"
          >
            Message for {booking.name.split(' ')[0]}{' '}
            <span>(optional)</span>
          </label>

          <p className="decline-message-helper">
            {booking.name.split(' ')[0]} will see this. A short note
            on why helps.
          </p>

          <div className="decline-textarea-wrapper">
            <textarea
              id="decline-message"
              maxLength={300}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`e.g. "So sorry ${booking.name.split(' ')[0]}, I'm travelling that day — would love to chat another time!"`}
            />

            <span className="decline-character-count">
              {message.length} / 300
            </span>
          </div>
        </div>

        {/* Send Booking Link */}
        {booking.type === 'fans' && (
          <label className="decline-booking-link-option">
            <input
              type="checkbox"
              checked={sendBookingLink}
              onChange={(e) =>
                setSendBookingLink(e.target.checked)
              }
            />

            <div>
              <strong>
                Send my booking link so {booking.name.split(' ')[0]} can pick another time
              </strong>

              <span>
                They'll see your open times for the next 30 days.
              </span>
            </div>
          </label>
        )}

        {/* Refund Information */}
        <div className="decline-refund-note">
          <span>▣</span>

          <p>
            {booking.name.split(' ')[0]} gets their ₹
            {booking.price.toLocaleString('en-IN')} back automatically.
            The slot opens up for others.
          </p>
        </div>

        {/* Footer */}
        <div className="decline-modal-footer">
          <button
            className="decline-cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="decline-confirm-button"
            onClick={handleDecline}
          >
            Decline request
          </button>
        </div>
      </div>
    </div>
  );
}
