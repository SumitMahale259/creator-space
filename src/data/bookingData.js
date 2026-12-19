const addMinutes = (minutes) => new Date(Date.now() + minutes * 60 * 1000);

const makeBooking = (booking, startInMinutes) => {
  const start = addMinutes(startInMinutes);
  const end = new Date(start.getTime() + booking.duration * 60 * 1000);

  return {
    ...booking,
    startAt: start.toISOString(),
    endAt: end.toISOString(),
  };
};

export function createDemoBookings() {
  return {
    requests: [
      makeBooking({
        id: 'request-priya',
        name: 'Priya Sharma',
        handle: '@priya.wellness',
        initials: 'P',
        type: 'fans',
        callType: 'Video',
        duration: 30,
        price: 1500,
        firstBooking: true,
        requestAge: '22h',
        message: "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.",
        fanSince: 'Aug 2026',
        competingRequests: 1,
      }, 24 * 60),
      makeBooking({
        id: 'request-rohan',
        name: 'Rohan Mehta',
        handle: '@rohan.lifts',
        initials: 'R',
        type: 'fans',
        callType: 'Voice',
        duration: 15,
        price: 800,
        firstBooking: false,
        requestAge: '40h',
        message: 'Quick fitness Q&A, following up on your last reel.',
        fanSince: 'May 2026',
        competingRequests: 0,
      }, 2 * 24 * 60),
    ],
    upcoming: [
      makeBooking({
        id: 'upcoming-kabir',
        name: 'Kabir Singh',
        handle: '@kabir.singh',
        initials: 'K',
        type: 'fans',
        callType: 'Video',
        duration: 30,
        price: 1500,
        status: 'upcoming',
      }, 10),
      makeBooking({
        id: 'upcoming-ananya',
        name: 'Ananya Rao',
        handle: '@ananya.rao',
        initials: 'A',
        type: 'fans',
        callType: 'Voice',
        duration: 15,
        price: 800,
        status: 'upcoming',
      }, 2 * 24 * 60),
      makeBooking({
        id: 'upcoming-meera',
        name: 'Meera Iyer',
        handle: '@meera.iyer',
        initials: 'M',
        type: 'fans',
        callType: 'Video',
        duration: 30,
        price: 1500,
        status: 'upcoming',
      }, 5 * 24 * 60),
    ],
  };
}
