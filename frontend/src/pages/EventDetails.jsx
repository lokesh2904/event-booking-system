// src/pages/EventDetails.jsx
import axios from "axios";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/events")
      .then(res => setEvent(res.data.find(e => e._id === id)));
  }, [id]);

  const book = async () => {
    await axios.post(
      `http://localhost:5000/api/bookings/${id}`,
      { quantity: 1 },
      { headers: { Authorization: localStorage.getItem("token") } }
    );
    alert("Payment successful & booked");
  };

  if (!event) return null;

  return (
    <div className="container">
      <h2>{event.title}</h2>
      <p>Date: {event.date}</p>
      <p>Available Seats: {event.availableSeats}</p>

      <button
        onClick={book}
        disabled={event.availableSeats === 0}
      >
        {event.availableSeats === 0 ? "Sold Out" : "Book Event"}
      </button>
    </div>
  );
}
