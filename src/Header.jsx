import React from "react";
import { Link } from "react-router-dom";
import "./styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <span className="calendar-icon">📅</span>
          <h1>Event Calendar</h1>
        </Link>
        <nav className="header-nav">
          <Link to="/" className="nav-link">
            Calendar View
          </Link>
          <Link to="/add-event" className="nav-link">
            Add Event
          </Link>
        </nav>
      </div>
    </header>
  );
}
