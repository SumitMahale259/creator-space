export function formatBookingDate(value) {
  const date = new Date(value);
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const sameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const day = sameDay(date, today)
    ? 'Today'
    : sameDay(date, tomorrow)
      ? 'Tomorrow'
      : date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });

  return `${day}, ${date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}`;
}

export function formatBookingTime(startValue, endValue) {
  const options = { hour: 'numeric', minute: '2-digit', hour12: true };
  const start = new Date(startValue).toLocaleTimeString('en-IN', options);
  const end = new Date(endValue).toLocaleTimeString('en-IN', options);
  return `${start} – ${end}`;
}

export function getCallState(booking, now = Date.now()) {
  if (!booking) return 'none';
  const start = new Date(booking.startAt).getTime();
  const end = new Date(booking.endAt).getTime();
  if (now >= start && now < end) return 'live';
  if (now >= end) return 'ended';
  if (start - now <= 10 * 60 * 1000) return 'join-window';
  return 'upcoming';
}

export function getCountdown(targetValue, now = Date.now()) {
  const difference = Math.max(0, new Date(targetValue).getTime() - now);
  const totalSeconds = Math.floor(difference / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m ${seconds}s`;
}
