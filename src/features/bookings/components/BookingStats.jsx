import './BookingStats.css';

const stats = [
  { key: 'liveStreams', label: 'Total live streams', icon: '◉' },
  { key: 'videoCalls', label: 'Total video calls', icon: '◉' },
  { key: 'audioCalls', label: 'Total audio calls', icon: '◉' },
  { key: 'totalBookings', label: 'Total bookings', icon: '◉' },
];

export default function BookingStats({ liveStreams, videoCalls, audioCalls, totalBookings }) {
  const values = { liveStreams, videoCalls, audioCalls, totalBookings };

  return (
    <section className="booking-stats-grid">
      {stats.map((stat) => (
        <article className="booking-stat-card" key={stat.key}>
          <div className="booking-stat-top">
            <span className="booking-stat-icon">{stat.icon}</span>
            <div>
              <p>{stat.label}</p>
              <strong>{Number(values[stat.key]).toLocaleString('en-IN')}</strong>
            </div>
          </div>
          <div className="booking-stat-growth">
            <span>↗</span>
            <strong>+12</strong>
            <span>from last week</span>
          </div>
        </article>
      ))}
    </section>
  );
}
