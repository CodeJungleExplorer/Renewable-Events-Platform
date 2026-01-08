import { useParams } from "react-router-dom";
import { events } from "../data/events";

export default function EventDetails() {
  const { id } = useParams();
  const event = events.find(e => e.id === id);

  if (!event) return <p>Event not found</p>;

  return (
    <div className="container">
      <img src={event.image} style={{ width: "100%", borderRadius: 6 }} />
      <h2>{event.title}</h2>
      <p className="event-meta">
        📍 {event.location} | ⚡ {event.category} | 📅 {event.date}
      </p>
      <p>{event.description}</p>

      <div className="ad-box">
        Advertisement Space (Future Monetization)
      </div>
    </div>
  );
}
