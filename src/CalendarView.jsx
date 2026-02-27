import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./styles/CalendarView.css";

export default function CalendarView({ events = [] }) {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);

  
  const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();

  
  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  const getEventsForDay = (day) => {
    if (!day) return [];
    const dateString = `${selectedYear}-${String(selectedMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((event) => event.date === dateString);
  };

  const isToday = (day) => {
    if (!day) return false;
    return (
      day === currentDate.getDate() &&
      selectedMonth === currentMonth &&
      selectedYear === currentYear
    );
  };

  return (
    <div className="calendar-container">
      <div className="calendar-wrapper">
        
        <div className="calendar-header">
          <button
            className="calendar-nav-btn prev-btn"
            onClick={handlePrevMonth}
            aria-label="Previous month"
          >
            ←
          </button>

          <div className="calendar-month-year">
            <h2 className="calendar-title">
              {monthNames[selectedMonth]} {selectedYear}
            </h2>
          </div>

          <button
            className="calendar-nav-btn next-btn"
            onClick={handleNextMonth}
            aria-label="Next month"
          >
            →
          </button>
        </div>

        
        <div className="calendar-day-names">
          {dayNames.map((day) => (
            <div key={day} className="day-name">
              {day}
            </div>
          ))}
        </div>

        
        <div className="calendar-grid">
          {calendarDays.map((day, index) => {
            const dayEvents = day ? getEventsForDay(day) : [];
            const isDayToday = isToday(day);

            return (
              <div
                key={index}
                className={`calendar-day ${!day ? "empty" : ""} ${isDayToday ? "today" : ""}`}
                tabIndex={day ? "0" : "-1"}
              >
                {day ? (
                  <>
                    <div className="day-number">
                      <strong>{day}</strong>
                      {dayEvents.length > 0 && (
                        <span className="event-count">{dayEvents.length}</span>
                      )}
                    </div>

                    <div className="day-events">
                      {dayEvents.slice(0, 2).map((event) => (
                        <Link
                          key={event.id}
                          to={`/event/${event.id}`}
                          className="event-item"
                          title={event.title}
                        >
                          <span className="event-dot">•</span>
                          <span className="event-title">{event.title}</span>
                        </Link>
                      ))}
                      {dayEvents.length > 2 && (
                        <div className="more-events">
                          +{dayEvents.length - 2} more
                        </div>
                      )}
                    </div>
                  </>
                ) : null}
              </div>
            );
          })}
        </div>

        
        {events.length === 0 && (
          <div className="no-events">
            <p>📭 No events yet. </p>
            <Link to="/add-event" className="add-event-link">
              Create your first event
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
