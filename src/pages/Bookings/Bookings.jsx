import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import './Bookings.css';

import {
  EmptyBookingsState,
  BookingStats,
  BookingRequestCard,
  UpcomingBookings,
  NextCallCard,
  BookingDetailsDrawer,
  BrandActivityCard,
  DeclineRequestModal,
} from '../../features/bookings';

export default function Bookings() {
  const navigate = useNavigate();

  // Get shared booking data from DashboardLayout
  const {
    bookingData,
    setBookingData,
    requests,
    upcoming,
    past,
    now,
    nextCall,
  } = useOutletContext();

  // Local UI states
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Fans');

  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [pendingDeclineBooking, setPendingDeclineBooking] = useState(null);
  const [declinedBooking, setDeclinedBooking] = useState(null);
  const [showDeclineToast, setShowDeclineToast] = useState(false);

  // Check whether any bookings exist
  const hasBookings =
    requests.length > 0 ||
    upcoming.length > 0 ||
    past.length > 0;

  // Sort upcoming bookings
  const sortedUpcoming = useMemo(
    () =>
      [...upcoming].sort(
        (a, b) => new Date(a.startAt) - new Date(b.startAt)
      ),
    [upcoming]
  );

  // Open booking details
  const openDetails = (booking, type = 'request') => {
    setSelectedBooking({
      ...booking,
      bookingType: type,
    });

    setDrawerOpen(true);
  };

  // Accept a booking request
  const acceptRequest = (request) => {
    setBookingData((prev) => ({
      ...prev,

      requests: prev.requests.filter(
        (item) => item.id !== request.id
      ),

      upcoming: [
        ...prev.upcoming,
        {
          ...request,
          status: 'upcoming',
          acceptedAt: new Date().toISOString(),
        },
      ],
    }));

    setDrawerOpen(false);
    setSelectedBooking(null);
  };

  // Navigate to availability settings
  const openAvailability = () => {
    navigate('/dashboard/bookings/availability');
  };

  // Filter requests by active tab
  const visibleRequests = requests.filter(
    (item) => item.type === activeTab.toLowerCase()
  );

  // Handle decline confirmation
  const handleDeclineBooking = (response) => {
    if (!pendingDeclineBooking) return;

    const booking = pendingDeclineBooking;

    // Log decline response
    console.log('Decline response:', {
      bookingId: booking.id,
      bookingName: booking.name,
      reason: response.reason,
      message: response.message,
      sendBookingLink: response.sendBookingLink,
    });

    // Store booking and response for Undo
    setDeclinedBooking({
      booking,
      response,
    });

    // Remove request from shared booking data
    setBookingData((prev) => ({
      ...prev,
      requests: prev.requests.filter(
        (item) => item.id !== booking.id
      ),
    }));

    // Close modal
    setShowDeclineModal(false);
    setPendingDeclineBooking(null);

    // Show notification
    setShowDeclineToast(true);
  };

  // Undo declined request
  const handleUndoDecline = () => {
    if (!declinedBooking) return;

    setBookingData((prev) => ({
      ...prev,
      requests: [
        declinedBooking.booking,
        ...prev.requests,
      ],
    }));

    setDeclinedBooking(null);
    setShowDeclineToast(false);
  };

  // Open decline modal
  const openDeclineModal = (booking) => {
    setDrawerOpen(false);
    setSelectedBooking(null);

    setPendingDeclineBooking(booking);
    setShowDeclineModal(true);
  };

  // Cancel decline modal
  const cancelDecline = () => {
    setShowDeclineModal(false);
    setPendingDeclineBooking(null);
  };

  // Automatically hide decline toast
  useEffect(() => {
    if (!showDeclineToast) return;

    const timer = setTimeout(() => {
      setShowDeclineToast(false);
      setDeclinedBooking(null);
    }, 6000);

    return () => clearTimeout(timer);
  }, [showDeclineToast]);

  return (
    <div className="bookings-dashboard">

      {!hasBookings ? (
        <EmptyBookingsState onSetup={openAvailability} />
      ) : (
        <>
          <header className="bookings-dashboard-header">
            <div>
              <h1>Bookings</h1>
              <p>
                Manage 1:1 call requests from fans and brands,
                and your upcoming calls.
              </p>
            </div>

            <button
              className="manage-availability-button"
              onClick={openAvailability}
            >
              <span aria-hidden="true">▦</span>
              Manage availability &amp; Pricing
            </button>
          </header>

          <BookingStats
            liveStreams={1000}
            videoCalls={1000}
            audioCalls={1000}
            totalBookings={1000}
          />
          <div className="bookings-dashboard-divider" />
          <div className="bookings-dashboard-grid">
            <main className="bookings-main-column">
              <div className="bookings-section-toolbar">
                <button
                  className="past-calls-link"
                  onClick={() =>
                    navigate('/dashboard/bookings/past')
                  }
                >
                  Past calls <span>›</span>
                </button>
              </div>

              <section className="booking-section">
                <div className="booking-section-heading">
                  <div className="booking-section-title">
                    <span>NEEDS YOUR RESPONSE</span>
                    <span className="section-count">
                      {visibleRequests.length}
                    </span>
                  </div>
                  <p>
                    Unanswered requests expire after 48h,
                    or 2h before the call
                  </p>
                </div>

                {visibleRequests.length ? (
                  <div className="booking-request-list">
                    {visibleRequests.map((request) => (
                      <BookingRequestCard
                        key={request.id}
                        booking={request}
                        onView={() =>
                          openDetails(request, 'request')
                        }
                        onAccept={() =>
                          acceptRequest(request)
                        }
                        onDecline={() =>
                          openDeclineModal(request)
                        }
                      />
                    ))}
                  </div>
                ) : (
                  <div className="booking-empty-inline">
                    No {activeTab.toLowerCase()} requests need
                    your response.
                  </div>
                )}

              </section>

              <UpcomingBookings
                bookings={sortedUpcoming}
                now={now}
                onDetails={(booking) =>
                  openDetails(booking, 'upcoming')
                }
              />

            </main>

            <aside className="bookings-side-column">
              <NextCallCard
                booking={nextCall}
                now={now}
              />

              <BrandActivityCard />
            </aside>

          </div>
        </>
      )}

      <BookingDetailsDrawer
        open={drawerOpen}
        booking={selectedBooking}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedBooking(null);
        }}
        onDeclineRequest={openDeclineModal}
        onAccept={acceptRequest}
      />

      {showDeclineModal && pendingDeclineBooking && (
        <DeclineRequestModal
          booking={pendingDeclineBooking}
          onCancel={cancelDecline}
          onConfirm={handleDeclineBooking}
        />
      )}

      {showDeclineToast && declinedBooking && (
        <div className="booking-success-toast">
          <span className="toast-check">✓</span>
          <span>
            Request declined · {declinedBooking.booking.name}
            {' '}is refunded ₹
            {declinedBooking.booking.price.toLocaleString('en-IN')}
          </span>
          <button onClick={handleUndoDecline}>
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
