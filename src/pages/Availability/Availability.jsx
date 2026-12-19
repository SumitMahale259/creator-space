import { useState, useRef, useEffect } from 'react';
import { useNavigate, useBlocker } from 'react-router-dom';
import './Availability.css';
import { AddUnavailableDaysModal } from '../../features/availability';

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const createSlot = (start, end) => ({
  id: `${Date.now()}-${Math.random()}`,
  start,
  end,
});

const initialHours = {
  Monday: {
    enabled: true,
    slots: [createSlot('10:00', '13:00'), createSlot('15:00', '18:00')],
  },
  Tuesday: {
    enabled: true,
    slots: [createSlot('10:00', '13:00'), createSlot('14:00', '18:00')],
  },
  Wednesday: {
    enabled: true,
    slots: [createSlot('10:00', '18:00')],
  },
  Thursday: {
    enabled: true,
    slots: [createSlot('11:00', '13:00'), createSlot('14:00', '18:00')],
  },
  Friday: {
    enabled: true,
    slots: [createSlot('10:00', '16:00')],
  },
  Saturday: {
    enabled: true,
    slots: [createSlot('11:00', '14:00')],
  },
  Sunday: {
    enabled: false,
    slots: [],
  },
};

// Generate 30-minute time intervals.
const TIME_OPTIONS = [];

for (let hour = 6; hour <= 22; hour++) {
  for (const minute of [0, 30]) {
    const value = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

    const displayHour = hour % 12 || 12;
    const period = hour >= 12 ? 'PM' : 'AM';

    TIME_OPTIONS.push({
      value,
      label: `${displayHour}:${String(minute).padStart(2, '0')} ${period}`,
    });
  }
}

const toMinutes = (time) => {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
};

const formatTime = (time) => {
  const option = TIME_OPTIONS.find((item) => item.value === time);
  return option?.label || time;
};

function TimeDropdown({ value, options, onChange, disabledValues = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="time-dropdown">
      <button
        type="button"
        className={`time-dropdown-trigger ${open ? 'dropdown-open' : ''}`}
        onClick={() => setOpen(!open)}
      >
        {formatTime(value)}
        {/* <span className="dropdown-chevron">⌄</span> */}
      </button>

      {open && (
        <div className="time-dropdown-menu">
          <div className="time-dropdown-list">
            {options.map((option) => {
              const disabled =
                disabledValues.includes(option.value) ||
                option.value === value;

              return (
                <button
                  type="button"
                  key={option.value}
                  disabled={disabled}
                  className={`time-option ${
                    option.value === value ? 'selected' : ''
                  }`}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                >
                  <span>{option.label}</span>

                  {option.value === value && (
                    <span className="time-selected-check">✓</span>
                  )}

                  {disabled && option.value !== value && (
                    <span className="time-in-use">In use</span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="time-dropdown-hint">
            Times already in your hours are greyed out.
          </p>
        </div>
      )}
    </div>
  );
}

function CopyHoursPopover({
  sourceDay,
  sourceSlots,
  selectedDays,
  onToggleDay,
  onCancel,
  onCopy,
}) {
  const count = selectedDays.length;

  return (
    <div className="copy-hours-popover">
      <h4>Copy {sourceDay}'s hours to</h4>

      <p className="copy-source-hours">
        {sourceSlots.map((slot) => (
          `${formatTime(slot.start)} – ${formatTime(slot.end)}`
        )).join(', ')}
      </p>

      <div className="copy-days-list">
        {DAYS.filter((day) => day !== sourceDay).map((day) => {
          const checked = selectedDays.includes(day);

          return (
            <label key={day} className="copy-day-option">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleDay(day)}
              />

              <span className="custom-checkbox">
                {checked && '✓'}
              </span>

              <span>{day}</span>

              {!checked && (
                <small>
                  {day === 'Sunday' ? 'Turns it on' : ''}
                </small>
              )}
            </label>
          );
        })}
      </div>

      <p className="copy-replace-note">
        Replaces the hours on the days you pick.
      </p>

      <div className="copy-popover-actions">
        <button
          type="button"
          className="copy-cancel-button"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button
          type="button"
          className="copy-confirm-button"
          disabled={count === 0}
          onClick={onCopy}
        >
          Copy to {count} {count === 1 ? 'day' : 'days'}
        </button>
      </div>
    </div>
  );
}

export default function Availability() {
  const navigate = useNavigate();

  const [weeklyHours, setWeeklyHours] = useState(initialHours);

  const [draftSlot, setDraftSlot] = useState(null);
  const [editingSlot, setEditingSlot] = useState(null);

  const [copyPopoverDay, setCopyPopoverDay] = useState(null);
  const [selectedCopyDays, setSelectedCopyDays] = useState([]);

  const [timezone, setTimezone] = useState('Asia/Kolkata');

  const [breakTime, setBreakTime] = useState('15 min');
  const [notice, setNotice] = useState('24 hours');
  const [bookAhead, setBookAhead] = useState('30 days ahead');

  const [rules, setRules] = useState({
    breakBetweenCalls: '15 min',
    noticeBeforeBooking: '24 hours',
    bookUpTo: '30 days ahead',
  });


  const [isUnavailableModalOpen, setIsUnavailableModalOpen] = useState(false);

  const [unavailableDays, setUnavailableDays] = useState([
    {
      id: 1,
      date: 'OCT 15-18',
      title: 'Travelling',
      description: 'Unavailable all day',
    },
  ]);
  
  const [isSaving, setIsSaving] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);

  // Stores the last successfully saved version.
  const savedSnapshot = useRef(null);

  const handleAddUnavailableDays = (newUnavailableDays) => {
    setUnavailableDays((previous) => [
        ...previous,
        newUnavailableDays,
    ]);
  };

  const [saved, setSaved] = useState(false);

  // Update enabled/disabled state of a day.
  const toggleDay = (day) => {
    setWeeklyHours((previous) => ({
      ...previous,
      [day]: {
        ...previous[day],
        enabled: !previous[day].enabled,
      },
    }));

    setSaved(false);
  };

  // Find a free default slot.
  const getSuggestedSlot = (day) => {
    const existing = weeklyHours[day].slots;

    for (let start = 18 * 60; start < 21 * 60; start += 30) {
      const end = start + 120;

      const overlaps = existing.some((slot) => {
        const slotStart = toMinutes(slot.start);
        const slotEnd = toMinutes(slot.end);

        return start < slotEnd && end > slotStart;
      });

      if (!overlaps) {
        const startValue = TIME_OPTIONS.find(
          (item) => toMinutes(item.value) === start
        )?.value;

        const endValue = TIME_OPTIONS.find(
          (item) => toMinutes(item.value) === end
        )?.value;

        if (startValue && endValue) {
          return { start: startValue, end: endValue };
        }
      }
    }

    return null;
  };

  // Open a new time slot editor.
  const addTimeSlot = (day) => {
    const suggested = getSuggestedSlot(day);

    if (!suggested) {
      alert('No available time range found. Please adjust your existing hours.');
      return;
    }

    setDraftSlot({
      day,
      slot: {
        id: `draft-${Date.now()}`,
        ...suggested,
      },
    });

    setEditingSlot(null);
  };

  // Edit an existing slot.
  const editTimeSlot = (day, slot) => {
    setEditingSlot({ day, slot: { ...slot } });
    setDraftSlot(null);
  };

  const updateSlotValue = (field, value) => {
    if (draftSlot) {
      setDraftSlot((previous) => ({
        ...previous,
        slot: {
          ...previous.slot,
          [field]: value,
        },
      }));
    } else if (editingSlot) {
      setEditingSlot((previous) => ({
        ...previous,
        slot: {
          ...previous.slot,
          [field]: value,
        },
      }));
    }
  };

  // Check that the selected slot is valid and doesn't overlap.
  const validateSlot = (day, slot, editingId = null) => {
    const start = toMinutes(slot.start);
    const end = toMinutes(slot.end);

    if (start >= end) {
      alert('End time must be later than start time.');
      return false;
    }

    const overlaps = weeklyHours[day].slots.some((existing) => {
      if (existing.id === editingId) return false;

      const existingStart = toMinutes(existing.start);
      const existingEnd = toMinutes(existing.end);

      return start < existingEnd && end > existingStart;
    });

    if (overlaps) {
      alert('This time range overlaps with an existing slot.');
      return false;
    }

    return true;
  };

  // Save a new or edited slot.
  const saveTimeSlot = () => {
    const current = draftSlot || editingSlot;

    if (!current) return;

    const { day, slot } = current;

    if (!validateSlot(day, slot, editingSlot ? slot.id : null)) {
      return;
    }

    setWeeklyHours((previous) => {
      const existingSlots = previous[day].slots;

      const updatedSlots = draftSlot
        ? [...existingSlots, slot]
        : existingSlots.map((item) =>
            item.id === slot.id ? slot : item
          );

      updatedSlots.sort(
        (a, b) => toMinutes(a.start) - toMinutes(b.start)
      );

      return {
        ...previous,
        [day]: {
          ...previous[day],
          enabled: true,
          slots: updatedSlots,
        },
      };
    });

    setDraftSlot(null);
    setEditingSlot(null);
    setSaved(false);
  };

  const cancelSlotEdit = () => {
    setDraftSlot(null);
    setEditingSlot(null);
  };

  const removeTimeSlot = (day, slotId) => {
    setWeeklyHours((previous) => ({
      ...previous,
      [day]: {
        ...previous[day],
        slots: previous[day].slots.filter(
          (slot) => slot.id !== slotId
        ),
      },
    }));

    setEditingSlot(null);
    setDraftSlot(null);
    setSaved(false);
  };

  // Open copy popover.
  const openCopyPopover = (day) => {
    setCopyPopoverDay(day);

    // Preselect enabled weekdays, excluding the source day.
    const defaultDays = DAYS.filter(
      (item) =>
        item !== day &&
        DAYS.indexOf(item) < 5 &&
        weeklyHours[item].enabled
    );

    setSelectedCopyDays(defaultDays);
  };

  const toggleCopyDay = (day) => {
    setSelectedCopyDays((previous) =>
      previous.includes(day)
        ? previous.filter((item) => item !== day)
        : [...previous, day]
    );
  };

  // Copy the complete source day's hours.
  const copyHours = () => {
    if (!copyPopoverDay || selectedCopyDays.length === 0) return;

    const sourceSlots = weeklyHours[copyPopoverDay].slots;

    setWeeklyHours((previous) => {
      const updated = { ...previous };

      selectedCopyDays.forEach((day) => {
        updated[day] = {
          enabled: true,
          slots: sourceSlots.map((slot) => ({
            ...slot,
            id: `${Date.now()}-${Math.random()}`,
          })),
        };
      });

      return updated;
    });

    setCopyPopoverDay(null);
    setSelectedCopyDays([]);
    setSaved(false);
  };

  // Remove unavailable date.
  const removeUnavailableDay = (id) => {
    setUnavailableDays((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setSaved(false);
  };

  const addUnavailableDay = () => {
    const title = window.prompt('Enter a reason (e.g. Holiday):');

    if (!title) return;

    const date = window.prompt('Enter date range (e.g. NOV 10–12):');

    if (!date) return;

    setUnavailableDays((previous) => [
      ...previous,
      {
        id: Date.now(),
        date,
        title,
        description: 'Unavailable all day',
      },
    ]);

    setSaved(false);
  };

  // Save dummy data for now.
  const saveAvailability = () => {
    const data = {
      timezone,
      weeklyHours,
      unavailableDays,
      rules: {
        breakTime,
        notice,
        bookAhead,
      },
    };

    console.log('Availability data to save:', data);

    setSaved(true);
  };

  const bookingLink = 'creator.link/aisha';

  const copyBookingLink = async () => {
    try {
      await navigator.clipboard.writeText(`https://${bookingLink}`);
      alert('Booking link copied!');
    } catch {
      alert(`Your booking link: https://${bookingLink}`);
    }
  };

  // Calculate valid dropdown choices.
  const getDropdownOptions = (field, slot) => {
    if (field === 'start') {
      return TIME_OPTIONS.filter(
        (item) => toMinutes(item.value) < toMinutes(slot.end)
      );
    }

    return TIME_OPTIONS.filter(
      (item) => toMinutes(item.value) > toMinutes(slot.start)
    );
  };

  const currentEdit = draftSlot || editingSlot;

  const renderTimeEditor = (day) => {
    if (!currentEdit || currentEdit.day !== day) return null;

    const slot = currentEdit.slot;

    return (
      <div className="inline-time-editor">
        <TimeDropdown
          value={slot.start}
          options={getDropdownOptions('start', slot)}
          onChange={(value) => updateSlotValue('start', value)}
        />

        <span className="time-separator">–</span>

        <TimeDropdown
          value={slot.end}
          options={getDropdownOptions('end', slot)}
          onChange={(value) => updateSlotValue('end', value)}
        />

        <button
          type="button"
          className="slot-save-button"
          onClick={saveTimeSlot}
          title="Save time slot"
        >
          ✓
        </button>

        <button
            type="button"
            className="slot-cancel-button"
            onClick={() => {
                if (draftSlot) {
                // If it's a newly added slot, simply cancel it.
                cancelSlotEdit();
                } else if (editingSlot) {
                // If it's an existing slot, delete it.
                removeTimeSlot(day, editingSlot.slot.id);
                }
            }}
            title={draftSlot ? 'Cancel' : 'Delete time slot'}
        >
            x
        </button>
      </div>
    );
  };

    // All data that needs to be saved.
    const availabilityData = {
        timezone,
        weeklyHours,
        unavailableDays,
        rules: {
            breakTime,
            notice,
            bookAhead,
        },
    };

    // Convert the current data into a comparable snapshot.
    const currentSnapshot = JSON.stringify(availabilityData);

    // Initialize the saved snapshot only once.
    if (savedSnapshot.current === null) {
        savedSnapshot.current = currentSnapshot;
    }

    // Check whether anything has changed.
    const hasUnsavedChanges = currentSnapshot !== savedSnapshot.current;

    const blocker = useBlocker(hasUnsavedChanges);

    useEffect(() => {
        const handleBeforeUnload = (event) => {
            if (!hasUnsavedChanges) return;

            event.preventDefault();
            event.returnValue = '';
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener(
            'beforeunload',
            handleBeforeUnload
            );
        };
    }, [hasUnsavedChanges]);

    const handleSaveAvailability = async () => {
        if (!hasUnsavedChanges || isSaving) return false;

        setIsSaving(true);
        setShowSaveToast(false);

        const dataToSave = {
            timezone,
            weeklyHours,
            unavailableDays,
            rules: {
            breakTime,
            notice,
            bookAhead,
            },
        };

        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));

            console.log('Availability saved successfully:', dataToSave);

            savedSnapshot.current = JSON.stringify(dataToSave);

            setShowSaveToast(true);

            return true;
        } catch (error) {
            console.error('Failed to save availability:', error);
            return false;
        } finally {
            setIsSaving(false);
        }
    };

    useEffect(() => {
        if (!showSaveToast) return;

        const timer = setTimeout(() => {
            setShowSaveToast(false);
        }, 3500);

        return () => clearTimeout(timer);
    }, [showSaveToast]);

    const handleDiscardAndLeave = () => {
        if (blocker.state === 'blocked') {
            blocker.proceed();
        }
    };

    const handleStayOnAvailability = () => {
        if (blocker.state === 'blocked') {
            blocker.reset();
        }
    };

    const handleSaveAndLeave = async () => {
        await handleSaveAvailability();
        if (blocker.state === 'blocked') {
            blocker.proceed();
        }
    };

  return (
    <div className="availability-page">

      {/* Header */}
      <div className="availability-header">

        <div className="availability-heading">
          <button
            className="back-to-bookings"
            onClick={() => navigate('/dashboard/bookings')}
          >
            ← Bookings
          </button>

          <h1>Availability</h1>

          <p>
            Set when people can book you, and what your calls cost.
          </p>
        </div>

        <div className="availability-header-actions">

          <select
            className="timezone-select"
            value={timezone}
            onChange={(e) => {
              setTimezone(e.target.value);
              setSaved(false);
            }}
          >
            <option value="Asia/Kolkata">◎ Asia/Kolkata (IST)</option>
            <option value="Asia/Dubai">◎ Asia/Dubai (GST)</option>
            <option value="Europe/London">◎ Europe/London</option>
            <option value="America/New_York">◎ America/New_York</option>
            <option value="America/Los_Angeles">◎ America/Los_Angeles</option>
          </select>

          <button
            className="save-availability-button"
            onClick={handleSaveAvailability}
            disabled={isSaving || !hasUnsavedChanges}
          >
            {isSaving ? 'Saving...' : 'Save availability'}
          </button>

        </div>

      </div>

      {/* Main Grid */}
      <div className="availability-grid">

        {/* Weekly Hours */}
        <section className="availability-card weekly-hours-card">

          <div className="card-heading">
            <h3>Weekly hours</h3>

            <p>
              Set when you're free. Fans and brands book from these hours —
              you approve every request. Brand calls follow your AI agent's
              hours while it's on.
            </p>
          </div>

          <div className="weekly-days">

            {DAYS.map((day) => {
              const dayData = weeklyHours[day];

              const isEditing = currentEdit?.day === day;

              return (
                <div
                  className={`weekly-day-row ${
                    !dayData.enabled ? 'day-disabled' : ''
                  }`}
                  key={day}
                >

                  <div className="weekly-day-main">

                    <label className="day-checkbox-wrapper">
                      <input
                        type="checkbox"
                        checked={dayData.enabled}
                        onChange={() => toggleDay(day)}
                      />
                      <span className="day-checkbox">
                        {dayData.enabled && '✓'}
                      </span>
                    </label>

                    <strong className="day-name">{day}</strong>

                    <div className="day-slots">

                      {dayData.enabled ? (
                        <>
                          {dayData.slots.map((slot) => (
                            <button
                              type="button"
                              key={slot.id}
                              className={`time-slot-pill ${
                                editingSlot?.slot.id === slot.id
                                  ? 'editing'
                                  : ''
                              }`}
                              onClick={() => editTimeSlot(day, slot)}
                              disabled={!!currentEdit}
                            >
                              {formatTime(slot.start)} – {formatTime(slot.end)}
                            </button>
                          ))}

                          {!isEditing && !currentEdit && (
                            <button
                              type="button"
                              className="add-time-slot-button"
                              onClick={() => addTimeSlot(day)}
                              title="Add hours"
                            >
                              +
                            </button>
                          )}

                          {dayData.slots.length === 0 && !isEditing && (
                            <span className="empty-hours-label">
                              Add your hours
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="unavailable-label">
                          Unavailable
                        </span>
                      )}

                    </div>

                    {dayData.enabled && (
                      <button
                        type="button"
                        className="copy-day-button"
                        onClick={() => openCopyPopover(day)}
                        disabled={
                          dayData.slots.length === 0 ||
                          !!currentEdit
                        }
                      >
                        Copy
                      </button>
                    )}

                  </div>

                  {isEditing && renderTimeEditor(day)}

                  {copyPopoverDay === day && (
                    <CopyHoursPopover
                      sourceDay={day}
                      sourceSlots={dayData.slots}
                      selectedDays={selectedCopyDays}
                      onToggleDay={toggleCopyDay}
                      onCancel={() => setCopyPopoverDay(null)}
                      onCopy={copyHours}
                    />
                  )}

                </div>
              );
            })}

          </div>

          <div className="hours-info-note">
            <span>♧</span>

            <p>
              Changes to your hours only apply to new bookings — calls
              already booked won't change. Every request needs your
              approval, and unanswered requests expire after 48h or 2h
              before the call.
            </p>
          </div>

        </section>

        {/* Right Side */}
        <aside className="availability-right-column">

          {/* Unavailable Days */}
          <section className="availability-card side-card">

            <h3>Unavailable days</h3>

            <p>
              No one can book you on these days. If your AI agent is on,
              it still takes brand calls.
            </p>

            <div className="unavailable-list">
                {unavailableDays.map((day) => {
                    const start = new Date(`${day.startDate || day.date}T00:00:00`);
                    const end = new Date(`${day.endDate || day.startDate || day.date}T00:00:00`);

                    const dateLabel =
                        start.getMonth() === end.getMonth()
                        ? `${start.getDate()}-${end.getDate()}`
                        : `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;

                    return (
                        <div className="unavailable-date-card" key={day.id}>
                        <div className="unavailable-date">
                            <small>
                            {start.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}
                            </small>
                            <strong>{dateLabel}</strong>
                        </div>

                        <div className="unavailable-date-details">
                            <strong>{day.title}</strong>
                            <span>{day.description}</span>
                        </div>

                        <button
                            className="remove-unavailable-button"
                            onClick={() =>
                            setUnavailableDays((previous) =>
                                previous.filter((item) => item.id !== day.id)
                            )
                            }
                        >
                            ×
                        </button>
                        </div>
                    );
                })}

            </div>

            <button
                className="add-unavailable-button"
                onClick={() => setIsUnavailableModalOpen(true)}
            >
                Add unavailable days
            </button>

          </section>

          {/* Booking Rules */}
          <section className="availability-card side-card booking-rules-card">

            <h3>Booking rules</h3>

            <p>Recommended settings — most creators keep these.</p>

            <div className="booking-rule-row">
              <label>Break between calls</label>

              <select
                value={breakTime}
                onChange={(e) => {
                  setBreakTime(e.target.value);
                  setSaved(false);
                }}
              >
                <option>0 min</option>
                <option>5 min</option>
                <option>10 min</option>
                <option>15 min</option>
                <option>30 min</option>
                <option>60 min</option>
              </select>
            </div>

            <div className="booking-rule-row">
              <label>Notice before a booking</label>

              <select
                value={notice}
                onChange={(e) => {
                  setNotice(e.target.value);
                  setSaved(false);
                }}
              >
                <option>1 hour</option>
                <option>2 hours</option>
                <option>6 hours</option>
                <option>12 hours</option>
                <option>24 hours</option>
                <option>48 hours</option>
              </select>
            </div>

            <div className="booking-rule-row">
              <label>Book up to</label>

              <select
                value={bookAhead}
                onChange={(e) => {
                  setBookAhead(e.target.value);
                  setSaved(false);
                }}
              >
                <option>7 days ahead</option>
                <option>14 days ahead</option>
                <option>30 days ahead</option>
                <option>60 days ahead</option>
                <option>90 days ahead</option>
              </select>
            </div>

            <button
              className="reset-rules-button"
              onClick={() => {
                setBreakTime('15 min');
                setNotice('24 hours');
                setBookAhead('30 days ahead');
                setSaved(false);
              }}
            >
              Reset to recommended
            </button>

          </section>

          {/* Barter Collaborations */}
          <section className="availability-card side-card barter-card">

            <h3>Barter collaborations</h3>

            <p>
              Whether brands can offer you a product-exchange deal
              instead of a paid one — based on your Instagram follower count.
            </p>

            <strong className="barter-status">
              <span>●</span>
              Available to you — under 10,000 Instagram followers
            </strong>

            <p className="barter-description">
              AI never takes a barter call, even if your AI agent is on.
              You'll handle those yourself.
            </p>

          </section>

        </aside>

      </div>

      {/* Floating Booking Link */}
      <div className="floating-booking-link">

        <span className="booking-link-globe">◎</span>

        <div className="booking-link-text">
          <span>Your booking page</span>
          <strong>{bookingLink}</strong>
        </div>

        <button onClick={copyBookingLink}>
          Copy
        </button>

        <button
          className="open-booking-link"
          onClick={() => window.open(`https://${bookingLink}`, '_blank')}
        >
          ↗ Open
        </button>

      </div>

      <AddUnavailableDaysModal
        isOpen={isUnavailableModalOpen}
        onClose={() => setIsUnavailableModalOpen(false)}
        onAdd={handleAddUnavailableDays}
        unavailableDays={unavailableDays}
      />

      {showSaveToast && (
        <div className="availability-toast">
            <span className="toast-check">✓</span>

            <span>
            Availability saved · Your booked calls stay as they are
            </span>
        </div>
      )}

        {blocker.state === 'blocked' && (
            <div className="availability-modal-overlay">
                <div className="availability-confirm-modal">

                <h2>Save changes to availability?</h2>

                <p>
                    You changed your weekly hours. Save them before you
                    leave, or they'll be lost.
                </p>

                <div className="availability-modal-actions">

                    <button
                    className="discard-button"
                    onClick={handleDiscardAndLeave}
                    >
                    Discard
                    </button>

                    <button
                    className="modal-save-button"
                    onClick={handleSaveAndLeave}
                    disabled={isSaving}
                    >
                    {isSaving ? 'Saving...' : 'Save availability'}
                    </button>

                </div>

                <button
                    className="stay-button"
                    onClick={handleStayOnAvailability}
                >
                    Stay on Availability
                </button>

                </div>
            </div>
        )}

    </div>
  );
}
