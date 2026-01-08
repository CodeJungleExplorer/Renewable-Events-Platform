import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>Renewable Energy Events</h1>
        <p>Discover Solar, Wind & EV industry events</p>
        <br />
        <Link to="/events">
          <button>Explore Events</button>
        </Link>
      </div>

      <div className="container">
        <h2>Why Renewable Events?</h2>
        <p>
          Stay updated with the latest conferences, expos and summits in the
          renewable energy industry.
        </p>
      </div>
    </>
  );
}
