import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link
          to="/"
          style={{
            color: "white",
            fontWeight: "bold",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Namlatech India Pvt. Ltd.
        </Link>
      </div>

      <div className="nav-right">
        <Link to="/" className="nav-btn">
          Intro
        </Link>

        <Link to="/movies" className="nav-btn">
          Movies
        </Link>

        {/* <button className="nav-btn">Sign In</button>
        <button className="nav-btn">Sign Up</button> */}
      </div>
    </nav>
  );
}
