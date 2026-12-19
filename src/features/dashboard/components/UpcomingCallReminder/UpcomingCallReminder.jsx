
import { useEffect, useMemo, useState } from 'react';
import './UpcomingCallReminder.css';

const FIVE_MINUTES = 5 * 60 * 1000;

export default function UpcomingCallReminder({ booking, now }) {
  const [snoozed, setSnoozed] = useState(null);
  const [dismissedBookingId, setDismissedBookingId] = useState(null);

  // Calculate remaining time
  const minutesRemaining = useMemo(() => {
    if (!booking) return 0;

    const difference =
      new Date(booking.startAt).getTime() - now;

    return Math.max(0, Math.ceil(difference / 60000));
  }, [booking, now]);

  // Determine whether the call has started
  const isLive = useMemo(() => {
    if (!booking) return false;

    return new Date(booking.startAt).getTime() <= now;
  }, [booking, now]);

  // Clear snooze when its duration expires
  useEffect(() => {
    if (!snoozed || snoozed.bookingId !== booking?.id) return;

    const remainingTime = snoozed.until - Date.now();

    if (remainingTime <= 0) {
      setSnoozed(null);
      return;
    }

    const timer = window.setTimeout(() => {
      setSnoozed(null);
    }, remainingTime);

    return () => window.clearTimeout(timer);
  }, [snoozed, booking?.id]);

  // Reset notification state when booking changes
  useEffect(() => {
    setSnoozed(null);
    setDismissedBookingId(null);
  }, [booking?.id]);

  if (!booking) return null;

  // Show notification only within 10 minutes of the call
  if (minutesRemaining > 30 && !isLive) return null;

  // Hide notification while snoozed
  if (
    !isLive &&
    snoozed?.bookingId === booking.id &&
    snoozed.until > now
  ) {
    return null;
  }

  // Hide dismissed notification
  if (dismissedBookingId === booking.id) return null;

  const initials =
    booking.initials ||
    booking.name
      ?.split(' ')
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() ||
    'C';

  const callType = booking.callType || 'Video';
  const duration = booking.duration || 30;

  const meetingUrl =
    booking.meetingUrl ||
    booking.callUrl ||
    booking.joinUrl;

  const canOpenLobby = minutesRemaining <= 10;

  // Snooze for 5 minutes
  const handleRemindLater = () => {
    setSnoozed({
      bookingId: booking.id,
      until: Date.now() + FIVE_MINUTES,
    });
  };

  // Open meeting lobby / join call
  const handleJoinCall = () => {
    if (meetingUrl) {
      window.open(meetingUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Dismiss notification
  const handleDismiss = () => {
    setDismissedBookingId(booking.id);
  };

  return (
    <div
      className={`upcoming-call-reminder ${
        isLive ? 'call-is-live' : ''
      }`}
    >
      {/* Close notification */}
      <button
        className="reminder-close"
        onClick={handleDismiss}
        aria-label="Close notification"
      >
        &times;
      </button>

      <div className="reminder-main">

        {/* Avatar */}
        <div className="reminder-avatar">
          {booking.avatar ? (
            <img src={booking.avatar} alt={booking.name} />
          ) : (
            initials
          )}
        </div>

        {/* Notification content */}
        <div className="reminder-content">

          <span className="reminder-time">
            {isLive ? (
              <>
                <span className="live-indicator" />
                LIVE NOW
              </>
            ) : (
              `STARTS IN ${minutesRemaining} MIN`
            )}
          </span>

          <h3>
            {isLive
              ? `${booking.name} is waiting — your call has started`
              : `Your call with ${booking.name} is coming up`}
          </h3>

          <p>
            {booking.name} · {callType} · {duration} min
          </p>

        </div>
      </div>

      {/* Action buttons */}
      <div className="reminder-actions">

        {!isLive ? (
          <>
            <button
              className="remind-later-button"
              onClick={handleRemindLater}
            >
              Remind me in 5 min
            </button>

            <button
              className="join-call-button"
              onClick={handleJoinCall}
              disabled={!canOpenLobby}
              title={
                !meetingUrl
                  ? 'Meeting link is not available yet'
                  : 'Open lobby'
              }
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                width="15"
                height="15"
              >
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="m16 10 5-3v10l-5-3" />
              </svg>
              Open lobby
            </button>
          </>
        ) : (
          <>
            <button
              className="dismiss-button"
              onClick={handleDismiss}
            >
              Dismiss
            </button>

            <button
              className="join-call-button live-join-button"
              onClick={handleJoinCall}
              // disabled={!meetingUrl}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                width="15"
                height="15"
              >
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="m16 10 5-3v10l-5-3" />
              </svg>
              Join now
            </button>
          </>
        )}

      </div>
    </div>
  );
}
