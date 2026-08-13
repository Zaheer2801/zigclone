import React, { useMemo, useState } from "react";
import "./Demo.css";

const Demo = () => {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedTime, setSelectedTime] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [booked, setBooked] = useState(false);

  const [details, setDetails] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    notes: "",
  });

  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const daysInMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0
  ).getDate();

  const firstDay = monthStart.getDay();

  const calendarDays = useMemo(() => {
    const cells = [];

    for (let i = 0; i < firstDay; i += 1) cells.push(null);

    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(new Date(today.getFullYear(), today.getMonth(), day));
    }

    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [firstDay, daysInMonth, today]);

  const times = [
    "9:45pm",
    "10:00pm",
    "10:15pm",
    "10:30pm",
    "10:45pm",
    "11:00pm",
  ];

  const dateKey = (date) =>
    `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

  const isToday = dateKey(selectedDate) === dateKey(today);

  const isPastDate = (date) => {
    if (!date) return true;
    return date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };

  const chooseDate = (date) => {
    if (!date || isPastDate(date)) return;
    setSelectedDate(date);
    setSelectedTime("");
    setBooked(false);
  };

  const chooseTime = (time) => {
    setSelectedTime(time);
    setBooked(false);
  };

  const formattedDate = selectedDate.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const monthName = selectedDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const submitBooking = (event) => {
    event.preventDefault();
    if (!selectedTime) return;
    setBooked(true);
    setShowForm(false);
  };

  return (
    <main className="demo-page">
      <section className="booking-shell">
        <div className="booking-card">
          {/* LEFT INFORMATION PANEL */}
          <aside className="booking-info">
            <div className="meet-label">Meet Ocas</div>
            <h1>Talk to Sales</h1>

            <div className="info-block">
              <span className="info-title">Duration</span>
              <strong>30m</strong>
            </div>

            <div className="info-block">
              <span className="info-title">Videoconference</span>
              <strong className="meet-row">
                <span className="meet-icon">▦</span>
                Google Meet
              </strong>
            </div>

            <div className="info-block timezone-block">
              <span className="info-title">Timezone</span>
              <button type="button" className="timezone-select">
                <span className="clock-icon">◷</span>
                <span>India Time (GMT+5:30)</span>
                <span className="chevron">⌄</span>
              </button>
            </div>
          </aside>

          {/* CALENDAR */}
          <section className="calendar-panel">
            <div className="panel-heading">Select a day</div>

            <div className="month-row">
              <h2>{monthName}</h2>
              <div className="month-arrows">
                <button type="button" aria-label="Previous month">‹</button>
                <button type="button" aria-label="Next month">›</button>
              </div>
            </div>

            <div className="weekday-row">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                <span key={`${day}-${index}`}>{day}</span>
              ))}
            </div>

            <div className="calendar-grid">
              {calendarDays.map((date, index) => {
                if (!date) {
                  return <span className="empty-day" key={`empty-${index}`} />;
                }

                const active = dateKey(date) === dateKey(selectedDate);
                const past = isPastDate(date);
                const available = !past;

                return (
                  <button
                    key={dateKey(date)}
                    type="button"
                    disabled={past}
                    className={`calendar-day ${active ? "active" : ""} ${
                      past ? "past" : "available"
                    }`}
                    onClick={() => chooseDate(date)}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </section>

          {/* TIME */}
          <section className="time-panel">
            <div className="time-heading">
              <div className="panel-heading">Select a time</div>
              <span>(India Time)</span>
            </div>

            <div className="time-list">
              {times.map((time) => (
                <button
                  type="button"
                  key={time}
                  className={`time-slot ${selectedTime === time ? "active" : ""}`}
                  onClick={() => chooseTime(time)}
                >
                  <span>{time}</span>
                  <i />
                </button>
              ))}
            </div>

            <div className="preferred-time">
              <span /> Preferred time
            </div>
          </section>

          {/* FOOTER */}
          <footer className="booking-footer">
            <div className="ocas-mark" aria-label="OCAS">OCAS</div>

            <div className="footer-message">
              {booked ? (
                <span className="booked-message">✓ Meeting booked successfully</span>
              ) : selectedTime ? (
                <span>
                  {formattedDate} · {selectedTime}
                </span>
              ) : null}
            </div>

            <button
              type="button"
              className={`next-button ${selectedTime ? "ready" : ""}`}
              disabled={!selectedTime}
              onClick={() => setShowForm(true)}
            >
              Next
            </button>
          </footer>
        </div>
      </section>

      {showForm && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowForm(false);
          }}
        >
          <form className="details-modal" onSubmit={submitBooking}>
            <button
              type="button"
              className="close-button"
              onClick={() => setShowForm(false)}
            >
              ×
            </button>

            <span className="modal-kicker">CONFIRM YOUR MEETING</span>
            <h2>Tell us about yourself.</h2>

            <div className="selected-summary">
              <strong>{formattedDate}</strong>
              <span>{selectedTime} · 30 minutes · India Time</span>
            </div>

            <div className="form-grid">
              <label>
                Full name *
                <input
                  required
                  value={details.name}
                  onChange={(e) => setDetails({ ...details, name: e.target.value })}
                  placeholder="Your name"
                />
              </label>

              <label>
                Work email *
                <input
                  required
                  type="email"
                  value={details.email}
                  onChange={(e) => setDetails({ ...details, email: e.target.value })}
                  placeholder="you@company.com"
                />
              </label>

              <label>
                Company
                <input
                  value={details.company}
                  onChange={(e) => setDetails({ ...details, company: e.target.value })}
                  placeholder="Company name"
                />
              </label>

              <label>
                Phone
                <input
                  type="tel"
                  value={details.phone}
                  onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                  placeholder="+91"
                />
              </label>

              <label className="full-field">
                Anything you'd like us to know?
                <textarea
                  rows="3"
                  value={details.notes}
                  onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                  placeholder="Tell us briefly about your team..."
                />
              </label>
            </div>

            <button className="confirm-button" type="submit">
              Confirm meeting
            </button>
          </form>
        </div>
      )}
    </main>
  );
};

export default Demo;