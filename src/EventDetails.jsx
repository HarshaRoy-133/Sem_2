import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./styles/EventDetails.css";

export default function EventDetails({ events = [], deleteEvent }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((ev) => ev.id === parseInt(id));

  if (!event) {
    return (
      <div className="event-details-container">
        <div className="not-found">
          <h2>❌ Event Not Found</h2>
          <p>The event you're looking for doesn't exist.</p>
          <Link to="/" className="back-link">
            ← Back to Calendar
          </Link>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      deleteEvent(event.id);
      navigate("/");
    }
  };

  
  const dateObj = new Date(event.date);
  const formattedDate = dateObj.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="event-details-container">
      <div className="event-card">
        
        <div className="event-header">
          <h1 className="event-title">📌 {event.title}</h1>
          <Link to="/" className="close-btn" aria-label="Close">
            ✕
          </Link>
        </div>

        
        <div className="event-content">
          
          <div className="event-info-group">
            <div className="info-item">
              <span className="info-icon">📅</span>
              <div className="info-text">
                <p className="info-label">Date</p>
                <p className="info-value">{formattedDate}</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">⏰</span>
              <div className="info-text">
                <p className="info-label">Time</p>
                <p className="info-value">{event.time || "Not specified"}</p>
              </div>
            </div>
          </div>

          
          {event.description && (
            <div className="event-description">
              <h3 className="description-title">Description</h3>
              <p className="description-text">{event.description}</p>
            </div>
          )}

          
          <div className="event-meta">
            <span className="event-id">ID: #{event.id}</span>
          </div>
        </div>

        
        <div className="event-actions">
          <Link to="/" className="btn btn-secondary">
            ← Back to Calendar
          </Link>
          <button className="btn btn-danger" onClick={handleDelete}>
            🗑️ Delete Event
          </button>
        </div>
      </div>
    </div>
  );
}
