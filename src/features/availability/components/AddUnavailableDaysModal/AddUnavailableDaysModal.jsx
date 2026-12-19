import { useMemo, useState } from 'react';
import './AddUnavailableDaysModal.css';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const parseDate = (value) => {
  if (!value) return null;

  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const formatDisplayDate = (date) =>
  date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

const isBetween = (date, start, end) =>
  date >= start && date <= end;

const rangesOverlap = (start1, end1, start2, end2) =>
  start1 <= end2 && end1 >= start2;

export default function AddUnavailableDaysModal({
  isOpen,
  onClose,
  onAdd,
  unavailableDays = [],
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [note, setNote] = useState('');

  // Dummy existing bookings.
  const nextMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    1
  );

  const bookedCalls = [
    {
      id: 1,
      name: 'Ananya Rao',
      date: formatDate(
        new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 21)
      ),
      time: '6:00 PM',
      type: 'Voice',
    },
    {
      id: 2,
      name: 'Mamaearth',
      date: formatDate(
        new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 22)
      ),
      time: '2:00 PM',
      type: 'Video',
    },
  ];

  const monthYear = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    // Monday-based calendar.
    const startingDay = (firstDay.getDay() + 6) % 7;

    const days = [];

    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  }, [currentMonth]);

  // Normalize previously saved unavailable ranges.
  const unavailableRanges = unavailableDays.map((item) => {
    const start = item.startDate || item.date;
    const end = item.endDate || item.startDate || item.date;

    return {
      start: parseDate(start),
      end: parseDate(end),
      title: item.title,
    };
  }).filter((item) => item.start && item.end);

  const isUnavailable = (date) =>
    unavailableRanges.some(({ start, end }) =>
      isBetween(date, start, end)
    );

  const isSelected = (date) => {
    if (!date || !startDate) return false;

    if (!endDate) {
      return formatDate(date) === formatDate(startDate);
    }

    return isBetween(date, startDate, endDate);
  };

  const isRangeStart = (date) =>
    date && startDate &&
    formatDate(date) === formatDate(startDate);

  const isRangeEnd = (date) =>
    date && endDate &&
    formatDate(date) === formatDate(endDate);

  const handleDateClick = (date) => {
    if (!date || date < today || isUnavailable(date)) return;

    // First click or restarting selection.
    if (!startDate || endDate) {
      setStartDate(date);
      setEndDate(null);
      return;
    }

    // Second click selects the range.
    if (date < startDate) {
      setStartDate(date);
      setEndDate(null);
    } else {
      setEndDate(date);
    }
  };

  const selectedEnd = endDate || startDate;

  // Check if any existing unavailable range intersects selection.
  const overlapsUnavailable = Boolean(
    startDate &&
    selectedEnd &&
    unavailableRanges.some(({ start, end }) =>
      rangesOverlap(startDate, selectedEnd, start, end)
    )
  );

  const overlappingBookings = useMemo(() => {
    if (!startDate || !selectedEnd) return [];

    return bookedCalls.filter((booking) => {
      const bookingDate = parseDate(booking.date);

      return isBetween(bookingDate, startDate, selectedEnd);
    });
  }, [startDate, selectedEnd]);

  const selectedDaysCount =
    startDate && selectedEnd
      ? Math.round((selectedEnd - startDate) / 86400000) + 1
      : 0;

  const changeMonth = (amount) => {
    setCurrentMonth((previous) =>
      new Date(
        previous.getFullYear(),
        previous.getMonth() + amount,
        1
      )
    );
  };

  const resetAndClose = () => {
    setStartDate(null);
    setEndDate(null);
    setNote('');
    onClose();
  };

  const handleAdd = () => {
    if (!startDate || !endDate || overlapsUnavailable) return;

    onAdd({
      id: Date.now(),
      startDate: formatDate(startDate),
      endDate: formatDate(endDate),
      title: note.trim() || 'Unavailable',
      description: 'Unavailable all day',
    });

    resetAndClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="unavailable-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          resetAndClose();
        }
      }}
    >
      <div
        className="unavailable-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="unavailable-modal-title"
      >
        {/* Header */}
        <div className="unavailable-modal-header">
          <div>
            <h2 id="unavailable-modal-title">
              Add unavailable days
            </h2>

            <p>
              Pick the days you're not available.
              No one can book you on these days.
            </p>
          </div>

          <button
            className="modal-close-button"
            onClick={resetAndClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Calendar */}
        <div className="calendar-container">

          <div className="calendar-header">
            <button
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
            >
              ‹
            </button>

            <strong>{monthYear}</strong>

            <button
              onClick={() => changeMonth(1)}
              aria-label="Next month"
            >
              ›
            </button>
          </div>

          <div className="calendar-grid">

            {WEEKDAYS.map((day) => (
              <div className="calendar-weekday" key={day}>
                {day}
              </div>
            ))}

            {calendarDays.map((date, index) => {
              if (!date) {
                return (
                  <div
                    className="calendar-empty"
                    key={`empty-${index}`}
                  />
                );
              }

              const pastDate = date < today;
              const unavailable = isUnavailable(date);
              const selected = isSelected(date);
              const rangeStart = isRangeStart(date);
              const rangeEnd = isRangeEnd(date);

              return (
                <button
                  key={formatDate(date)}
                  disabled={pastDate || unavailable}
                  onClick={() => handleDateClick(date)}
                  className={[
                    'calendar-date',
                    pastDate ? 'past-date' : '',
                    unavailable ? 'already-unavailable' : '',
                    selected ? 'selected-date' : '',
                    rangeStart ? 'range-start' : '',
                    rangeEnd ? 'range-end' : '',
                  ].filter(Boolean).join(' ')}
                  title={
                    unavailable
                      ? 'Already unavailable'
                      : undefined
                  }
                >
                  {date.getDate()}
                </button>
              );
            })}

          </div>

          <p className="calendar-legend">
            {unavailableRanges.length > 0
              ? 'Existing unavailable dates are disabled.'
              : 'Select a start date and an end date.'}
          </p>
        </div>

        {/* Selected Range */}
        {startDate && (
          <div className="selected-range-summary">
            <span>▦</span>

            <strong>
              {endDate
                ? `${formatDisplayDate(startDate)} – ${formatDisplayDate(endDate)}`
                : `${formatDisplayDate(startDate)} – Select end date`}
              {endDate && ` · ${selectedDaysCount} ${selectedDaysCount === 1 ? 'day' : 'days'} unavailable`}
            </strong>
          </div>
        )}

        {/* Personal Note */}
        <div className="unavailable-note-field">
          <label htmlFor="unavailable-note">
            Note for yourself (optional)
          </label>

          <input
            id="unavailable-note"
            type="text"
            placeholder="e.g. Goa shoot"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            maxLength={80}
          />
        </div>

        {/* Existing Bookings Warning */}
        {overlappingBookings.length > 0 && (
          <div className="booking-conflict-warning">
            <strong className="warning-heading">
              ⚠ {overlappingBookings.length} booked calls fall on these days
            </strong>

            {overlappingBookings.map((booking) => (
              <div
                className="conflicting-booking"
                key={booking.id}
              >
                <strong>{booking.name}</strong>

                <span>
                  {formatDisplayDate(parseDate(booking.date))},
                  {' '}{booking.time} · {booking.type}
                </span>
              </div>
            ))}

            <p>
              These calls stay booked. If you can't make one,
              cancel it from Upcoming — they'll get your booking
              link to pick another time.
            </p>
          </div>
        )}

        {overlapsUnavailable && (
          <p className="range-error">
            This selection overlaps existing unavailable days.
          </p>
        )}

        {/* Footer */}
        <div className="unavailable-modal-footer">

          <button
            className="modal-cancel-button"
            onClick={resetAndClose}
          >
            Cancel
          </button>

          <button
            className="modal-add-button"
            onClick={handleAdd}
            disabled={
              !startDate ||
              !endDate ||
              overlapsUnavailable
            }
          >
            Add unavailable days
          </button>

        </div>
      </div>
    </div>
  );
}
