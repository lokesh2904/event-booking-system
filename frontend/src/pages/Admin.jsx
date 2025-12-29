import axios from "axios";
import { useState } from "react";

export default function Admin() {
  const [event, setEvent] = useState({});

  const addEvent = async () => {
    await axios.post("http://localhost:5000/api/events", event, {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });
    alert("Event added");
  };

  return (
    <div className="container">
      <h2>Add New Event</h2>

      <div className="form">
        <input
          placeholder="Event Title"
          onChange={e => setEvent({ ...event, title: e.target.value })}
        />
        <input
          placeholder="Event Date"
          onChange={e => setEvent({ ...event, date: e.target.value })}
        />
        <input
          placeholder="Price"
          type="number"
          onChange={e => setEvent({ ...event, price: e.target.value })}
        />
        <input
          placeholder="Total Seats"
          type="number"
          onChange={e =>
            setEvent({
              ...event,
              totalSeats: e.target.value,
              availableSeats: e.target.value
            })
          }
        />

        <button onClick={addEvent}>Add Event</button>
      </div>
    </div>
  );
}
