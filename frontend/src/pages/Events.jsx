import { events } from "../data/events";
import { Link } from "react-router-dom";

export default function Events() {
  return (
    <div className="container">
      <h2>All Events</h2>

      {events.map(e => (
        <div className="event-card" key={e.id}>
          <img src={e.image} alt={e.title} />
          <h3>{e.title}</h3>
          <p className="event-meta">
            📍 {e.location} | ⚡ {e.category} | 📅 {e.date}
          </p>
          <Link to={`/events/${e.id}`}>View Details →</Link>
        </div>
      ))}
    </div>
  );
}
