import { formatBookingTime, getCallState, getCountdown } from '../utils/bookingUtils';
import './NextCallCard.css';

export default function NextCallCard({ booking, now }) {
  if (!booking) return null;

  const state = getCallState(booking, now);
  const startTime = new Date(booking.startAt).toLocaleTimeString('en-IN', {
    hour: 'numeric', minute: '2-digit', hour12: true,
  });

  const joinCall = () => {
    // Demo only: connect this handler to your video/voice call room later.
    window.alert(`Demo: joining ${booking.name}'s ${booking.callType.toLowerCase()} call.`);
  };

  return (
    <section className={`next-call-card ${state === 'live' ? 'next-call-live' : ''}`}>
      <div className="next-call-topline">
        <span className="next-call-label">{state === 'live' ? 'Live now' : 'Next call'}</span>
        <span>
          {state === 'live'
            ? `Started ${Math.max(1, Math.floor((now - new Date(booking.startAt).getTime()) / 60000))} min ago`
            : `in ${getCountdown(booking.startAt, now)}`}
        </span>
      </div>

      <div className="next-call-person">
        <div className="next-call-avatar">{booking.initials}</div>
        <div>
          <strong>{booking.name}</strong>
          <span>Today · {startTime} · {booking.callType} · {booking.duration} min</span>
        </div>
      </div>

      {state === 'live' ? (
        <button className="next-call-join-button live" onClick={joinCall}>Join now</button>
      ) : state === 'join-window' ? (
        <button className="next-call-join-button" onClick={joinCall}>Join call</button>
      ) : (
        <div className="next-call-opens">Opens at {new Date(new Date(booking.startAt).getTime() - 10 * 60 * 1000).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })}</div>
      )}

      <p>
        {state === 'live'
          ? `${booking.name} is waiting for you.`
          : state === 'join-window'
            ? 'Check your camera and mic in the lobby before the call.'
            : 'You can join 10 minutes before the call.'}
      </p>
    </section>
  );
}
