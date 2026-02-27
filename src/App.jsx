import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import CalendarView from "./CalendarView";
import EventForm from "./EventForm";
import EventDetails from "./EventDetails";
import "./styles/Global.css";
import "./App.css";

export default function App() {
  const [events, setEvents] = useState([]);

  
  useEffect(() => {
    const savedEvents = localStorage.getItem("calendarEvents");
    if (savedEvents) {
      try {
        setEvents(JSON.parse(savedEvents));
      } catch (error) {
        console.error("Error loading events:", error);
      }
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem("calendarEvents", JSON.stringify(events));
  }, [events]);

  const addEvent = (newEvent) => {
    setEvents([...events, newEvent]);
  };

  const deleteEvent = (eventId) => {
    setEvents(events.filter((event) => event.id !== eventId));
  };

  return (
    <Router>
      <div className="app-wrapper">
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<CalendarView events={events} />} />
            <Route
              path="/add-event"
              element={<EventForm addEvent={addEvent} />}
            />
            <Route
              path="/event/:id"
              element={<EventDetails events={events} deleteEvent={deleteEvent} />}
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
