import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 12, background: "#0f766e", color: "white" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/events">Events</Link> |{" "}
      <Link to="/add-event">Add Event</Link> |{" "}
      <Link to="/login">Login</Link>
    </nav>
  );
}
