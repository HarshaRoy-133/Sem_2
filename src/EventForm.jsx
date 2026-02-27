import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/EventForm.css";

export default function EventForm({ addEvent }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [time, setTime] = useState("09:00");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    
    if (!title.trim()) {
      setError("Event title is required");
      return;
    }
    if (!date) {
      setError("Date is required");
      return;
    }

    
    const newEvent = {
      id: Date.now(),
      title: title.trim(),
      date: date,
      time: time,
      description: description.trim(),
    };

    
    addEvent(newEvent);

    
    setTitle("");
    setDate("");
    setTime("09:00");
    setDescription("");
    setError("");

    
    navigate("/");
  };

  return (
    <div className="event-form-container">
      <div className="form-wrapper">
        <h2 className="form-title">✨ Create New Event</h2>

        {error && <div className="error-message">{error}</div>}

        <form className="event-form" onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Event Title <span className="required">*</span>
            </label>
            <input
              type="text"
              id="title"
              className="form-input"
              placeholder="Enter event title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError("");
              }}
              maxLength="100"
            />
            <span className="char-count">{title.length}/100</span>
          </div>


          <div className="form-group">
            <label htmlFor="date" className="form-label">
              Date <span className="required">*</span>
            </label>
            <input
              type="date"
              id="date"
              className="form-input"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setError("");
              }}
            />
          </div>

          
          <div className="form-group">
            <label htmlFor="time" className="form-label">
              Time
            </label>
            <input
              type="time"
              id="time"
              className="form-input"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          
          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              className="form-textarea"
              placeholder="Enter event description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="5"
              maxLength="500"
            />
            <span className="char-count">{description.length}/500</span>
          </div>

          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Create Event
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
