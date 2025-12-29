// src/pages/Events.jsx
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/events")
      .then(res => setEvents(res.data));
  }, []);

  return (
    <div className="container">
      <h1>Available Events</h1>

      {events.length === 0 && <p>No events found</p>}

      {events.map(e => (
        <div className="card" key={e._id}>
          <h3>{e.title}</h3>
          <p>Date: {e.date}</p>
          <p>Available Seats: {e.availableSeats}</p>
          <Link className="link" to={`/event/${e._id}`}>View</Link>
        </div>
      ))}
    </div>
  );
}
